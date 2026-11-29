export function initTabs(container = document, onChange = () => {}) {
  const root = document.documentElement

  container.querySelectorAll('.tabs').forEach((tabsEl) => {
    const tabs = [...tabsEl.querySelectorAll('.tab')]
    const panels = tabs.map((tab) => document.getElementById(tab.dataset.tab)).filter(Boolean)

    function activate(tab) {
      const anchorTop = tabsEl.getBoundingClientRect().top

      tabs.forEach((item) => {
        const active = item === tab
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-selected', String(active))
        item.tabIndex = active ? 0 : -1
      })
      panels.forEach((panel) => {
        const active = panel.id === tab.dataset.tab
        panel.classList.toggle('is-active', active)
        panel.hidden = !active
      })

      if (anchorTop >= 0 && anchorTop < window.innerHeight) {
        const drift = tabsEl.getBoundingClientRect().top - anchorTop
        if (Math.abs(drift) > 1) {
          root.style.scrollBehavior = 'auto'
          window.scrollBy(0, drift)
          root.style.scrollBehavior = ''
        }
      }
      onChange()
    }

    tabs.forEach((tab, index) => {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1
      tab.addEventListener('click', () => activate(tab))
      tab.addEventListener('keydown', (event) => {
        let target
        if (event.key === 'ArrowRight') target = tabs[(index + 1) % tabs.length]
        if (event.key === 'ArrowLeft') target = tabs[(index - 1 + tabs.length) % tabs.length]
        if (event.key === 'Home') target = tabs[0]
        if (event.key === 'End') target = tabs[tabs.length - 1]
        if (!target) return
        event.preventDefault()
        activate(target)
        target.focus({ preventScroll: true })
      })
    })
  })
}
