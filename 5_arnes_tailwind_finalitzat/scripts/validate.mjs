#!/usr/bin/env node
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { parseHTML } from 'linkedom'

const HELP = `Valida l'HTML generat a dist/ de manera determinista.

Ús:
  node scripts/validate.mjs [opcions]

Opcions:
  --dir <directori>  Directori a validar (per defecte: dist).
  --lang <codi>      Exigeix aquest idioma a l'atribut lang (p. ex. ca).
  --json             Retorna el resultat en JSON.
  -h, --help         Mostra aquesta ajuda.

Comprovacions:
  idioma, títol i descripció; ids duplicats; enllaços i àncores; recursos
  locals; alt d'imatges; etiquetes de formularis; noms accessibles; referències
  ARIA; jerarquia bàsica de títols; estils i gestors en línia; tabindex positiu.

No fa cap petició de xarxa i no revisa els recursos referenciats des del CSS.
El codi de sortida és 0 si tot passa, 1 si hi ha errors i 2 si l'ús és incorrecte.`

const ARIA_REFERENCES = [
  'aria-activedescendant',
  'aria-controls',
  'aria-describedby',
  'aria-details',
  'aria-errormessage',
  'aria-flowto',
  'aria-labelledby',
  'aria-owns',
]

function fail(message, code = 2) {
  console.error(message)
  process.exit(code)
}

function parseArgs(argv) {
  const options = { dir: 'dist', lang: null, json: false, help: false }

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]

    if (arg === '-h' || arg === '--help') {
      options.help = true
      continue
    }

    if (arg === '--json') {
      options.json = true
      continue
    }

    const match = arg.match(/^--(dir|lang)(?:=(.*))?$/)
    if (match) {
      let value = match[2]
      if (value === undefined) {
        index += 1
        value = argv[index]
      }
      if (!value || value.startsWith('--')) {
        fail(`Falta el valor de --${match[1]}.`)
      }
      options[match[1]] = value
      continue
    }

    fail(`Opció desconeguda: ${arg}. Fes servir --help.`)
  }

  return options
}

async function isFile(file) {
  try {
    return (await stat(file)).isFile()
  } catch {
    return false
  }
}

async function isDirectory(file) {
  try {
    return (await stat(file)).isDirectory()
  } catch {
    return false
  }
}

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)

async function collectHtml(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries.sort((a, b) => compare(a.name, b.name))) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await collectHtml(fullPath)))
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      files.push(fullPath)
    }
  }

  return files
}

const documents = new Map()

async function getDocument(file) {
  const key = path.resolve(file)
  if (!documents.has(key)) {
    const html = await readFile(key, 'utf8')
    const { document } = parseHTML(html)
    const byId = new Map()

    for (const element of document.querySelectorAll('[id]')) {
      const id = element.getAttribute('id')
      if (id) byId.set(id, element)
    }

    documents.set(key, { document, byId })
  }

  return documents.get(key)
}

const tidy = (value) => String(value ?? '').replace(/\s+/g, ' ').trim()

function decode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return null
  }
}

function describe(element) {
  const tag = element.tagName.toLowerCase()
  const id = element.getAttribute('id')
  const classes = tidy(element.getAttribute('class')).split(' ').filter(Boolean)
  return `${tag}${id ? `#${id}` : ''}${classes.length > 0 ? `.${classes[0]}` : ''}`
}

function textOfId(id, byId) {
  const element = byId.get(id)
  return element ? tidy(element.textContent) : ''
}

function accessibleName(element, byId) {
  const ariaLabel = tidy(element.getAttribute('aria-label'))
  if (ariaLabel) return ariaLabel

  const labelledBy = tidy(element.getAttribute('aria-labelledby'))
  if (labelledBy) {
    const name = tidy(
      labelledBy
        .split(/\s+/)
        .map((id) => textOfId(id, byId))
        .join(' '),
    )
    if (name) return name
  }

  const alt = tidy(element.getAttribute('alt'))
  if (alt) return alt

  const text = tidy(element.textContent)
  if (text) return text

  const image = element.querySelector('img[alt]')
  if (image) {
    const imageAlt = tidy(image.getAttribute('alt'))
    if (imageAlt) return imageAlt
  }

  return tidy(element.getAttribute('title'))
}

