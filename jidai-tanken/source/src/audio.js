// 外部素材なしの BGM・効果音（Web Audio）
const SCALES = { minor: [0, 3, 5, 7, 10], major: [0, 2, 4, 7, 9], ryukyu: [0, 4, 5, 7, 11] }
let ctx = null, master = null, muted = false, timer = 0, scale = 'major', root = 261.63, step = 0, playing = false

function ensure() {
  if (ctx) return ctx
  const C = window.AudioContext || window.webkitAudioContext
  if (!C) return null
  ctx = new C(); master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination)
  return ctx
}

function tone(freq, t0, dur, type = 'triangle', vol = .06) {
  if (!ctx) return
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = type; o.frequency.setValueAtTime(freq, t0)
  g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .03); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur)
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .05)
}

function tick() {
  if (!ctx || !playing) return
  const sc = SCALES[scale] || SCALES.major
  const t0 = ctx.currentTime + .05
  const pat = [0, 2, 4, 2, 1, 3, 2, 0]
  const deg = pat[step % pat.length]
  const oct = deg > 4 ? 2 : 1
  tone(root * oct * Math.pow(2, sc[deg % 5] / 12), t0, .9, 'triangle', .05)
  if (step % 4 === 0) tone(root / 2 * Math.pow(2, sc[(step / 4 * 2) % 5] / 12), t0, 2.2, 'sine', .05)
  step++
}

export const Audio = {
  unlock() { const c = ensure(); if (c && c.state === 'suspended') c.resume().catch(() => {}) },
  isMuted() { return muted },
  setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 1 },
  bgm(name, rootHz = 261.63) {
    const c = ensure(); if (!c) return
    scale = name; root = rootHz; step = 0
    if (!playing) { playing = true; clearInterval(timer); timer = setInterval(tick, 560) }
  },
  stop() { playing = false; clearInterval(timer) },
  sfx(kind) {
    const c = ensure(); if (!c || muted) return
    if (c.state === 'suspended') c.resume().catch(() => {})
    const t = c.currentTime
    if (kind === 'tap') tone(520, t, .1, 'sine', .05)
    else if (kind === 'get') { tone(660, t, .12, 'sine', .07); tone(880, t + .1, .16, 'sine', .07) }
    else if (kind === 'good') { tone(523, t, .12, 'triangle', .07); tone(659, t + .1, .12, 'triangle', .07); tone(784, t + .2, .22, 'triangle', .07) }
    else if (kind === 'shard') { [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * .11, .3, 'triangle', .08)) }
    else if (kind === 'soft') { tone(330, t, .25, 'sine', .05) }
    else if (kind === 'door') { tone(392, t, .2, 'triangle', .06); tone(587, t + .14, .3, 'triangle', .06) }
  }
}
