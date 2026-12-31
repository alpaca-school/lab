// BGMと効果音はすべて自作（Web Audio）。外部音源なし。
let ctx, bgmGain, seGain, timer, song = 'yama', step = 0
export const flags = { bgm: true, se: true }
export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (!ctx) {
    ctx = new AC()
    bgmGain = ctx.createGain(); seGain = ctx.createGain()
    bgmGain.connect(ctx.destination); seGain.connect(ctx.destination)
  }
  if (ctx.state !== 'running') {
    ctx.resume().catch(() => {})
    // iPhone：タップの中で 無音に近い短い音を鳴らして 音のロックを外す
    const o = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = .0001
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .02)
  }
  if (!timer && flags.bgm) startBgm()
}
function tone(out, f, at, dur, type = 'sine', vol = .1, to) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(f, at)
  if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur)
  g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + .02)
  g.gain.exponentialRampToValueAtTime(.0001, at + dur)
  o.connect(g); g.connect(out); o.start(at); o.stop(at + dur + .05)
}
const N = { C4: 262, E4: 330, F4: 349, G4: 392, B4: 494, C5: 523, E5: 659, F5: 698, G5: 784, C3: 131, F3: 175, G3: 196 }
const SONGS = {
  yama: { beat: 360, mel: 'C5 . E5 F5 G5 . E5 . F5 E5 C5 . B4 . C5 . E4 . G4 B4 C5 . G4 . F4 G4 E4 . C4 . . .', bass: 'C3 G3 F3 G3' },
  kama: { beat: 260, mel: 'G4 C5 C5 E5 F5 E5 C5 . E5 F5 G5 . F5 E5 C5 . B4 C5 E5 C5 B4 G4 E4 G4 C5 . B4 . C5 . . .', bass: 'C3 C3 F3 G3' }
}
export function startBgm() {
  if (!ctx) return
  stopBgm()
  const tick = () => {
    const s = SONGS[song], mel = s.mel.split(' '), bass = s.bass.split(' '), t = ctx.currentTime + .03
    const n = mel[step % mel.length]
    if (n !== '.') tone(bgmGain, N[n], t, s.beat / 1000 * 1.6, 'triangle', .055)
    if (step % 4 === 0) tone(bgmGain, N[bass[Math.floor(step / 8) % bass.length]], t, s.beat / 1000 * 3, 'sine', .06)
    step++
    timer = setTimeout(tick, s.beat)
  }
  tick()
}
export function stopBgm() { clearTimeout(timer); timer = null }
export function setSong(name) { if (song !== name) { song = name; step = 0 } }
export function setBgm(on) { flags.bgm = on; on ? (unlock(), startBgm()) : stopBgm() }
export function setSe(on) { flags.se = on }
export const hooks = { onSe: null }
export function se(kind) {
  if (hooks.onSe) hooks.onSe(kind)
  if (!flags.se || !ctx) return
  const t = ctx.currentTime, p = (f, d, dur, type, v, to) => tone(seGain, f, t + d, dur, type, v, to)
  if (kind === 'tap') p(520, 0, .08, 'sine', .12)
  if (kind === 'pochan') p(700, 0, .22, 'sine', .18, 220)
  if (kind === 'puku') [0, .09, .2].forEach((d, i) => p(260 + i * 90, d, .09, 'sine', .14, 520 + i * 120))
  if (kind === 'psh') for (let i = 0; i < 24; i++) p(2500 + Math.random() * 3000, i * .018, .03, 'square', .012)
  if (kind === 'pachi') for (let i = 0; i < 6; i++) p(900 + Math.random() * 1500, Math.random() * .4, .025, 'square', .05)
  if (kind === 'ok') [523, 659, 784].forEach((f, i) => p(f, i * .1, .25, 'triangle', .12))
  if (kind === 'no') p(240, 0, .25, 'triangle', .12, 180)
  if (kind === 'fukkura') p(220, 0, .5, 'sine', .15, 440)
  if (kind === 'tori') { p(2400, 0, .1, 'sine', .06, 3200); p(2800, .14, .1, 'sine', .06, 2200) }
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stopBgm(); ctx?.suspend() } else if (ctx) { ctx.resume(); if (flags.bgm) startBgm() }
})
