import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';
import { Reveal, Arrive, Ending, Shell, Hint, Cap, vib } from './common.jsx';

const msgStyle = { position: 'absolute', left: '4cqw', right: '4cqw', bottom: '30cqw', zIndex: 21, pointerEvents: 'none' };
const Msg = ({ s }) => <div style={msgStyle}><div className="bubble big" style={{ fontSize: '5.4cqw' }}><K s={s} /></div></div>;

// ① ひっぱる：日本列島をドラッグして大陸からはなす
function Pull({ onDone }) {
  const [off, setOff] = useState(0);
  const done = useRef(false), drag = useRef(null), svg = useRef(null), last = useRef(0);
  const set = (v) => {
    v = Math.max(0, Math.min(110, v)); setOff(v);
    if (Math.floor(v / 20) !== last.current) { last.current = Math.floor(v / 20); sfx.spark(last.current); }
    if (v >= 105 && !done.current) { done.current = true; sfx.boost(); vib(60); setTimeout(onDone, 1700); }
  };
  const down = (e) => { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} drag.current = { x: e.clientX, o: off, moved: false }; };
  const move = (e) => {
    if (!drag.current || !svg.current) return;
    const k = 360 / svg.current.getBoundingClientRect().width, dx = (e.clientX - drag.current.x) * k;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    set(drag.current.o + dx);
  };
  const up = () => { if (drag.current && !drag.current.moved) { sfx.tap(); set(off + 30); } drag.current = null; };
  return (
    <div className="gscreen" style={{ background: '#bfe6f5', touchAction: 'none' }}>
      <svg ref={svg} className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" style={{ touchAction: 'none' }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <rect width="360" height="640" fill="#bfe6f5" />
        <rect x="100" y="110" width={off + 24} height="440" fill="#5b3a29" />
        <path d="M0 90H100V560H0Z" fill="#a98a5a" /><path d="M0 90H100V110H0Z" fill="#8a6d44" />
        <text x="50" y="320" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" stroke="#6b5230" strokeWidth="3" paintOrder="stroke">アジア</text><text x="50" y="340" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" stroke="#6b5230" strokeWidth="3" paintOrder="stroke">たいりく</text>
        <g transform={`translate(${100 + off} 0)`}>
          <path d="M0 130L70 110L120 200L108 300L140 400L120 520L60 540L20 430L30 320L0 230Z" fill="#6cc08b" stroke="#2f7a52" strokeWidth="4" strokeLinejoin="round" />
          <path d="M45 150L85 220L70 330L95 430" fill="none" stroke="#2f7a52" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
          <text x="62" y="330" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" stroke="#2f7a52" strokeWidth="3" paintOrder="stroke">にほん</text>
          <text x="62" y="350" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" stroke="#2f7a52" strokeWidth="3" paintOrder="stroke">れっとう</text>
          {off < 100 && <g className="bob"><path d="M150 300h40l-10 -14m10 14l-10 14" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M150 300h40l-10 -14m10 14l-10 14" fill="none" stroke="#e8512f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></g>}
        </g>
        <path d={`M100 120L${100 + off * .5} 190L${100 + off} 260L${100 + off * .6} 340L${100 + off} 430L${100 + off * .4} 540`} fill="none" stroke="#2a1810" strokeWidth="3" opacity={off > 8 ? 1 : 0} />
      </svg>
      <Hint s="日本列島《にほんれっとう》を ゆびで ぐーっと ひっぱろう！" />
      <div className="prog"><i style={{ width: (off / 105 * 100) + '%' }} /></div>
      <Cap />
      {off >= 105 && <Msg s="さけめが できた！ 大《おお》きな みぞだよ" />}
    </div>
  );
}

