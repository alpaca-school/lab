// かんたんな効果音（WebAudio）。音源ファイルは使わない。
let ac = null;
let muted = false;
const last = {};

export const setMutedSfx = (m) => {
  muted = m;
};

export function initAudio() {
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
  } catch (e) {
    ac = null;
  }
}

const gate = (k, gap) => {
  const n = performance.now();
  if (last[k] && n - last[k] < gap) return false;
  last[k] = n;
  return true;
};

function tone(f, d = 0.12, type = 'sine', v = 0.08, at = 0, to) {
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + d + 0.02);
}

function noise(d = 0.08, v = 0.06, f = 1800) {
  if (!ac || muted) return;
  const n = Math.floor(ac.sampleRate * d);
  const buf = ac.createBuffer(1, n, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const flt = ac.createBiquadFilter();
  flt.type = 'bandpass';
  flt.frequency.value = f;
  const g = ac.createGain();
  g.gain.value = v;
  src.connect(flt).connect(g).connect(ac.destination);
  src.start();
}

export const sfx = {
  water: () => gate('w', 70) && tone(520 + Math.random() * 300, 0.09, 'sine', 0.05, 0, 900),
  scrub: () => gate('s', 80) && noise(0.07, 0.08, 2200),
  ink: () => gate('i', 90) && tone(170 + Math.random() * 30, 0.08, 'triangle', 0.05),
  chip: () => gate('c', 70) && noise(0.05, 0.1, 3500),
  tap: () => tone(660, 0.07, 'triangle', 0.07),
  wrong: () => gate('x', 400) && tone(220, 0.2, 'sawtooth', 0.05, 0, 130),
  ok: () => {
    tone(660, 0.1, 'triangle', 0.08);
    tone(880, 0.12, 'triangle', 0.08, 0.09);
  },
  done: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.09, i * 0.1)),
  step: () => gate('p', 120) && tone(400, 0.05, 'square', 0.03),
};

export const vib = (p) => {
  try {
    if (!muted && navigator.vibrate) navigator.vibrate(p);
  } catch (e) {
    /* ignore */
  }
};

// ---------- BGM（WebAudio・外部音源なし）----------
// 琉球音階（ド・ミ・ファ・ソ・シ）のゆったりした繰り返し。音がなくても進められる。
const SCALE = [262, 330, 349, 392, 494, 523, 659];
const PATTERN = [0, 2, 3, 2, 1, 3, 4, 3, 5, 4, 3, 2, 3, 1, 0, 1];
let bgmTimer = 0;
let bgmStep = 0;
let bgmOn = false;
let bgmMuted = false;

function bgmNote() {
  if (!ac || bgmMuted || !bgmOn) return;
  const f = SCALE[PATTERN[bgmStep % PATTERN.length]];
  const t = ac.currentTime;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'triangle';
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.022, t + 0.06);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + 0.95);
  bgmStep++;
}

export const bgm = {
  start() {
    if (bgmOn) return;
    bgmOn = true;
    clearInterval(bgmTimer);
    bgmTimer = setInterval(bgmNote, 780);
  },
  stop() {
    bgmOn = false;
    clearInterval(bgmTimer);
    bgmTimer = 0;
  },
  setMuted(m) {
    bgmMuted = m;
  },
  get playing() {
    return bgmOn && !bgmMuted;
  },
};
