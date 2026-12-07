#!/usr/bin/env node
// Check genèric de dist/: estructura, enllaços, imatges, formularis, accessibilitat
// bàsica i recursos. Sense dependències, sense xarxa i sense llegir imatges.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const HARNESS = path.resolve(ROOT, '..')
const DIST = path.join(ROOT, 'dist')
const PAGES = ['index.html', 'legal/avis-legal.html', 'legal/privacitat.html']
const LEGAL_PATHS = new Set([
  path.join(DIST, 'legal/avis-legal.html'),
  path.join(DIST, 'legal/privacitat.html'),
])
const PROGRES = path.join(HARNESS, 'PROGRES.md')
const FASES = path.join(HARNESS, 'FASES.md')
const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
])

const errors = []
const seen = new Set()
const pageCache = new Map()

const relative = (file) => path.relative(HARNESS, file)

function addError(file, line, rule, detail) {
  const key = `${file}:${line}:${rule}:${detail}`
  if (seen.has(key)) return
  seen.add(key)
  errors.push({ file, line, rule, detail })
}

function lineAt(text, index) {
  let line = 1
  for (let i = 0; i < index && i < text.length; i += 1) {
    if (text[i] === '\n') line += 1
  }
  return line
}

function fail(file, html, index, rule, detail) {
  const raw = html.slice(index, index + 160)
  const tag = raw.match(/^<[^>]*>/)?.[0]
  const snippet = tag ? ` [${tag.replace(/\s+/g, ' ').trim().slice(0, 120)}]` : ''
  addError(file, lineAt(html, index), rule, `${detail}${snippet}`)
}

function maskNonMarkup(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, (m) => ' '.repeat(m.length))
    .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (_, open, body, close) =>
      open + ' '.repeat(body.length) + close)
    .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (_, open, body, close) =>
      open + ' '.repeat(body.length) + close)
}

