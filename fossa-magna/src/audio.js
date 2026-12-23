let AC = null;
export let MUTED = false;
export const setMuted = (m) => { MUTED = m; };
const tone = (f, d = 0.12, type = 'sine', vol = 0.08, when = 0, slide = 0) => {
  if (MUTED) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f;
    const t = AC.currentTime + when;
    if (slide) o.frequency.linearRampToValueAtTime(Math.max(30, f + slide), t + d);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(AC.destination);
    o.start(t); o.stop(t + d + 0.03);
  } catch (e) {}
};
const noise = (d = 0.3, vol = 0.08, f = 800, when = 0) => {
  if (MUTED) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), c = b.getChannelData(0);
    for (let i = 0; i < n; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = AC.createBufferSource(), g = AC.createGain(), fl = AC.createBiquadFilter();
    fl.type = 'lowpass'; fl.frequency.value = f; s.buffer = b; g.gain.value = vol;
    s.connect(fl); fl.connect(g); g.connect(AC.destination); s.start(AC.currentTime + when);
  } catch (e) {}
};
export const sfx = {
  rumble: () => { tone(70, 0.35, 'sawtooth', 0.07, 0, -25); noise(0.3, 0.06, 300); },
  splash: () => { noise(0.45, 0.09, 2200); tone(500, 0.2, 'sine', 0.04, 0, 300); },
  pop: () => tone(880, 0.07, 'sine', 0.07, 0, 500),
  erupt: () => { noise(0.5, 0.1, 900); tone(110, 0.5, 'sawtooth', 0.07, 0, 120); },
  step: () => tone(260, 0.05, 'triangle', 0.04),
  cheer: () => [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.25, 'triangle', 0.07, i * 0.06)),
  tap: () => tone(520, 0.08, 'triangle'),
  spark: (n = 0) => tone(700 + (n % 8) * 70, 0.12, 'sine', 0.07),
  bump: () => tone(130, 0.28, 'sawtooth', 0.09, 0, -70),
  boost: () => tone(300, 0.2, 'triangle', 0.05, 0, 400),
  jump: () => tone(380, 0.16, 'square', 0.04, 0, 280),
  land: () => tone(170, 0.08, 'triangle', 0.07),
  fall: () => tone(420, 0.5, 'sine', 0.06, 0, -330),
  zone: () => { tone(440, 0.14, 'triangle', 0.06); tone(660, 0.2, 'triangle', 0.06, 0.12); },
  wet: () => { tone(900, 0.05, 'sine', 0.05); tone(1200, 0.06, 'sine', 0.04, 0.06); },
  heavy: () => tone(85, 0.4, 'sine', 0.13, 0, -20),
  light: () => tone(600, 0.1, 'sine', 0.05),
  no: () => tone(240, 0.22, 'sine', 0.06, 0, -50),
  good: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.2, 'triangle', 0.08, i * 0.09)),
  found: (n = 1) => { const b = [1, 1.122, 1.26][Math.min(Math.max(n, 1), 3) - 1]; [523, 659, 784, 1046, 1318, 1568, 2093].forEach((f, i) => tone(f * b, 0.34, 'triangle', 0.085, i * 0.07)); tone(130 * b, 0.6, 'sine', 0.14, 0, -30); tone(2637 * b, 0.5, 'sine', 0.04, 0.5); },
  arrive: () => { [392, 523, 659, 784].forEach((f, i) => tone(f, 0.25, 'triangle', 0.08, i * 0.12)); [523, 659, 784].forEach((f) => tone(f, 1.1, 'sine', 0.05, 0.55)); tone(1046, 0.9, 'triangle', 0.06, 0.6); },
  big: () => [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, 0.28, 'triangle', 0.08, i * 0.1)),
};

// BGM：Web Audioだけで鳴らす（外部素材なし）
let bgmTimer = null, bgmStep = 0, bgmNext = 0, bgmLen = 0.5, bgmLevel = 0;
const SCALE = [392, 440, 523.25, 587.33, 659.25, 784, 880];
const PAT = [0, 2, 4, 2, 3, 2, 1, 2, 0, 2, 4, 5, 4, 3, 2, 1];
const note = (f, t, d, vol) => {
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.05);
};
export const bgm = {
  start() {
    if (bgmTimer) return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { return; }
    bgmStep = 0; bgmNext = AC.currentTime + 0.1; bgmLen = 0.5; bgmLevel = 0;
    bgmTimer = setInterval(() => {
      while (bgmNext < AC.currentTime + 0.4) {
        if (!MUTED) {
          const i = PAT[bgmStep % PAT.length];
          note(SCALE[i], bgmNext, 0.7, 0.025);
          if (bgmStep % 4 === 0) note(SCALE[i] / 2, bgmNext, 1.4, 0.03);
          if (bgmLevel > 0.5) note(SCALE[i] * 2, bgmNext + bgmLen / 2, 0.3, 0.014);
        }
        bgmNext += bgmLen; bgmStep++;
      }
    }, 150);
  },
  intensity(x) { bgmLevel = Math.min(1, Math.max(0, x)); bgmLen = 0.5 - 0.2 * bgmLevel; },
  stop() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } },
};
