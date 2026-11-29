import '../styles/base.css'
import '../styles/components.css'
import '../styles/home.css'
import '../styles/responsive.css'
import { plans, getPlanUrl } from '../data/plans.js'
import { initReveal } from '../features/reveal.js'

const journeyScenes = {
  'ocean-park': `<svg viewBox="0 0 480 230" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <g fill="#e6efdc" opacity=".65"><circle cx="97" cy="47" r="1.5"/><circle cx="242" cy="26" r="1.5"/><circle cx="431" cy="70" r="2"/><circle cx="293" cy="69" r="1"/></g>
    <g transform="translate(161 53)" stroke="#f6ceab" stroke-width="2" stroke-linecap="round">
      <path d="M0-16v-15M11-11l11-11M16 0h15M11 11l11 11M0 16v15M-11 11l-11 11M-16 0h-15M-11-11l-11-11"/>
      <circle r="5" fill="#f6ceab" stroke="none"/>
    </g>
    <g transform="translate(365 40)" stroke="#bce0df" stroke-width="1.8" stroke-linecap="round">
      <path d="M0-10v-11M7-7l8-8M10 0h11M7 7l8 8M0 10v11M-7 7l-8 8M-10 0h-11M-7-7l-8-8"/>
      <circle r="3" fill="#f9e0bf" stroke="none"/>
    </g>
    <path d="M0 113Q95 96 195 114T380 111T480 111V230H0Z" fill="#79aebb" opacity=".28"/>
    <path d="M0 142Q120 118 239 141T480 137V230H0Z" fill="#92c3cb" opacity=".2"/>
    <g transform="translate(103 92) rotate(-7 138 45)">
      <path d="M215 43L270 10L261 45L282 76L217 57Z" fill="#649baa"/>
      <path d="M94 29L120-5Q142 3 151 30M102 62L145 91L145 63" fill="#70a7b5"/>
      <path d="M4 46Q10 14 74 19Q133 8 214 34L234 47L214 62Q134 84 60 70Q15 66 4 46Z" fill="#8bbfcc"/>
      <path d="M6 49Q51 78 121 67Q177 64 221 52Q167 86 67 75Q21 68 6 49Z" fill="#c7e3e1"/>
      <path d="M83 57L119 82L125 57" fill="#6096a7"/>
      <g fill="#dceee7" opacity=".85"><circle cx="46" cy="33" r="2.5"/><circle cx="65" cy="30" r="2.5"/><circle cx="84" cy="28" r="2.5"/><circle cx="103" cy="29" r="2.5"/><circle cx="122" cy="30" r="2.5"/><circle cx="141" cy="32" r="2.5"/><circle cx="160" cy="35" r="2.5"/><circle cx="55" cy="44" r="2"/><circle cx="75" cy="42" r="2"/><circle cx="96" cy="40" r="2"/><circle cx="116" cy="41" r="2"/><circle cx="137" cy="44" r="2"/><circle cx="158" cy="46" r="2"/><circle cx="178" cy="47" r="2"/></g>
      <circle cx="25" cy="47" r="2.7" fill="#263e52"/>
      <path d="M37 49l-2 8M43 49l-2 9M49 50l-2 9" stroke="#4c8295" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <g fill="none" stroke="#cae8e5" opacity=".45"><circle cx="88" cy="156" r="4"/><circle cx="76" cy="140" r="2"/><circle cx="401" cy="179" r="3"/><path d="M30 185q30-7 57 0M322 202q37-8 75 0"/></g>
  </svg>`,
  island: `<svg viewBox="0 0 480 230" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <circle cx="352" cy="70" r="46" fill="#fff0cf" opacity=".4"/><circle cx="352" cy="70" r="35" fill="#fff0cf"/>
    <path d="M0 144Q123 123 242 143T480 136V230H0Z" fill="#a9cad4"/>
    <path d="M53 163Q93 119 128 107L171 56Q181 48 194 64L221 89L247 82Q283 92 326 161Z" fill="#87a7a6"/>
    <path d="M170 59L146 121L187 103L213 126L249 84Q286 99 326 161H109Z" fill="#678e92"/>
    <path d="M46 163Q165 146 324 160L343 171Q176 161 46 174Z" fill="#f0d8b5"/>
    <path d="M213 158Q242 146 204 135T192 111T179 83" fill="none" stroke="#e4d5b7" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 5"/>
    <path d="M177 64V43l16 6l-16 7" fill="#e8a18d" stroke="#557b83" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M0 189Q119 166 247 188T480 181V230H0Z" fill="#bbd9e0"/>
    <g transform="translate(355 153)"><path d="M0 13h57l-10 13H13Z" fill="#fff6e7"/><path d="M12 1h26l7 12H8Z" fill="#e4b6a3"/><path d="M28 1V-8" stroke="#658b92" stroke-width="2"/><path d="M17 7h7m6 0h7" stroke="#668e9b" stroke-width="3"/><path d="M-11 31h54" stroke="#e7f2ed" stroke-width="2" stroke-linecap="round"/></g>
    <g fill="none" stroke="#f6f5e8" stroke-width="1.5" stroke-linecap="round"><path d="M87 68q5-6 10 0q5-6 10 0M266 45q4-5 8 0q4-5 8 0"/><path d="M99 193q25-5 50 0M262 208q25-5 50 0" opacity=".65"/></g>
  </svg>`,
  journey: `<svg viewBox="0 0 480 230" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 167Q140 49 239 115T420 61" fill="none" stroke="#86a6a4" stroke-width="2" stroke-dasharray="5 8"/>
    <circle cx="62" cy="167" r="6" fill="#e6aa91"/><circle cx="420" cy="61" r="6" fill="#e6aa91"/>
    <circle cx="241" cy="110" r="33" fill="#fff3dd"/><path d="M241 89l-10 31l10-6l10 6Z" fill="#72999c"/>
  </svg>`,
}

function renderJourneyArt(element, plan) {
  const theme = Object.hasOwn(journeyScenes, plan.art?.theme) ? plan.art.theme : 'journey'
  element.dataset.theme = theme
  element.querySelector('.journey-scene').innerHTML = journeyScenes[theme]
  element.querySelector('.journey-art-label').textContent = plan.art?.label || plan.title
}

const legacySections = new Set(['overview', 'ferry', 'stay', 'days', 'food', 'weather', 'packing'])
if (legacySections.has(window.location.hash.slice(1))) {
  window.location.replace(`${getPlanUrl('wailingding-2026')}${window.location.hash}`)
} else {
  const grid = document.getElementById('planGrid')
  const template = document.getElementById('planCardTemplate')

  plans.forEach((plan, index) => {
    const card = template.content.cloneNode(true)
    card.querySelector('a').href = getPlanUrl(plan.id)
    card.querySelector('[data-field="number"]').textContent = String(index + 1).padStart(2, '0')
    renderJourneyArt(card.querySelector('.journey-art'), plan)
    for (const field of ['title', 'subtitle', 'dates', 'duration', 'people', 'description']) {
      card.querySelector(`[data-field="${field}"]`).textContent = plan[field]
    }
    const tags = card.querySelector('[data-field="tags"]')
    plan.tags.forEach((tag) => {
      const item = document.createElement('span')
      item.textContent = tag
      tags.append(item)
    })
    grid.append(card)
  })
  document.getElementById('planCount').textContent = `${plans.length} 份旅行计划`
  document.getElementById('emptyPlans').hidden = plans.length > 0
  initReveal()
}
