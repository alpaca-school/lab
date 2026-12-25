let ctx = null, timer = null, on = true, step = 0
const NOTES = [523, 0, 659, 0, 784, 659, 0, 587, 523, 0, 698, 0, 659, 587, 523, 0]
function tone(f, dur = .18, vol = .05, type = 'triangle', delay = 0) {
  if (!ctx || !on || !f) return
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur)
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur)
}
export function start() {
  const C = window.AudioContext || window.webkitAudioContext
  if (!C) return
  ctx = ctx || new C(); ctx.resume()
  if (!timer) timer = setInterval(() => { if (!document.hidden) tone(NOTES[step++ % NOTES.length], .22, .025) }, 300)
}
export function toggle() { on = !on; return on }
export const sfx = {
  tap: () => tone(660, .1, .08),
  card: () => [660, 880].forEach((f, i) => tone(f, .2, .08, 'triangle', i * .1)),
  snap: () => tone(330, .12, .1, 'square'),
  good: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, .25, .08, 'triangle', i * .12)),
  hmm: () => [392, 330].forEach((f, i) => tone(f, .3, .08, 'sine', i * .18))
}
