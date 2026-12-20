// 効果音とBGM：WebAudioの合成音だけ（音声ファイル・外部素材なし）
let ctx = null, master = null, on = true, timer = null, n = 0;
const NOTES = [262, 294, 330, 392, 440, 392, 330, 294]; // ドレミソラ（ペンタトニック）
export function unlockAudio() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    ctx = new C();
    master = ctx.createGain();
    master.gain.value = on ? 1 : 0;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  startBgm();
}
export function setSoundOn(v) { on = v; if (master) master.gain.value = v ? 1 : 0; }
export function tone(freq, dur = 0.08, type = 'triangle', vol = 0.05, delay = 0) {
  if (!ctx || !on) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  const t0 = ctx.currentTime + delay;
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function startBgm() {
  if (timer || !ctx) return;
  timer = setInterval(() => {
    if (!on || document.hidden) return;
    const f = NOTES[n % NOTES.length] * (n % 16 >= 8 ? 1.5 : 1);
    tone(f, 1.1, 'sine', 0.022);
    if (n % 4 === 0) tone(f / 2, 1.6, 'sine', 0.02);
    n++;
  }, 560);
}
