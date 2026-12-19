(() => {
  const battle = document.querySelector('main')
  const motel = document.getElementById('motel')
  const frame = document.createElement('iframe')
  frame.title = 'Герой — Кай Уокер'
  frame.hidden = true
  frame.style.cssText = `
    position:fixed;top:env(safe-area-inset-top);left:env(safe-area-inset-left);
    width:calc(100% - env(safe-area-inset-left) - env(safe-area-inset-right));
    height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    background:#100e0c;border:0;z-index:5`
  document.body.append(frame)
  const button = document.getElementById('battleHero')
  const reset = document.getElementById('reset')
  new MutationObserver(() => { button.disabled = busy }).observe(reset, {attributes:true,attributeFilter:['disabled']})
  let previous, trigger, scroll
  window.openKai = button.onclick = () => {
    if (busy || !frame.hidden) return
    previous = battle.hidden ? motel : battle
    scroll = window.scrollY
    trigger = document.activeElement
    const level = Number(document.getElementById('level').textContent)
    const url = './hero/screen.html?level=' + level + '#hero'
    if (frame.getAttribute('src') !== url) frame.src = url
    else frame.contentWindow.refresh()
    previous.hidden = true
    frame.hidden = false
    window.scrollTo(0,0)
  }
  window.addEventListener('message', event => {
    if (frame.hidden || event.source !== frame.contentWindow ||
        event.origin !== location.origin || event.data !== 'dayx:resume') return
    frame.hidden = true
    // Выход ведёт в мотель. Бой остаётся в DOM до возвращения.
    motel.hidden = false
    if (previous === motel) trigger?.focus({preventScroll:true})
    window.scrollTo(0,previous === motel ? scroll : 0)
  })
})()
