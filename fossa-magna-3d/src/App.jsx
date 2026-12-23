import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';
import { Tanken } from './Tanken.jsx';
import { Away3, Pull3, SeaIn3, Fill3, Push3 } from './stages3d.jsx';
import { Reveal, Arrive, Ending, Shell, Hint, Cap, vib, Confetti, useBursts, useShake, Finger, StageTitle } from './common.jsx';

const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-2" y="-2" width="4" height="9" fill="#6b4a2a" /><circle cy="-9" r="9" fill="#2f8f55" /><circle cx="-5" cy="-5" r="6" fill="#43b06a" /><circle cx="5" cy="-6" r="5" fill="#56c47a" />
  </g>
);
const Lbl = ({ x, y, t, c = '#fff', st = '#3a5a7a', fs = 15 }) => <text x={x} y={y} textAnchor="middle" fontSize={fs} fontWeight="900" fill={c} stroke={st} strokeWidth="3.5" paintOrder="stroke" pointerEvents="none">{t}</text>;
const Ocean = () => (
  <>
    <defs>
      <linearGradient id="oc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd8f0" /><stop offset="1" stopColor="#3b9bd0" /></linearGradient>
      <linearGradient id="crk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2a1810" /><stop offset=".5" stopColor="#5b3a29" /><stop offset="1" stopColor="#2a1810" /></linearGradient>
    </defs>
    <rect width="360" height="640" fill="url(#oc)" />
    {[60, 150, 250, 350, 450, 550, 610].map((y, i) => <path key={i} className="rwave" style={{ animationDelay: `${i * -.7}s` }} d={`M-40 ${y}q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`} stroke="#fff" strokeWidth="2.5" fill="none" opacity=".35" />)}
  </>
);
const Continent = () => (
  <g>
    <path d="M0 70H98L90 130L104 190L92 250L106 320L94 390L104 450L92 510L100 570V640H0Z" fill="#b59a64" />
    <path d="M0 70H98L90 130L104 190L92 250L106 320L94 390L104 450L92 510L100 570" fill="none" stroke="#8a7040" strokeWidth="4" />
    {[[22, 130], [60, 160], [30, 230], [70, 280], [20, 360], [58, 420], [30, 500], [66, 540]].map(([x, y], i) => <Tree key={i} x={x} y={y} s={.9} />)}
  </g>
);
const Island = ({ w = 1 }) => (
  <g>
    <path d="M0 130L70 110L120 200L108 300L140 400L120 520L60 540L20 430L30 320L0 230Z" fill="#6cc08b" stroke="#2f7a52" strokeWidth="4" strokeLinejoin="round" />
    {[[60, 170], [80, 240], [60, 290], [100, 360], [80, 440], [50, 490], [40, 220]].map(([x, y], i) => <Tree key={i} x={x} y={y} s={.8} />)}
  </g>
);
const Msg = ({ s }) => <div style={{ position: 'absolute', left: '4cqw', right: '4cqw', bottom: '30cqw', zIndex: 21, pointerEvents: 'none' }}><div className="bubble big" style={{ fontSize: '5.4cqw', animation: 'pop .5s' }}><K s={s} /></div></div>;

