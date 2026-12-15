import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import Alpaca3D from './Alpaca3D.jsx';
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, SphereGeometry, CylinderGeometry, Mesh } from 'three';

/* ============ ルビ（《》記法）。画面の文字は小5までの漢字＋ルビ、6年以上はひらがな ============ */
const RUBY = /([㐀-鿿々〆]+)《([^》\n]+)》/g;
function R({ t }) {
  const s = String(t ?? '');
  const out = [];
  let c = 0, m, i = 0;
  RUBY.lastIndex = 0;
  while ((m = RUBY.exec(s)) !== null) {
    if (m.index > c) out.push(s.slice(c, m.index));
    out.push(<ruby key={i++}>{m[1]}<rt>{m[2]}</rt></ruby>);
    c = m.index + m[0].length;
  }
  if (c < s.length) out.push(s.slice(c));
  return <span className="r">{out}</span>;
}

/* ============ 物理・音 ============ */
const F0 = 130.81; // 長さ1・はり1 の基準（ド）。かんたんなモデル
const freqOf = (L, T) => (F0 * Math.sqrt(T)) / L; // f = (1/2L)√(T/μ)
const DEFAULTS = { L: 1, T: 1, S: 0.6 };
const SOL = ['ド','ド♯','レ','レ♯','ミ','ファ','ファ♯','ソ','ソ♯','ラ','ラ♯','シ'];
const noteName = (f) => SOL[(((Math.round(12 * Math.log2(f / 261.63))) % 12) + 12) % 12];
const cents = (f, t) => 1200 * Math.log2(f / t);
const HARM = [1, 0.4, 0.2, 0.1];
const HSUM = HARM.reduce((a, b) => a + b, 0);

let muted = false;
let actx = null;
const ac = () => {
  if (!actx) { const C = window.AudioContext || window.webkitAudioContext; actx = new C(); }
  if (actx.state === 'suspended') actx.resume();
  return actx;
};
window.SanshinAudio = { unlock: () => { try { ac(); } catch (e) {} } };

const bus = { t0: -1e6, S: 0.6, f: 130 };

/* --- BGM（外部素材なし・Web Audio・琉球音階のゆったりした反復） --- */
const bgm = { on: false, timer: null, next: 0, step: 0, gain: null };
const SEQ = [0, 4, 7, 4, 5, 4, 0, null, 7, 11, 7, 4, 5, 4, 0, null];
function bgmNote(c, t, n) {
  if (n == null) return;
  const f = 261.63 * Math.pow(2, n / 12);
  const o = c.createOscillator(); const g = c.createGain();
  o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.03, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
  o.connect(g); g.connect(bgm.gain);
  o.start(t); o.stop(t + 0.75);
}
function bgmStart() {
  if (bgm.on || muted) return;
  try {
    const c = ac();
    bgm.on = true;
    bgm.gain = c.createGain(); bgm.gain.gain.value = 1; bgm.gain.connect(c.destination);
    bgm.next = c.currentTime + 0.15; bgm.step = 0;
    bgm.timer = setInterval(() => {
      const cc = ac();
      while (bgm.next < cc.currentTime + 0.35) {
        bgmNote(cc, bgm.next, SEQ[bgm.step % SEQ.length]);
        bgm.next += 0.42; bgm.step++;
      }
    }, 120);
  } catch (e) { bgm.on = false; }
}
function bgmStop() {
  if (bgm.timer) clearInterval(bgm.timer);
  bgm.timer = null;
  if (bgm.on && bgm.gain) { try { bgm.gain.disconnect(); } catch (e) {} }
  bgm.on = false; bgm.gain = null;
}
function bgmDuck() { // 弾いた音を聞きやすくするため、BGMをいったん下げる
  if (!bgm.on || !bgm.gain) return;
  const g = bgm.gain.gain; const t = ac().currentTime;
  g.cancelScheduledValues(t); g.setTargetAtTime(0.05, t, 0.03); g.setTargetAtTime(1, t + 1.6, 0.5);
}

function pluckSound(f, S) {
  if (muted) return;
  try {
    const c = ac(); const t = c.currentTime;
    const out = c.createGain();
    const peak = 0.04 + 0.5 * S * S;
    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(peak, t + 0.006);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
    out.connect(c.destination);
    HARM.forEach((h, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.type = 'sine'; o.frequency.value = f * (i + 1);
      g.gain.setValueAtTime(h / HSUM, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8 / Math.sqrt(i + 1));
      o.connect(g); g.connect(out); o.start(t); o.stop(t + 1.9);
    });
    const nb = c.createBuffer(1, 800, c.sampleRate); const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const ns = c.createBufferSource(); ns.buffer = nb;
    const ng = c.createGain(); ng.gain.value = 0.12 * S;
    ns.connect(ng); ng.connect(c.destination); ns.start(t);
  } catch (e) {}
}
function chime(ok) {
  if (muted) return;
  try {
    const c = ac(); const t = c.currentTime;
    (ok ? [523, 659, 784] : [220, 196]).forEach((f, i) => {
      const o = c.createOscillator(); const g = c.createGain();
      o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.1);
      g.gain.linearRampToValueAtTime(0.12, t + i * 0.1 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.1 + 0.3);
      o.connect(g); g.connect(c.destination); o.start(t + i * 0.1); o.stop(t + i * 0.1 + 0.35);
    });
  } catch (e) {}
}
function doPluck(f, S) {
  bus.t0 = performance.now(); bus.S = S; bus.f = f;
  bgmDuck();
  pluckSound(f, S);
}

