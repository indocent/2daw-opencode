// Validació del formulari de contacte. Només demostració: no fa cap petició ni desa dades.
const form = document.querySelector('#form-demo')

if (form) {
  const status = form.querySelector('#form-estat')
  const fields = Array.from(form.querySelectorAll('[data-camp]'))
  const MIN_NOM = 2
  const MIN_MISSATGE = 10

  const validators = {
    nom: (value) => value.length >= MIN_NOM,
    correu: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    missatge: (value) => value.length >= MIN_MISSATGE,
  }

  const messages = {
    nom: 'Escriu un nom de com a mínim 2 caràcters.',
    correu: 'Escriu un correu electrònic vàlid.',
    missatge: 'Escriu un missatge de com a mínim 10 caràcters.',
  }

  function errorFor(field) {
    return form.querySelector(`[data-error-for="${field.dataset.camp}"]`)
  }

  function validateField(field) {
    const name = field.dataset.camp
    const value = field.value.trim()
    const valid = validators[name] ? validators[name](value) : true
    return valid ? '' : messages[name] ?? 'Revisa aquest camp.'
  }

  function showError(field, message) {
    const error = errorFor(field)

    if (message) {
      field.setAttribute('aria-invalid', 'true')
      if (error) {
        error.textContent = message
        error.hidden = false
      }
    } else {
      field.removeAttribute('aria-invalid')
      if (error) {
        error.textContent = ''
        error.hidden = true
      }
    }
  }

  function clearStatus() {
    form.dataset.estat = 'idle'
    if (!status) return
    status.textContent = ''
    status.removeAttribute('data-estat')
  }

  function setStatus(message, state) {
    form.dataset.estat = state
    if (!status) return
    status.textContent = message
    status.dataset.estat = state
  }

  function validateAll() {
    return fields.reduce((invalid, field) => {
      const message = validateField(field)
      showError(field, message)
      if (message) invalid.push(field)
      return invalid
    }, [])
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    clearStatus()

    const invalid = validateAll()

    if (invalid.length > 0) {
      setStatus('Revisa els camps marcats abans d\'enviar la sol·licitud.', 'error')
      invalid[0].focus()
      return
    }

    setStatus('Gràcies! Hem rebut la teva sol·licitud. Et respondrem aviat.', 'exit')
    form.reset()
    for (const field of fields) showError(field, '')
  })

  for (const field of fields) {
    field.addEventListener('blur', () => {
      showError(field, validateField(field))
    })

    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        showError(field, validateField(field))
      }
      if (form.dataset.estat !== 'idle') clearStatus()
    })
  }
}
