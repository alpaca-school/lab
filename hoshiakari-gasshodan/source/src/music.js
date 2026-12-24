// 著作権の保護期間が終わった曲(作曲者の没後70年以上)を、このゲーム用に自分で打ち込んで合成する。録音・歌詞は使わない。
const seq = s => s.trim().split(/\s+/).map(x => { const [n, d] = x.split(':'); return [n === 'r' ? 0 : midi(n), +d] })
function midi(n) { return 12 * (+n.slice(-1) + 1) + 'C D EF G A B'.indexOf(n[0]) }
export const SONGS = [
  { name: 'ジングルベル', by: 'ピアポント　1857{年|ねん}', bpm: 112, bar: 4, chords: 'C C C C F C D G C C C C F C G C',
    mel: seq(`E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1 D4:1 E4:4
      F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2
      E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1 D4:1 E4:4
      F4:1 F4:1 F4:1 F4:1 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4`) },
  { name: 'きよしこの{夜|よる}', by: 'グルーバー　1818{年|ねん}', bpm: 92, bar: 3, chords: 'C C C C G G C C F F C C F F C C G G C C C G C C',
    mel: seq(`G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3
      A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3
      D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:3 r:3`) },
  { name: 'よろこびの{歌|うた}', by: 'ベートーベン　1824{年|ねん}', bpm: 108, bar: 4, chords: 'C G C G C G C C',
    mel: seq(`E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2
      E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 D4:1.5 C4:.5 C4:2`) },
]
const CH = { C: [48, 52, 55], F: [41, 45, 48], G: [43, 47, 50], D: [50, 54, 57] }

function build(song) {
  const ev = []; let b = 0
  song.mel.forEach(([n, d]) => { if (n) ev.push({ b, part: 'uta', n, d }); b += d })
  song.chords.split(' ').forEach((c, i) => {
    const s = i * song.bar, [root, third, fifth] = CH[c]
    ev.push({ b: s, part: 'bass', n: root - (root > 45 ? 12 : 0), d: 1.5 })
    ev.push({ b: s + Math.ceil(song.bar / 2), part: 'bass', n: fifth - 12, d: 1 })
    ev.push({ b: s, part: 'wa', ns: [root + 12, third + 12, fifth + 12], d: song.bar })
    for (let k = 0; k < song.bar; k++) {
      ev.push({ b: s + k, part: 'suzu', n: [root, third, fifth, third][k] + 36 })
      ev.push({ b: s + k, part: 'taiko', low: k === 0 })
      if (song.bar === 4) ev.push({ b: s + k + 0.5, part: 'taiko', tick: true })
    }
  })
  return { ev: ev.sort((x, y) => x.b - y.b), len: b }
}

let ac, master, noise, timer, muted = false, speed = 1, cur = 0, data = build(SONGS[0]), i = 0, base = 0, nextT = 0, lastB = 0
let parts = new Set(['uta'])
const heard = []
const F = m => 440 * Math.pow(2, (m - 69) / 12)
function tone(m, t, dur, type, vol, attack = 0.01) {
  const o = ac.createOscillator(), g = ac.createGain()
  o.type = type; o.frequency.value = F(m)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.linearRampToValueAtTime(vol, t + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05)
}
function hiss(t, dur, freq, vol) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain()
  s.buffer = noise; f.type = 'highpass'; f.frequency.value = freq
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur)
}
function play(e, t, spb) {
  const d = (e.d || 1) * spb
  if (e.part === 'uta') { tone(e.n + 12, t, d * 1.05, 'triangle', 0.2, 0.03); tone(e.n, t, d, 'sine', 0.08, 0.04) }
  if (e.part === 'suzu') { tone(e.n, t, 0.5, 'sine', 0.07, 0.003); hiss(t, 0.12, 6000, 0.09) }
  if (e.part === 'bass') { tone(e.n, t, d, 'triangle', 0.3); tone(e.n + 12, t, d * 0.6, 'sine', 0.08) }
  if (e.part === 'wa') e.ns.forEach(n => tone(n + 12, t, d * 1.1, 'sawtooth', 0.022, 0.18))
  if (e.part === 'taiko') e.tick ? hiss(t, 0.05, 5000, 0.07) : (tone(e.low ? 36 : 43, t, 0.22, 'sine', e.low ? 0.45 : 0.22, 0.004), hiss(t, 0.04, 1500, 0.05))
}
function tick() {
  if (!ac || ac.state !== 'running') return
  const spb = 60 / (data.bpm * speed)
  for (;;) {
    const wrap = i >= data.ev.length
    const e = data.ev[wrap ? 0 : i]
    const gap = wrap ? data.len - lastB + e.b : e.b - lastB
    let t = nextT + gap * spb
    // 画面をはなれた後などで予定が過去になったときだけ、今に合わせ直す
    if (t < ac.currentTime) { nextT += ac.currentTime + 0.05 - t; t = ac.currentTime + 0.05 }
    if (t > ac.currentTime + 0.2) break
    if (wrap) i = 0
    if (parts.has(e.part)) { play(e, t, spb); heard.push({ part: e.part, t }) }
    nextT = t; lastB = e.b; i++
  }
  while (heard.length > 80) heard.shift()
}
export function startMusic() {
  try {
    // iPhoneの消音(マナーモード)でも音楽が鳴るようにする(対応している版のみ)
    if (navigator.audioSession) navigator.audioSession.type = 'playback'
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)()
      master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ac.destination)
      noise = ac.createBuffer(1, ac.sampleRate / 4, ac.sampleRate)
      const a = noise.getChannelData(0); for (let k = 0; k < a.length; k++) a[k] = Math.random() * 2 - 1
    }
    if (ac.state !== 'running') ac.resume()
    if (!timer) timer = setInterval(tick, 40)
  } catch {}
}
if (typeof document !== 'undefined') document.addEventListener('pointerdown', () => { if (ac && ac.state !== 'running') ac.resume() }, true)
export function setSong(n) { cur = n; data = { ...build(SONGS[n]), bpm: SONGS[n].bpm }; i = 0; lastB = 0; heard.length = 0; if (ac) nextT = ac.currentTime + 0.25 }
setSong(0)
export function setParts(list) { parts = new Set(list) }
export function setSpeed(v) { speed = v }
// いま鳴った楽器を返す(キャラを音に合わせて跳ねさせる)
export function takeHeard() { const out = []; if (ac) while (heard.length && heard[0].t <= ac.currentTime) out.push(heard.shift().part); return out }
export function pauseMusic(p) { if (ac) p ? ac.suspend() : ac.resume() }
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.8 }
export function chime() { if (ac) [84, 88, 91, 96].forEach((m, k) => tone(m, ac.currentTime + k * 0.07, 0.5, 'sine', 0.08)) }
