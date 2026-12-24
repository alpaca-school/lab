// 外部素材なし：Web Audio で作る音。コンチキチン風は このゲーム独自の鳴らし方。
let ctx, master, timer, muted = false, step = 0, nextT = 0, mode = 'calm'
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ctx) { ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination) }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  if (!timer) { nextT = ctx.currentTime + .1; timer = setInterval(tick, 60) }
}
function tone(f, t, d, type = 'sine', v = .08, slide) {
  if (!ctx) return
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d)
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d)
  o.connect(g); g.connect(master); o.start(t); o.stop(t + d + .02)
}
const bell = (t, hi, v) => { tone(hi ? 1760 : 1320, t, .22, 'triangle', v); tone(hi ? 2637 : 1975, t, .12, 'sine', v * .5) }
const FLUTE = [587, 0, 659, 784, 0, 880, 784, 659, 587, 0, 523, 587, 0, 0, 440, 0]
const OKI = [523, 659, 698, 784, 988, 1047, 988, 784, 698, 0, 659, 523, 0, 659, 784, 0]
function tick() {
  if (!ctx) return
  if (nextT < ctx.currentTime) nextT = ctx.currentTime + .05
  while (nextT < ctx.currentTime + .25) {
    const i = step % 16
    if (mode === 'festival') {
      if ([0, 3, 4, 8, 11, 12, 14].includes(i)) bell(nextT, i % 4 !== 0, .028)
      if (i % 4 === 0) tone(110, nextT, .18, 'sine', .14, 60)
    } else if (i % 8 === 0) bell(nextT, false, .012)
    const n = (mode === 'oki' ? OKI : FLUTE)[i]
    if (n) tone(n, nextT, .28, 'sine', .026)
    step++; nextT += mode === 'festival' ? .2 : .3
  }
}
export const setMode = m => { mode = m }
export const setMuted = m => { muted = m; if (master) master.gain.value = m ? 0 : 1 }
export function sfx(kind) {
  if (!ctx || muted) return
  const t = ctx.currentTime
  if (kind === 'tap') tone(520, t, .08, 'triangle', .09)
  if (kind === 'good') [660, 880, 1175].forEach((f, i) => tone(f, t + i * .07, .18, 'triangle', .1))
  if (kind === 'miss') tone(260, t, .2, 'sine', .08, 200)
  if (kind === 'wood') tone(200, t, .12, 'square', .07, 120)
  if (kind === 'water') for (let i = 0; i < 5; i++) tone(700 + Math.random() * 700, t + i * .03, .07, 'sine', .04, 300)
  if (kind === 'pull') { tone(150, t, .4, 'sawtooth', .06, 90); bell(t, true, .06) }
  if (kind === 'clear') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * .12, .4, 'triangle', .11))
}
