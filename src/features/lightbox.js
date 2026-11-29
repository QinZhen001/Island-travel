export function initLightbox(container = document) {
  const lightbox = container.querySelector('#lightbox')
  const image = lightbox?.querySelector('#lbImg')
  const closeButton = lightbox?.querySelector('.lb-close')
  if (!lightbox || !image || !closeButton) return

  const root = document.documentElement
  let lastFocused = null
  let lockedY = 0

  function open(source) {
    lastFocused = document.activeElement
    image.src = source.currentSrc || source.src
    image.alt = source.alt
    lockedY = window.scrollY
    lightbox.hidden = false
    document.body.style.top = `-${lockedY}px`
    root.classList.add('is-locked')
    closeButton.focus({ preventScroll: true })
  }

  function close() {
    if (lightbox.hidden) return
    lightbox.hidden = true
    image.removeAttribute('src')
    root.classList.remove('is-locked')
    document.body.style.top = ''
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, lockedY)
    root.style.scrollBehavior = ''
    lastFocused?.focus?.({ preventScroll: true })
  }

  container.querySelectorAll('img[data-zoom]').forEach((source) => {
    source.tabIndex = 0
    source.setAttribute('role', 'button')
    source.setAttribute('aria-label', `放大查看：${source.alt}`)
    source.addEventListener('click', () => open(source))
    source.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      open(source)
    })
  })

  lightbox.addEventListener('click', close)
  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return
    if (event.key === 'Escape') close()
    if (event.key === 'Tab') {
      event.preventDefault()
      closeButton.focus({ preventScroll: true })
    }
  })
}
