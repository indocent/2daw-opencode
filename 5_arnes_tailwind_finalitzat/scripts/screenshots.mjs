#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import {
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'

const HELP = `Genera captures de pantalla de les pàgines de dist/.

Ús:
  node scripts/screenshots.mjs [opcions]

Opcions:
  --dir <directori>     Directori construït (per defecte: dist).
  --out <directori>     Directori de sortida (per defecte: screenshots/latest).
  --widths <llista>     Amplades separades per comes (per defecte: 320,1440).
  -h, --help            Mostra aquesta ajuda.

Requereix Google Chrome o Chromium instal·lat. Es pot indicar amb CHROME_PATH.
No afegeix cap dependència npm: fa servir Chrome headless via DevTools.
Cada execució neteja els PNG i el manifest anteriors del directori de sortida.`

const MIME = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

const WAIT_FOR_PAGE = `(async () => {
  await document.fonts.ready;
  await Promise.all(Array.from(document.images).map((image) => {
    if (image.complete) return Promise.resolve();
    return new Promise((resolve) => {
      const done = () => resolve();
      image.addEventListener('load', done, { once: true });
      image.addEventListener('error', done, { once: true });
      setTimeout(done, 3000);
    });
  }));
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
})()`

function fail(message, code = 2) {
  console.error(message)
  process.exit(code)
}

function parseArgs(argv) {
  const options = {
    dir: 'dist',
    out: 'screenshots/latest',
    widths: [320, 1440],
    help: false,
  }

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]

    if (arg === '-h' || arg === '--help') {
      options.help = true
      continue
    }

    const match = arg.match(/^--(dir|out|widths)(?:=(.*))?$/)
    if (match) {
      let value = match[2]
      if (value === undefined) {
        index += 1
        value = argv[index]
      }
      if (!value || value.startsWith('--')) {
        fail(`Falta el valor de --${match[1]}.`)
      }

      if (match[1] === 'widths') {
        const widths = value.split(',').map((item) => Number(item.trim()))
        if (
          widths.length === 0 ||
          widths.some((width) => !Number.isInteger(width) || width < 240 || width > 3840)
        ) {
          fail('Les amplades han de ser enters entre 240 i 3840.')
        }
        options.widths = [...new Set(widths)].sort((a, b) => a - b)
      } else {
        options[match[1]] = value
      }
      continue
    }

    fail(`Opció desconeguda: ${arg}. Fes servir --help.`)
  }

  return options
}

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function isDirectory(target) {
  try {
    return (await stat(target)).isDirectory()
  } catch {
    return false
  }
}

async function collectHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await collectHtml(fullPath)))
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(fullPath)
    }
  }

  return files
}

function findChrome() {
  if (process.env.CHROME_PATH) {
    if (!existsSync(process.env.CHROME_PATH)) {
      throw new Error(`CHROME_PATH apunta a un fitxer inexistent: ${process.env.CHROME_PATH}`)
    }
    return process.env.CHROME_PATH
  }

  const candidates = [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ]

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }

  for (const directory of (process.env.PATH || '').split(path.delimiter)) {
    for (const name of ['google-chrome', 'google-chrome-stable', 'chromium', 'chrome']) {
      const candidate = path.join(directory, name)
      if (existsSync(candidate)) return candidate
    }
  }

  return null
}

async function startServer(root) {
  const server = createServer(async (request, response) => {
    try {
      const requestUrl = new URL(request.url || '/', 'http://127.0.0.1')
      let pathname = decodeURIComponent(requestUrl.pathname)
      if (!pathname || pathname.endsWith('/')) pathname += 'index.html'

      const file = path.resolve(root, `.${pathname}`)
      if (file !== root && !file.startsWith(`${root}${path.sep}`)) {
        response.writeHead(403)
        response.end('Prohibit')
        return
      }

      const info = await stat(file)
      if (!info.isFile()) throw new Error('No és un fitxer')

      response.writeHead(200, {
        'Cache-Control': 'no-store',
        'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      })
      response.end(await readFile(file))
    } catch {
      response.writeHead(404)
      response.end('No trobat')
    }
  })

  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })

  return { server, port: server.address().port }
}

