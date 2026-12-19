// Указать относительный путь к оригинальной записи после утверждения.
const source = null
const audio = source && new Audio(new URL(source, import.meta.url))
if (audio) {
  audio.loop = true
  audio.volume = 0.35
}
export function play() {
  if (audio && !document.hidden) audio.play().catch(() => {})
}
export function pause() {
  audio?.pause()
}
export const available = Boolean(audio)