function parseTags(html) {
  const tags = []
  const tagRe = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s"'=<>`/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/g
  let match
  while ((match = tagRe.exec(html))) {
    const [raw, closingSlash, rawName, attrText] = match
    const attrs = {}
    const closing = Boolean(closingSlash)
    if (!closing) {
      const attrRe = /([^\s"'=<>`/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
      let attr
      while ((attr = attrRe.exec(attrText))) {
        attrs[attr[1].toLowerCase()] = attr[2] ?? attr[3] ?? attr[4] ?? ''
      }
    }
    tags.push({
      name: rawName.toLowerCase(),
      attrs,
      raw,
      start: match.index,
      end: tagRe.lastIndex,
      closing,
      selfClosing: !closing && /\/\s*>$/.test(raw),
    })
  }
  return tags
}

function elementRange(html, tags, openIndex) {
  const open = tags[openIndex]
  if (open.closing || open.selfClosing || VOID.has(open.name)) {
    return { start: open.end, end: open.end }
  }
  let depth = 1
  for (let i = openIndex + 1; i < tags.length; i += 1) {
    const tag = tags[i]
    if (tag.name !== open.name) continue
    if (tag.closing) {
      depth -= 1
      if (depth === 0) return { start: open.end, end: tag.start }
    } else if (!tag.selfClosing && !VOID.has(tag.name)) {
      depth += 1
    }
  }
  return { start: open.end, end: open.end }
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
}

function stripTags(value) {
  return value.replace(/<[^>]*>/g, ' ')
}

function textOfRange(html, tags, index) {
  const { start, end } = elementRange(html, tags, index)
  return decodeEntities(stripTags(html.slice(start, end))).trim()
}

function textForId(html, tags, id) {
  const index = tags.findIndex((tag) => !tag.closing && tag.attrs.id === id)
  return index >= 0 ? textOfRange(html, tags, index) : ''
}

function hasLabelFor(html, tags, id) {
  return tags.some((tag, index) =>
    !tag.closing &&
    tag.name === 'label' &&
    tag.attrs.for === id &&
    textOfRange(html, tags, index).length > 0)
}

function isWrappedInLabel(html, tags, fieldIndex) {
  const field = tags[fieldIndex]
  return tags.some((tag, index) => {
    if (tag.closing || tag.name !== 'label') return false
    const { start, end } = elementRange(html, tags, index)
    return field.start > start && field.end <= end && textOfRange(html, tags, index).length > 0
  })
}

function hasAccessibleName(html, tags, index) {
  const tag = tags[index]
  if ((tag.attrs['aria-label'] ?? '').trim()) return true
  const labelledby = (tag.attrs['aria-labelledby'] ?? '').split(/\s+/).filter(Boolean)
  if (labelledby.length && labelledby.every((id) => textForId(html, tags, id).length > 0)) {
    return true
  }
  const { start, end } = elementRange(html, tags, index)
  const inner = html.slice(start, end)
  const innerTags = parseTags(inner)
  if (innerTags.some((innerTag) =>
    !innerTag.closing &&
    innerTag.name === 'img' &&
    (innerTag.attrs.alt ?? '').trim().length > 0)) {
    return true
  }
  if (innerTags.some((innerTag) =>
    !innerTag.closing &&
    (innerTag.attrs['aria-label'] ?? '').trim().length > 0)) {
    return true
  }
  return decodeEntities(stripTags(inner)).trim().length > 0
}

function isPlacehold(url) {
  try {
    const parsed = new URL(url, 'https://example.invalid')
    return parsed.hostname === 'placehold.co' || parsed.hostname === 'www.placehold.co'
  } catch {
    return false
  }
}

function resolveReference(pageFile, rawValue) {
  const value = String(rawValue).trim()
  if (!value) return { kind: 'empty' }
  if (/^javascript:/i.test(value)) return { kind: 'javascript' }
  if (/^(mailto:|tel:|sms:)/i.test(value)) return { kind: 'skip' }
  if (/^data:/i.test(value)) return { kind: 'skip' }
  if (/^(https?:)?\/\//i.test(value)) return { kind: 'external', url: value }

  const hashIndex = value.indexOf('#')
  const anchor = hashIndex >= 0 ? value.slice(hashIndex + 1) : ''
  let pathname = hashIndex >= 0 ? value.slice(0, hashIndex) : value
  const queryIndex = pathname.indexOf('?')
  if (queryIndex >= 0) pathname = pathname.slice(0, queryIndex)

  const rootRelative = pathname.startsWith('/')
  if (rootRelative) pathname = pathname.slice(1)

  if (!pathname) {
    if (rootRelative) {
      return { kind: 'file', target: path.join(DIST, 'index.html'), anchor }
    }
    return { kind: 'anchor', file: pageFile, anchor }
  }

  let target = rootRelative
    ? path.join(DIST, pathname)
    : path.resolve(path.dirname(pageFile), pathname)

  if (existsSync(target) && statSync(target).isDirectory()) {
    target = path.join(target, 'index.html')
  } else if (pathname.endsWith('/')) {
    target = path.join(target, 'index.html')
  }

  return { kind: 'file', target, anchor }
}

function loadPage(file) {
  if (pageCache.has(file)) return pageCache.get(file)
  if (!existsSync(file)) return null
  const html = maskNonMarkup(readFileSync(file, 'utf8'))
  const tags = parseTags(html)
  const ids = new Set()
  for (const tag of tags) {
    if (!tag.closing && (tag.attrs.id ?? '').length > 0) ids.add(tag.attrs.id)
  }
  const page = { file, label: relative(file), html, tags, ids }
  pageCache.set(file, page)
  return page
}

function checkResourceValue(page, tag, label, value, kind) {
  const ref = resolveReference(page.file, value)
  if (ref.kind === 'empty' || ref.kind === 'empty-anchor') {
    fail(page.label, page.html, tag.start, 'recurs', `${label} buit`)
    return
  }
  if (ref.kind === 'javascript') {
    fail(page.label, page.html, tag.start, 'recurs', 'javascript: no permès')
    return
  }
  if (ref.kind === 'skip') return
  if (ref.kind === 'external') {
    if (kind === 'imatge' && isPlacehold(ref.url)) return
    fail(page.label, page.html, tag.start, 'recurs', `recurs extern no permès: ${ref.url}`)
    return
  }
  if (ref.kind === 'anchor') {
    fail(page.label, page.html, tag.start, 'recurs', `${label} només és una àncora`)
    return
  }
  if (!existsSync(ref.target)) {
    fail(page.label, page.html, tag.start, 'recurs', `fitxer no existeix: ${relative(ref.target)}`)
  }
}

function checkResource(page, tag, attr, kind) {
  checkResourceValue(page, tag, attr, tag.attrs[attr], kind)
}

function checkHref(page, tag) {
  const ref = resolveReference(page.file, tag.attrs.href)
  if (ref.kind === 'empty' || ref.kind === 'empty-anchor') {
    fail(page.label, page.html, tag.start, 'enllaç', 'href buit o #')
    return
  }
  if (ref.kind === 'javascript') {
    fail(page.label, page.html, tag.start, 'enllaç', 'javascript: no permès')
    return
  }
  if (ref.kind === 'skip' || ref.kind === 'external') return
  if (ref.kind === 'anchor') {
    if (!ref.anchor) {
      fail(page.label, page.html, tag.start, 'enllaç', 'àncora buida')
      return
    }
    if (!page.ids.has(ref.anchor)) {
      fail(page.label, page.html, tag.start, 'enllaç', `àncora #${ref.anchor} sense destinació`)
    }
    return
  }
  if (!existsSync(ref.target)) {
    fail(page.label, page.html, tag.start, 'enllaç', `destí no existeix: ${relative(ref.target)}`)
    return
  }
  if (ref.anchor) {
    if (!ref.target.toLowerCase().endsWith('.html')) {
      fail(page.label, page.html, tag.start, 'enllaç', `àncora en un recurs no HTML: ${relative(ref.target)}`)
      return
    }
    const targetPage = loadPage(ref.target)
    if (!targetPage || !targetPage.ids.has(ref.anchor)) {
      fail(page.label, page.html, tag.start, 'enllaç', `àncora #${ref.anchor} sense destinació a ${relative(ref.target)}`)
    }
  }
}

function checkPage(file) {
  const page = loadPage(file)
  if (!page) {
    addError(relative(file), 1, 'pàgina', `no existeix a ${relative(DIST)}/`)
    return
  }
  const { html, tags } = page

  const htmlIndex = tags.findIndex((tag) => !tag.closing && tag.name === 'html')
  if (htmlIndex < 0) {
    addError(page.label, 1, 'html', 'falta l\'element html')
  } else if (!(tags[htmlIndex].attrs.lang ?? '').trim()) {
    fail(page.label, html, tags[htmlIndex].start, 'html', 'falta lang')
  }

  const metas = tags.filter((tag) => !tag.closing && tag.name === 'meta')
  if (!metas.some((tag) => (tag.attrs.charset ?? '').trim())) {
    addError(page.label, 1, 'meta', 'falta charset')
  }
  const viewport = metas.find((tag) => (tag.attrs.name ?? '').toLowerCase() === 'viewport')
  if (!viewport) {
    addError(page.label, 1, 'meta', 'falta viewport')
  } else if (!(viewport.attrs.content ?? '').toLowerCase().includes('width=device-width')) {
    fail(page.label, html, viewport.start, 'meta', 'viewport sense width=device-width')
  }

  const titleIndex = tags.findIndex((tag) => !tag.closing && tag.name === 'title')
  if (titleIndex < 0) {
    addError(page.label, 1, 'title', 'falta title')
  } else if (!textOfRange(html, tags, titleIndex)) {
    fail(page.label, html, tags[titleIndex].start, 'title', 'title buit')
  }

  const ids = new Map()
  for (const tag of tags) {
    if (tag.closing || !('id' in tag.attrs)) continue
    const id = tag.attrs.id
    if (!id) {
      fail(page.label, html, tag.start, 'id', 'id buit')
      continue
    }
    if (ids.has(id)) {
      fail(page.label, html, tag.start, 'id', `id duplicat «${id}»`)
    } else {
      ids.set(id, tag)
    }
  }

  for (const tag of tags) {
    if (tag.closing) continue
    for (const attr of ['aria-labelledby', 'aria-controls']) {
      const value = tag.attrs[attr]
      if (!value) continue
      for (const id of value.split(/\s+/).filter(Boolean)) {
        if (!page.ids.has(id)) {
          fail(page.label, html, tag.start, 'aria', `${attr} apunta a «${id}» inexistent`)
        }
      }
    }
  }

  const headings = tags.filter((tag) => !tag.closing && /^h[1-6]$/.test(tag.name))
  const h1s = headings.filter((tag) => tag.name === 'h1')
  for (const heading of h1s.slice(1)) {
    fail(page.label, html, heading.start, 'h1', 'més d\'un h1')
  }
  // Mentre la pàgina és un shell buit es permet no tenir h1; amb contingut, és obligatori.
  const mainIndex = tags.findIndex((tag) => !tag.closing && tag.name === 'main')
  const mainText = mainIndex >= 0 ? textOfRange(html, tags, mainIndex) : ''
  if (h1s.length === 0 && mainText.length > 0) {
    addError(page.label, 1, 'h1', 'falta h1 en una pàgina amb contingut')
  }
  let previousLevel = 0
  for (const heading of headings) {
    const level = Number(heading.name[1])
    if (previousLevel === 0 && level > 1) {
      fail(page.label, html, heading.start, 'headings', `el primer heading és h${level}`)
    } else if (previousLevel > 0 && level > previousLevel + 1) {
      fail(page.label, html, heading.start, 'headings', `salt de h${previousLevel} a h${level}`)
    }
    previousLevel = level
  }

  for (const tag of tags) {
    if (tag.closing || tag.name !== 'img') continue
    if (!('alt' in tag.attrs)) {
      fail(page.label, html, tag.start, 'img', 'falta alt')
    } else if (!tag.attrs.alt.trim() && tag.attrs.role !== 'presentation' && tag.attrs['aria-hidden'] !== 'true') {
      fail(page.label, html, tag.start, 'img', 'alt buit sense decoratiu')
    }
    if (!(tag.attrs.src ?? '').trim()) {
      fail(page.label, html, tag.start, 'img', 'falta src')
    } else {
      checkResource(page, tag, 'src', 'imatge')
    }
    if (tag.attrs.srcset) {
      for (const candidate of tag.attrs.srcset.split(',')) {
        const candidateUrl = candidate.trim().split(/\s+/)[0]
        if (candidateUrl) checkResourceValue(page, tag, 'srcset', candidateUrl, 'imatge')
      }
    }
  }

  for (let index = 0; index < tags.length; index += 1) {
    const tag = tags[index]
    if (tag.closing) continue

    if (tag.name === 'input' || tag.name === 'select' || tag.name === 'textarea') {
      const type = (tag.attrs.type ?? '').toLowerCase()
      if (tag.name === 'input' && ['hidden', 'submit', 'button', 'reset'].includes(type)) {
        if (['submit', 'button', 'reset'].includes(type) && !(tag.attrs.value ?? '').trim()) {
          fail(page.label, html, tag.start, 'form', `input ${type} sense value`)
        }
        continue
      }
      if (tag.name === 'input' && type === 'image') {
        if (!(tag.attrs.alt ?? '').trim()) {
          fail(page.label, html, tag.start, 'form', 'input image sense alt')
        }
        continue
      }
      const id = tag.attrs.id ?? ''
      const ariaLabel = (tag.attrs['aria-label'] ?? '').trim()
      const labelledby = (tag.attrs['aria-labelledby'] ?? '').split(/\s+/).filter(Boolean)
      const labelledbyOk = labelledby.length > 0 &&
        labelledby.every((ref) => textForId(html, tags, ref).length > 0)
      const forLabel = id ? hasLabelFor(html, tags, id) : false
      const wrapped = isWrappedInLabel(html, tags, index)
      if (!ariaLabel && !labelledbyOk && !forLabel && !wrapped) {
        fail(page.label, html, tag.start, 'form', 'camp sense etiqueta')
      }
    }

    if (tag.name === 'label') {
      const forId = tag.attrs.for
      if (forId && !page.ids.has(forId)) {
        fail(page.label, html, tag.start, 'label', `label for=«${forId}» sense camp`)
      }
      if (!textOfRange(html, tags, index)) {
        fail(page.label, html, tag.start, 'label', 'label buit')
      }
    }

    if (tag.name === 'a' && 'href' in tag.attrs) {
      if (!hasAccessibleName(html, tags, index)) {
        fail(page.label, html, tag.start, 'a11y', 'enllaç sense text accessible')
      }
      checkHref(page, tag)
    }

    if (tag.name === 'button' && !hasAccessibleName(html, tags, index)) {
      fail(page.label, html, tag.start, 'a11y', 'botó sense text accessible')
    }

    if (tag.name === 'link' && 'href' in tag.attrs) {
      checkResource(page, tag, 'href', 'recurs')
    }
    if (tag.name === 'script' && 'src' in tag.attrs) {
      checkResource(page, tag, 'src', 'recurs')
    }
    if (['source', 'video', 'audio', 'iframe', 'embed', 'track'].includes(tag.name) && 'src' in tag.attrs) {
      checkResource(page, tag, 'src', 'recurs')
    }
    if (tag.name === 'object' && 'data' in tag.attrs) {
      checkResource(page, tag, 'data', 'recurs')
    }
  }

  const footerIndex = tags.findIndex((tag) => !tag.closing && tag.name === 'footer')
  if (footerIndex < 0) {
    addError(page.label, 1, 'footer', 'falta footer')
  } else {
    const footerRange = elementRange(html, tags, footerIndex)
    const found = new Set()
    for (const tag of tags) {
      if (tag.closing || tag.name !== 'a' || !('href' in tag.attrs)) continue
      if (tag.start < footerRange.start || tag.end > footerRange.end) continue
      const ref = resolveReference(page.file, tag.attrs.href)
      if (ref.kind === 'file') found.add(path.normalize(ref.target))
    }
    for (const legalPath of LEGAL_PATHS) {
      if (!found.has(path.normalize(legalPath))) {
        addError(page.label, 1, 'footer', `falta enllaç a ${path.basename(legalPath)}`)
      }
    }
  }

  const forms = tags.filter((tag) => !tag.closing && tag.name === 'form')
  const formIndex = forms.findIndex((tag) => tag.attrs.id === 'form-demo')
  if (forms.length > 0 && formIndex < 0) {
    addError(page.label, 1, 'contacte', 'el formulari no té id form-demo')
  }
  if (formIndex >= 0) {
    const sectionIndex = tags.findIndex((tag) =>
      !tag.closing && tag.name === 'section' && tag.attrs.id === 'contacte')
    if (sectionIndex < 0) {
      addError(page.label, 1, 'contacte', 'formulari sense section#contacte')
    } else {
      const sectionRange = elementRange(html, tags, sectionIndex)
      const privacyPath = path.normalize(path.join(DIST, 'legal/privacitat.html'))
      const hasPrivacyLink = tags.some((tag) => {
        if (tag.closing || tag.name !== 'a' || !('href' in tag.attrs)) return false
        if (tag.start < sectionRange.start || tag.end > sectionRange.end) return false
        const ref = resolveReference(page.file, tag.attrs.href)
        return ref.kind === 'file' && path.normalize(ref.target) === privacyPath
      })
      if (!hasPrivacyLink) {
        addError(page.label, 1, 'contacte', 'falta enllaç a privacitat a la nota del formulari')
      }
    }
  }
}

function walk(dir) {
  const files = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walk(file))
    else files.push(file)
  }
  return files
}

function checkCssUrl(file, css, url, index) {
  if (!url || url.startsWith('data:') || url.startsWith('#')) return
  if (/^(https?:)?\/\//i.test(url)) {
    if (!isPlacehold(url)) {
      addError(relative(file), lineAt(css, index), 'css', `recurs extern no permès: ${url}`)
    }
    return
  }
  const pathname = url.split('#')[0].split('?')[0]
  const target = pathname.startsWith('/')
    ? path.join(DIST, pathname.slice(1))
    : path.resolve(path.dirname(file), pathname)
  if (!existsSync(target)) {
    addError(relative(file), lineAt(css, index), 'css', `actiu no existeix: ${relative(target)}`)
  }
}

function checkCss() {
  const assets = path.join(DIST, 'assets')
  if (!existsSync(assets)) return
  for (const file of walk(assets)) {
    if (!file.toLowerCase().endsWith('.css')) continue
    let raw
    try {
      raw = readFileSync(file, 'utf8')
    } catch (error) {
      addError(relative(file), 1, 'css', error.message)
      continue
    }
    const css = raw.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length))
    const urlRe = /url\(\s*(['"]?)(.*?)\1\s*\)/g
    let match
    while ((match = urlRe.exec(css))) {
      checkCssUrl(file, css, match[2].trim(), match.index)
    }
    const importRe = /@import\s+(?:url\(\s*)?(['"])(.*?)\1/g
    while ((match = importRe.exec(css))) {
      checkCssUrl(file, css, match[2].trim(), match.index)
    }
  }
}

function checkProgress() {
  const label = relative(PROGRES)
  if (!existsSync(PROGRES)) {
    addError(label, 1, 'progrés', 'falta PROGRES.md')
    return
  }

  const lines = readFileSync(PROGRES, 'utf8').split('\n')
  const states = new Set(['pendent', 'en curs', 'per validar', 'feta', 'bloquejada'])
  const seenPhases = new Set()
  const rows = []

  lines.forEach((line, index) => {
    const row = line.trim()
    if (!row.startsWith('|')) return
    if (/^\|\s*Fase\s*\|/i.test(row)) return
    if (/^\|\s*:?-{3,}/.test(row)) return

    const match = row.match(/^\|\s*(\d+)(?:\s*·[^|]*)?\|\s*([^|]*?)\s*\|/)
    if (!match) {
      addError(label, index + 1, 'progrés', 'fila de fase no parsejable')
      return
    }

    const phase = Number(match[1])
    const state = match[2].trim()
    if (!states.has(state)) {
      addError(label, index + 1, 'progrés', `estat no permès «${state || '(buit)'}»`)
    }
    if (seenPhases.has(phase)) {
      addError(label, index + 1, 'progrés', `fase ${phase} duplicada`)
    }
    seenPhases.add(phase)
    rows.push(phase)
  })

  const expected = []
  if (existsSync(FASES)) {
    const phases = readFileSync(FASES, 'utf8')
    const phaseRe = /^## Fase (\d+)/gm
    let match
    while ((match = phaseRe.exec(phases))) expected.push(Number(match[1]))
  }
  if (expected.length === 0) {
    addError(label, 1, 'progrés', 'no s\'han pogut llegir les fases de FASES.md')
    return
  }

  for (const phase of expected) {
    if (!seenPhases.has(phase)) {
      addError(label, 1, 'progrés', `falta la fase ${phase}`)
    }
  }
  for (const phase of rows) {
    if (!expected.includes(phase)) {
      addError(label, 1, 'progrés', `la fase ${phase} no existeix a FASES.md`)
    }
  }
  if (rows.length === expected.length && rows.some((phase, index) => phase !== expected[index])) {
    addError(label, 1, 'progrés', 'les fases no estan en l\'ordre de FASES.md')
  }
}

function main() {
  if (!existsSync(DIST)) {
    console.error(`ERROR ${relative(DIST)} · execució · no existeix; executa npm run build`)
    process.exit(2)
  }

  for (const page of PAGES) {
    checkPage(path.join(DIST, page))
  }
  checkCss()
  checkProgress()

  errors.sort((a, b) =>
    a.file.localeCompare(b.file) ||
    a.line - b.line ||
    a.rule.localeCompare(b.rule) ||
    a.detail.localeCompare(b.detail))

  if (errors.length === 0) {
    console.log(`CHECK OK (${PAGES.length} pàgines, PROGRES.md vàlid)`)
    return
  }

  for (const error of errors) {
    console.log(`ERROR ${error.file}:${error.line} · ${error.rule} · ${error.detail}`)
  }
  process.exit(1)
}

try {
  main()
} catch (error) {
  console.error(`ERROR dist · execució · ${error.message}`)
  process.exit(2)
}