// ---- 断面図（東西方向）。上=空、y=250 が地表、y=540 が谷の底 ----
const WL = y => 30 + (y - 250) * (30 / 290), WR = y => 330 - (y - 250) * (30 / 290);
const gapOf = n => { const t = n / 5; return { top: 6 + t * 144, bot: 4 + t * 116, fy: 270 + t * 270 }; };
const gapPoly = (g) => `${180 - g.top},250 ${180 + g.top},250 ${180 + g.bot},${g.fy} ${180 - g.bot},${g.fy}`;
const BigBtn = ({ children, onClick }) => <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6cqw', padding: '3.4cqw 4cqw' }} onClick={onClick}>{children}</button></div>;
const Sky = () => (
  <>
    <defs>
      <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f5" /><stop offset="1" stopColor="#e9f7fc" /></linearGradient>
      <linearGradient id="wt2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fd0f0" /><stop offset="1" stopColor="#1b5f96" /></linearGradient>
    </defs>
    <rect width="360" height="640" fill="url(#sky2)" />
    <circle cx="300" cy="90" r="28" fill="#ffe066" opacity=".95" />
    <g className="drift"><ellipse cx="80" cy="150" rx="38" ry="13" fill="#fff" opacity=".9" /><ellipse cx="108" cy="143" rx="24" ry="11" fill="#fff" /></g>
  </>
);
const GroundBase = ({ g }) => (
  <g>
    <rect x="-20" y="250" width="400" height="400" fill="#a98a5a" />
    {[300, 350, 400, 450, 500, 550, 600].map((y, i) => <rect key={y} x="-20" y={y} width="400" height="10" fill={i % 2 ? '#b8975f' : '#9a7c4e'} opacity=".55" />)}
    <polygon points={gapPoly(g)} fill="#d9f0fa" stroke="#6b4f2a" strokeWidth="3" strokeLinejoin="round" />
    <rect x="-20" y="250" width={20 + 180 - g.top} height="12" fill="#5cb86a" /><rect x={180 + g.top} y="250" width={200 - g.top} height="12" fill="#5cb86a" />
  </g>
);
const RedArrow = ({ x, y, dir }) => (
  <g transform={`translate(${x} ${y}) scale(${dir} 1)`} pointerEvents="none"><g className="bob">
    <path d="M60 0H16V-14L-22 10L16 34V20H60Z" fill="#e0452b" stroke="#fff" strokeWidth="4" strokeLinejoin="round" transform="translate(0 -10)" />
  </g></g>
);

