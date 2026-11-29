import '../styles/main.css'
import { initScroll } from '../features/scroll.js'
import { initReveal } from '../features/reveal.js'
import { initTabs } from '../features/tabs.js'
import { initLightbox } from '../features/lightbox.js'
import { initChecklist } from '../features/checklist.js'

const scroll = initScroll()
initTabs(document, scroll.refresh)
initLightbox()
initChecklist()
initReveal()
