#!/usr/bin/env node
// Captures de les tres pàgines de dist/ amb Chrome headless i CDP.
// Sense dependències npm: només Node 22+ i Chrome/Chromium instal·lat.
import { createServer } from 'node:http'
import {
  createReadStream,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const OUT = path.join(ROOT, 'screenshots', 'latest')
const PAGES = ['index.html', 'legal/avis-legal.html', 'legal/privacitat.html']
const VIEWPORTS = [
  { width: 320, height: 800 },
  { width: 768, height: 900 },
  { width: 1440, height: 1000 },
]
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

const relative = (file) => path.relative(ROOT, file)

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
  ].filter(Boolean)

  for (const candidate of candidates) {
    try {
      execFileSync(candidate, ['--version'], { stdio: 'ignore' })
      return candidate
    } catch {
      // Prova el següent executable.
    }
  }
  throw new Error('no s\'ha trobat Chrome/Chromium; defineix CHROME_PATH')
}

function serveDist() {
  const server = createServer((request, response) => {
    try {
      const url = new URL(request.url ?? '/', 'http://127.0.0.1')
      let pathname = decodeURIComponent(url.pathname)
      if (pathname.endsWith('/')) pathname += 'index.html'
      let file = path.resolve(DIST, `.${pathname}`)
      if (file !== DIST && !file.startsWith(DIST + path.sep)) {
        response.writeHead(403)
        response.end('Forbidden')
        return
      }
      if (existsSync(file) && statSync(file).isDirectory()) {
        file = path.join(file, 'index.html')
      }
      if (!existsSync(file)) {
        response.writeHead(404)
        response.end('Not found')
        return
      }
      response.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
      })
      createReadStream(file).pipe(response)
    } catch {
      response.writeHead(500)
      response.end('Error')
    }
  })

  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve(server))
  })
}

function devtoolsUrl(chrome) {
  return new Promise((resolve, reject) => {
    let buffer = ''
    const timer = setTimeout(() => reject(new Error('Chrome no ha arrencat en 10 segons')), 10000)

    const onData = (chunk) => {
      buffer += chunk.toString()
      const match = buffer.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (match) {
        clearTimeout(timer)
        resolve(match[1])
      }
    }

    chrome.stdout.on('data', onData)
    chrome.stderr.on('data', onData)
    chrome.once('error', (error) => {
      clearTimeout(timer)
      reject(error)
    })
    chrome.once('exit', (code) => {
      clearTimeout(timer)
      reject(new Error(`Chrome ha sortit amb codi ${code}`))
    })
  })
}

function connectCdp(url) {
  if (typeof WebSocket !== 'function') {
    throw new Error('cal Node 22 o superior per connectar amb Chrome')
  }

  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url)
    const pending = new Map()
    const listeners = new Map()
    let nextId = 0

    const api = {
      send(method, params = {}) {
        return new Promise((resolveSend, rejectSend) => {
          if (socket.readyState !== WebSocket.OPEN) {
            rejectSend(new Error('la connexió amb Chrome no és oberta'))
            return
          }
          const id = nextId += 1
          pending.set(id, { resolve: resolveSend, reject: rejectSend })
          socket.send(JSON.stringify({ id, method, params }))
        })
      },
      once(method) {
        return new Promise((resolveOnce) => {
          const handler = (params) => {
            const set = listeners.get(method)
            if (set) set.delete(handler)
            resolveOnce(params)
          }
          if (!listeners.has(method)) listeners.set(method, new Set())
          listeners.get(method).add(handler)
        })
      },
      close() {
        socket.close()
      },
    }

    socket.addEventListener('message', (event) => {
      let message
      try {
        message = JSON.parse(String(event.data))
      } catch {
        return
      }
      if (message.id && pending.has(message.id)) {
        const request = pending.get(message.id)
        pending.delete(message.id)
        if (message.error) request.reject(new Error(message.error.message))
        else request.resolve(message.result)
        return
      }
      if (message.method && listeners.has(message.method)) {
        for (const handler of listeners.get(message.method)) handler(message.params)
      }
    })

    socket.addEventListener('error', () => {
      reject(new Error('no s\'ha pogut connectar al DevTools de Chrome'))
    })

    socket.addEventListener('close', () => {
      for (const request of pending.values()) {
        request.reject(new Error('la connexió amb Chrome s\'ha tancat'))
      }
      pending.clear()
    })

    socket.addEventListener('open', () => resolve(api))
  })
}

