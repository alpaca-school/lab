let ac, timer, step = 0, nextT = 0;
export const sound = { bgm: true, sfx: true };
function ctx() { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); } if (ac.state === 'suspended') ac.resume(); return ac; }
function tone(f, t, d, type, vol) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.05); }
// 自作の曲（琉球音階 ド ミ ファ ソ シ）
const N = { C: 261.63, E: 329.63, F: 349.23, G: 392, B: 493.88, c: 523.25, e: 659.25, _: 0 };
const MELODY = 'CEFGEFG_GBcBG_F_EFGBcecBGFGFEC_C_'.split('');
const BASS = [130.81, 196, 174.61, 196];
function pump() { if (!ac) return; while (nextT < ac.currentTime + 0.4) { const n = N[MELODY[step % MELODY.length]]; if (n) tone(n, nextT, 0.42, 'triangle', 0.045); if (step % 4 === 0) tone(BASS[(step / 4) % 4], nextT, 1.0, 'sine', 0.05); step++; nextT += 0.3; } }
export function startBgm() { if (!sound.bgm || timer || !ctx()) return; nextT = ac.currentTime + 0.1; timer = setInterval(pump, 120); pump(); }
export function stopBgm() { clearInterval(timer); timer = null; }
export function sfx(kind) {
  if (!sound.sfx || !ctx()) return; const t = ac.currentTime;
  const S = { tap: [[660, 0, .08]], get: [[523, 0, .1], [784, .07, .12]], good: [[523, 0, .12], [659, .1, .12], [1046, .2, .3]], no: [[220, 0, .2], [185, .15, .25]], drop: [[1200, 0, .09], [800, .05, .1]], bubble: [[300, 0, .07], [450, .05, .07]] };
  (S[kind] || S.tap).forEach(([f, d, l]) => tone(f, t + d, l, 'sine', 0.12));
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopBgm(); else if (ac) startBgm(); });