/* ============ データ ============ */
const R_ = { E: 2 ** (4 / 12), F: 2 ** (5 / 12), G: 2 ** (7 / 12), B: 2 ** (11 / 12), C2: 2 };
const STAGES = [
  { id: 1, icon: '📏', title: '短《みじか》い 糸《いと》', free: ['L'], judge: 'p', tolP: 70,
    goal: '糸《いと》の 長《なが》さを かえて、お客《きゃく》さんの 音《おと》に 合《あ》わせよう',
    orders: [{ t: { L: 0.8 } }, { t: { L: 0.62 } }, { t: { L: 0.9 } }, { t: { L: 0.5 } }] },
  { id: 2, icon: '🔧', title: '糸《いと》を 張《は》ろう', free: ['T'], judge: 'p', tolP: 70,
    goal: 'カラクイを まわして 糸《いと》の 張《は》りを かえよう',
    orders: [{ t: { T: 1.6 } }, { t: { T: 0.6 } }, { t: { T: 1.3 } }, { t: { T: 2 } }] },
  { id: 3, icon: '🔊', title: '強《つよ》く ひく', free: ['S'], judge: 'v', tolP: 70,
    goal: 'ひく 強《つよ》さで 音《おと》の 大《おお》きさを 合《あ》わせよう',
    orders: [{ t: { S: 0.9 } }, { t: { S: 0.3 } }, { t: { S: 0.65 } }, { t: { S: 0.15 } }] },
  { id: 4, icon: '🎛️', title: '全部《ぜんぶ》 つかおう', free: ['L', 'T', 'S'], judge: 'pv', tolP: 50,
    goal: '長《なが》さ、張《は》り、強《つよ》さを 組《く》み 合《あ》わせて ぴったり 合《あ》わせよう',
    orders: [{ t: { L: 0.7, T: 1.4, S: 0.8 } }, { t: { L: 0.9, T: 0.7, S: 0.4 } }, { t: { L: 0.55, T: 1, S: 0.3 } }, { t: { L: 0.75, T: 1.8, S: 0.9 } }] },
  { id: 5, icon: '🎶', title: 'りゅうきゅう 音階《おんかい》', free: ['L', 'T', 'S'], judge: 'p', tolP: 40,
    goal: 'ド・ミ・ファ・ソ・シ・ドの 音《おと》を 出《だ》そう',
    orders: [{ t: { f: F0 * R_.E }, note: 'ミ' }, { t: { f: F0 * R_.F }, note: 'ファ' }, { t: { f: F0 * R_.G }, note: 'ソ' }, { t: { f: F0 * R_.B }, note: 'シ' }, { t: { f: F0 * R_.C2 }, note: '高《たか》い ド' }] },
];
const DISC = {
  Lm: ['📏', '糸《いと》が 短《みじか》いと、音《おと》が 高《たか》く なる'],
  Lp: ['📏', '糸《いと》が 長《なが》いと、音《おと》が 低《ひく》く なる'],
  Tp: ['🔧', '糸《いと》を 強《つよ》く 張《は》ると、音《おと》が 高《たか》く なる'],
  Tm: ['🔧', '糸《いと》を ゆるめると、音《おと》が 低《ひく》く なる'],
  Sp: ['🔊', '強《つよ》く ひくと、音《おと》が 大《おお》きく なる（高《たか》さは そのまま）'],
  Sm: ['🔈', '弱《よわ》く ひくと、音《おと》が 小《ちい》さく なる（高《たか》さは そのまま）'],
};
const SHOP = [
  { id: 'roof', icon: '🏠', name: '赤《あか》がわらの 屋根《やね》', cost: 8 },
  { id: 'hibi', icon: '🌺', name: 'ハイビスカス', cost: 10 },
  { id: 'shisa', icon: '🦁', name: 'シーサー', cost: 12 },
  { id: 'lamp', icon: '🏮', name: 'ちょうちん', cost: 15 },
];
const WHO = ['シーサー', 'ヤンバルクイナ', 'ジンベエザメ'];

const SAVE = 'sanshin-oto-v1';
const loadSave = () => {
  try { return { coins: 0, stars: {}, disc: {}, items: {}, ...JSON.parse(localStorage.getItem(SAVE)) }; }
  catch (e) { return { coins: 0, stars: {}, disc: {}, items: {} }; }
};
const writeSave = (s) => { try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch (e) {} };

const tgt = (o) => {
  const t = { ...DEFAULTS, ...o.t };
  return { f: o.t.f ?? freqOf(t.L, t.T), S: t.S };
};
const orderLine = (stage, o) => {
  if (o.note) return `「${o.note}」の 音《おと》を ください！`;
  const { f, S } = tgt(o);
  const parts = [];
  if (stage.judge.includes('p')) {
    const r = f / F0;
    parts.push(r > 1.5 ? 'とっても 高《たか》い 音《おと》' : r > 1.12 ? 'ちょっと 高《たか》い 音《おと》' : r < 0.85 ? '低《ひく》い 音《おと》' : 'ふつうの 高《たか》さの 音《おと》');
  }
  if (stage.judge.includes('v')) {
    parts.push(S > 0.75 ? '大《おお》きな 音《おと》' : S < 0.35 ? '小《ちい》さな 音《おと》' : 'ふつうの 大《おお》きさ');
  }
  return parts.join('で、') + 'を おねがいさー！';
};

const goScreen = (id) => { try { window.LabCore.showScreen(id); } catch (e) {} };