// ② 海がはいる：さけめをタップして海を入れる
function SeaIn({ onDone }) {
  const [n, setN] = useState(0);
  const done = useRef(false);
  const tap = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.wet(); vib(15);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(onDone, 2000); }
  };
  const f = Math.min(1, n / 5), half = 215;
  return (
    <div className="gscreen" style={{ background: '#bfe6f5' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="640" fill="#bfe6f5" />
        <path d="M0 90H100V560H0Z" fill="#a98a5a" />
        <path d="M210 130L270 110L320 200L308 300L340 400L320 520L260 540L220 430L230 320L200 230Z" fill="#6cc08b" stroke="#2f7a52" strokeWidth="4" strokeLinejoin="round" />
        <rect x="100" y="110" width="124" height="440" fill="#5b3a29" />
        <rect x="100" y="110" width="124" height={half * f} fill="#3aa7c8" /><rect x="100" y={550 - half * f} width="124" height={half * f} fill="#2b7fb8" />
        {[0, 1, 2].map(i => <path key={i} className="rwave" style={{ animationDelay: `${i * -.6}s` }} d={`M90 ${200 + i * 120}q15 -9 30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="3" fill="none" opacity={f > 0 ? .7 : 0} />)}
        <text x="162" y="100" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1d5d86" stroke="#fff" strokeWidth="3" paintOrder="stroke">にほんかい</text>
        <text x="162" y="580" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1d5d86" stroke="#fff" strokeWidth="3" paintOrder="stroke">たいへいよう</text>
        {n >= 5 && <text x="162" y="335" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" stroke="#1d5d86" strokeWidth="4" paintOrder="stroke">かいきょう</text>}
        <rect x="100" y="110" width="124" height="440" fill="transparent" className="hot" onPointerDown={tap} />
      </svg>
      <Hint s="さけめを タップして、海《うみ》を いれよう！" />
      <div className="prog"><i style={{ width: (f * 100) + '%' }} /></div>
      <Cap />
      {n >= 5 && <Msg s="日本海《にほんかい》と 太平洋《たいへいよう》を つなぐ 海峡《かいきょう》に なった！" />}
    </div>
  );
}

// ③ うめる：土砂と海底火山で少しずつうめる（ここが山場）
const NC = 6, CW = 40, X0 = 60, UNIT = 22, TARGET = 11, FLOOR = 540, SEA = 300;
function Fill({ onDone }) {
  const [hts, setHts] = useState(Array(NC).fill(0));
  const [tool, setTool] = useState('sand');
  const [grains, setGrains] = useState([]);
  const [done, setDone] = useState(false);
  const [reveal, setReveal] = useState(false);
  const gid = useRef(0), fin = useRef(false);
  const total = hts.reduce((a, b) => a + b, 0), goal = NC * TARGET;
  useEffect(() => { bgm.intensity(0.2 + 0.6 * Math.min(1, total / goal)); }, [total]);
  useEffect(() => {
    if (!fin.current && total >= goal * 0.9) {
      fin.current = true; setDone(true);
      setTimeout(() => { setHts(Array(NC).fill(TARGET)); setReveal(true); }, 500);
    }
  }, [total]);
  const drop = (e) => {
    if (fin.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 360;
    const c = Math.max(0, Math.min(NC - 1, Math.floor((x - X0) / CW)));
    const id = ++gid.current, gx = X0 + c * CW + CW / 2;
    const vol = tool === 'volc';
    setGrains(g => [...g, { id, x: gx, vol, c }]);
    vol ? sfx.boost() : sfx.spark(c);
    setTimeout(() => {
      setGrains(g => g.filter(q => q.id !== id));
      setHts(h => h.map((v, i) => { const d = i === c ? (vol ? 3 : 2) : (Math.abs(i - c) === 1 ? (vol ? 1 : 1) : 0); return Math.min(TARGET, v + d); }));
      sfx.land();
    }, 520);
  };
  const depth = Math.max(0, FLOOR - SEA - Math.max(...hts) * UNIT);
  return (
    <div className="gscreen" style={{ background: 'linear-gradient(#cfeefa,#9ed7ee)' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="seag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b8e0" /><stop offset="1" stopColor="#1f6c9e" /></linearGradient></defs>
        <rect width="360" height="640" fill="#cfeefa" />
        <rect x={X0} y={SEA} width={NC * CW} height={FLOOR - SEA} fill="url(#seag)" />
        <path className="rwave" d={`M${X0 - 20} ${SEA}q15 -8 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0`} stroke="#fff" strokeWidth="3" fill="none" opacity=".8" />
        <rect x="0" y="250" width={X0} height={FLOOR - 250 + 60} fill="#a98a5a" /><rect x={X0 + NC * CW} y="250" width="360" height={FLOOR - 250 + 60} fill="#a98a5a" />
        <rect x="0" y={FLOOR} width="360" height="100" fill="#7a5f3a" />
        {hts.map((h, i) => <rect key={i} x={X0 + i * CW} y={FLOOR - h * UNIT} width={CW + 0.5} height={h * UNIT + 1} fill={i % 2 ? '#c9a46a' : '#b8905a'} style={{ transition: 'all .5s' }} />)}
        {hts.map((h, i) => h > 3 ? <ellipse key={'p' + i} cx={X0 + i * CW + CW / 2} cy={FLOOR - h * UNIT + 8} rx="9" ry="5" fill="#d8684a" opacity=".55" /> : null)}
        {grains.map(g => <circle key={g.id} className="grain" cx={g.x} cy="130" r={g.vol ? 9 : 7} fill={g.vol ? '#e8512f' : '#c9a46a'} stroke="#5b3a29" strokeWidth="2" style={{ '--dy': (FLOOR - hts[g.c] * UNIT - 130) + 'px' }} />)}
        <rect x={X0} y="110" width={NC * CW} height={FLOOR - 110} fill="transparent" className="hot" onPointerDown={drop} />
        <text x="30" y="240" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" stroke="#6b5230" strokeWidth="3" paintOrder="stroke">にし</text>
        <text x="330" y="240" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff" stroke="#6b5230" strokeWidth="3" paintOrder="stroke">ひがし</text>
        <g className="bob"><path d={`M${X0 + NC * CW / 2} 150v-30l-9 12m9 -12l9 12`} fill="none" stroke="#e8512f" strokeWidth="4" strokeLinecap="round" /></g>
      </svg>
      <Hint s="タップで 土砂《どしゃ》や 火山《かざん》の ふんかぶつを おとして、海《うみ》を うめよう！" />
      <div className="prog"><i style={{ width: (Math.min(1, total / goal) * 100) + '%' }} /></div>
      <div className="hud">
        <button className={'gbtn tgl' + (tool === 'sand' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('sand'); }}><K s="土砂《どしゃ》" /></button>
        <button className={'gbtn warn tgl' + (tool === 'volc' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('volc'); }}><K s="海底火山《かいていかざん》" /></button>
      </div>
      <Cap />
      {done && !reveal && <Msg s="うみが どんどん あさく なるよ！" />}
      {reveal && <Reveal title="うまった！！" sub="すこしずつ！" ms={2300} onDone={onDone} />}
    </div>
  );
}

// ④ おしあげる：ぐっと押して、ふちが光る
function Push({ onDone }) {
  const [n, setN] = useState(0);
  const [arrive, setArrive] = useState(false);
  const done = useRef(false);
  const go = () => {
    if (done.current) return;
    const v = n + 1; setN(v); sfx.boost(); vib(25);
    bgm.intensity(0.6 + v * 0.06);
    if (v === 3) sfx.good();
    if (v >= 6) { done.current = true; sfx.big(); setTimeout(() => setArrive(true), 700); }
  };
  const up = n * 9;
  return (
    <div className="gscreen" style={{ background: 'linear-gradient(#bfe6f5,#e9f7fc)' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <rect width="360" height="640" fill="#cfeefa" />
        <rect x={X0} y={SEA} width={NC * CW} height={FLOOR - SEA} fill="#58b8e0" opacity={Math.max(0, 1 - n / 4)} style={{ transition: 'opacity .6s' }} />
        <g style={{ transform: `translateY(${-up}px)`, transition: 'transform .5s' }}>
          <rect x="0" y="250" width="360" height="400" fill="#a98a5a" />
          <rect x={X0} y={FLOOR - TARGET * UNIT} width={NC * CW} height={TARGET * UNIT + 100} fill="#c9a46a" />
          {Array.from({ length: NC }, (_, i) => <rect key={i} x={X0 + i * CW} y={FLOOR - TARGET * UNIT} width={CW} height={TARGET * UNIT + 100} fill={i % 2 ? '#c9a46a' : '#b8905a'} />)}
          <rect x={X0 - 3} y="240" width="6" height="400" fill="#ffe066" opacity={n >= 3 ? 1 : 0} className={n >= 3 ? 'glow' : ''} />
          <rect x={X0 + NC * CW - 3} y="240" width="6" height="400" fill="#ff8fb3" opacity={n >= 6 ? 1 : 0} className={n >= 6 ? 'glow' : ''} />
          {n >= 3 && <text x="6" y="226" textAnchor="start" fontSize="14" fontWeight="900" fill="#8a6a00" stroke="#fff" strokeWidth="3" paintOrder="stroke">にしの ふち</text>}
          {n >= 6 && <text x="354" y="226" textAnchor="end" fontSize="14" fontWeight="900" fill="#a3265a" stroke="#fff" strokeWidth="3" paintOrder="stroke">ひがしの ふち</text>}
        </g>
        <g className="bob"><path d="M180 520v-60l-14 18m14 -18l14 18" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /><path d="M180 520v-60l-14 18m14 -18l14 18" fill="none" stroke="#e8512f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
      <Hint s="ボタンを おして、大地《だいち》を ぐっと おしあげよう！" />
      <div className="prog"><i style={{ width: (n / 6 * 100) + '%' }} /></div>
      <div className="hud"><button className="gbtn" style={{ minWidth: '60%', fontSize: '6cqw' }} onClick={go}>ぐっ！ ⬆</button></div>
      <Cap />
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは 柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》 と いうよ。" note="（おしあげる うごきは ゲームの えんしゅつだよ）" onDone={onDone} />}
    </div>
  );
}

// ⑤ ずかん：カードをめくる
const CARDS = [
  ['西《にし》の ふち', '糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》'],
  ['東《ひがし》の ふち', '柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》'],
  ['まくらの かたちの 岩《いわ》', '水《みず》の 中《なか》の ふんかで できる 枕状溶岩《まくらじょうようがん》。 そこが 海《うみ》の そこだった しるし！'],
];
function Book({ onDone }) {
  const [open, setOpen] = useState([false, false, false]);
  const all = open.every(Boolean);
  useEffect(() => { if (all) { sfx.found(3); vib([40, 30, 120]); } }, [all]);
  const flip = (i) => { sfx.spark(i); setOpen(o => o.map((v, j) => j === i ? true : v)); };
  return (
    <div className="gscreen" style={{ background: 'linear-gradient(#fff6d8,#f4e2b0)', padding: '16cqw 5cqw 5cqw', display: 'flex', flexDirection: 'column', gap: '3cqw' }}>
      <Hint s="カードを タップして めくろう！ずかんを かんせい させよう" />
      {CARDS.map((c, i) => (
        <button key={i} className={'dcard' + (open[i] ? ' open' : '')} style={{ minHeight: '22cqw' }} onClick={() => flip(i)}>
          <K s={open[i] ? c[1] : c[0] + '  ▶  タップ！'} />
        </button>
      ))}
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '3cqw' }}>
        <Gem size={64} />
        <div className="bubble" style={{ flex: 1, fontSize: '4cqw' }}>
          <K s={all ? 'フォッサマグナは ラテンごで「大《おお》きな 溝《みぞ》」。 この みぞを こえたんだね！' : 'ぜんぶ めくると…？'} />
        </div>
      </div>
      <div className="row"><button className="gbtn" disabled={!all} style={{ opacity: all ? 1 : .4 }} onClick={() => { sfx.good(); onDone(); }}>おしまい ▶</button></div>
      <Cap />
    </div>
  );
}

export default function App() {
  const init = { '#s1': 'pull', '#s2': 'sea', '#s3': 'fill', '#s4': 'push', '#s5': 'book', '#end': 'end' }[location.hash] || 'pull';
  const [scr, setScr] = useState(init);
  return (
    <Shell name="TsukuroGame" shellName="TsukuroShell">
      {({ run, again, more }) => {
        const go = (s) => () => setScr(s);
        return (
          <>
            {scr === 'pull' && <Pull key={run} onDone={go('sea')} />}
            {scr === 'sea' && <SeaIn key={run} onDone={go('fill')} />}
            {scr === 'fill' && <Fill key={run} onDone={go('push')} />}
            {scr === 'push' && <Push key={run} onDone={go('book')} />}
            {scr === 'book' && <Book key={run} onDone={go('end')} />}
            {scr === 'end' && <Ending title="フォッサマグナが できた！" lines={[['🌊', 'さけめに 海《うみ》が 入《はい》り'], ['🌋', '土砂《どしゃ》と 海底火山《かいていかざん》で うまり'], ['📍', '西《にし》の ふちが 糸魚川《いといがわ》だよ！']]} onAgain={() => { setScr('pull'); again(); }} onMore={more} />}
          </>
        );
      }}
    </Shell>
  );
}
