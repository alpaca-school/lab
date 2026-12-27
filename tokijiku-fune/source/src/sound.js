let ctx, master, timer, muted = false, step = 0
const SCALE = [261.6, 329.6, 349.2, 392, 493.9, 523.3]   // 琉球音階
const TUNE = [0, 1, 2, 3, 2, 1, 3, -1, 4, 5, 3, 2, 1, 2, 0, -1]
function tone(f, dur, vol, type = 'triangle', when = 0) {
  if (!ctx || muted) return
  const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02)
}
export function unlock() {   // 最初のタップの中で呼ぶ（iPhone）
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.connect(ctx.destination) }
  ctx.resume?.().catch(() => {})
  if (!timer) timer = setInterval(() => { const n = TUNE[step++ % TUNE.length]; if (n >= 0 && !document.hidden) tone(SCALE[n], .5, .025) }, 420)
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 1 }
export const sfx = {
  get: () => { tone(SCALE[3], .15, .1); tone(SCALE[5], .25, .1, 'triangle', .1) },
  flute: () => [5, 4, 5, 3, 5].forEach((n, i) => tone(SCALE[n] * 2, .45, .07, 'sine', .3 + i * .28)),
  soft: () => tone(196, .25, .08, 'sine'),
  turn: () => tone(SCALE[2], .2, .06, 'sine'),
  win: () => [0, 1, 2, 3, 5].forEach((n, i) => tone(SCALE[n], .3, .09, 'triangle', i * .12))
}