function withTimeout(promise, milliseconds, message) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), milliseconds)
    promise.then(
      (value) => {
        clearTimeout(timer)
        resolve(value)
      },
      (error) => {
        clearTimeout(timer)
        reject(error)
      },
    )
  })
}

async function navigate(cdp, url) {
  const loaded = cdp.once('Page.loadEventFired')
  const result = await cdp.send('Page.navigate', { url })
  if (result.errorText) throw new Error(`no s'ha pogut carregar ${url}: ${result.errorText}`)
  await withTimeout(loaded, 15000, `temps d'espera carregant ${url}`)
}

async function waitForAssets(cdp) {
  await withTimeout(cdp.send('Runtime.evaluate', {
    expression: `(async () => {
      const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const pendingImages = Array.from(document.images)
        .filter((image) => !image.complete)
        .map((image) => new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', resolve, { once: true });
        }));
      await Promise.race([Promise.all(pendingImages), pause(3000)]);
      if (document.fonts && document.fonts.ready) {
        await Promise.race([document.fonts.ready, pause(1000)]);
      }
      await pause(100);
      return true;
    })()`,
    awaitPromise: true,
    returnByValue: true,
  }), 10000, 'temps d\'espera carregant imatges i tipografies')
}

function stopChrome(chrome) {
  if (!chrome || chrome.exitCode !== null) return Promise.resolve()
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, 1500)
    chrome.once('exit', () => {
      clearTimeout(timer)
      resolve()
    })
    try {
      if (process.platform === 'win32') chrome.kill('SIGKILL')
      else process.kill(-chrome.pid, 'SIGKILL')
    } catch {
      try {
        chrome.kill('SIGKILL')
      } catch {
        // Ja no hi és.
      }
      resolve()
    }
  })
}

async function main() {
  if (!existsSync(DIST)) throw new Error('dist/ no existeix; executa npm run build')
  for (const page of PAGES) {
    if (!existsSync(path.join(DIST, page))) {
      throw new Error(`falta ${page} a dist/; executa npm run build`)
    }
  }

  rmSync(OUT, { recursive: true, force: true })
  mkdirSync(OUT, { recursive: true })

  const browser = findChrome()
  const server = await serveDist()
  const port = server.address().port
  const profile = mkdtempSync(path.join(tmpdir(), 'nimbus-shot-'))
  let chrome
  let cdp

  try {
    chrome = spawn(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-background-networking',
      '--disable-sync',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      'about:blank',
    ], {
      stdio: ['ignore', 'pipe', 'pipe'],
      detached: process.platform !== 'win32',
    })

    const browserUrl = await devtoolsUrl(chrome)
    const devtoolsPort = new URL(browserUrl).port
    const targets = await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`).then((response) => response.json())
    const target = targets.find((entry) => entry.type === 'page')
    if (!target || !target.webSocketDebuggerUrl) {
      throw new Error('Chrome no ha creat cap pàgina')
    }

    cdp = await connectCdp(target.webSocketDebuggerUrl)
    await cdp.send('Page.enable')
    await cdp.send('Runtime.enable')

    for (const page of PAGES) {
      for (const viewport of VIEWPORTS) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: viewport.width,
          height: viewport.height,
          deviceScaleFactor: 1,
          mobile: viewport.width < 768,
        })

        const url = `http://127.0.0.1:${port}/${page}`
        await navigate(cdp, url)
        await waitForAssets(cdp)

        const metrics = await cdp.send('Page.getLayoutMetrics')
        const size = metrics.cssContentSize ?? metrics.contentSize
        const height = Math.min(20000, Math.max(viewport.height, Math.ceil(size.height)))
        const { data } = await cdp.send('Page.captureScreenshot', {
          format: 'png',
          fromSurface: true,
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width: viewport.width, height, scale: 1 },
        })

        const name = `${path.basename(page, '.html')}__${viewport.width}.png`
        const file = path.join(OUT, name)
        writeFileSync(file, Buffer.from(data, 'base64'))
        console.log(relative(file))
      }
    }

    console.log(`SCREENSHOT OK (${PAGES.length * VIEWPORTS.length} captures)`)
  } finally {
    if (cdp) cdp.close()
    await stopChrome(chrome)
    server.closeAllConnections?.()
    server.close()
    try {
      rmSync(profile, { recursive: true, force: true })
    } catch {
      // El perfil temporal es pot quedar si Chrome encara té fitxers oberts.
    }
  }
}

try {
  await main()
} catch (error) {
  console.error(`ERROR screenshot · ${error.message}`)
  process.exitCode = 1
}
