#!/usr/bin/env node
// Captures responsive amb estats desplegats (menú, formulari) via Chrome DevTools Protocol.
// Sense dependències npm. Requereix Node >= 22 i Google Chrome.
//
// Ús: node scripts/capture.mjs [--out DIR] [--root DIR]
// Variables: WIDTHS, STATES, FORM_WIDTHS, HEIGHT, FULL, CHROME_BIN

import { spawn, execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(SCRIPT_DIR, '..');

const args = process.argv.slice(2);
const argValue = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const ROOT = path.resolve(argValue('--root', DEFAULT_ROOT));
const STAMP = new Date()
  .toISOString()
  .replace(/[-:]/g, '')
  .replace('T', '-')
  .slice(0, 15);
const OUT = path.resolve(argValue('--out', path.join(ROOT, 'screenshots', STAMP)));
const PAGE_URL = `file://${path.join(ROOT, 'index.html')}`;

const WIDTHS = (process.env.WIDTHS ?? '320,375,576,768,992,1200,1400')
  .split(',')
  .map(Number)
  .filter(Boolean);
const STATES = new Set(
  (process.env.STATES ?? 'default,menu,form').split(',').map((s) => s.trim()).filter(Boolean),
);
const FORM_WIDTHS = new Set(
  (process.env.FORM_WIDTHS ?? '375,1200').split(',').map(Number).filter(Boolean),
);
const HEIGHT = Number(process.env.HEIGHT ?? 900);
const FULL = process.env.FULL !== '0';
const CHROME_BIN = process.env.CHROME_BIN ?? 'google-chrome';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function launchChrome() {
  const profile = await mkdtemp(path.join(os.tmpdir(), 'opencode-shots-'));
  const proc = spawn(
    CHROME_BIN,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );

  let stderr = '';
  proc.stderr.on('data', (chunk) => {
    stderr += chunk;
  });

  const portFile = path.join(profile, 'DevToolsActivePort');
  let port;
  for (let i = 0; i < 300; i++) {
    if (proc.exitCode !== null) {
      throw new Error(`Chrome s'ha tancat inesperadament:\n${stderr.slice(-800)}`);
    }
    if (existsSync(portFile)) {
      const [line] = (await readFile(portFile, 'utf8')).split('\n');
      port = Number(line);
      if (port) break;
    }
    await sleep(50);
  }
  if (!port) throw new Error(`No s'ha pogut obrir el port de depuració de Chrome.\n${stderr.slice(-800)}`);

  const version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = targets.find((t) => t.type === 'page');
  if (!page) throw new Error("No s'ha trobat cap pestanya a Chrome.");

  return { proc, profile, wsUrl: page.webSocketDebuggerUrl, browser: version.Browser };
}

async function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', () => reject(new Error(`No s'ha pogut connectar a ${wsUrl}`)), { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const waiters = new Map();

  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
      else resolve(msg.result);
      return;
    }
    if (msg.method && waiters.has(msg.method)) {
      for (const resolve of waiters.get(msg.method)) resolve(msg.params);
      waiters.delete(msg.method);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const once = (method, timeout = 10_000) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Temps d'espera exhaurit: ${method}`)), timeout);
      const list = waiters.get(method) ?? [];
      list.push((params) => {
        clearTimeout(timer);
        resolve(params);
      });
      waiters.set(method, list);
    });

  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (exceptionDetails) {
      throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    }
    return result.value;
  };

  return { ws, send, once, evaluate };
}

