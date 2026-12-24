// 外部素材なし（Web Audio で自作）
let ctx = null, muted = false, bgmTimer = null, step = 0;
const NOTES = [523.25, 659.25, 698.46, 783.99, 987.77]; // 沖縄風の音階
const TUNE = [0, 1, 2, 3, -1, 3, 2, 1, 0, -1, 1, 3, 4, 3, -1, -1];
export function initAudio() {
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return;
  if (!ctx) ctx = new C();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
function tone(f, dur, vol, type = 'sine', to = null) {
  if (!ctx || muted) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  poko: (i = 0) => tone(300 + i * 45, 0.18, 0.16, 'sine', 760 + i * 70),
  tap: () => tone(440, 0.1, 0.08),
  ok: () => { tone(660, 0.14, 0.09); setTimeout(() => tone(880, 0.2, 0.09), 110); },
  soft: () => tone(260, 0.2, 0.07, 'triangle'),
  sizzle: () => tone(1500 + Math.random() * 900, 0.05, 0.02, 'square'),
  fanfare: () => [0, 1, 3, 4].forEach((n, i) => setTimeout(() => tone(NOTES[n], 0.35, 0.09, 'triangle'), i * 140)),
};
export function setMuted(v) { muted = v; }
export function startBgm() {
  if (bgmTimer) return;
  bgmTimer = setInterval(() => {
    if (document.hidden) return;
    const n = TUNE[step++ % TUNE.length];
    if (n >= 0) tone(NOTES[n] / 2, 0.5, 0.035, 'triangle');
  }, 420);
}
export function stopBgm() { clearInterval(bgmTimer); bgmTimer = null; step = 0; }