/* ============ キャラクター ============ */
const mouth = (m) => (m === 'happy' ? 'M41 52 Q50 62 59 52' : m === 'sad' ? 'M42 59 Q50 52 58 59' : 'M44 54 Q50 58 56 54');
function Alpaca({ size = 84, mood = 'idle' }) {
  return (
    <svg viewBox="0 0 100 130" width={size} height={size * 1.3} className={'bob ' + mood} aria-hidden="true">
      <ellipse cx="50" cy="114" rx="28" ry="15" fill="#fff4e0" />
      <rect x="39" y="48" width="22" height="66" rx="11" fill="#fff4e0" />
      <path d="M35 70 Q50 82 65 70 L66 80 Q50 92 34 80Z" fill="#ff6f61" />
      <circle cx="50" cy="76" r="3" fill="#f5b83d" />
      <ellipse cx="32" cy="24" rx="5" ry="12" fill="#fff4e0" transform="rotate(-18 32 24)" />
      <ellipse cx="68" cy="24" rx="5" ry="12" fill="#fff4e0" transform="rotate(18 68 24)" />
      <ellipse cx="50" cy="40" rx="23" ry="21" fill="#fff4e0" />
      <circle cx="50" cy="19" r="14" fill="#fffaf0" />
      <circle cx="40" cy="17" r="8" fill="#fffaf0" /><circle cx="60" cy="17" r="8" fill="#fffaf0" />
      <ellipse className="blink" cx="41" cy="39" rx="2.6" ry="3.6" fill="#2b2b3a" />
      <ellipse className="blink" cx="59" cy="39" rx="2.6" ry="3.6" fill="#2b2b3a" />
      <circle cx="35" cy="46" r="4" fill="#ffb3a7" opacity=".7" /><circle cx="65" cy="46" r="4" fill="#ffb3a7" opacity=".7" />
      <ellipse cx="50" cy="48" rx="9" ry="6" fill="#f3d9c2" />
      <path d={mouth(mood)} stroke="#7a4b3a" strokeWidth="1.8" fill="none" strokeLinecap="round" transform="translate(0,-1)" />
    </svg>
  );
}
function Customer({ who = 0, mood = 'idle', size = 70 }) {
  const m = mood;
  const eyes = (y = 38) => (<>
    <circle className="blink" cx="40" cy={y} r="4" fill="#fff" /><circle className="blink" cx="60" cy={y} r="4" fill="#fff" />
    <circle cx="40" cy={y} r="2.2" fill="#222" /><circle cx="60" cy={y} r="2.2" fill="#222" />
  </>);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={'bob ' + m} style={{ animationDelay: who * 0.3 + 's' }} aria-hidden="true">
      {who === 0 && (<g>
        {[...Array(10)].map((_, i) => { const a = (i / 10) * Math.PI * 2; return <circle key={i} cx={50 + 36 * Math.cos(a)} cy={50 + 36 * Math.sin(a)} r="11" fill="#d94a3a" />; })}
        <circle cx="50" cy="50" r="31" fill="#f2a03d" />
        <ellipse cx="50" cy="60" rx="15" ry="10" fill="#ffd9a0" />
        <path d={m === 'sad' ? 'M38 66 Q50 58 62 66' : 'M38 58 Q50 72 62 58'} fill={m === 'sad' ? 'none' : '#7a1f1a'} stroke="#7a1f1a" strokeWidth="2" />
        <circle cx="50" cy="52" r="4" fill="#7a3b1f" />
        {eyes(40)}<path d="M33 32 Q40 28 46 32 M54 32 Q60 28 67 32" stroke="#7a3b1f" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>)}
      {who === 1 && (<g>
        <ellipse cx="50" cy="66" rx="30" ry="26" fill="#2f3b4c" />
        <circle cx="50" cy="38" r="22" fill="#2f3b4c" />
        <path d="M30 70 Q50 60 70 70" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="4 4" />
        <path d="M44 44 L64 48 L46 54Z" fill="#e63950" />
        <circle className="blink" cx="42" cy="34" r="4" fill="#fff" /><circle cx="42.8" cy="34" r="2" fill="#111" />
        <circle className="blink" cx="58" cy="34" r="4" fill="#fff" /><circle cx="58.8" cy="34" r="2" fill="#111" />
        <rect x="40" y="88" width="4" height="10" fill="#e63950" /><rect x="58" y="88" width="4" height="10" fill="#e63950" />
        {m === 'happy' && <path d="M40 58 Q50 66 60 58" stroke="#fff" strokeWidth="2" fill="none" />}
      </g>)}
      {who === 2 && (<g>
        <ellipse cx="50" cy="52" rx="40" ry="28" fill="#3b82a6" />
        <path d="M10 56 Q50 82 90 56 L90 66 Q50 92 10 66Z" fill="#cfe9f2" />
        {[[28, 38], [44, 32], [60, 38], [74, 46], [36, 50], [54, 48], [70, 56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.5" fill="#fff" opacity=".85" />)}
        {eyes(46)}
        <path d={m === 'sad' ? 'M36 64 Q50 58 64 64' : 'M34 60 Q50 74 66 60'} stroke="#173b52" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>)}
    </svg>
  );
}

/* ============ 三線 ============ */
const NUT = 30, BR = 262, SX = [144, 150, 156];
function Sanshin({ L, T, S, pk, onPluck }) {
  const refs = useRef([]);
  const pr = useRef({ L, T, S });
  pr.current = { L, T, S };
  const ys = BR - L * (BR - NUT);
  useEffect(() => {
    let id;
    const loop = (now) => {
      const { L, T } = pr.current;
      const f = freqOf(L, T);
      const y0 = BR - L * (BR - NUT);
      const age = now - bus.t0;
      const amp = age < 2200 ? 6.5 * bus.S * Math.exp(-age / 800) : 0;
      const vf = Math.min(26, Math.max(7, 7 + 5 * Math.log2(f / 100)));
      const w = Math.cos(2 * Math.PI * vf * (now / 1000));
      SX.forEach((x, i) => {
        const el = refs.current[i]; if (!el) return;
        let d = '';
        for (let k = 0; k <= 14; k++) {
          const u = k / 14;
          const dx = amp * Math.sin(Math.PI * u) * w * (1 - i * 0.12);
          d += (k ? 'L' : 'M') + (x + dx).toFixed(2) + ' ' + (y0 + (BR - y0) * u).toFixed(2);
        }
        el.setAttribute('d', d);
      });
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);
  const tension = (T - 1) * 130;
  const sw = 1.1 + (T - 0.5) * 0.35;
  return (
    <svg viewBox="0 0 300 336" className="sanshin" role="img" aria-label="さんしん。いとを タップすると ひけます" onPointerDown={(e) => { e.preventDefault(); onPluck(); }}>
      <defs>
        <pattern id="snake" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="16" height="16" fill="#2a2f45" />
          <rect width="8" height="8" fill="#3b4268" /><rect x="8" y="8" width="8" height="8" fill="#3b4268" />
        </pattern>
        <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#5a2f1c" /><stop offset=".5" stopColor="#8a4b2b" /><stop offset="1" stopColor="#5a2f1c" /></linearGradient>
      </defs>
      <rect x="136" y="6" width="28" height="276" rx="8" fill="url(#wood)" />
      <rect x="124" y="2" width="52" height="22" rx="10" fill="#6b3a22" />
      <rect x="74" y="226" width="152" height="104" rx="34" fill="#c4572f" />
      <rect x="84" y="236" width="132" height="84" rx="26" fill="url(#snake)" stroke="#f6e7c8" strokeWidth="3" />
      <circle cx="150" cy="278" r="8" fill="#f5b83d" opacity=".9" />
      <rect x="120" y="258" width="60" height="8" rx="3" fill="#f6e7c8" />
      {[[116, 12], [184, 12], [184, 36]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x},${y})`}>
          <circle r="9" fill="#f6e7c8" stroke="#6b3a22" strokeWidth="2" />
          <g style={{ transform: `rotate(${tension}deg)`, transition: 'transform .15s' }}>
            <rect x="-1.6" y="-8" width="3.2" height="9" rx="1.5" fill="#e63950" />
          </g>
        </g>
      ))}
      {SX.map((x, i) => <line key={'d' + i} x1={x} y1={NUT} x2={x} y2={ys} stroke="#b9b09a" strokeWidth="0.9" opacity=".6" />)}
      {SX.map((x, i) => <path key={i} ref={(el) => (refs.current[i] = el)} stroke={i === 0 ? '#ffd166' : '#fff4d6'} strokeWidth={sw} fill="none" strokeLinecap="round" />)}
      <g style={{ transition: 'transform .12s' }} transform={`translate(0,${ys})`}>
        <rect x="124" y="-7" width="52" height="14" rx="7" fill="#ff6f61" stroke="#fff" strokeWidth="2" />
        <text x="150" y="4" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="800">おさえる</text>
      </g>
      <g transform={`translate(0,${(ys + BR) / 2})`}>
        <g key={pk} className="pick" style={{ '--pull': `${-8 - S * 26}px` }}>
          <path d="M172 0 L214 -14 L214 14Z" fill="#f5b83d" stroke="#8a4b2b" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
      <text x="150" y="324" textAnchor="middle" fontSize="11" fill="#f6e7c8" fontWeight="800" opacity=".9">さんしん</text>
    </svg>
  );
}

function SanshinInteractive({L,T,S,pk,onPluck,onL,onT,onS}) {
  const cv=useRef(null), live=useRef({L,T,S,pk}), drag=useRef(null);
  const [ready,setReady]=useState(false);
  live.current={L,T,S,pk};
  useEffect(()=>{
    const canvas=cv.current;
    let renderer;
    try { renderer=new WebGLRenderer({canvas,alpha:true,antialias:true}); } catch { return; }
    const scene=new Scene(), camera=new PerspectiveCamera(36,1,.1,30);
    camera.position.set(0,0,8.5); camera.lookAt(0,0,0);
    scene.add(new HemisphereLight(0xe4f6ff,0x80634b,1.7));
    const light=new DirectionalLight(0xffffff,2.5);light.position.set(3,5,5);scene.add(light);
    const root=new Group();scene.add(root);
    const material=(color)=>new MeshStandardMaterial({color,roughness:.65});
    const wood=material(0x63391f), rim=material(0xc07a35), skin=material(0xe2c399), dark=material(0x3c302c), ivory=material(0xffe7b0), red=material(0xf66d51), pickMat=material(0xffe6bd);
    const ball=new SphereGeometry(1,20,14), cylinder=new CylinderGeometry(1,1,1,16);
    const add=(parent,geo,mat,x,y,z,sx,sy,sz)=>{const m=new Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;};
    add(root,ball,rim,0,-1.65,0,.91,.72,.28);
    add(root,ball,skin,0,-1.65,.20,.80,.61,.13);
    for(let k=0;k<5;k++)for(let j=0;j<5;j++){const x=(k-2)*.22,y=(j-2)*.18;if(x*x/.56+y*y/.32<.85)add(root,ball,dark,x,-1.65+y,.325,.085,.055,.012);}
    add(root,cylinder,wood,0,.35,0,.14,3.45,.12);
    add(root,ball,wood,0,2.03,0,.24,.31,.16);
    add(root,ball,ivory,0,-1.55,.35,.30,.065,.055);
    const pegs=[];
    [[-1,2.12],[1,1.93],[-1,1.72]].forEach(([side,y])=>{
      const peg=new Group();peg.position.set(side*.13,y,0);root.add(peg);
      add(peg,cylinder,wood,side*.20,0,0,.07,.42,.07).rotation.z=Math.PI/2;
      add(peg,ball,rim,side*.43,0,0,.15,.21,.085);
      add(peg,ball,ivory,side*.43,.13,0,.055,.055,.09);
      pegs.push(peg);
    });
    const strings=[-.065,0,.065].map(x=>add(root,cylinder,ivory,x,0,.18,.012,1,.012));
    const upper=[-.065,0,.065].map(x=>add(root,cylinder,ivory,x,0,.18,.009,1,.009));
    const marker=add(root,ball,red,0,1.6,.24,.25,.085,.09);
    const pick=new Group();pick.position.set(.48,-1.1,.40);root.add(pick);
    const pickGeo=new CylinderGeometry(.018,.12,.49,16);
    const tip=add(pick,pickGeo,pickMat,-.15,-.025,0,1,1,.68);tip.rotation.z=Math.PI/2+.24;
    const grip=add(pick,ball,pickMat,.15,.025,0,.21,.115,.075);grip.rotation.z=.15;
    let raf=0, lastPk=live.current.pk, struck=-1e6, shownT=live.current.T, shownL=live.current.L;
    const fit=()=>{const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};
    const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(fit):null;resize?.observe(canvas);window.addEventListener('resize',fit);fit();setReady(true);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frame=(now)=>{const q=live.current;if(q.pk!==lastPk){lastPk=q.pk;struck=now;}
      shownT+= (q.T-shownT)*(reduced?1:.24);shownL+=(q.L-shownL)*(reduced?1:.24);
      const top=-1.55+3.15*shownL;marker.position.y=top;marker.visible=!!onL;
      pegs.forEach(p=>p.rotation.x=(shownT-1)*Math.PI*2);
      const age=now-struck, pulse=reduced?0:Math.max(0,1-age/650)*Math.sin(age*.035)*q.S;
      strings.forEach((s,i)=>{s.position.y=(top-1.55)/2;s.scale.y=top+1.55;s.position.x=(i-1)*.065+pulse*.055;});
      upper.forEach(s=>{s.position.y=(top+1.9)/2;s.scale.y=Math.max(.01,1.9-top);});
      pick.position.x=.48-pulse*.28;pick.rotation.z=-q.S*.3+pulse*.5;
      if(!document.hidden)renderer.render(scene,camera);raf=requestAnimationFrame(frame);
    };raf=requestAnimationFrame(frame);
    return()=>{cancelAnimationFrame(raf);resize?.disconnect();window.removeEventListener('resize',fit);ball.dispose();cylinder.dispose();pickGeo.dispose();[wood,rim,skin,dark,ivory,red,pickMat].forEach(m=>m.dispose());renderer.dispose();};
  },[]);
  const clamp=(v,min,max)=>Math.round(Math.max(min,Math.min(max,v))*100)/100;
  const pressPosition=e=>{const rect=e.currentTarget.getBoundingClientRect(),y=(e.clientY-rect.top)/rect.height;onL?.(clamp((.78-y)/.57,.5,1));};
  const down=e=>{if(!ready||drag.current)return;const rect=e.currentTarget.getBoundingClientRect(), y=(e.clientY-rect.top)/rect.height;
    const mode=y<.23?'T':y<.67?'L':'P';
    if((mode==='T'&&!onT)||(mode==='L'&&!onL))return;
    drag.current={id:e.pointerId,mode,x:e.clientX,y:e.clientY,v:mode==='T'?live.current.T:live.current.S,moved:false};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();
    if(mode==='L')pressPosition(e);};
  const move=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>4)d.moved=true;
    if(d.mode==='T')onT?.(clamp(d.v+(dx-dy)/160,.5,2));
    if(d.mode==='L')pressPosition(e);
    if(d.mode==='P'&&onS&&d.moved)onS(clamp(.1+Math.abs(dx)/100,.1,1));};
  const end=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;drag.current=null;if(e.type==='pointerup'&&d.mode==='P')onPluck();};
  const knobDrag=useRef(null);
  const knobAngle=e=>{const r=e.currentTarget.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);};
  const knobDown=e=>{if(!onT||knobDrag.current)return;knobDrag.current={id:e.pointerId,angle:knobAngle(e),value:live.current.T};e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault();};
  const knobMove=e=>{const d=knobDrag.current;if(!d||d.id!==e.pointerId)return;const angle=knobAngle(e);let delta=angle-d.angle;if(delta>Math.PI)delta-=2*Math.PI;if(delta< -Math.PI)delta+=2*Math.PI;d.angle=angle;d.value=Math.max(.5,Math.min(2,d.value+delta/(2*Math.PI)));onT(clamp(d.value,.5,2));};
  const knobEnd=e=>{if(knobDrag.current?.id===e.pointerId)knobDrag.current=null;};
  const h=React.createElement;
  return h('div',{className:'instrument3d'},onT&&h('div',{className:'karakui-panel'},h('div',{className:'karakui-label'},'カラクイ'),h('div',{className:'karakui-controls'},h('button',{type:'button',className:'karakui-step',onClick:()=>onT(clamp(T-.02,.5,2)),'aria-label':'ゆるめる'},'−'),h('button',{type:'button',className:'karakui-knob','aria-label':'カラクイを まわす',onPointerDown:knobDown,onPointerMove:knobMove,onPointerUp:knobEnd,onPointerCancel:knobEnd,onLostPointerCapture:knobEnd,onKeyDown:e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();onT(clamp(T+(['ArrowRight','ArrowUp'].includes(e.key)?.02:-.02),.5,2));}}},h('span',{className:'karakui-grip',style:{transform:'rotate('+((T-1)*360)+'deg)'}})),h('button',{type:'button',className:'karakui-step',onClick:()=>onT(clamp(T+.02,.5,2)),'aria-label':'きつくする'},'＋')),h('div',{className:'karakui-caption'},'ゆるめる ←　→ きつく')),!ready&&h(Sanshin,{L,T,S,pk,onPluck}),h('canvas',{ref:cv,className:'sanshin3d'+(ready?' ready':''),role:'img','aria-label':'さんしん',onPointerDown:down,onPointerMove:move,onPointerUp:end,onPointerCancel:end,onLostPointerCapture:end}),ready&&h('div',{className:'instrument-hint'},[onT?'カラクイを まわす':'',onL?'さおを おさえる':'',onS?'よこに はじく':'どうを タップして ひく'].filter(Boolean).join(' ・ ')));
}

/* ============ オシロスコープ ============ */
function Scope({ get }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current; const g = cv.getContext('2d'); let id;
    const fit = () => { const r = cv.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); cv.width = r.width * d; cv.height = r.height * d; };
    fit(); window.addEventListener('resize', fit);
    const WIN = 0.03;
    const wave = (W, H, f, A, ph, style, lw, dash) => {
      g.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const t = (x / W) * WIN + ph;
        let v = 0; HARM.forEach((h, i) => (v += h * Math.sin(2 * Math.PI * f * (i + 1) * t)));
        v /= HSUM * 0.78;
        const y = H / 2 - v * A * H * 0.40;
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = style; g.lineWidth = lw; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]);
    };
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (now) => {
      const { f, A, tf, tA } = get();
      const W = cv.width, H = cv.height, d = W / (cv.getBoundingClientRect().width || 1) || 1;
      g.clearRect(0, 0, W, H);
      g.fillStyle = '#0f2a3d'; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 1;
      for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo((W / 6) * i, 0); g.lineTo((W / 6) * i, H); g.stroke(); }
      for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, (H / 4) * i); g.lineTo(W, (H / 4) * i); g.stroke(); }
      const ph = reduce ? 0 : (now / 1000) * 0.012;
      if (tf) wave(W, H, tf, tA, ph, '#ff8a7a', 2.2 * d, [8 * d, 6 * d]);
      const age = now - bus.t0;
      const glow = age < 600 ? 1 - age / 600 : 0;
      g.shadowColor = '#3ef0dc'; g.shadowBlur = (6 + glow * 18) * d;
      wave(W, H, f, A, ph, '#3ef0dc', (2.6 + glow * 2) * d);
      g.shadowBlur = 0;
      id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', fit); };
  }, []);
  return <canvas ref={ref} className="scope" role="img" aria-label="音の 波の ずです" />;
}

/* ============ 部品 ============ */
function Slider({ icon, label, lo, hi, min, max, v, on, locked }) {
  return (
    <div className={'sl' + (locked ? ' lock' : '')}>
      <div className="slh"><span className="sli" aria-hidden="true">{locked ? '🔒' : icon}</span><span className="slt"><R t={label} /></span></div>
      <div className="slc">
        <input type="range" min={min} max={max} step="0.01" value={v} disabled={locked} onChange={(e) => on(+e.target.value)} aria-label={label.replace(/《[^》]*》/g, '')} />
        <div className="slr"><span><R t={locked ? '変《か》えられない' : lo} /></span><span>{locked ? '' : <R t={hi} />}</span></div>
      </div>
    </div>
  );
}
function Meter({ f, S, tf, tS, showP, showV }) {
  const pos = (c) => 50 + Math.max(-600, Math.min(600, c)) / 12;
  return (
    <div className="meter">
      {showP && tf && (
        <div className="mrow"><span className="ml"><R t="高《たか》さ" /></span>
          <div className="mtrack"><i className="tick" style={{ left: '50%' }} /><b className="mark" style={{ left: pos(cents(f, tf)) + '%' }} /></div>
          <span className="mv">{noteName(f)}</span></div>
      )}
      {showV && tS != null && (
        <div className="mrow"><span className="ml"><R t="大《おお》きさ" /></span>
          <div className="mtrack"><i className="band" style={{ left: (tS - 0.12) * 100 + '%', width: '24%' }} /><b className="mark" style={{ left: S * 100 + '%' }} /></div>
          <span className="mv">{Math.round(S * 100)}</span></div>
      )}
    </div>
  );
}
function Burst({ n = 14 }) {
  return (
    <div className="burst" aria-hidden="true">
      {[...Array(n)].map((_, i) => <span key={i} style={{ '--x': (Math.random() * 280 - 140) + 'px', '--y': (-Math.random() * 220 - 30) + 'px', '--r': (Math.random() * 360) + 'deg', animationDelay: Math.random() * 0.2 + 's' }}>{i % 3 ? '🌺' : '🎵'}</span>)}
    </div>
  );
}
const HomeIcon = () => (<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor"><path d="M12 3.2 3 10.5v10.3h6v-6h6v6h6V10.5L12 3.2Zm7 15.6h-2v-6h-10v6H5v-7.3l7-5.7 7 5.7v7.3Z" /></svg>);
function SoundBtn({ m, onToggle }) {
  return (
    <button className="ibtn" type="button" aria-pressed={m} aria-label={m ? 'おとを オンに する' : 'おとを オフに する'} onClick={onToggle}>
      <span aria-hidden="true">{m ? '🔇' : '🔊'}</span>
    </button>
  );
}

/* ============ プレイ画面 ============ */
function StrengthPad({value,onChange,onPlay}) {
  const h=React.createElement, drag=useRef(null);
  const [preview,setPreview]=useState(null);
  const shown=preview??value;
  const clamp=v=>Math.round(Math.max(.1,Math.min(1,v))*100)/100;
  const fromDistance=(e,d)=>clamp(.1+.9*Math.abs(e.clientX-d.x)/d.span);
  const down=e=>{if(drag.current||e.button!==0)return;const rect=e.currentTarget.getBoundingClientRect();drag.current={id:e.pointerId,x:e.clientX,span:Math.max(60,rect.width*.62),moved:false};e.currentTarget.setPointerCapture(e.pointerId);setPreview(.1);onChange(.1);e.preventDefault();};
  const move=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;d.moved=d.moved||Math.abs(e.clientX-d.x)>4;const v=fromDistance(e,d);setPreview(v);onChange(v);};
  const finish=e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;drag.current=null;setPreview(null);if(e.type==='pointerup'){const v=fromDistance(e,d);onChange(v);onPlay(v);}else{onChange(value);}};
  const choose=v=>onChange(v);
  return h('div',{className:'strengthpad'},
    h('div',{className:'strengthhead'},h('strong',null,'ばちの つよさ'),h('span',{className:'strengthnumber'},Math.round(shown*100)+' / 100')),
    h('div',{className:'strengthgauge',role:'meter','aria-label':'ばちの つよさ','aria-valuemin':10,'aria-valuemax':100,'aria-valuenow':Math.round(shown*100)},h('div',{className:'strengthfill',style:{width:(shown*100)+'%'}})),
    h('div',{className:'strengthlabels'},h('span',null,'よわく'),h('span',null,'つよく')),
    h('button',{type:'button',className:'strengthgesture',onPointerDown:down,onPointerMove:move,onPointerUp:finish,onPointerCancel:finish,onLostPointerCapture:finish,onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPlay(value);}}},h('span',{'aria-hidden':'true'},'↔'),h('span',null,preview===null?'よこに ひいて はなす':'はなすと なるよ')),
    h('div',{className:'strengthchoices'},[.2,.55,.9].map((v,i)=>h('button',{key:v,type:'button',className:Math.abs(value-v)<.06?'chosen':'','aria-pressed':Math.abs(value-v)<.06,onClick:()=>choose(v)},['よわく','ふつう','つよく'][i]))),
    h('div',{className:'strengthtip'},'ながく ひくほど、おおきな おとになるよ（ゲームの そうさ）'));
}

function Play({ stage, save, onExit, onFinish, onDisc, m, onToggle }) {
  const free = stage ? stage.free : ['L', 'T', 'S'];
  const [L, setL] = useState(1);
  const [T, setT] = useState(1);
  const [S, setS] = useState(0.6);
  const [idx, setIdx] = useState(0);
  const [pk, setPk] = useState(0);
  const [tries, setTries] = useState(0);
  const [res, setRes] = useState(null);
  const [stars, setStars] = useState([]);
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState(true);
  const [mood, setMood] = useState('idle');
  const prev = useRef(null);
  const cur = useRef({});
  const timers = useRef([]);
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.current.push(id); };
  useEffect(() => () => { timers.current.forEach(clearTimeout); timers.current = []; }, []);

  const f = freqOf(L, T);
  const o = stage ? stage.orders[idx] : null;
  const tg = o ? tgt(o) : null;
  cur.current = { f, A: S, tg, judge: stage ? stage.judge : '' };
  const gs = useCallback(() => {
    const c = cur.current;
    if (!c.tg) return { f: c.f, A: c.A, tf: 0, tA: 0 };
    return { f: c.f, A: c.A, tf: c.judge.includes('p') ? c.tg.f : c.f, tA: c.judge.includes('v') ? c.tg.S : c.A };
  }, []);

  const detect = (strength = S) => {
    const now = { L, T, S: strength }; const p = prev.current;
    if (p) {
      const ch = ['L', 'T', 'S'].filter((k) => Math.abs(now[k] - p[k]) / p[k] > 0.08);
      if (ch.length === 1) { const k = ch[0]; onDisc(k + (now[k] > p[k] ? 'p' : 'm')); }
    }
    prev.current = now;
  };
  const doTry = (input) => {
    const strength = typeof input === 'number' && free.includes('S') ? input : S;
    if (strength !== S) setS(strength);
    doPluck(f, strength);
    setPk((n) => n + 1);
    detect(strength);
    if (!stage || res || done) return;
    const pErr = Math.abs(cents(f, tg.f));
    const vErr = Math.abs(strength - tg.S);
    const needP = stage.judge.includes('p'), needV = stage.judge.includes('v');
    const okP = !needP || pErr <= stage.tolP, okV = !needV || vErr <= 0.12;
    if (okP && okV) {
      let base = 3;
      if (needP) base = Math.min(base, pErr <= 18 ? 3 : pErr <= 35 ? 2 : 1);
      if (needV) base = Math.min(base, vErr <= 0.05 ? 3 : vErr <= 0.09 ? 2 : 1);
      const st = Math.max(1, base - Math.floor(tries / 2));
      later(() => chime(true), 450);
      setMood('happy'); setRes({ ok: true, st });
    } else {
      const msg = [];
      if (!okP) msg.push(f < tg.f ? 'もう 少《すこ》し 高《たか》く！' : 'もう 少《すこ》し 低《ひく》く！');
      if (!okV) msg.push(strength < tg.S ? 'もう 少《すこ》し 強《つよ》く ひいて！' : 'もう 少《すこ》し 弱《よわ》く ひいて！');
      later(() => chime(false), 450);
      setTries((n) => n + 1); setMood('sad');
      setRes({ ok: false, msg: msg.join(' ') });
      later(() => { setRes((r) => (r && !r.ok ? null : r)); setMood('idle'); }, 1900);
    }
  };
  const next = () => {
    const st = [...stars, res.st];
    setRes(null); setTries(0); setMood('idle'); setStars(st);
    if (idx + 1 >= stage.orders.length) { setDone(true); onFinish(stage.id, st); }
    else setIdx(idx + 1);
  };
  const listen = () => { if (tg) doPluck(tg.f, tg.S); };
  const total = stars.reduce((a, b) => a + b, 0);

  return (
    <div className="g-play">
      <div className="topbar">
        <button className="ibtn" type="button" onClick={onExit} aria-label="ホームに もどる"><span aria-hidden="true">◀</span></button>
        <div className="ttl"><span aria-hidden="true">{stage ? stage.icon : '🎵'}</span> <R t={stage ? stage.title : '試《ため》し うち'} /></div>
        {stage && <button className={'hintb' + (hint ? ' on' : '')} type="button" aria-pressed={hint} onClick={() => setHint(!hint)}>ヒント</button>}
        <SoundBtn m={m} onToggle={onToggle} />
      </div>

      <div className="pscroll">
        <div className="stagebox">
          <div className="sanbox"><SanshinInteractive L={L} T={T} S={S} pk={pk} onPluck={doTry} onL={free.includes('L')?setL:null} onT={free.includes('T')?setT:null} onS={free.includes('S')?setS:null} /></div>
          <div className="side">
            <div className={'cust ' + mood}>
              {stage ? <Customer who={idx % 3} mood={mood} size={56} /> : <Alpaca size={50} mood="happy" />}
              <div className="cname">{stage ? WHO[idx % 3] : 'ミミ'}</div>
            </div>
            <div className="bubble">
              {stage ? (<>
                <div className="ostep">{idx + 1} / {stage.orders.length}</div>
                <div className="otxt"><R t={orderLine(stage, o)} /></div>
                <button className="listen" type="button" onClick={listen}>👂 <R t="お手本《てほん》" /></button>
              </>) : (<>
                <div className="otxt"><R t="いろいろ かえて ひいてみよう！ 音《おと》の ひみつが ずかんに たまるよ" /></div>
                <div className="ostep"><R t="発見《はっけん》" /> {Object.keys(save.disc).length} / 6</div>
              </>)}
            </div>
          </div>
        </div>

        <div className="scopew">
          <Scope get={gs} />
          <div className="readout"><b>{noteName(f)}</b> <small>{Math.round(f)} Hz</small></div>
          <div className="legend"><i className="lg a" /><R t="今《いま》の 波《なみ》" />{stage && <><i className="lg b" /><R t="お手本《てほん》" /></>}</div>
        </div>
        {stage && hint && <Meter f={f} S={S} tf={stage.judge.includes('p') ? tg.f : null} tS={stage.judge.includes('v') ? tg.S : null} showP={stage.judge.includes('p')} showV={stage.judge.includes('v')} />}

        <details className="assist"><summary>ほじょの そうさ</summary><div className="sliders">
          <Slider icon="📏" label="長《なが》さ" lo="短《みじか》い" hi="長《なが》い" min="0.5" max="1" v={L} on={setL} locked={!free.includes('L')} />
          <Slider icon="🔧" label="張《は》り" lo="ゆるい" hi="きつい" min="0.5" max="2" v={T} on={setT} locked={!free.includes('T')} />
          <Slider icon="🖐️" label="強《つよ》さ" lo="弱《よわ》く" hi="強《つよ》く" min="0.1" max="1" v={S} on={setS} locked={!free.includes('S')} />
        </div></details>
      </div>

      <div className="pbar">{free.includes('S') && <StrengthPad value={S} onChange={setS} onPlay={doTry} />}<button className="pluck" type="button" onClick={doTry}>🎵 ひく！</button></div>

      {res && res.ok && (
        <div className="sheet" role="status">
          <Burst />
          <div className="big" aria-label={'ほし ' + res.st + ' こ'}>{'⭐'.repeat(res.st)}{'☆'.repeat(3 - res.st)}</div>
          <div className="msg">ぴったり！ ありがとうさー！</div>
          <button className="primary" type="button" onClick={next}>{idx + 1 >= stage.orders.length ? 'おわり ▶' : <R t="次《つぎ》の お客《きゃく》さん ▶" />}</button>
        </div>
      )}
      {res && !res.ok && <div className="toastbad" role="status"><R t={res.msg} /></div>}
      {done && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="ステージ クリア">
          <Burst n={22} />
          <div className="card">
            <Alpaca size={80} mood="happy" />
            <h2>ステージ クリア！</h2>
            <div className="big" aria-label={'ほし ' + total + ' こ'}>⭐ × {total}</div>
            <p>⭐ {total} こ → コインに なったよ</p>
            <button className="primary" type="button" onClick={onExit}>ホームへ</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============ ホーム ============ */
function Shop({ items }) {
  return (
    <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" className="scene" aria-hidden="true">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd6e6" /><stop offset="1" stopColor="#d9f3ee" /></linearGradient></defs>
      <rect width="360" height="150" fill="url(#sky)" />
      <g className="cloud"><ellipse cx="60" cy="30" rx="30" ry="10" fill="#fff" opacity=".85" /><ellipse cx="80" cy="24" rx="20" ry="9" fill="#fff" opacity=".85" /></g>
      <g className="cloud2"><ellipse cx="270" cy="40" rx="28" ry="9" fill="#fff" opacity=".8" /></g>
      <rect y="112" width="360" height="38" fill="#f1d9a6" />
      <path d="M0 112 Q90 100 180 112 T360 112 V120 H0Z" fill="#2ea6b8" opacity=".5" />
      <rect x="110" y="62" width="140" height="56" fill="#fff1d6" stroke="#8a4b2b" strokeWidth="3" />
      <rect x="120" y="76" width="56" height="42" fill="#8a4b2b" /><rect x="190" y="76" width="50" height="28" fill="#7fd6e6" stroke="#8a4b2b" strokeWidth="3" />
      {items.roof ? <path d="M96 66 L180 28 L264 66Z" fill="#d9532f" stroke="#8a2f1a" strokeWidth="3" /> : <path d="M100 64 L180 36 L260 64Z" fill="#a98a66" stroke="#6b3a22" strokeWidth="3" />}
      {items.roof && [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${120 + i * 24} 62 q12 -10 24 0`} stroke="#8a2f1a" strokeWidth="2" fill="none" />)}
      {items.shisa && <text x="86" y="118" fontSize="30" className="bob">🦁</text>}
      {items.hibi && <text x="262" y="118" fontSize="26" className="bob" style={{ animationDelay: '.4s' }}>🌺</text>}
      {items.lamp && <text x="196" y="72" fontSize="20" className="swing">🏮</text>}
      <rect x="140" y="86" width="26" height="6" fill="#f5b83d" /><text x="153" y="92" textAnchor="middle" fontSize="5" fill="#6b3a22" fontWeight="800">さんしん</text>
    </svg>
  );
}
function MoreHint({ boxRef, dep }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const upd = () => setShow(el.scrollHeight - el.scrollTop - el.clientHeight > 12);
    upd(); el.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    const t = setTimeout(upd, 120);
    let ro = null;
    if (window.ResizeObserver) { ro = new ResizeObserver(upd); ro.observe(el); Array.from(el.children).forEach((c) => ro.observe(c)); }
    window.addEventListener('labscreen', upd);
    return () => { el.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); window.removeEventListener('labscreen', upd); if (ro) ro.disconnect(); clearTimeout(t); };
  }, [dep]);
  if (!show) return null;
  return <button type="button" className="morehint" onClick={() => boxRef.current && boxRef.current.scrollBy({ top: 160, behavior: 'smooth' })} aria-label="つづきを 見る">▼ つづき</button>;
}
function Home({ save, setSave, onStage, onFree, m, onToggle }) {
  const [tab, setTab] = useState('stage');
  const bodyRef = useRef(null);
  const total = (id) => (save.stars[id] || []).reduce((a, b) => a + b, 0);
  const cleared = (id) => !!save.stars[id];
  const buy = (it) => {
    if (save.coins < it.cost || save.items[it.id]) return;
    chime(true);
    setSave({ ...save, coins: save.coins - it.cost, items: { ...save.items, [it.id]: 1 } });
  };
  const nd = Object.keys(save.disc).length;
  return (
    <div className="g-home">
      <div className="hhead">
        <Shop items={save.items} />
        <div className="alp"><Alpaca3D size={72} /></div>
        <div className="hbar">
          <button className="ibtn light" type="button" aria-label="タイトルがめんに もどる" onClick={() => goScreen('screen-title')}><HomeIcon /></button>
          <div className="coin" aria-label={'コイン ' + save.coins + ' こ'}>🪙 {save.coins}</div>
          <span className="sp" />
          <button className="rbtn" type="button" onClick={() => goScreen('screen-story')}>📖 <R t="読《よ》みもの" /></button>
          <SoundBtn m={m} onToggle={onToggle} />
        </div>
      </div>
      <div className="tabs" role="tablist">
        {[['stage', <>🎮 ステージ</>], ['zukan', <>📖 ずかん {nd}/6</>], ['shop', <>🏠 こうぼう</>]].map(([k, n]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} type="button" onClick={() => setTab(k)}>{n}</button>)}
      </div>
      <MoreHint boxRef={bodyRef} dep={tab + Object.keys(save.disc).length} />
      <div className="tabbody" ref={bodyRef}>
        {tab === 'stage' && (<>
          {STAGES.map((s, i) => {
            const open = i === 0 || cleared(STAGES[i - 1].id);
            return (
              <button key={s.id} className={'stg' + (open ? '' : ' closed')} type="button" disabled={!open} onClick={() => onStage(s)}>
                <span className="si" aria-hidden="true">{open ? s.icon : '🔒'}</span>
                <span className="st"><b>{s.id}. <R t={s.title} /></b><small><R t={s.goal} /></small></span>
                <span className="ss">{cleared(s.id) ? '⭐' + total(s.id) : ''}</span>
              </button>
            );
          })}
          <button className="stg free" type="button" onClick={onFree}><span className="si" aria-hidden="true">🎵</span><span className="st"><b><R t="試《ため》し うち" /></b><small><R t="じゆうに ひいて 音《おと》の ひみつを さがそう" /></small></span></button>
        </>)}
        {tab === 'zukan' && (<>
          <p className="note"><R t="糸《いと》の 長《なが》さ、張《は》り、強《つよ》さを ひとつだけ かえて ひくと、ひみつが ずかんに のるよ（1つ +3🪙）" /></p>
          {Object.entries(DISC).map(([k, [ic, tx]]) => (
            <div key={k} className={'dcard' + (save.disc[k] ? ' got' : '')}>
              <span className="si" aria-hidden="true">{save.disc[k] ? ic : '❓'}</span>
              <span><R t={save.disc[k] ? tx : 'まだ 見《み》つかって いないよ'} /></span>
            </div>
          ))}
          {nd === 6 && <div className="hakase"><R t="🎓 音《おと》はかせ！ ぜんぶ 見《み》つけたね" /></div>}
        </>)}
        {tab === 'shop' && (<>
          <p className="note"><R t="ステージで 集《あつ》めた コインで こうぼうを かざろう" /></p>
          {SHOP.map((it) => (
            <div key={it.id} className="dcard got">
              <span className="si" aria-hidden="true">{it.icon}</span><span style={{ flex: 1 }}><R t={it.name} /></span>
              {save.items[it.id] ? <b>✔ <R t="かざった" /></b> : <button className="buy" type="button" disabled={save.coins < it.cost} onClick={() => buy(it)}>🪙 {it.cost}</button>}
            </div>
          ))}
        </>)}
      </div>
    </div>
  );
}

