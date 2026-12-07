// Menú mòbil i estat visual de la capçalera en desplaçar-se.
const header = document.querySelector('[data-header]')
const toggle = document.querySelector('[data-menu-toggle]')
const panel = document.querySelector('[data-menu-panel]')
const links = document.querySelectorAll('[data-menu-link]')
const desktop = window.matchMedia('(min-width: 1024px)')

function isOpen() {
  return toggle?.getAttribute('aria-expanded') === 'true'
}

function setOpen(open, { focusToggle = false } = {}) {
  if (!toggle || !panel) return

  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Tanca el menú' : 'Obre el menú')
  panel.hidden = !open

  if (!open && focusToggle) toggle.focus()
}

if (toggle && panel) {
  setOpen(false)

  toggle.addEventListener('click', () => {
    setOpen(!isOpen())
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false, { focusToggle: true })
    }
  })

  document.addEventListener('click', (event) => {
    if (!isOpen()) return
    if (header && event.target instanceof Node && header.contains(event.target)) return
    setOpen(false)
  })

  for (const link of links) {
    link.addEventListener('click', () => {
      if (isOpen()) setOpen(false)
    })
  }

  const closeOnDesktop = (event) => {
    if (event.matches && isOpen()) setOpen(false)
  }

  if (typeof desktop.addEventListener === 'function') {
    desktop.addEventListener('change', closeOnDesktop)
  } else {
    desktop.addListener(closeOnDesktop)
  }
}

if (header) {
  const syncHeader = () => {
    if (window.scrollY > 8) {
      header.setAttribute('data-scrolled', 'true')
    } else {
      header.removeAttribute('data-scrolled')
    }
  }

  syncHeader()
  window.addEventListener('scroll', syncHeader, { passive: true })
}