async function waitForDevtoolsPort(profileDirectory, chrome, getStderr) {
  const portFile = path.join(profileDirectory, 'DevToolsActivePort')

  for (let attempt = 0; attempt < 200; attempt += 1) {
    if (chrome.exitCode !== null) {
      throw new Error(`Chrome s’ha tancat en arrencar.\n${getStderr().trim()}`)
    }

    try {
      const [port] = (await readFile(portFile, 'utf8')).trim().split('\n')
      if (port) return Number(port)
    } catch {
      // Encara no s'ha creat el fitxer.
    }

    await delay(50)
  }

  throw new Error('Chrome no ha obert el port de DevTools a temps.')
}

async function waitForChrome(port) {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`)
      if (response.ok) return
    } catch {
      // Encara no respon.
    }
    await delay(50)
  }

  throw new Error('Chrome no respon a DevTools.')
}

async function launchChrome() {
  const executable = findChrome()
  if (!executable) {
    throw new Error(
      'No s’ha trobat Google Chrome ni Chromium. Instal·la’n un o defineix CHROME_PATH.',
    )
  }

  const profile = await mkdtemp(path.join(tmpdir(), 'nimbus-chrome-'))
  const args = [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-extensions',
    '--disable-sync',
    '--mute-audio',
    '--remote-debugging-address=127.0.0.1',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--window-size=1440,900',
    'about:blank',
  ]

  const child = spawn(executable, args, { stdio: ['ignore', 'ignore', 'pipe'] })
  let stderr = ''
  child.stderr.on('data', (chunk) => {
    stderr = (stderr + chunk.toString()).slice(-4000)
  })

  try {
    const port = await waitForDevtoolsPort(profile, child, () => stderr)
    await waitForChrome(port)
    return { child, port, profile }
  } catch (error) {
    child.kill('SIGKILL')
    await rm(profile, { recursive: true, force: true })
    throw error
  }
}

class Cdp {
  constructor(url) {
    this.socket = new WebSocket(url)
    this.nextId = 1
    this.pending = new Map()
    this.waiters = new Map()
    this.closed = false
  }

  async open() {
    await new Promise((resolve, reject) => {
      const onOpen = () => {
        this.socket.removeEventListener('error', onError)
        resolve()
      }
      const onError = () => {
        this.socket.removeEventListener('open', onOpen)
        reject(new Error('No s’ha pogut connectar a Chrome.'))
      }
      this.socket.addEventListener('open', onOpen, { once: true })
      this.socket.addEventListener('error', onError, { once: true })
    })

    this.socket.addEventListener('message', (event) => this.onMessage(event))
    this.socket.addEventListener('close', () => this.onClose())
  }

  async onMessage(event) {
    let text
    if (typeof event.data === 'string') {
      text = event.data
    } else if (event.data instanceof ArrayBuffer) {
      text = Buffer.from(event.data).toString('utf8')
    } else if (typeof event.data?.text === 'function') {
      text = await event.data.text()
    } else {
      return
    }

    let message
    try {
      message = JSON.parse(text)
    } catch {
      return
    }

    if (message.id) {
      const pending = this.pending.get(message.id)
      if (!pending) return
      this.pending.delete(message.id)
      clearTimeout(pending.timer)
      if (message.error) {
        pending.reject(new Error(message.error.message || 'Error de DevTools'))
      } else {
        pending.resolve(message.result ?? {})
      }
      return
    }

    const waiters = this.waiters.get(message.method)
    if (!waiters) return
    this.waiters.delete(message.method)
    for (const waiter of waiters) {
      clearTimeout(waiter.timer)
      waiter.resolve(message.params ?? {})
    }
  }

  onClose() {
    this.closed = true
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer)
      pending.reject(new Error('La connexió amb Chrome s’ha tancat.'))
    }
    for (const waiters of this.waiters.values()) {
      for (const waiter of waiters) {
        clearTimeout(waiter.timer)
        waiter.reject(new Error('La connexió amb Chrome s’ha tancat.'))
      }
    }
    this.pending.clear()
    this.waiters.clear()
  }

  send(method, params = {}, timeout = 20000) {
    if (this.closed) return Promise.reject(new Error('La connexió amb Chrome és tancada.'))

    const id = this.nextId
    this.nextId += 1

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id)
        reject(new Error(`Temps d’espera exhaurit a ${method}.`))
      }, timeout)

      this.pending.set(id, { resolve, reject, timer })
      this.socket.send(JSON.stringify({ id, method, params }))
    })
  }

  waitFor(method, timeout = 20000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const waiters = this.waiters.get(method) || []
        this.waiters.set(
          method,
          waiters.filter((waiter) => waiter.timer !== timer),
        )
        reject(new Error(`Temps d’espera exhaurit esperant ${method}.`))
      }, timeout)

      const waiters = this.waiters.get(method) || []
      waiters.push({ resolve, reject, timer })
      this.waiters.set(method, waiters)
    })
  }

  close() {
    this.closed = true
    this.socket.close()
  }
}

async function createTarget(port) {
  const url = `http://127.0.0.1:${port}/json/new?about:blank`
  let response = await fetch(url, { method: 'PUT' })
  if (response.status === 405) response = await fetch(url)
  if (!response.ok) throw new Error(`No s’ha pogut crear la pestanya (${response.status}).`)

  const target = await response.json()
  if (!target.webSocketDebuggerUrl) throw new Error('Chrome no ha retornat cap WebSocket.')

  return {
    id: target.id,
    webSocketDebuggerUrl: target.webSocketDebuggerUrl.replace('localhost', '127.0.0.1'),
  }
}

