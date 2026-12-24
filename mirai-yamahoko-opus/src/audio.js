// 音は ぜんぶ この場で つくる（Web Audio）。拍は performance.now() と そろえ、音が 出なくても 遊びは 同じ はやさで すすむ
let ctx, out, muted = false, mode = 'calm', step = 0, origin = performance.now()
const STEP = 150 // ミリ秒。16歩で 1まわり＝2.4秒
export const PERIOD = STEP * 16
export const beat = () => { const t = performance.now() - origin; return { i: Math.floor(t / PERIOD), f: (t % PERIOD) / PERIOD } }
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return
  if (!ctx) { ctx = new AC(); const c = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = muted ? 0 : .9; out.connect(c); c.connect(ctx.destination); step = Math.ceil((performance.now() - origin) / STEP); setInterval(tick, 50) }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
}
document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}) })
function tone(f, t, d, type, v, to, at = .008) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .03) }
const kane = (t, open, v) => [1, 2.32, 3.86].forEach((k, i) => tone((open ? 1180 : 1560) * k, t, open ? .5 : .13, i ? 'sine' : 'triangle', v / (i + 1), 0, .003))
const drum = (t, v = .3) => { tone(128, t, .32, 'sine', v, 52, .004); tone(240, t, .06, 'triangle', v * .35, 90, .002) }
const pluck = (f, t, v = .06) => { tone(f, t, .42, 'triangle', v, 0, .003); tone(f * 2, t, .16, 'sawtooth', v * .16, 0, .002) }
function flute(f, t, d, v = .035) { const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * .97, t); o.frequency.linearRampToValueAtTime(f, t + .06); l.frequency.value = 5.5; lg.gain.value = f * .008; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .05); g.gain.setValueAtTime(v, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(out); o.start(t); l.start(t); o.stop(t + d + .02); l.stop(t + d + .02) }
const FUE = [[0, 880, 3], [3, 1047, 1], [4, 1175, 4], [8, 1047, 2], [10, 880, 2], [12, 784, 4], [16, 698, 3], [19, 784, 1], [20, 880, 4], [24, 784, 2], [26, 698, 2], [28, 587, 4]]
const SAN = [523, 0, 659, 698, 784, 0, 988, 0, 1047, 988, 784, 0, 698, 659, 523, 0, 784, 0, 698, 659, 523, 0, 494, 0, 523, 659, 698, 0, 659, 0, 523, 0]
function tick() {
  if (!ctx || ctx.state !== 'running') { step = Math.ceil((performance.now() - origin) / STEP) + 1; return }
  const now = performance.now(); if (origin + step * STEP < now - 100) step = Math.ceil((now - origin) / STEP)
  while (origin + step * STEP < now + 220) {
    const t = Math.max(ctx.currentTime, ctx.currentTime + (origin + step * STEP - now) / 1000), i = step % 16, j = step % 32
    if (mode === 'fest') { // コン・チキ・チン 風（オリジナル）
      if ([0, 4, 12].includes(i)) kane(t, i === 12, i === 12 ? .075 : .04); if ([2, 3, 6, 7, 10].includes(i)) kane(t, false, .022)
      if (i === 0 || i === 8) drum(t, .16); if (i === 12) drum(t, .34)
    } else if (mode === 'calm') { if (j === 0 || j === 12) kane(t, true, .012) }
    else if (i % 4 === 0) drum(t, i ? .07 : .13)
    if (mode === 'oki') { if (SAN[j]) pluck(SAN[j] / 2, t) } else FUE.forEach(([a, f, d]) => { if (a === j) flute(f, t, d * STEP / 1000, mode === 'fest' ? .034 : .02) })
    step++
  }
}
export const setMode = m => { mode = m }
export const setMuted = m => { muted = m; if (out) out.gain.value = m ? 0 : .9; if (m) window.speechSynthesis?.cancel() }
export const isMuted = () => muted
export function sfx(k) {
  if (!ctx || muted) return; const t = ctx.currentTime + .005
  if (k === 'tap') tone(660, t, .07, 'triangle', .08, 880)
  else if (k === 'good') [784, 988, 1319].forEach((f, i) => tone(f, t + i * .07, .22, 'triangle', .09))
  else if (k === 'soft') tone(330, t, .22, 'sine', .08, 262)
  else if (k === 'wood') { tone(420, t, .07, 'square', .05, 180); tone(150, t, .14, 'sine', .22, 80) }
  else if (k === 'rope') tone(260 + Math.random() * 80, t, .06, 'sawtooth', .018, 180)
  else if (k === 'water') for (let i = 0; i < 6; i++) tone(600 + Math.random() * 900, t + i * .03, .08, 'sine', .035, 380)
  else if (k === 'pull') { drum(t, .4); tone(92, t + .05, .5, 'sawtooth', .045, 70, .05); kane(t, true, .05) }
  else if (k === 'creak') { tone(98, t, .5, 'sawtooth', .04, 82, .08); tone(147, t + .1, .3, 'sawtooth', .02, 120, .08) }
  else if (k === 'clear') { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, t + i * .1, .45, 'triangle', .09)); drum(t, .3); drum(t + .4, .35) }
}
export function speak(text) { const s = window.speechSynthesis; if (!s || !text) return false; s.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = .9; s.speak(u); return true }
