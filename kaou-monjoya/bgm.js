// BGM：外部の音そざいは使わず、Web Audio でその場でつくる
// 琉球音階（ド・ミ・ファ・ソ・シ）で、三線をつまびくような ゆったりしたループ
let ctx = null, bus = null, timer = null, step = 0, nextT = 0, muted = false, started = false

const F = { C3: 130.81, F3: 174.61, G3: 196, C4: 261.63, E4: 329.63, F4: 349.23, G4: 392, B4: 493.88, C5: 523.25, E5: 659.25, F5: 698.46, G5: 783.99 }
// 8分音符 32こ ＝ 1ループ（0 は やすみ）
const MEL = [
  'E5', 0, 'G5', 'E5', 'F5', 0, 'E5', 'C5', 'B4', 0, 'C5', 0, 'E5', 0, 0, 0,
  'C5', 0, 'E5', 'F5', 'G5', 0, 'F5', 'E5', 'C5', 0, 'B4', 'G4', 'C5', 0, 0, 0
]
const BASS = ['C3', 0, 0, 0, 'F3', 0, 0, 0, 'G3', 0, 0, 0, 'C3', 0, 'G3', 0]
const SPB = 0.3 // 1ステップの秒数

function pluck(freq, t, dur, vol) {
  const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain()
  o.type = 'triangle'; o2.type = 'sine'
  o.frequency.setValueAtTime(freq, t); o2.frequency.setValueAtTime(freq * 2, t)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); o2.connect(g); g.connect(bus)
  o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05)
}

function schedule() {
  if (!ctx || ctx.state !== 'running') return
  while (nextT < ctx.currentTime + 0.35) {
    const m = MEL[step % MEL.length], b = BASS[step % BASS.length]
    if (m) pluck(F[m], nextT, 0.7, 0.2)
    if (b) pluck(F[b], nextT, 1.1, 0.26)
    step++; nextT += SPB
  }
}

// ボタンを おしたときに よぶ（スマホは 指でさわるまで 音を出せないため）
export function startBgm() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    if (!ctx) {
      ctx = new AC()
      bus = ctx.createGain(); bus.gain.value = muted ? 0 : 0.14; bus.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    if (!started) { started = true; nextT = ctx.currentTime + 0.1; timer = setInterval(schedule, 80) }
  } catch (e) { /* 音が使えなくても 遊べる */ }
}

export function setBgmMuted(m) {
  muted = m
  if (bus && ctx) bus.gain.setTargetAtTime(m ? 0 : 0.14, ctx.currentTime, 0.05)
}

// ほかのタブに うつったら とめる
document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) ctx.suspend().catch(() => {})
  else if (started) { ctx.resume().then(() => { nextT = ctx.currentTime + 0.1 }).catch(() => {}) }
})
