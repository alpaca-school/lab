// BGM と効果音。外部の音源は使わず、Web Audio で作る。
// 音のオン・オフ（setMuted）で、BGM と効果音の両方が止まる。
// iPhone では、タップの中で unlock() を呼んでから鳴らし始める。

const NOTE_BASE = 261.63; // ド
const SCALE = [0, 4, 5, 7, 11]; // 琉球音階（ド・ミ・ファ・ソ・シ）
const freqOf = (idx, oct = 0) =>
  NOTE_BASE * Math.pow(2, (12 * (Math.floor(idx / 5) + oct) + SCALE[((idx % 5) + 5) % 5]) / 12);

// 8分音符 32こぶんの旋律（-1 は休み）。ゆったり、あかるく。
const MELODY = [
  5, -1, 6, -1, 7, -1, 6, 5, 4, -1, -1, 3, 4, -1, -1, -1,
  3, -1, 4, -1, 5, -1, 4, 3, 2, -1, -1, 1, 0, -1, -1, -1
];
const BASS = [0, -1, -1, -1, 3, -1, -1, -1, 0, -1, -1, -1, 4, -1, -1, -1];
const BPM = 92;

let ctx = null;
let master = null;
let bgmGain = null;
let bgmFilter = null;
let sfxGain = null;
let muted = false;
let bgmWanted = false;
let timer = null;
let step = 0;
let nextTime = 0;
let lastMood = 0.5;

function build() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 1;
  master.connect(ctx.destination);
  bgmFilter = ctx.createBiquadFilter();
  bgmFilter.type = "lowpass";
  bgmFilter.frequency.value = 2400;
  bgmGain = ctx.createGain();
  bgmGain.gain.value = 0.32;
  bgmFilter.connect(bgmGain);
  bgmGain.connect(master);
  sfxGain = ctx.createGain();
  sfxGain.gain.value = 0.7;
  sfxGain.connect(master);
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else if (!muted) ctx.resume().catch(() => {});
  });
  return ctx;
}

function pluck(freq, t, vol, dur) {
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const g = ctx.createGain();
  o1.type = "triangle";
  o2.type = "sine";
  o1.frequency.setValueAtTime(freq, t);
  o2.frequency.setValueAtTime(freq * 2, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const g2 = ctx.createGain();
  g2.gain.value = 0.25;
  o1.connect(g);
  o2.connect(g2);
  g2.connect(g);
  g.connect(bgmFilter);
  o1.start(t);
  o2.start(t);
  o1.stop(t + dur + 0.05);
  o2.stop(t + dur + 0.05);
}

function schedule() {
  if (!ctx || muted || !bgmWanted) return;
  const stepDur = 60 / BPM / 2;
  while (nextTime < ctx.currentTime + 0.5) {
    const m = MELODY[step % MELODY.length];
    if (m >= 0) pluck(freqOf(m, 0), nextTime, 0.34, 0.55);
    const b = BASS[step % BASS.length];
    if (b >= 0) pluck(freqOf(b, -1), nextTime, 0.3, 0.9);
    step += 1;
    nextTime += stepDur;
  }
}

function startBgm() {
  if (!ctx || muted || timer) return;
  nextTime = ctx.currentTime + 0.08;
  timer = setInterval(schedule, 120);
  schedule();
}

function stopBgm() {
  if (timer) clearInterval(timer);
  timer = null;
}

function tone(freq, t, dur, type = "sine", vol = 0.5) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(sfxGain);
  o.start(t);
  o.stop(t + dur + 0.03);
}

const SFX = {
  tap: (t) => tone(660, t, 0.08, "sine", 0.35),
  tick: (t) => tone(1040, t, 0.035, "triangle", 0.12),
  ok: (t) => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * 0.08, 0.22, "triangle", 0.4)),
  ng: (t) => {
    tone(260, t, 0.16, "sawtooth", 0.18);
    tone(196, t + 0.14, 0.26, "sawtooth", 0.18);
  },
  step: (t) => tone(880, t, 0.12, "sine", 0.3),
  clear: (t) =>
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      tone(f, t + i * 0.12, 0.3, "triangle", 0.4)
    ),
  over: (t) => [392, 330, 262, 196].forEach((f, i) => tone(f, t + i * 0.18, 0.34, "sine", 0.35))
};

export const audio = {
  // タップの中で呼ぶ。iPhone は、ここで初めて音が使えるようになる。
  unlock() {
    if (!build()) return;
    if (ctx.state !== "running" && !muted) ctx.resume().catch(() => {});
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
    } catch (e) {
      /* 音が使えなくても進められる */
    }
  },
  startBgm() {
    bgmWanted = true;
    if (!build()) return;
    if (!muted) {
      ctx.resume().catch(() => {});
      startBgm();
    }
  },
  setMuted(m) {
    muted = m;
    if (!ctx) return;
    master.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.02);
    if (m) {
      stopBgm();
      setTimeout(() => {
        if (muted && ctx.state === "running") ctx.suspend().catch(() => {});
      }, 150);
    } else {
      ctx.resume().then(() => {
        if (bgmWanted) startBgm();
      }).catch(() => {});
    }
  },
  isMuted: () => muted,
  // 太陽が高いほど、音をあかるくする（動きと音を合わせる）
  setMood(altDeg) {
    if (!ctx || !bgmFilter) return;
    const k = Math.max(0, Math.min(1, altDeg / 70));
    if (Math.abs(k - lastMood) < 0.01) return;
    lastMood = k;
    bgmFilter.frequency.setTargetAtTime(700 + k * 3200, ctx.currentTime, 0.1);
  },
  sfx(name) {
    if (muted || !build()) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const f = SFX[name] || SFX.tap;
    f(ctx.currentTime + 0.005);
  }
};
