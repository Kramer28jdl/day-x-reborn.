import * as ambient from './ambient.js'

const byId = id => document.getElementById(id)
const screen = byId('titleScreen')
const options = byId('options')
const subpage = byId('subpage')
const motel = byId('motel')
const motion = byId('motion')
let trigger

function setMotion(enabled) {
  screen.classList.toggle('still', !enabled)
  motion.setAttribute('aria-pressed', String(enabled))
  motion.textContent = 'Анимация меню · ' + (enabled ? 'Вкл' : 'Выкл')
}
setMotion(!matchMedia('(prefers-reduced-motion: reduce)').matches)
motion.onclick = () => setMotion(screen.classList.contains('still'))

if (ambient.available) byId('audioStatus').hidden = true
screen.addEventListener('click', () => {
  if (!screen.hidden) ambient.play()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden || screen.hidden) ambient.pause()
  else ambient.play()
})

for (const button of options.querySelectorAll('[data-page]')) {
  button.onclick = () => {
    trigger = button
    options.hidden = true
    for (const section of subpage.querySelectorAll('div')) {
      section.hidden = section.id !== button.dataset.page
    }
    const heading = subpage.querySelector('h2')
    heading.textContent = button.textContent
    subpage.hidden = false
    heading.focus({preventScroll:true})
  }
}
function home() {
  options.hidden = false
  subpage.hidden = true
  trigger?.focus({preventScroll:true})
}
byId('goBack').onclick = home
screen.onkeydown = e => {
  if (e.key === 'Escape' && !subpage.hidden) home()
}
byId('demo').onclick = () => {
  ambient.pause()
  screen.hidden = true
  motel.hidden = false
  window.scrollTo(0, 0)
}
window.addEventListener('dust:menu', () => {
  motel.hidden = true
  screen.hidden = false
  home()
  ambient.play()
})