async function resolveFile(target) {
  if (await isFile(target)) return target

  if (await isDirectory(target)) {
    const index = path.join(target, 'index.html')
    if (await isFile(index)) return index
  }

  if (!path.extname(target)) {
    const html = `${target}.html`
    if (await isFile(html)) return html

    const index = path.join(target, 'index.html')
    if (await isFile(index)) return index
  }

  return null
}

async function checkUrl({
  raw,
  pageFile,
  distDirectory,
  kind,
  byId,
  report,
  selector,
}) {
  const value = tidy(raw)

  if (!value) {
    report(kind === 'link' ? 'empty-href' : 'empty-src', 'El destí és buit.', selector)
    return
  }

  if (/^javascript:/i.test(value)) {
    report('javascript-url', "No s'accepta javascript: com a destí.", selector)
    return
  }

  if (/^(mailto|tel|data|blob):/i.test(value)) return

  if (value.startsWith('//') || /^https?:\/\//i.test(value)) {
    if (kind === 'script' || kind === 'stylesheet') {
      report(
        'external-runtime-asset',
        'Els scripts i fulls d’estil han de ser locals.',
        selector,
      )
    }
    return
  }

  const hashIndex = value.indexOf('#')
  const hash = hashIndex >= 0 ? value.slice(hashIndex + 1) : ''
  const withoutHash = hashIndex >= 0 ? value.slice(0, hashIndex) : value
  const queryIndex = withoutHash.indexOf('?')
  const pathname = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash
  const decodedPath = decode(pathname)

  if (decodedPath === null) {
    report('invalid-url', 'El destí no és una URL vàlida.', selector)
    return
  }

  if (!decodedPath) {
    if (kind !== 'link') {
      report('invalid-asset', 'El recurs no té cap ruta vàlida.', selector)
      return
    }

    if (!hash) {
      if (queryIndex < 0) {
        report('broken-anchor', 'L’enllaç no apunta a cap destí.', selector)
      }
      return
    }

    const id = decode(hash)
    if (id === null || !byId.has(id)) {
      report('broken-anchor', `L’àncora #${hash} no existeix en aquesta pàgina.`, selector)
    }
    return
  }

  const base = decodedPath.startsWith('/') ? distDirectory : path.dirname(pageFile)
  const target = path.resolve(base, decodedPath.replace(/^\/+/, ''))
  const relative = path.relative(distDirectory, target)

  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    report('path-outside-dist', 'El destí surt del directori dist.', selector)
    return
  }

  const resolved = await resolveFile(target)

  if (!resolved) {
    report(
      kind === 'link' ? 'broken-link' : 'missing-asset',
      `No existeix el destí ${path.relative(distDirectory, target)}.`,
      selector,
    )
    return
  }

  if (kind === 'link' && hash && resolved.toLowerCase().endsWith('.html')) {
    const targetDocument = await getDocument(resolved)
    const id = decode(hash)
    if (id === null || !targetDocument.byId.has(id)) {
      report('broken-anchor', `L’àncora #${hash} no existeix a ${path.basename(resolved)}.`, selector)
    }
  }
}

function srcsetUrls(value) {
  return tidy(value)
    .split(',')
    .map((candidate) => candidate.trim().split(/\s+/)[0])
    .filter(Boolean)
}

