// BGMと効果音はすべてこのゲーム用に作った音（Web Audio 合成・外部音源なし）
let ctx, bgmGain, seGain, timer, step = 0, nextTime = 0
export const state = { bgm: true, se: true }
const N = { C4: 261.6, E4: 329.6, F4: 349.2, G4: 392, B4: 493.9, C5: 523.3, E5: 659.3, F5: 698.5, G5: 784, C3: 130.8, F3: 174.6, G3: 196 }
const MELODY = 'C5 . E5 . F5 E5 C5 . G4 . B4 C5 . . E4 . F4 . G4 . B4 . G4 F4 E4 . C4 . . . . .'.split(' ')
const BASS = ['C3', 'F3', 'C3', 'G3', 'F3', 'C3', 'G3', 'C3']
function tone(freq, at, len, vol, type, out, slideTo) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(freq, at)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, at + len)
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, at + len)
  o.connect(g); g.connect(out); o.start(at); o.stop(at + len + 0.02)
}
function schedule() {
  while (nextTime < ctx.currentTime + 0.3) {
    const m = MELODY[step % MELODY.length]
    if (m !== '.') tone(N[m], nextTime, 0.42, 0.5, 'triangle', bgmGain)
    if (step % 4 === 0) tone(N[BASS[(step / 4) % BASS.length]], nextTime, 0.7, 0.45, 'sine', bgmGain)
    nextTime += 0.24; step++
  }
}
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ctx) {
    ctx = new AC()
    bgmGain = ctx.createGain(); seGain = ctx.createGain()
    bgmGain.connect(ctx.destination); seGain.connect(ctx.destination)
    bgmGain.gain.value = state.bgm ? 0.12 : 0; seGain.gain.value = state.se ? 0.3 : 0
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {})
  if (!timer) { nextTime = ctx.currentTime + 0.05; timer = setInterval(schedule, 100) }
}
export function setBgm(on) { state.bgm = on; if (ctx) { bgmGain.gain.value = on ? 0.12 : 0; if (on) unlock() } }
export function setSe(on) { state.se = on; if (ctx) seGain.gain.value = on ? 0.3 : 0 }
export function se(kind) {
  if (!ctx || !state.se) return
  const t = ctx.currentTime
  if (kind === 'push') tone(180, t, 0.18, 0.5, 'sine', seGain, 520)
  if (kind === 'puff') tone(220, t, 0.35, 0.5, 'triangle', seGain, 90)
  if (kind === 'fire') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.3, 0.6, 'square', seGain))
  if (kind === 'pon') { tone(150, t, 0.16, 0.9, 'sine', seGain, 55); tone(320, t, 0.07, 0.35, 'square', seGain, 120) }
  if (kind === 'ok') [659, 988].forEach((f, i) => tone(f, t + i * 0.1, 0.25, 0.7, 'sine', seGain))
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) { clearInterval(timer); timer = null; ctx.suspend() } else unlock()
})
