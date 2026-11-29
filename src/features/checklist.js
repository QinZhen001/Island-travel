const LEGACY_KEY = 'island-travel-checklist'

function parseStore(value) {
  try {
    const store = JSON.parse(value)
    return store && typeof store === 'object' && !Array.isArray(store) ? store : {}
  } catch {
    return {}
  }
}

export function initChecklist(container = document, planId = document.body.dataset.planId) {
  const list = container.querySelector('#checkList')
  const progress = container.querySelector('#checkProgress')
  if (!list || !planId) return

  const storageKey = `island-travel:checklist:${planId}:v1`
  const boxes = [...list.querySelectorAll('input[type="checkbox"][data-key]')]
  let saved = {}

  try {
    let value = localStorage.getItem(storageKey)
    if (value === null && planId === 'wailingding-2026') {
      value = localStorage.getItem(LEGACY_KEY)
      if (value !== null) {
        localStorage.setItem(storageKey, JSON.stringify(parseStore(value)))
        localStorage.removeItem(LEGACY_KEY)
      }
    }
    saved = parseStore(value)
  } catch {}

  function render() {
    if (!progress) return
    const done = boxes.filter((box) => box.checked).length
    progress.textContent = `已准备 ${done} / ${boxes.length}`
  }

  function save() {
    const store = Object.fromEntries(boxes.map((box) => [box.dataset.key, box.checked]))
    try {
      localStorage.setItem(storageKey, JSON.stringify(store))
    } catch {}
    render()
  }

  boxes.forEach((box) => {
    if (typeof saved[box.dataset.key] === 'boolean') box.checked = saved[box.dataset.key]
    box.addEventListener('change', save)
  })
  container.querySelector('#resetCheck')?.addEventListener('click', () => {
    boxes.forEach((box) => {
      box.checked = box.defaultChecked
    })
    save()
  })
  render()
}
