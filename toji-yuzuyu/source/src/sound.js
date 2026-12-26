// 音は ぜんぶ その場で 作る（ファイルなし）。最初の タップの中で unlock を よぶ（iPhone）
let ctx, master, timer, muted = false, step = 0
const S = [261.6, 329.6, 349.2, 392, 493.9, 523.3, 659.3, 698.5]   // 琉球音階 ド ミ ファ ソ シ ド
const TUNE = [0, -1, 1, 2, 3, -1, 2, 1, 3, -1, 4, 5, 4, 3, -1, -1, 5, -1, 4, 3, 2, -1, 3, 1, 2, 1, 0, -1, 1, 0, -1, -1]
function pluck(f, dur, vol, when = 0) {   // 三線ふうの みじかい 音
  if (!ctx || muted) return
  const t = ctx.currentTime + when, g = ctx.createGain(), lp = ctx.createBiquadFilter()
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + dur)
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur)
  for (const [type, m, v] of [['triangle', 1, 1], ['sawtooth', 1.003, .22]]) { const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = f * m; og.gain.value = v; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + .03) }
  lp.connect(g); g.connect(master)
}
function tone(f, f2, dur, vol, type = 'sine', when = 0) {
  if (!ctx || muted) return
  const t = ctx.currentTime + when, o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur)
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dur)
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .03)
}
let nb
function noise(dur, vol, f1, f2, when = 0) {   // 水・風・じゅうっ
  if (!ctx || muted) return
  if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  const t = ctx.currentTime + when, s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain()
  s.buffer = nb; s.loop = true; b.type = 'bandpass'; b.Q.value = .9; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + dur)
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur)
  s.connect(b); b.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .03)
}
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ctx) { try { ctx = new AC() } catch (e) { return } master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination) }
  ctx.resume?.().catch(() => {})
  if (!timer) timer = setInterval(() => { const n = TUNE[step++ % TUNE.length]; if (n >= 0 && !document.hidden && ctx.state === 'running') { pluck(S[n], .7, .035); if (step % 8 === 1) pluck(S[0] / 2, 1.1, .03) } }, 330)
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 1 }
export const sfx = {
  tap: () => pluck(S[3], .18, .07),
  get: () => { pluck(S[3], .2, .12); pluck(S[5], .35, .12, .09) },
  soft: () => tone(300, 190, .25, .08),
  turn: () => tone(S[2], S[4], .22, .06),
  win: () => [0, 1, 2, 3, 5, 7].forEach((n, i) => pluck(S[n], .45, .11, i * .1)),
  water: () => { for (let i = 0; i < 5; i++) noise(.22, .05, 1800 + i * 160, 900, i * .17) },
  soil: () => { for (let i = 0; i < 4; i++) noise(.1, .07, 500, 250, i * .23) },
  wind: () => noise(1.1, .07, 500, 1300),
  plop: () => { tone(260, 620, .14, .12); noise(.16, .05, 1400, 700) },
  stir: () => { noise(.55, .07, 500, 1300); noise(.5, .06, 1200, 500, .5) },
  splash: () => { noise(.6, .16, 1700, 500); tone(140, 70, .3, .14) },
  thud: () => { tone(130, 55, .22, .2); noise(.1, .08, 300, 150) },
  open: () => noise(.9, .1, 2600, 1100),
  bell: () => { tone(1046, 1040, 1.4, .05); tone(1568, 1560, 1, .02) },
  munch: () => noise(.09, .08, 900, 600),
  boil: () => { for (let i = 0; i < 12; i++) tone(180 + (i * 53) % 140, 380, .09, .05, 'sine', i * .2) }
}
