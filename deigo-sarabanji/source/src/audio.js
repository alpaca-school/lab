// 音はすべて Web Audio でその場でつくる（外部素材なし）
// BGM：琉球音階（ド・ミ・ファ・ソ・シ）のやさしいループ
let ctx = null, master = null, bgmGain = null, muted = false, timer = null, step = 0, nextT = 0

const N = { C4: 261.63, E4: 329.63, F4: 349.23, G4: 392, B4: 493.88, C5: 523.25, E5: 659.25, F5: 698.46, G5: 783.99, C3: 130.81, G3: 196, F3: 174.61 }
const MEL = ['C5', 0, 'E5', 'F5', 'G5', 0, 'F5', 'E5', 'C5', 0, 'B4', 'C5', 'E5', 0, 0, 0,
  'G4', 0, 'B4', 'C5', 'E5', 0, 'C5', 'B4', 'G4', 0, 'F4', 'E4', 'C4', 0, 0, 0]
const BASS = ['C3', 0, 0, 0, 'G3', 0, 0, 0, 'F3', 0, 0, 0, 'G3', 0, 0, 0]

export function initAudio() {
  try {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = new AC()
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ctx.destination)
    bgmGain = ctx.createGain(); bgmGain.gain.value = 0.16; bgmGain.connect(master)
    nextT = ctx.currentTime + 0.1
    timer = setInterval(schedule, 60)
  } catch (e) { /* 音が使えない環境でも遊べる */ }
}

function tone(freq, t, dur, type = 'triangle', vol = 0.3, dest = master, slide = 0) {
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq * slide), t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05)
}

function schedule() {
  if (!ctx) return
  const spb = 0.24
  while (nextT < ctx.currentTime + 0.3) {
    const m = MEL[step % MEL.length], b = BASS[step % BASS.length]
    if (m) { tone(N[m], nextT, 0.5, 'triangle', 0.22, bgmGain); tone(N[m] * 2, nextT, 0.12, 'square', 0.03, bgmGain) }
    if (b) tone(N[b], nextT, 0.8, 'sine', 0.25, bgmGain)
    step++; nextT += spb
  }
}

export function sfx(name) {
  if (!ctx || muted) return
  const t = ctx.currentTime
  switch (name) {
    case 'ok': tone(N.C5, t, 0.15); tone(N.E5, t + 0.08, 0.15); tone(N.G5, t + 0.16, 0.3); break
    case 'ng': tone(330, t, 0.25, 'sine', 0.2, master, 0.7); break
    case 'tap': tone(N.G5, t, 0.08, 'sine', 0.15); break
    case 'pop': tone(600, t, 0.12, 'sine', 0.25, master, 2); break
    case 'coin': tone(N.E5, t, 0.08, 'square', 0.08); tone(N.C5 * 2, t + 0.06, 0.18, 'square', 0.08); break
    case 'hit': tone(160, t, 0.3, 'sawtooth', 0.15, master, 0.5); break
    case 'jump': tone(300, t, 0.18, 'sine', 0.2, master, 2.2); break
    case 'sleep': [N.G4, N.E4, N.C4].forEach((f, i) => tone(f, t + i * 0.3, 0.5, 'sine', 0.2)); break
    case 'bloom': [N.C5, N.E5, N.F5, N.G5, N.B4 * 2, N.C5 * 2].forEach((f, i) => tone(f, t + i * 0.12, 0.6, 'triangle', 0.22)); break
    case 'domino': for (let i = 0; i < 5; i++) tone(200 + i * 60, t + i * 0.35, 0.1, 'square', 0.1); break
    case 'badge': [N.G4, N.C5, N.E5, N.G5].forEach((f, i) => tone(f, t + i * 0.09, 0.35, 'triangle', 0.2)); break
    case 'whoosh': tone(900, t, 0.4, 'sine', 0.1, master, 0.3); break
    default: break
  }
}

export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.8 }
