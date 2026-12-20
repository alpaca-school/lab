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
export const sfx = {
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
  big: () => [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, 0.28, 'triangle', 0.08, i * 0.1)),
};