/* ============ アプリ ============ */
function App() {
  const [save, setSaveState] = useState(loadSave);
  const [scr, setScr] = useState('home');
  const [stage, setStage] = useState(null);
  const [toast, setToast] = useState(null);
  const [m, setM] = useState(false);
  const sv = useRef(save); sv.current = save;
  const setSave = (s) => { sv.current = s; setSaveState(s); writeSave(s); };
  const toastTimer = useRef(null);

  const activeRef = useRef(false);
  const onToggle = () => {
    let nm;
    try { nm = window.LabCore.toggleMute(null); } catch (e) { nm = !muted; }
    muted = nm; setM(nm);
    if (nm) bgmStop(); else if (activeRef.current) bgmStart();
  };

  useEffect(() => {
    const onScreen = (e) => {
      activeRef.current = e.detail.id === 'screen-play';
      if (activeRef.current) { if (!muted) bgmStart(); } else bgmStop();
    };
    const onVis = () => { if (document.hidden) bgmStop(); else if (activeRef.current && !muted) bgmStart(); };
    window.addEventListener('labscreen', onScreen);
    document.addEventListener('visibilitychange', onVis);
    return () => { window.removeEventListener('labscreen', onScreen); document.removeEventListener('visibilitychange', onVis); bgmStop(); clearTimeout(toastTimer.current); };
  }, []);

  const onDisc = (k) => {
    if (!DISC[k] || sv.current.disc[k]) return;
    setSave({ ...sv.current, disc: { ...sv.current.disc, [k]: 1 }, coins: sv.current.coins + 3 });
    setToast(k); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(null), 3200);
    chime(true);
  };
  const onFinish = (id, st) => {
    const old = (sv.current.stars[id] || []).reduce((a, b) => a + b, 0);
    const now = st.reduce((a, b) => a + b, 0);
    setSave({ ...sv.current, stars: { ...sv.current.stars, [id]: now >= old ? st : sv.current.stars[id] }, coins: sv.current.coins + Math.max(0, now - old) });
  };

  return (
    <div className="g-app">
      {scr === 'home' && <Home save={save} setSave={setSave} m={m} onToggle={onToggle} onStage={(s) => { setStage(s); setScr('play'); }} onFree={() => { setStage(null); setScr('play'); }} />}
      {scr === 'play' && <Play key={stage ? stage.id : 'free'} stage={stage} save={save} m={m} onToggle={onToggle} onExit={() => setScr('home')} onFinish={onFinish} onDisc={onDisc} />}
      {toast && (
        <div className="disc-toast" role="status">
          <b>📖 <R t="発見《はっけん》！" /> +3🪙</b>
          <span><R t={DISC[toast][1]} /></span>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById('game-root')).render(<App />);