// ① ひっぱれ！：東西にひっぱって、まん中がわれる
function Pull({ onDone }) {
  const [n, setN] = useState(0);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const tap = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.rumble(); vib(35); shake();
    const g = gapOf(v); add(180 - g.top, 250, '#e6c98f', 10); add(180 + g.top, 250, '#e6c98f', 10);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3200); }
  };
  const g = gapOf(n);
  return (
    <div className={'gscreen ' + sk}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <Sky /><GroundBase g={g} />
        <Tree x="14" y="248" s={.8} /><Tree x="346" y="248" s={.8} />
        <RedArrow x={110} y={205} dir={-1} /><RedArrow x={250} y={205} dir={1} />
        <Lbl x="76" y="238" t="にし にほんがわ" fs={12} /><Lbl x="284" y="238" t="ひがし にほんがわ" fs={12} />
        <Lbl x="180" y="172" t="やく 2000まんねんまえ" c="#8a4b12" st="#fff" fs={14} />
        {n === 0 && <Lbl x="180" y="290" t="われめ" c="#fff" st="#6b4f2a" fs={15} />}
      </svg>
      {bnode}
      <StageTitle n="1" text="ひっぱれ！" />
      <Hint s={n >= 5 ? '大《おお》きく われた！ 日本列島《にほんれっとう》の まん中《なか》が さけたよ！' : 'ボタンを タップ！ 日本列島《にほんれっとう》を 東西《とうざい》に ひっぱると まん中《なか》が われるよ'} />
      <div className="prog"><i style={{ width: (n / 5 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
      <BigBtn onClick={tap}>ぐーっ！ ⬅➡</BigBtn>
      <Cap />
    </div>
  );
}

// ② うみが ひろがる：われめに海が入り、日本海になる
function SeaIn({ onDone }) {
  const [n, setN] = useState(0);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const lv = 540 - 240 * (n / 5);
  const tap = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.splash(); sfx.rumble(); vib(30); shake();
    add(60, 260, '#9be8ff', 10); add(300, 260, '#9be8ff', 10);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3200); }
  };
  const g = gapOf(5);
  return (
    <div className={'gscreen ' + sk}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <Sky /><GroundBase g={g} />
        <defs><clipPath id="gapclip"><polygon points={gapPoly(g)} /></clipPath></defs>
        <g clipPath="url(#gapclip)">
          <rect x="30" y={lv} width="300" height="320" fill="url(#wt2)" style={{ transition: 'y .7s' }} />
          <path className="rwave" d={`M-20 ${lv}q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="3" fill="none" style={{ transition: 'all .7s' }} />
          {n >= 3 && [0, 1, 2].map(i => <g key={i} className="fish" style={{ animationDelay: `${-i * 3}s`, animationDuration: `${8 + i}s` }}><ellipse cx="0" cy={400 + i * 40} rx="12" ry="6" fill={['#ffb04d', '#ff8fb3', '#ffe066'][i]} /><path d={`M-12 ${400 + i * 40}l-9 -7v14z`} fill="#fff" opacity=".7" /></g>)}
        </g>
        <Tree x="14" y="248" s={.8} /><Tree x="346" y="248" s={.8} />
        <Lbl x="76" y="238" t="にし にほんがわ" fs={12} /><Lbl x="284" y="238" t="ひがし にほんがわ" fs={12} />
        {n >= 2 && <Lbl x="180" y={Math.min(lv + 50, 520)} t="にほんかい" c="#fff" st="#1d5d86" fs={20} />}
      </svg>
      {bnode}
      <StageTitle n="2" text="うみが ひろがる！" />
      <Hint s={n >= 5 ? '日本海《にほんかい》が できた！ われめに 海《うみ》が 入《はい》ったよ' : 'ボタンを タップ！ われめに 海《うみ》が 入《はい》って 日本海《にほんかい》に なるよ'} />
      <div className="prog"><i style={{ width: (n / 5 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
      <BigBtn onClick={tap}>ざばーっ！ 🌊</BigBtn>
      <Cap />
    </div>
  );
}

// ③ うめろ！（山場）
const NC = 6, CW = 40, X0 = 60, UNIT = 22, TARGET = 11, FLOOR = 540, SEA = 300;
const SED = ['#c9a46a', '#b8905a', '#d6b27a', '#a98250'];
const ASH = ['#9a9a9a', '#b5b5b5'];
function Fill({ onDone }) {
  const [cols, setCols] = useState(() => Array.from({ length: NC }, () => []));
  const [tool, setTool] = useState('sand');
  const [grains, setGrains] = useState([]);
  const [done, setDone] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const gid = useRef(0), fin = useRef(false), cnt = useRef(0), tapped = useRef(false);
  const hts = cols.map(c => c.length), total = hts.reduce((a, b) => a + b, 0), goal = NC * TARGET;
  const prog = Math.min(1, total / goal);
  useEffect(() => { bgm.intensity(0.2 + 0.7 * prog); }, [total]);
  useEffect(() => {
    if (!fin.current && total >= goal * 0.9) {
      fin.current = true; setDone(true); sfx.rumble();
      setTimeout(() => { setCols(cs => cs.map((c, i) => { const a = [...c]; while (a.length < TARGET) a.push({ c: SED[(a.length + i) % 4] }); return a; })); setReveal(true); shake(); vib([60, 40, 120]); }, 700);
    }
  }, [total]);
  const drop = (e) => {
    if (fin.current) return;
    tapped.current = true;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 360;
    const c = Math.max(0, Math.min(NC - 1, Math.floor((x - X0) / CW)));
    const id = ++gid.current, gx = X0 + c * CW + CW / 2, vol = tool === 'volc';
    const top = FLOOR - cols[c].length * UNIT;
    setGrains(g => [...g, { id, x: gx, vol, dy: top - 130 }]);
    vol ? sfx.erupt() : sfx.spark(c);
    setTimeout(() => {
      setGrains(g => g.filter(q => q.id !== id)); sfx.land();
      add(gx, top, vol ? '#d0d0d0' : '#e6c98f', vol ? 12 : 7); if (vol) shake();
      setCols(cs => cs.map((u, i) => {
        const d = i === c ? (vol ? 3 : 2) : (Math.abs(i - c) === 1 ? 1 : 0);
        const a = [...u]; for (let k = 0; k < d && a.length < TARGET; k++) a.push(i === c && vol ? { c: ASH[(++cnt.current) % 2] } : { c: vol ? ASH[(++cnt.current) % 2] : SED[(++cnt.current) % 4] }); return a;
      }));
    }, 450);
  };
  const depth = Math.max(0, (FLOOR - SEA - Math.max(...hts) * UNIT) / (FLOOR - SEA));
  const top = (c) => FLOOR - c.length * UNIT;
  return (
    <div className={'gscreen ' + sk} style={{ background: 'linear-gradient(#ffe9b8,#bfe6f5 40%)' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="seag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fd0f0" /><stop offset="1" stopColor="#1b5f96" /></linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f5" /><stop offset="1" stopColor="#e9f7fc" /></linearGradient>
        </defs>
        <rect width="360" height="640" fill="url(#sky)" />
        <g className="drift"><ellipse cx="80" cy="130" rx="40" ry="14" fill="#fff" opacity=".9" /><ellipse cx="110" cy="122" rx="26" ry="12" fill="#fff" /></g>
        <g className="drift" style={{ animationDelay: '-3s' }}><ellipse cx="280" cy="180" rx="36" ry="12" fill="#fff" opacity=".9" /></g>
        <circle cx="300" cy="90" r="30" fill="#ffe066" opacity=".95" />
        <g style={{ opacity: reveal ? 0 : 1, transition: 'opacity 1.6s' }}>
          <polygon points={`${WL(SEA)},${SEA} ${WR(SEA)},${SEA} ${X0 + NC * CW},${FLOOR} ${X0},${FLOOR}`} fill="url(#seag)" />
          {[90, 150, 210].map((x, i) => <path key={i} d={`M${x} ${SEA}L${x + 20} ${SEA}L${x + 55} ${FLOOR}L${x + 10} ${FLOOR}Z`} fill="#fff" opacity=".1" />)}
          <path className="rwave" d={`M${X0 - 40} ${SEA}q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="3" fill="none" opacity=".9" />
          {[0, 1, 2].map(i => <g key={i} className="fish" style={{ animationDelay: `${-i * 3}s`, animationDuration: `${8 + i}s`, opacity: depth > .3 ? 1 : 0, transition: 'opacity 1s' }}><ellipse cx="0" cy={350 + i * 45} rx="12" ry="6" fill={['#ffb04d', '#ff8fb3', '#ffe066'][i]} /><path d={`M-12 ${350 + i * 45}l-9 -7v14z`} fill="#fff" opacity=".7" /></g>)}
          {[80, 150, 230, 290].map((x, i) => <circle key={i} className="bubl" style={{ animationDelay: `${i * -.8}s` }} cx={x} cy={FLOOR - 10} r="3.5" fill="#fff" opacity=".7" />)}
        </g>
        <polygon points={`-20,250 30,250 ${X0},${FLOOR} ${X0},740 -20,740`} fill="#a98a5a" /><polygon points={`380,250 330,250 ${X0 + NC * CW},${FLOOR} ${X0 + NC * CW},740 380,740`} fill="#a98a5a" />
        <rect x="-20" y="250" width="50" height="12" fill="#5cb86a" /><rect x="330" y="250" width="50" height="12" fill="#5cb86a" />
        <Tree x="12" y="248" s={.8} /><Tree x="348" y="248" s={.8} />
        <rect x="0" y={FLOOR} width="360" height="100" fill="#7a5f3a" />
        {cols.map((c, i) => (i === 0 || i === NC - 1) && c.map((u, k) => { const y0 = FLOOR - (k + 1) * UNIT, y1 = y0 + UNIT; return i === 0 ? <polygon key={'e' + i + k} points={`${WL(y0)},${y0} ${X0},${y0} ${X0},${y1} ${WL(y1)},${y1}`} fill={u.c} /> : <polygon key={'e' + i + k} points={`${WR(y0)},${y0} ${X0 + NC * CW},${y0} ${X0 + NC * CW},${y1} ${WR(y1)},${y1}`} fill={u.c} />; }))}
        {cols.map((c, i) => c.map((u, k) => u.v
          ? <ellipse key={i + '-' + k} cx={X0 + i * CW + CW / 2 + (k % 2 ? 3 : -3)} cy={FLOOR - k * UNIT - UNIT / 2} rx={CW / 2 + 1} ry={UNIT / 2 + 1} fill={u.c} stroke="#3b1209" strokeWidth="2" />
          : <rect key={i + '-' + k} x={X0 + i * CW} y={FLOOR - (k + 1) * UNIT} width={CW + .5} height={UNIT + .5} fill={u.c} stroke="rgba(0,0,0,.12)" strokeWidth="1" />))}
        {reveal && cols.map((c, i) => <g key={'g' + i}><rect x={X0 + i * CW} y={top(c) - 6} width={CW + .5} height="8" fill="#5cb86a" />{i % 2 === 0 && <Tree x={X0 + i * CW + 20} y={top(c) - 8} s={.8} />}</g>)}
        {grains.map(g => <circle key={g.id} className="grain" cx={g.x} cy="130" r={g.vol ? 10 : 7} fill={g.vol ? '#b0b0b0' : '#e6c98f'} stroke="#5b3a29" strokeWidth="2" style={{ '--dy': g.dy + 'px' }} />)}
        <rect x={X0} y="110" width={NC * CW} height={FLOOR - 110} fill="transparent" className="hot" onPointerDown={drop} />
        <Lbl x="76" y="238" t="にし にほんがわ" fs={12} st="#6b5230" /><Lbl x="284" y="238" t="ひがし にほんがわ" fs={12} st="#6b5230" /><g style={{ opacity: reveal ? 0 : 1 }}><Lbl x="180" y="332" t="にほんかい" c="#fff" st="#1d5d86" fs={15} /></g>
      </svg>
      {bnode}
      <div className="gauge"><div className="gl">うみ</div><div className="gtrack"><i style={{ height: (depth * 100) + '%' }} /></div><div className="gl">ふかさ</div></div>
      {!tapped.current && <Finger x={X0 + CW * 3} y={420} />}
      <StageTitle n="3" text="うめろ！" />
      <Hint s={done ? 'うみが どんどん あさく なっていく…！' : tool === 'sand' ? 'みぞを タップ！ 川《かわ》から 土砂《どしゃ》が はこばれて つもるよ' : 'みぞを タップ！ 火山《かざん》の ふんかで 火山灰《かざんばい》が つもるよ'} />
      <div className="prog"><i style={{ width: (prog * 100) + '%' }} /></div>
      <div className="hud">
        <button className={'gbtn tgl' + (tool === 'sand' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('sand'); }}>🏖️ <K s="土砂《どしゃ》" /></button>
        <button className={'gbtn warn tgl' + (tool === 'volc' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('volc'); }}>🌋 <K s="火山灰《かざんばい》" /></button>
      </div>
      <Cap />
      {reveal && <Reveal title="うまった！！" sub="ながい ながい じかん！" ms={2600} onDone={onDone} />}
    </div>
  );
}