async function closeTarget(port, id) {
  try {
    await fetch(`http://127.0.0.1:${port}/json/close/${id}`, {
      signal: AbortSignal.timeout(2000),
    })
  } catch {
    // Si Chrome ja s'ha tancat, no cal fer res.
  }
}

async function capture({
  cdp,
  port,
  relativePage,
  width,
  outDirectory,
}) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height: 900,
    deviceScaleFactor: 1,
    mobile: width < 768,
  })

  const loaded = cdp.waitFor('Page.loadEventFired', 20000)
  const navigation = await cdp.send('Page.navigate', {
    url: `http://127.0.0.1:${port}/${relativePage
      .split('/')
      .map(encodeURIComponent)
      .join('/')}`,
  })
  if (navigation.errorText) throw new Error(navigation.errorText)
  await loaded

  await cdp.send(
    'Runtime.evaluate',
    { expression: WAIT_FOR_PAGE, awaitPromise: true, returnByValue: true },
    20000,
  )

  const layout = await cdp.send('Page.getLayoutMetrics')
  const content = layout.cssContentSize || layout.contentSize
  const dimensions = await cdp.send('Runtime.evaluate', {
    expression: '({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })',
    returnByValue: true,
  })
  const measured = dimensions.result?.value || { scrollWidth: width, innerWidth: width }

  const maxDimension = 16000
  const imageWidth = Math.min(maxDimension, Math.max(width, Math.ceil(content.width), measured.scrollWidth))
  const imageHeight = Math.min(maxDimension, Math.max(900, Math.ceil(content.height)))
  const warnings = []

  if (imageWidth === maxDimension || imageHeight === maxDimension) {
    warnings.push('captura limitada a 16000 px')
  }

  let screenshot
  let capturedSize = { width: imageWidth, height: imageHeight }
  try {
    screenshot = await cdp.send(
      'Page.captureScreenshot',
      {
        format: 'png',
        fromSurface: true,
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width: imageWidth, height: imageHeight, scale: 1 },
      },
      30000,
    )
  } catch {
    warnings.push('captura completa no disponible; s’ha desat la finestra visible')
    capturedSize = { width, height: 900 }
    screenshot = await cdp.send(
      'Page.captureScreenshot',
      { format: 'png', fromSurface: true },
      30000,
    )
  }

  const slug = relativePage
    .replace(/\.html$/i, '')
    .replace(/[\\/]+/g, '__')
  const file = path.join(outDirectory, `${slug}__${width}.png`)
  await writeFile(file, Buffer.from(screenshot.data, 'base64'))

  return {
    page: relativePage,
    viewport: width,
    file,
    size: capturedSize,
    overflow: measured.scrollWidth > measured.innerWidth + 1,
    warnings,
  }
}

async function cleanOutput(directory) {
  await mkdir(directory, { recursive: true })
  const entries = await readdir(directory, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.isFile() && (entry.name.endsWith('.png') || entry.name === 'manifest.txt')) {
      await rm(path.join(directory, entry.name), { force: true })
    }
  }
}

function displayPath(file) {
  const relative = path.relative(process.cwd(), file)
  if (relative.startsWith('..') || path.isAbsolute(relative)) return file
  return relative.split(path.sep).join('/')
}

