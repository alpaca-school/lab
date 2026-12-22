import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';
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

// 島（1つながり）：上半分・下半分
const UP = 'M0 360L0 250L10 225L42 212L74 225L84 250L84 360Z', LO = 'M0 360H84L84 470L74 495L42 508L10 495L0 470Z';
const Isle = ({ th = 0, sep = 0, crack = false }) => (
  <g>
    <g transform={`translate(0 ${-sep}) rotate(${-th} 42 214)`}>
      <path d={UP} fill="#6cc08b" stroke="#2f7a52" strokeWidth="4" strokeLinejoin="round" />
      <Tree x={22} y={260} s={.8} /><Tree x={60} y={300} s={.8} /><Tree x={30} y={335} s={.7} />
    </g>
    <g transform={`translate(0 ${sep}) rotate(${th} 42 506)`}>
      <path d={LO} fill="#6cc08b" stroke="#2f7a52" strokeWidth="4" strokeLinejoin="round" />
      <Tree x={58} y={400} s={.8} /><Tree x={24} y={440} s={.8} /><Tree x={50} y={480} s={.7} />
    </g>
    {crack && <path d="M-6 360L16 352L30 368L48 350L66 366L90 356" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" className="glow" />}
  </g>
);
const BigBtn = ({ children, onClick }) => <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6cqw', padding: '3.4cqw 4cqw' }} onClick={onClick}>{children}</button></div>;

// ① はなれろ！：タップで日本が大陸からはなれ、日本海に水が流れ込む
function Away({ onDone }) {
  const [n, setN] = useState(0);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const tap = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.rumble(); sfx.splash(); vib(30); shake();
    add(98 + v * 14, 200, '#ffffff', 8); add(98 + v * 14, 480, '#ffffff', 8);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3400); }
  };
  const off = n * 14, f = n / 5, half = 230;
  return (
    <div className={'gscreen ' + sk}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <Ocean />
        <defs><clipPath id="gp1"><rect x="98" y="105" width={off + 28} height="470" /></clipPath>
          <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fe0f5" /><stop offset="1" stopColor="#2b8fc8" /></linearGradient></defs>
        <rect x="98" y="105" width={off + 28} height="470" fill="url(#crk)" />
        <Continent />
        <g clipPath="url(#gp1)">
          <rect x="98" y="105" width="200" height={half * f} fill="url(#wt)" style={{ transition: 'height .6s' }} />
          <rect x="98" y={575 - half * f} width="200" height={half * f} fill="url(#wt)" style={{ transition: 'all .6s' }} />
          {f > 0 && <path className="rwave" d={`M60 ${105 + half * f}q15 -9 30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="4" fill="none" style={{ transition: 'all .6s' }} />}
          {f > 0 && <path className="rwave" d={`M60 ${575 - half * f}q15 -9 30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="4" fill="none" style={{ transition: 'all .6s' }} />}
        </g>
        <g transform={`translate(${100 + off} 0)`} style={{ transition: 'transform .6s' }}><Isle /></g>
        <Lbl x="48" y="330" t="アジア" /><Lbl x="48" y="350" t="たいりく" />
        <Lbl x={100 + off + 42} y="300" t="にほん" st="#2f7a52" fs={14} />
        {n >= 5 && <Lbl x={98 + (off + 28) / 2} y="340" t="にほんかい" c="#fff" st="#1d5d86" fs={17} />}
        <Lbl x="318" y="95" t="たいへいよう" c="#1d5d86" st="#fff" fs={13} /><Lbl x="60" y="95" t="にほんかい" c="#1d5d86" st="#fff" fs={13} />
      </svg>
      {bnode}
      <StageTitle n="1" text="はなれろ！" />
      <Hint s={n >= 5 ? '日本海《にほんかい》が できた！ 水《みず》が ながれこんだよ！' : 'ボタンを タップ！ プレートの ちからで 日本《にほん》が はなれていくよ'} />
      <div className="prog"><i style={{ width: (f * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
      <BigBtn onClick={tap}>ぐーっ！ ➡</BigBtn>
      <Cap />
    </div>
  );
}

// ② ぱっかん！：観音開き（考え方のひとつ）
function Doors({ onDone }) {
  const [n, setN] = useState(0);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const tap = () => {
    if (done.current) return;
    const v = n + 1; setN(v); shake(); vib(40);
    if (v === 1) { sfx.erupt(); add(240, 360, '#ffe066', 14); } else { sfx.rumble(); sfx.splash(); add(250, 360, '#ffffff', 8); }
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3600); }
  };
  const th = Math.max(0, n - 1) * 7, sep = Math.max(0, n - 1) * 5;
  return (
    <div className={'gscreen ' + sk}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <Ocean />
        <rect x="98" y="105" width="98" height="470" fill="#3aa7c8" /><path className="rwave" d="M60 200q15 -9 30 0t30 0t30 0t30 0t30 0" stroke="#fff" strokeWidth="4" fill="none" /><path className="rwave" d="M60 480q15 -9 30 0t30 0t30 0t30 0t30 0" stroke="#fff" strokeWidth="4" fill="none" />
        <Continent />
        {n >= 2 && <ellipse cx={196 + th * 1.6} cy="360" rx={30 + th * 2.5} ry={16 + sep * 1.6} fill="#1b6aa5" />}
        <g transform="translate(170 0)"><Isle th={th} sep={sep} crack={n === 1} /></g>
        {n >= 5 && <g className="bob"><path d="M200 360h70l-14 -14m14 14l-14 14" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><path d="M200 360h70l-14 -14m14 14l-14 14" fill="none" stroke="#1d5d86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>}
        <Lbl x="60" y="95" t="にほんかい" c="#1d5d86" st="#fff" fs={15} /><Lbl x="318" y="95" t="たいへいよう" c="#1d5d86" st="#fff" fs={13} />
        {n >= 5 && <Lbl x="246" y="318" t="かいきょう！" c="#fff" st="#1d5d86" fs={19} />}
      </svg>
      {bnode}
      <StageTitle n="2" text="ぱっかん！" />
      <Hint s={n >= 5 ? '日本海《にほんかい》と 太平洋《たいへいよう》が つながった！ ここが フォッサマグナの みぞ！' : n === 0 ? 'ボタンを タップ！ 日本列島《にほんれっとう》に きれこみが はいるよ' : 'つづけて タップ！ 観音開《かんのんびら》きの とびらのように ひらいていくよ'} />
      <div className="prog"><i style={{ width: (n / 5 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
      <BigBtn onClick={tap}>{n === 0 ? 'ピシッ！ ⚡' : 'ぱかっ！ ↔'}</BigBtn>
      <div style={{ position: 'absolute', left: '4cqw', bottom: '9cqw', zIndex: 20, fontSize: '3.2cqw', fontWeight: 800, color: '#fff', textShadow: '0 .3cqw 0 rgba(0,0,0,.6)' }}>※ かんがえかたの ひとつ</div>
      <Cap />
    </div>
  );
}

// ③ うめろ！（山場）
const NC = 6, CW = 40, X0 = 60, UNIT = 22, TARGET = 11, FLOOR = 540, SEA = 300;
const SED = ['#c9a46a', '#b8905a', '#d6b27a', '#a98250'];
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
      add(gx, top, vol ? '#ff7a3a' : '#e6c98f', vol ? 12 : 7); if (vol) shake();
      setCols(cs => cs.map((u, i) => {
        const d = i === c ? (vol ? 3 : 2) : (Math.abs(i - c) === 1 ? 1 : 0);
        const a = [...u]; for (let k = 0; k < d && a.length < TARGET; k++) a.push(i === c && vol ? { c: '#7a2e1e', v: 1 } : { c: SED[(++cnt.current) % 4] }); return a;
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
          <rect x={X0} y={SEA} width={NC * CW} height={FLOOR - SEA} fill="url(#seag)" />
          {[90, 150, 210].map((x, i) => <path key={i} d={`M${x} ${SEA}L${x + 20} ${SEA}L${x + 55} ${FLOOR}L${x + 10} ${FLOOR}Z`} fill="#fff" opacity=".1" />)}
          <path className="rwave" d={`M${X0 - 40} ${SEA}q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="3" fill="none" opacity=".9" />
          {[0, 1, 2].map(i => <g key={i} className="fish" style={{ animationDelay: `${-i * 3}s`, animationDuration: `${8 + i}s`, opacity: depth > .3 ? 1 : 0, transition: 'opacity 1s' }}><ellipse cx="0" cy={350 + i * 45} rx="12" ry="6" fill={['#ffb04d', '#ff8fb3', '#ffe066'][i]} /><path d={`M-12 ${350 + i * 45}l-9 -7v14z`} fill="#fff" opacity=".7" /></g>)}
          {[80, 150, 230, 290].map((x, i) => <circle key={i} className="bubl" style={{ animationDelay: `${i * -.8}s` }} cx={x} cy={FLOOR - 10} r="3.5" fill="#fff" opacity=".7" />)}
        </g>
        <rect x="0" y="250" width={X0} height={FLOOR - 250 + 100} fill="#a98a5a" /><rect x={X0 + NC * CW} y="250" width="360" height={FLOOR - 250 + 100} fill="#a98a5a" />
        <rect x="0" y="250" width={X0} height="12" fill="#5cb86a" /><rect x={X0 + NC * CW} y="250" width="120" height="12" fill="#5cb86a" />
        <Tree x="22" y="246" s={.9} /><Tree x="326" y="246" s={.9} />
        <rect x="0" y={FLOOR} width="360" height="100" fill="#7a5f3a" />
        {cols.map((c, i) => c.map((u, k) => u.v
          ? <ellipse key={i + '-' + k} cx={X0 + i * CW + CW / 2 + (k % 2 ? 3 : -3)} cy={FLOOR - k * UNIT - UNIT / 2} rx={CW / 2 + 1} ry={UNIT / 2 + 1} fill={u.c} stroke="#3b1209" strokeWidth="2" />
          : <rect key={i + '-' + k} x={X0 + i * CW} y={FLOOR - (k + 1) * UNIT} width={CW + .5} height={UNIT + .5} fill={u.c} stroke="rgba(0,0,0,.12)" strokeWidth="1" />))}
        {reveal && cols.map((c, i) => <g key={'g' + i}><rect x={X0 + i * CW} y={top(c) - 6} width={CW + .5} height="8" fill="#5cb86a" />{i % 2 === 0 && <Tree x={X0 + i * CW + 20} y={top(c) - 8} s={.8} />}</g>)}
        {grains.map(g => <circle key={g.id} className="grain" cx={g.x} cy="130" r={g.vol ? 10 : 7} fill={g.vol ? '#ff7a3a' : '#e6c98f'} stroke="#5b3a29" strokeWidth="2" style={{ '--dy': g.dy + 'px' }} />)}
        <rect x={X0} y="110" width={NC * CW} height={FLOOR - 110} fill="transparent" className="hot" onPointerDown={drop} />
        <Lbl x="30" y="238" t="にし" fs={13} st="#6b5230" /><Lbl x="330" y="238" t="ひがし" fs={13} st="#6b5230" />
      </svg>
      {bnode}
      <div className="gauge"><div className="gl">うみ</div><div className="gtrack"><i style={{ height: (depth * 100) + '%' }} /></div><div className="gl">ふかさ</div></div>
      {!tapped.current && <Finger x={X0 + CW * 3} y={420} />}
      <StageTitle n="3" text="うめろ！" />
      <Hint s={done ? 'うみが どんどん あさく なっていく…！' : tool === 'sand' ? 'みぞを タップ！ 土砂《どしゃ》が つもって うまって いくよ' : 'みぞを タップ！ 海底火山《かいていかざん》の ふんかで うまるよ'} />
      <div className="prog"><i style={{ width: (prog * 100) + '%' }} /></div>
      <div className="hud">
        <button className={'gbtn tgl' + (tool === 'sand' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('sand'); }}>🏖️ <K s="土砂《どしゃ》" /></button>
        <button className={'gbtn warn tgl' + (tool === 'volc' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('volc'); }}>🌋 <K s="火山《かざん》" /></button>
      </div>
      <Cap />
      {reveal && <Reveal title="うまった！！" sub="ながい ながい じかん！" ms={2600} onDone={onDone} />}
    </div>
  );
}

// ④ おしあげろ！
function Push({ onDone }) {
  const [n, setN] = useState(0);
  const [arrive, setArrive] = useState(false);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  const done = useRef(false);
  const go = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.boost(); sfx.rumble(); vib(35); shake();
    add(180, 330, '#ffe066', 10); bgm.intensity(0.6 + v * 0.06);
    if (v === 3) { sfx.good(); add(60, 300, '#ffe066', 14); }
    if (v >= 6) { done.current = true; sfx.big(); add(300, 300, '#ff8fb3', 14); setTimeout(() => setArrive(true), 900); }
  };
  const up = n * 9, f = n / 6;
  return (
    <div className={'gscreen ' + sk} style={{ background: `linear-gradient(#${n > 3 ? 'ffcf8a' : '8fd0f5'},#e9f7fc 70%)`, transition: 'background 1.2s' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <circle cx="290" cy={560 - f * 450} r="32" fill="#ffe066" style={{ transition: 'all .8s' }} />
        <g className="drift"><ellipse cx="70" cy="170" rx="38" ry="13" fill="#fff" opacity=".9" /></g>
        <g style={{ transform: `translateY(${(1 - f) * 120}px)`, transition: 'transform .8s' }}>
          <path d="M-20 300L70 190L140 270L220 170L300 260L380 200V420H-20Z" fill="#8fb0c8" /><path d="M-20 340L60 270L150 330L240 250L330 320L380 280V420H-20Z" fill="#6f9b86" />
        </g>
        <rect x={X0} y={SEA} width={NC * CW} height={FLOOR - SEA} fill="#58b8e0" opacity={Math.max(0, 1 - n / 3)} style={{ transition: 'opacity .8s' }} />
        <g style={{ transform: `translateY(${-up}px)`, transition: 'transform .6s' }}>
          <rect x="0" y="250" width="360" height="460" fill="#a98a5a" /><rect x="0" y="250" width="360" height="12" fill="#5cb86a" />
          {Array.from({ length: NC }, (_, i) => <rect key={i} x={X0 + i * CW} y={FLOOR - TARGET * UNIT} width={CW} height={TARGET * UNIT + 100} fill={SED[i % 4]} />)}
          <rect x={X0} y={FLOOR - TARGET * UNIT - 6} width={NC * CW} height="8" fill="#5cb86a" />
          <Tree x="22" y="246" /><Tree x="330" y="246" /><Tree x="190" y="290" s={.8} />
          <rect x={X0 - 3} y="236" width="6" height="420" fill="#ffe066" opacity={n >= 3 ? 1 : 0} className={n >= 3 ? 'glow' : ''} />
          <rect x={X0 + NC * CW - 3} y="236" width="6" height="420" fill="#ff8fb3" opacity={n >= 6 ? 1 : 0} className={n >= 6 ? 'glow' : ''} />
          {n >= 3 && <g><rect x={X0 - 3} y="192" width="4" height="46" fill="#7a5230" /><path d={`M${X0 + 1} 192h58v22h-58z`} fill="#ffe066" stroke="#8a6a00" strokeWidth="2" /><Lbl x={X0 + 30} y="208" t="にしの ふち" c="#8a4b12" st="#fff" fs={12} /></g>}
          {n >= 6 && <g><rect x={X0 + NC * CW - 1} y="192" width="4" height="46" fill="#7a5230" /><path d={`M${X0 + NC * CW - 1}  192h-66v22h66z`} fill="#ff8fb3" stroke="#a3265a" strokeWidth="2" /><Lbl x={X0 + NC * CW - 34} y="208" t="ひがしの ふち" c="#a3265a" st="#fff" fs={11} /></g>}
        </g>
      </svg>
      {bnode}
      <StageTitle n="4" text="おしあげろ！" />
      <Hint s={n >= 6 ? 'ふちが ひかった！ あたらしい 大地《だいち》の たんじょうだ！' : n >= 3 ? 'いいね！ もっと ぐっと おしあげよう！' : 'ボタンを タップ！ 大地《だいち》を ぐっと おしあげよう'} />
      <div className="prog"><i style={{ width: (f * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={590} />}
      <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6.4cqw', padding: '3.4cqw 4cqw' }} onClick={go}>ぐっ！ ⬆</button></div>
      <Cap />
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは 柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》 と いうよ。" note="（おしあげる うごきは ゲームの えんしゅつだよ）" onDone={onDone} />}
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
  const init = { '#s1': 'away', '#s2': 'doors', '#s3': 'fill', '#s4': 'push', '#s5': 'book', '#end': 'end' }[location.hash] || 'away';
  const [scr, setScr] = useState(init);
  return (
    <Shell name="TsukuroGame" shellName="TsukuroShell">
      {({ run, again, more }) => {
        const go = (s) => () => setScr(s);
        return (
          <>
            {scr === 'away' && <Away key={run} onDone={go('doors')} />}
            {scr === 'doors' && <Doors key={run} onDone={go('fill')} />}
            {scr === 'fill' && <Fill key={run} onDone={go('push')} />}
            {scr === 'push' && <Push key={run} onDone={go('book')} />}
            {scr === 'book' && <Book key={run} onDone={go('end')} />}
            {scr === 'end' && <Ending title={"フォッサマグナが\nできた！"} lines={[['🧭', 'プレートの ちからで 日本《にほん》が はなれ'], ['🚪', '観音開《かんのんびら》きに ひらいて 海《うみ》が はいり'], ['🌋', '土砂《どしゃ》と 海底火山《かいていかざん》で うまり'], ['📍', '西《にし》の ふちが 糸魚川《いといがわ》だよ！']]} onAgain={() => { setScr('away'); again(); }} onMore={more} />}
          </>
        );
      }}
    </Shell>
  );
}