// ④ おしあげろ！：東西からおされて、もりあがり、山と盆地ができる
function Push({ onDone }) {
  const [n, setN] = useState(0);
  const [arrive, setArrive] = useState(false);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const go = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.boost(); sfx.rumble(); vib(35); shake();
    add(60, 330, '#ffe066', 8); add(300, 330, '#ffe066', 8); bgm.intensity(0.6 + v * 0.06);
    if (v === 3) sfx.good();
    if (v >= 6) { done.current = true; sfx.big(); add(180, 300, '#ff8fb3', 14); setTimeout(() => setArrive(true), 900); }
  };
  const f = n / 6, B = 300;
  const lx = 125 + f * 14, rx = 360 - lx;
  const pk = 20 + f * 110;
  const LAYERS = Array.from({ length: 11 }, (_, i) => ({ y: 330 + i * 24, c: i % 3 === 1 ? '#b5b5b5' : SED[i % 4] }));
  return (
    <div className={'gscreen ' + sk} style={{ background: `linear-gradient(#${n > 3 ? 'ffcf8a' : '8fd0f5'},#e9f7fc 70%)`, transition: 'background 1.2s' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <circle cx="300" cy="90" r="28" fill="#ffe066" opacity=".95" />
        <g className="drift"><ellipse cx="80" cy="150" rx="38" ry="13" fill="#fff" opacity=".9" /></g>
        <defs><clipPath id="bas"><polygon points={`${lx},${B + 30 - f * 36} ${rx},${B + 30 - f * 36} ${rx - 24 + f * 6},720 ${lx + 24 - f * 6},720`} /></clipPath></defs>
        <g clipPath="url(#bas)" style={{ transition: 'all .6s' }}>
          <rect x="100" y="250" width="160" height="400" fill="#c9a46a" />
          {LAYERS.map((l, i) => <rect key={i} x="100" y={l.y - f * 36} width="160" height="24" fill={l.c} stroke="rgba(0,0,0,.1)" />)}
        </g>
        <polygon points={`-20,700 -20,${B - 10} 30,${B - 20 - pk} 80,${B - f * 90} ${lx},${B + 30 - f * 36} ${lx + 24 - f * 6},${B + 300} ${lx + 24},700`} fill="#a98a5a" stroke="#7a5f3a" strokeWidth="3" strokeLinejoin="round" style={{ transition: 'all .6s' }} />
        <polygon points={`380,700 380,${B - 10} 330,${B - 20 - pk} 280,${B - f * 90} ${rx},${B + 30 - f * 36} ${rx - 24 + f * 6},${B + 300} ${rx - 24},700`} fill="#a98a5a" stroke="#7a5f3a" strokeWidth="3" strokeLinejoin="round" style={{ transition: 'all .6s' }} />
        <polygon points={`${-20},${B - 10} 30,${B - 20 - pk} 54,${B - 20 - pk + 28} ${-20},${B + 30}`} fill="#e9ecef" opacity={f > .6 ? .9 : 0} />
        <RedArrow x={50} y={430} dir={1} /><RedArrow x={310} y={430} dir={-1} />
        <Lbl x="76" y="500" t="にし にほんがわ" fs={12} /><Lbl x="284" y="500" t="ひがし にほんがわ" fs={12} />
        {n >= 4 && <><Lbl x="40" y={B - 30 - pk} t="ひださんち" c="#fff" st="#7a3b2a" fs={13} /><Lbl x="320" y={B - 30 - pk} t="えちごさんち" c="#fff" st="#7a3b2a" fs={13} /></>}
        {n >= 6 && <g className="bob"><rect x="108" y={B - 20} width="144" height="30" rx="8" fill="#fff" stroke="#e0452b" strokeWidth="3" /><text x="180" y={B + 1} textAnchor="middle" fontSize="16" fontWeight="900" fill="#e0452b">フォッサマグナ</text></g>}
      </svg>
      {bnode}
      <StageTitle n="4" text="おしあげろ！" />
      <Hint s={n >= 6 ? '山《やま》と 盆地《ぼんち》が できた！ まん中《なか》の 大《おお》きな 地帯《ちたい》が フォッサマグナ！' : n >= 3 ? 'いいね！ もっと ぐっと おしあげよう！' : 'ボタンを タップ！ 東西《とうざい》から ぐーっと おして、地層《ちそう》を もりあげよう'} />
      <div className="prog"><i style={{ width: (f * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={590} />}
      <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6.4cqw', padding: '3.4cqw 4cqw' }} onClick={go}>ぐっ！ ➡⬅</button></div>
      <Cap />
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは 柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》だよ。" note="（ゲームの 絵《え》は わかりやすく した えんしゅつだよ）" onDone={onDone} />}
    </div>
  );
}

// ⑤ ずかん
const CARDS = [
  { t: '西《にし》の ふち', d: '糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》', ic: 'w' },
  { t: '東《ひがし》の ふち', d: '柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》', ic: 'e' },
  { t: 'まくらの かたちの 岩《いわ》', d: '水《みず》の 中《なか》の ふんかで できる 枕状溶岩《まくらじょうようがん》。 そこが 海《うみ》の そこだった しるし！', ic: 'p' },
];
const Ico = ({ k }) => (
  <svg viewBox="0 0 100 70" width="100%" style={{ display: 'block', borderRadius: '3cqw' }}>
    <rect width="100" height="70" fill={k === 'p' ? '#3a8fbf' : '#cfeefa'} />
    {k !== 'p' && <><rect x="0" y="25" width="30" height="45" fill="#a98a5a" /><rect x="70" y="25" width="30" height="45" fill="#a98a5a" /><rect x="30" y="45" width="40" height="25" fill="#c9a46a" /><rect x={k === 'w' ? 27 : 67} y="18" width="6" height="52" fill={k === 'w' ? '#ffe066' : '#ff8fb3'} /></>}
    {k === 'p' && <><rect y="50" width="100" height="20" fill="#5b4a3a" />{[[30, 46, 20, 12], [58, 44, 22, 13], [44, 30, 18, 11]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#9a3b22" stroke="#2b1a10" strokeWidth="2" />)}</>}
  </svg>
);
function Book({ onDone }) {
  const [open, setOpen] = useState([false, false, false]);
  const all = open.every(Boolean);
  const [add, bnode] = useBursts();
  useEffect(() => { if (all) { sfx.found(3); sfx.cheer(); vib([40, 30, 120]); } }, [all]);
  const flip = (i, e) => { sfx.spark(i * 2); vib(15); const r = e.currentTarget.getBoundingClientRect(), p = e.currentTarget.closest('.frame').getBoundingClientRect(); add((r.left - p.left + r.width / 2) / p.width * 360, (r.top - p.top + r.height / 2) / p.height * 640, '#ffe066', 10); setOpen(o => o.map((v, j) => j === i ? true : v)); };
  return (
    <div className="gscreen" style={{ background: 'linear-gradient(#fff6d8,#f4e2b0)', padding: '17cqw 4cqw 4cqw', display: 'flex', flexDirection: 'column', gap: '2.6cqw' }}>
      {bnode}
      <Hint s={all ? 'ずかん かんせい！ すごい！' : 'カードを タップして めくろう！'} />
      {CARDS.map((c, i) => (
        <button key={i} className={'dcard' + (open[i] ? ' open' : '')} style={{ minHeight: '24cqw', display: 'flex', gap: '3cqw', alignItems: 'center', textAlign: 'left' }} onClick={(e) => flip(i, e)}>
          <div style={{ width: '30cqw', flex: 'none' }}><Ico k={c.ic} /></div>
          <div style={{ flex: 1 }}><K s={open[i] ? c.d : c.t + '  👆'} /></div>
        </button>
      ))}
      {all ? (
        <div style={{ marginTop: 'auto', textAlign: 'center' }}>
          <Confetti n={36} />
          <div className="stampbox" style={{ display: 'inline-block', border: '1cqw solid #c23a3a', color: '#c23a3a', borderRadius: '3cqw', padding: '2cqw 5cqw', fontWeight: 900, fontSize: '6cqw', background: 'rgba(255,255,255,.7)' }}>フォッサマグナ<br />つくりめいじん！</div>
          <div className="bubble" style={{ margin: '3cqw 0', fontSize: '4cqw' }}><K s="フォッサマグナは ラテン 語《ご》で「大《おお》きな 溝《みぞ》」。 ヒスイの つぶは この みぞを こえたんだね！" /></div>
          <div className="row"><button className="gbtn" onClick={() => { sfx.good(); onDone(); }}>おしまい ▶</button></div>
        </div>
      ) : <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '3cqw' }}><Gem size={64} className="gbounce" /><div className="bubble" style={{ flex: 1, fontSize: '4cqw' }}>ぜんぶ めくると…？</div></div>}
      <Cap />
    </div>
  );
}

export default function App() {
  const init = { '#s0': 'map', '#s1': 'away', '#s2': 'doors', '#s3': 'fill', '#s4': 'push', '#s5': 'book', '#s6': 'tanken', '#end': 'end' }[location.hash] || 'map';
  const [scr, setScr] = useState(init);
  return (
    <Shell name="TsukuroGame" shellName="TsukuroShell">
      {({ run, again, more }) => {
        const go = (s) => () => setScr(s);
        return (
          <>
            {scr === 'map' && <Away3 key={run} onDone={go('away')} />}
            {scr === 'away' && <Pull3 key={run} onDone={go('doors')} />}
            {scr === 'doors' && <SeaIn3 key={run} onDone={go('fill')} />}
            {scr === 'fill' && <Fill3 key={run} onDone={go('push')} />}
            {scr === 'push' && <Push3 key={run} onDone={go('book')} />}
            {scr === 'book' && <Book key={run} onDone={go('tanken')} />}
            {scr === 'tanken' && <Tanken key={run} onAll={go('end')} />}
            {scr === 'end' && <Ending title={"フォッサマグナ\nだいせいこう！"} lines={[['↔', '東西《とうざい》に ひっぱられて われ'], ['🌊', '海《うみ》が 入《はい》って 日本海《にほんかい》に'], ['🏖️', '土砂《どしゃ》と 火山灰《かざんばい》で うまり'], ['⛰️', 'おされて 山《やま》と 盆地《ぼんち》が できた'], ['🔍', '糸魚川《いといがわ》で あかしを みつけた！']]} onAgain={() => { setScr('map'); again(); }} onMore={more} />}
          </>
        );
      }}
    </Shell>
  );
}