async function checkPage(file, distDirectory, options, errors) {
  const { document, byId } = await getDocument(file)
  const relativePage = path.relative(distDirectory, file).split(path.sep).join('/')
  const report = (code, message, selector = '') =>
    errors.push({ page: relativePage, code, message, selector })

  const lang = tidy(document.documentElement?.getAttribute('lang'))
  if (!lang) {
    report('lang-missing', 'Falta l’atribut lang a l’element html.')
  } else if (options.lang && lang !== options.lang && !lang.startsWith(`${options.lang}-`)) {
    report('lang-mismatch', `S’esperava lang="${options.lang}" i s’ha trobat "${lang}".`)
  }

  if (!tidy(document.querySelector('title')?.textContent)) {
    report('title-missing', 'Falta un títol no buit.')
  }

  const description = document.querySelector('meta[name="description"]')
  if (!description || !tidy(description.getAttribute('content'))) {
    report('meta-description-missing', 'Falta una meta descripció no buida.')
  }

  const idCounts = new Map()
  for (const element of document.querySelectorAll('[id]')) {
    const id = element.getAttribute('id')
    if (!id) {
      report('empty-id', 'Hi ha un id buit.', describe(element))
      continue
    }
    if (/\s/.test(id)) {
      report('id-with-space', `L’id "${id}" conté espais.`, describe(element))
    }
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
  }

  for (const [id, count] of idCounts) {
    if (count > 1) {
      report('duplicate-id', `L’id "${id}" es repeteix ${count} vegades.`, `#${id}`)
    }
  }

  const h1s = document.querySelectorAll('h1')
  if (h1s.length > 1) {
    report('multiple-h1', `Hi ha ${h1s.length} elements h1; només se n’espera un.`)
  }

  for (const heading of document.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
    if (!accessibleName(heading, byId)) {
      report('empty-heading', 'Hi ha un títol sense text ni nom accessible.', describe(heading))
    }
  }

  for (const element of document.querySelectorAll('*')) {
    for (const attribute of element.getAttributeNames()) {
      if (/^on/i.test(attribute)) {
        report('inline-handler', `L’atribut ${attribute} és un gestor en línia.`, describe(element))
      }
    }

    const tabindex = element.getAttribute('tabindex')
    if (tabindex !== null && Number.isInteger(Number(tabindex)) && Number(tabindex) > 0) {
      report('positive-tabindex', 'El tabindex positiu trenca l’ordre natural.', describe(element))
    }

    for (const attribute of ARIA_REFERENCES) {
      if (!element.hasAttribute(attribute)) continue

      const value = tidy(element.getAttribute(attribute))
      if (!value) {
        report('empty-aria-ref', `${attribute} no pot ser buit.`, describe(element))
        continue
      }

      for (const id of value.split(/\s+/)) {
        if (!byId.has(id)) {
          report(
            'aria-ref-missing',
            `${attribute} apunta a l’id "${id}", que no existeix.`,
            describe(element),
          )
        }
      }
    }
  }

  for (const element of document.querySelectorAll('[style]')) {
    report('inline-style', 'Hi ha un estil en línia.', describe(element))
  }

  for (const style of document.querySelectorAll('style')) {
    if (tidy(style.textContent)) {
      report('inline-style-block', 'Hi ha un bloc style en línia.', 'style')
    }
  }

  for (const link of document.querySelectorAll('a[href], area[href]')) {
    const selector = describe(link)
    const href = link.getAttribute('href')

    if (!accessibleName(link, byId)) {
      report('empty-link-name', 'L’enllaç no té text ni nom accessible.', selector)
    }

    if (tidy(link.getAttribute('target')).toLowerCase() === '_blank') {
      const rel = tidy(link.getAttribute('rel')).toLowerCase().split(/\s+/)
      if (!rel.includes('noopener') && !rel.includes('noreferrer')) {
        report('target-blank-rel', 'Un enllaç _blank ha de portar rel="noopener".', selector)
      }
    }

    await checkUrl({
      raw: href,
      pageFile: file,
      distDirectory,
      kind: 'link',
      byId,
      report,
      selector,
    })
  }

  const labelsFor = new Map()

  for (const label of document.querySelectorAll('label[for]')) {
    const target = tidy(label.getAttribute('for'))
    if (!target) {
      report('label-target-missing', 'Un label té l’atribut for buit.', describe(label))
    } else if (!byId.has(target)) {
      report(
        'label-target-missing',
        `El label apunta a l’id "${target}", que no existeix.`,
        describe(label),
      )
    } else {
      labelsFor.set(target, label)
    }
  }

  const hasLabel = (control) => {
    if (tidy(control.getAttribute('aria-label'))) return true

    const labelledBy = tidy(control.getAttribute('aria-labelledby'))
    if (
      labelledBy &&
      labelledBy.split(/\s+/).some((id) => textOfId(id, byId))
    ) {
      return true
    }

    if (control.closest('label')) return true

    const id = control.getAttribute('id')
    return Boolean(id && labelsFor.has(id))
  }

  for (const control of document.querySelectorAll('input, select, textarea')) {
    const type = (control.getAttribute('type') || 'text').toLowerCase()
    if (type === 'hidden') continue

    if (['submit', 'button', 'reset', 'image'].includes(type)) {
      const name = accessibleName(control, byId) || tidy(control.getAttribute('value'))
      if (!name) {
        report(
          'control-name-missing',
          'El control no té text ni nom accessible.',
          describe(control),
        )
      }
      continue
    }

    if (!hasLabel(control)) {
      report('label-missing', 'El camp no té cap label associat.', describe(control))
    }
  }

  for (const img of document.querySelectorAll('img')) {
    if (!img.hasAttribute('alt')) {
      report('image-alt-missing', 'La imatge no té atribut alt.', describe(img))
    }
  }

  for (const area of document.querySelectorAll('area[href]')) {
    if (!area.hasAttribute('alt')) {
      report('image-alt-missing', 'L’àrea d’imatge no té atribut alt.', describe(area))
    }
  }

  for (const input of document.querySelectorAll('input')) {
    if (
      (input.getAttribute('type') || '').toLowerCase() === 'image' &&
      !input.hasAttribute('alt')
    ) {
      report('image-alt-missing', 'El botó d’imatge no té atribut alt.', describe(input))
    }
  }

  if (document.querySelectorAll('button').length > 0) {
    for (const button of document.querySelectorAll('button')) {
      if (!accessibleName(button, byId)) {
        report('empty-button-name', 'El botó no té text ni nom accessible.', describe(button))
      }
    }
  }

  for (const frame of document.querySelectorAll('iframe')) {
    if (!tidy(frame.getAttribute('title'))) {
      report('iframe-title-missing', 'L’iframe no té títol.', describe(frame))
    }
  }

  const assets = [
    ['img[src]', 'src', 'image'],
    ['script[src]', 'src', 'script'],
    ['link[href]', 'href', 'asset'],
    ['source[src]', 'src', 'asset'],
    ['video[src]', 'src', 'asset'],
    ['audio[src]', 'src', 'asset'],
    ['track[src]', 'src', 'asset'],
    ['iframe[src]', 'src', 'asset'],
    ['object[data]', 'data', 'asset'],
    ['embed[src]', 'src', 'asset'],
    ['input[type="image"][src]', 'src', 'image'],
  ]

  for (const [selector, attribute, kind] of assets) {
    for (const element of document.querySelectorAll(selector)) {
      let effectiveKind = kind
      if (element.tagName.toLowerCase() === 'link') {
        const rel = tidy(element.getAttribute('rel')).toLowerCase().split(/\s+/)
        if (rel.includes('stylesheet')) effectiveKind = 'stylesheet'
      }

      await checkUrl({
        raw: element.getAttribute(attribute),
        pageFile: file,
        distDirectory,
        kind: effectiveKind,
        byId,
        report,
        selector: describe(element),
      })
    }
  }

  for (const element of document.querySelectorAll('img[srcset], source[srcset]')) {
    for (const url of srcsetUrls(element.getAttribute('srcset'))) {
      await checkUrl({
        raw: url,
        pageFile: file,
        distDirectory,
        kind: 'image',
        byId,
        report,
        selector: describe(element),
      })
    }
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2))

  if (options.help) {
    console.log(HELP)
    return
  }

  if (!(await isDirectory(options.dir))) {
    fail(`No existeix el directori ${options.dir}. Executa npm run build abans de validar.`, 1)
  }

  const pages = await collectHtml(options.dir)
  if (pages.length === 0) {
    fail(`No s’ha trobat cap fitxer HTML a ${options.dir}.`, 1)
  }

  const distDirectory = path.resolve(options.dir)
  const absolutePages = pages.map((page) => path.resolve(page))
  const errors = []

  for (const page of absolutePages) {
    await checkPage(page, distDirectory, options, errors)
  }

  errors.sort(
    (a, b) =>
      compare(a.page, b.page) ||
      compare(a.code, b.code) ||
      compare(a.message, b.message),
  )

  const ok = errors.length === 0

  if (options.json) {
    console.log(
      JSON.stringify(
        {
          ok,
          directory: options.dir,
          pages: pages.length,
          errors,
        },
        null,
        2,
      ),
    )
  } else if (ok) {
    console.log(`Validació correcta: ${pages.length} pàgines, 0 errors.`)
  } else {
    console.log(`Validació de ${options.dir}: ${pages.length} pàgines`)
    for (const error of errors) {
      const selector = error.selector ? ` (${error.selector})` : ''
      console.log(`ERROR ${error.page} [${error.code}] ${error.message}${selector}`)
    }
    console.log(`\n${errors.length} error(s).`)
  }

  process.exitCode = ok ? 0 : 1
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