async function main() {
  if (!existsSync(path.join(ROOT, 'index.html'))) {
    throw new Error(`No s'ha trobat ${path.join(ROOT, 'index.html')}`);
  }
  await mkdir(OUT, { recursive: true });

  const { proc, profile, wsUrl, browser } = await launchChrome();
  const { ws, send, once, evaluate } = await connect(wsUrl);
  const files = [];

  const navigate = async () => {
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: PAGE_URL });
    await loaded;
    await evaluate('document.fonts.ready.then(() => true)');
    await sleep(500);
    await evaluate('window.scrollTo(0, 0)');
  };

  const capture = async (name) => {
    await evaluate('window.scrollTo(0, 0)');
    let params = { format: 'png' };
    if (FULL) {
      const { cssContentSize } = await send('Page.getLayoutMetrics');
      const width = Math.ceil(cssContentSize.width);
      const height = Math.ceil(cssContentSize.height);
      params = {
        format: 'png',
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height, scale: 1 },
      };
      files.push({ name, width, height });
    } else {
      files.push({ name, width: null, height: null });
    }
    const { data } = await send('Page.captureScreenshot', params);
    await writeFile(path.join(OUT, name), Buffer.from(data, 'base64'));
    const entry = files.at(-1);
    const size = entry.width ? ` (${entry.width}x${entry.height})` : '';
    console.log(`  ✓ ${name}${size}`);
  };

  try {
    await send('Page.enable');
    await send('Runtime.enable');

    const bootstrapOk = await (async () => {
      await navigate();
      return evaluate(`(() => {
        const btn = document.querySelector('.btn-primary');
        return {
          js: typeof window.bootstrap,
          css: btn ? getComputedStyle(btn).backgroundColor : null,
        };
      })()`);
    })();
    if (bootstrapOk.js !== 'object' || bootstrapOk.css !== 'rgb(37, 99, 235)') {
      console.warn(
        `  ! Avís: Bootstrap no sembla carregat (JS: ${bootstrapOk.js}, botó: ${bootstrapOk.css}). ` +
          'Cal connexió al CDN.',
      );
    }

    for (const width of WIDTHS) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height: HEIGHT,
        deviceScaleFactor: 1,
        mobile: width <= 576,
      });
      await navigate();

      if (STATES.has('default')) {
        await capture(`${width}-default.png`);
      }

      if (STATES.has('menu')) {
        const togglerVisible = await evaluate(`(() => {
          const t = document.querySelector('.navbar-toggler');
          return !!t && getComputedStyle(t).display !== 'none';
        })()`);
        if (togglerVisible) {
          await evaluate(`document.querySelector('.navbar-toggler').click()`);
          await sleep(450);
          const open = await evaluate(
            `document.querySelector('.navbar-collapse').classList.contains('show')`,
          );
          if (!open) throw new Error(`El menú no s'ha obert a ${width}px`);
          await capture(`${width}-menu.png`);
        }
      }

      if (STATES.has('form') && FORM_WIDTHS.has(width)) {
        await navigate();
        await evaluate(`document.getElementById('contact-form').requestSubmit()`);
        await sleep(300);
        const invalid = await evaluate(
          `document.getElementById('contact-form').classList.contains('was-validated')`,
        );
        if (!invalid) throw new Error(`La validació no s'ha activat a ${width}px`);
        await capture(`${width}-form-invalid.png`);

        await navigate();
        await evaluate(`(() => {
          document.getElementById('nom').value = 'Anna';
          document.getElementById('email').value = 'anna@exemple.cat';
          document.getElementById('missatge').value = 'Vull una web.';
          document.getElementById('contact-form').requestSubmit();
        })()`);
        await sleep(600);
        const success = await evaluate(
          `!document.getElementById('form-feedback').classList.contains('d-none')`,
        );
        if (!success) throw new Error(`L'alert d'èxit no s'ha mostrat a ${width}px`);
        await evaluate('window.scrollTo(0, 0)');
        await capture(`${width}-form-success.png`);
      }
    }

    let commit = 'n/a';
    try {
      commit = execFileSync('git', ['-C', ROOT, 'rev-parse', '--short', 'HEAD'], {
        encoding: 'utf8',
      }).trim();
    } catch {
      /* el directori pot no ser un repositori */
    }

    const manifest = [
      `data: ${new Date().toISOString()}`,
      `commit: ${commit}`,
      `navegador: ${browser}`,
      `node: ${process.version}`,
      `pagina: ${PAGE_URL}`,
      `viewport: ${HEIGHT}px d'alçada${FULL ? ' (captura de pàgina sencera)' : ''}`,
      `estats: ${[...STATES].join(',')}`,
      `amplades: ${WIDTHS.join(',')}`,
      `formularis: ${[...FORM_WIDTHS].join(',')}`,
      'arxius:',
      ...files.map((f) => `  ${f.name}${f.width ? ` ${f.width}x${f.height}` : ''}`),
      '',
    ].join('\n');
    await writeFile(path.join(OUT, 'manifest.txt'), manifest);
    console.log(`\nCaptures desades a: ${OUT}`);
  } finally {
    try {
      ws.close();
    } catch {
      /* ja tancat */
    }
    proc.kill('SIGTERM');
    await sleep(150);
    if (proc.exitCode === null) proc.kill('SIGKILL');
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((error) => {
  console.error(`\nError: ${error.message}`);
  process.exit(1);
});
