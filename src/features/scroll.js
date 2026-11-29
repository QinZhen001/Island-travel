export function initScroll(container = document) {
  const root = document.documentElement
  const progressBar = container.querySelector('#progressBar')
  const topnav = container.querySelector('#topnav')
  const navScroller = topnav?.querySelector('.topnav-inner')
  const navLinks = [...(topnav?.querySelectorAll('a[href^="#"]') || [])]
  const sections = navLinks.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean)
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let maxScroll = 0
  let navHeight = 0
  let sectionTops = []
  let ticking = false
  let activeId = ''
  let lockUntil = 0

  function centerNavLink(link) {
    if (!link || !navScroller || navScroller.scrollWidth <= navScroller.clientWidth) return
    const navRect = navScroller.getBoundingClientRect()
    const linkRect = link.getBoundingClientRect()
    const delta = linkRect.left + linkRect.width / 2 - (navRect.left + navRect.width / 2)
    const max = navScroller.scrollWidth - navScroller.clientWidth
    const left = Math.max(0, Math.min(navScroller.scrollLeft + delta, max))
    if (Math.abs(left - navScroller.scrollLeft) < 2) return
    navScroller.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  function setActive(id) {
    if (!id || id === activeId) return
    activeId = id
    navLinks.forEach((link) => {
      const active = link.hash === id
      link.classList.toggle('is-active', active)
      if (active) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
    centerNavLink(navLinks.find((link) => link.hash === id))
  }

  function measure() {
    maxScroll = Math.max(0, root.scrollHeight - window.innerHeight)
    navHeight = topnav?.offsetHeight || 0
    sectionTops = sections.map((section) => section.getBoundingClientRect().top + window.scrollY)
    root.style.setProperty('--nav-h', `${Math.round(navHeight)}px`)
  }

  function update() {
    ticking = false
    const y = window.scrollY
    if (progressBar) {
      const ratio = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0
      progressBar.style.transform = `scaleX(${ratio})`
    }
    topnav?.classList.toggle('is-stuck', y > window.innerHeight * 0.6)
    if (Date.now() < lockUntil || !sections.length) return
    const line = y + navHeight + 24
    let current = sections[0]
    sections.forEach((section, index) => {
      if (sectionTops[index] <= line) current = section
    })
    setActive(`#${current.id}`)
  }

  function schedule() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(update)
  }

  function refresh() {
    measure()
    schedule()
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      lockUntil = Date.now() + 700
      setActive(link.hash)
    })
  })
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', refresh, { passive: true })
  window.addEventListener('load', refresh)
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(document.body)
  refresh()

  return { refresh }
}