async function writeManifest(outDirectory, pages, widths, captures, failures) {
  const lines = [
    'Nimbus · captures de validació',
    `Data: ${new Date().toISOString()}`,
    `Pàgines: ${pages.length}`,
    `Amplades: ${widths.join(', ')}`,
    '',
  ]

  const ordered = [...captures].sort(
    (a, b) =>
      (a.page < b.page ? -1 : a.page > b.page ? 1 : 0) || a.viewport - b.viewport,
  )

  for (const item of ordered) {
    const relativeFile = displayPath(item.file)
    lines.push(`${item.page} · ${item.viewport} px`)
    lines.push(`  fitxer: ${relativeFile}`)
    lines.push(`  mida: ${item.size.width}x${item.size.height}`)
    lines.push(`  overflow: ${item.overflow ? 'sí' : 'no'}`)
    for (const warning of item.warnings) lines.push(`  avís: ${warning}`)
  }

  if (failures.length > 0) {
    lines.push('', 'Errors:')
    for (const failure of failures) lines.push(`  ${failure}`)
  }

  const file = path.join(outDirectory, 'manifest.txt')
  await writeFile(file, `${lines.join('\n')}\n`)
  return file
}

async function stopChrome(chrome) {
  if (!chrome) return

  const exited = new Promise((resolve) => chrome.child.once('exit', resolve))

  if (chrome.child.exitCode === null) {
    chrome.child.kill('SIGTERM')
    await Promise.race([exited, delay(1500)])
  }

  if (chrome.child.exitCode === null) {
    chrome.child.kill('SIGKILL')
    await Promise.race([exited, delay(1000)])
  }

  try {
    await rm(chrome.profile, {
      recursive: true,
      force: true,
      maxRetries: 5,
      retryDelay: 100,
    })
  } catch (error) {
    console.warn(`Avís: no s’ha pogut esborrar el perfil temporal: ${error.message}`)
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (options.help) {
    console.log(HELP)
    return
  }

  if (!(await isDirectory(options.dir))) {
    fail(`No existeix el directori ${options.dir}. Executa npm run build abans de capturar.`, 1)
  }

  const distDirectory = path.resolve(options.dir)
  const outDirectory = path.resolve(options.out)
  const pages = await collectHtml(options.dir)
  if (pages.length === 0) fail(`No s’ha trobat cap HTML a ${options.dir}.`, 1)

  const relativePages = pages.map((page) =>
    path.relative(distDirectory, path.resolve(page)).split(path.sep).join('/'),
  )

  await cleanOutput(outDirectory)

  let server
  let chrome
  let cdp
  let target

  const captures = []
  const failures = []

  try {
    server = await startServer(distDirectory)
    chrome = await launchChrome()
    target = await createTarget(chrome.port)
    cdp = new Cdp(target.webSocketDebuggerUrl)
    await cdp.open()
    await cdp.send('Page.enable')
    await cdp.send('Runtime.enable')
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
    })

    for (const width of options.widths) {
      for (const relativePage of relativePages) {
        try {
          const result = await capture({
            cdp,
            port: server.port,
            relativePage,
            width,
            outDirectory,
          })
          captures.push(result)
          console.log(`✓ ${relativePage} · ${width} px`)
        } catch (error) {
          failures.push(`${relativePage} · ${width} px: ${error.message}`)
          console.error(`✖ ${relativePage} · ${width} px: ${error.message}`)
        }
      }
    }
  } catch (error) {
    failures.push(error.message || String(error))
    throw error
  } finally {
    let manifest = null
    try {
      manifest = await writeManifest(
        outDirectory,
        relativePages,
        options.widths,
        captures,
        failures,
      )
    } catch (error) {
      failures.push(error.message || String(error))
      console.error(`No s’ha pogut escriure el manifest: ${error.message}`)
    }

    cdp?.close()
    if (target) await closeTarget(chrome?.port, target.id)
    if (server) {
      server.server.closeAllConnections?.()
      await new Promise((resolve) => server.server.close(resolve))
    }
    await stopChrome(chrome)

    console.log(`\nCaptures: ${captures.length}/${pages.length * options.widths.length}`)
    if (manifest) console.log(`Manifest: ${displayPath(manifest)}`)
  }

  process.exitCode = failures.length > 0 ? 1 : 0
}

main().catch((error) => {
  console.error(error.message || error)
  process.exit(1)
})
