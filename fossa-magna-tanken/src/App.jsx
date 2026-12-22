import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';
import { Reveal, Arrive, Ending, Shell, Hint, Cap, vib } from './common.jsx';

const WORLD = 1400, GY = 470, SPEED = 170;
const OBJS = [
  { id: 'sign', x: 300, name: 'かんばん' },
  { id: 'wall', x: 575, name: 'かべ' },
  { id: 'rock', x: 1050, name: 'まるい いわ' },
];
const T = { sign: 'かんばんだ！！', wall: 'だんそうだ！！', rock: 'まくらいわだ！！' };

// ---- 調べる画面（3つ）----
function WallPanel({ onFound, onClose }) {
  const [seen, setSeen] = useState({ l: 0, c: 0, r: 0 });
  const [msg, setMsg] = useState('かべの ひだり・まんなか・みぎを タップして しらべよう！');
  const fired = useRef(false);
  const tap = (k) => {
    sfx.spark(k === 'l' ? 0 : k === 'c' ? 2 : 4); vib(15);
    setMsg({ l: 'ひだりの そう： いろが こくて ごつごつ して いるよ。', c: 'まんなかの われめが 断層《だんそう》。 ふるい そうと あたらしい そうが となりあって いるよ。', r: 'みぎの そう： うすい いろで しましま に なって いるよ。' }[k]);
    const n = { ...seen, [k]: 1 }; setSeen(n);
    if (n.l && n.c && n.r && !fired.current) { fired.current = true; setTimeout(onFound, 1600); }
  };
  const ok = (k) => seen[k] ? '#ffe066' : 'transparent';
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.6cqw', paddingRight: '12cqw' }}><K s="断層《だんそう》の かべ" /></div>
      <svg viewBox="0 0 300 200" style={{ width: '100%', display: 'block', marginTop: '2cqw', touchAction: 'manipulation' }}>
        <rect width="300" height="200" fill="#bfe6f5" />
        <rect x="0" y="0" width="135" height="200" fill="#6f5a80" />
        {[30, 70, 110, 150].map(y => <path key={y} d={`M5 ${y}l22 -8l22 10l22 -9l22 10l22 -8l18 6`} stroke="#4d3d5c" strokeWidth="4" fill="none" />)}
        <rect x="165" y="0" width="135" height="200" fill="#d9c08a" />
        {[25, 55, 85, 115, 145, 175].map(y => <rect key={y} x="165" y={y} width="135" height="14" fill={y % 60 < 30 ? '#c4a86a' : '#e8d4a4'} />)}
        <path d="M135 0L152 40L130 90L158 140L138 200H165L160 140L135 90L165 40L150 0Z" fill="#2b2118" />
        <rect x="0" y="0" width="135" height="200" fill={ok('l')} opacity=".25" className="hot" onPointerDown={() => tap('l')} />
        <rect x="125" y="0" width="50" height="200" fill={ok('c')} opacity=".45" className="hot" onPointerDown={() => tap('c')} />
        <rect x="165" y="0" width="135" height="200" fill={ok('r')} opacity=".25" className="hot" onPointerDown={() => tap('r')} />
        {!seen.l && <text x="67" y="105" textAnchor="middle" fontSize="30" pointerEvents="none">👆</text>}
        {!seen.c && <text x="150" y="105" textAnchor="middle" fontSize="30" pointerEvents="none">👆</text>}
        {!seen.r && <text x="232" y="105" textAnchor="middle" fontSize="30" pointerEvents="none">👆</text>}
      </svg>
      <div className="ptxt"><K s={msg} /></div>
      <div style={{ fontSize: '3.2cqw', color: '#6b5a40', fontWeight: 800 }}>ゲームの え だよ（ほんものとは ちがうよ）</div>
    </div></div>
  );
}

function RockPanel({ onFound, onClose }) {
  const [t, setT] = useState([0, 0, 0]);
  const [msg, setMsg] = useState('まるい かたまりを タップして みよう！');
  const fired = useRef(false);
  const tap = (i) => {
    sfx.wet(); vib(15);
    const n = t.map((v, j) => j === i ? 1 : v); setT(n);
    const c = n.reduce((a, b) => a + b, 0);
    setMsg(c < 3 ? 'ぷくっ！ まくらみたいな かたち だね。 ほかも タップ！' : '枕状溶岩《まくらじょうようがん》！ 水《みず》の 中《なか》の ふんかで できる 岩《いわ》だよ。 ここは むかし 海《うみ》の そこだった しるし！');
    if (c >= 3 && !fired.current) { fired.current = true; setTimeout(onFound, 2200); }
  };
  const P = [[90, 130, 62, 38], [190, 120, 66, 40], [140, 70, 60, 36]];
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.6cqw', paddingRight: '12cqw' }}>まるい いわ</div>
      <svg viewBox="0 0 300 200" style={{ width: '100%', display: 'block', marginTop: '2cqw', touchAction: 'manipulation' }}>
        <rect width="300" height="200" fill="#3a8fbf" /><rect y="150" width="300" height="50" fill="#5b4a3a" />
        {P.map(([x, y, rx, ry], i) => (
          <g key={i} className="hot" onPointerDown={() => tap(i)}>
            <ellipse cx={x} cy={y + 20} rx={rx} ry={ry} fill={t[i] ? '#e07b4a' : '#7a3b2a'} stroke="#2b1a10" strokeWidth="4" style={{ transition: 'fill .3s' }} />
            <path d={`M${x - rx * .5} ${y + 12}q${rx * .5} -${ry * .6} ${rx} 0`} stroke="#f4b48a" strokeWidth="3" fill="none" opacity=".7" />
            {!t[i] && <text x={x} y={y + 28} textAnchor="middle" fontSize="26">👆</text>}
          </g>
        ))}
      </svg>
      <div className="ptxt"><K s={msg} /></div>
      <div style={{ fontSize: '3.2cqw', color: '#6b5a40', fontWeight: 800 }}>ゲームの え だよ（ほんものとは ちがうよ）</div>
    </div></div>
  );
}

function SignPanel({ onFound, onClose }) {
  const [read, setRead] = useState(false);
  const tap = () => { if (read) return; setRead(true); sfx.good(); vib(20); setTimeout(onFound, 2400); };
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.6cqw', paddingRight: '12cqw' }}>かんばん</div>
      <svg viewBox="0 0 300 180" style={{ width: '100%', display: 'block', marginTop: '2cqw', touchAction: 'manipulation' }}>
        <rect width="300" height="180" fill="#bfe6f5" /><rect y="150" width="300" height="30" fill="#6f5a80" />
        <rect x="140" y="90" width="20" height="70" fill="#7a5230" />
        <g className="hot" onPointerDown={tap}>
          <rect x="40" y="20" width="220" height="90" rx="10" fill="#e9d6a8" stroke="#7a5230" strokeWidth="6" />
          <text x="150" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill="#4d3010">だんそう</text>
          <text x="150" y="88" textAnchor="middle" fontSize="22" fontWeight="900" fill="#4d3010">あんない</text>
          {!read && <text x="230" y="100" fontSize="28">👆</text>}
        </g>
      </svg>
      <div className="ptxt"><K s={read ? 'この 断層《だんそう》は 2021年《ねん》3月《がつ》に 国《くに》の 天然記念物《てんねんきねんぶつ》に なったよ。 糸魚川《いといがわ》ジオパークは 2009年《ねん》に 日本《にっぽん》で はじめて 認定《にんてい》されたよ。' : 'かんばんを タップして よんで みよう！'} /></div>
      <div style={{ fontSize: '3.2cqw', color: '#6b5a40', fontWeight: 800 }}>ゲームの え だよ（ほんものとは ちがうよ）</div>
    </div></div>
  );
}

// ---- 歩く世界 ----
function World({ onAll }) {
  const [, tick] = useState(0);
  const px = useRef(60), dir = useRef(0), face = useRef(1), paused = useRef(false), hold = useRef(0);
  const [found, setFound] = useState([]);
  const [panel, setPanel] = useState(null);
  const [reveal, setReveal] = useState(null);
  const [arrive, setArrive] = useState(false);
  paused.current = !!(panel || reveal || arrive);
  useEffect(() => {
    let raf, last = performance.now(), step = 0;
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (dir.current && !paused.current) {
        px.current = Math.max(30, Math.min(WORLD - 30, px.current + dir.current * SPEED * dt)); face.current = dir.current;
        step += dt; if (step > 0.28) { step = 0; sfx.land(); }
      }
      tick(n => (n + 1) % 1e6); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const kd = (e) => { if (e.key === 'ArrowRight') dir.current = 1; if (e.key === 'ArrowLeft') dir.current = -1; };
    const ku = (e) => { if (e.key === 'ArrowRight' && dir.current === 1) dir.current = 0; if (e.key === 'ArrowLeft' && dir.current === -1) dir.current = 0; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, []);
  const cam = Math.max(0, Math.min(WORLD - 360, px.current - 180));
  const near = OBJS.find(o => Math.abs(px.current - o.x) < 70);
  const press = (d) => (e) => { e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} dir.current = d; hold.current = d; tick(n => n + 1); };
  const rel = (d) => () => { if (dir.current === d) dir.current = 0; hold.current = 0; };
  const open = () => { if (!near) return; dir.current = 0; sfx.tap(); setPanel(near.id); };
  const done = (id) => {
    const nf = found.includes(id) ? found : [...found, id];
    setFound(nf); setPanel(null); setReveal({ id, n: nf.length });
  };
  const afterReveal = () => { const n = reveal.n; setReveal(null); if (n >= 3) setArrive(true); };
  const Panel = { wall: WallPanel, rock: RockPanel, sign: SignPanel }[panel];
  const west = (x) => x < 560;
  return (
    <div className="gscreen" style={{ background: 'linear-gradient(#9fd8f2,#e9f7fc 62%)' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <g transform={`translate(${-cam * 0.4} 0)`}>
          <path d="M-40 330L60 230L140 320L230 210L330 320L440 240L560 330V470H-40Z" fill="#9db7c9" opacity=".8" />
        </g>
        <g transform={`translate(${-cam} 0)`}>
          <rect x="-50" y={GY} width="610" height="200" fill="#7d6b8a" /><rect x="560" y={GY} width={WORLD + 100} height="200" fill="#d2b27a" />
          <rect x="-50" y={GY} width="610" height="14" fill="#a08ab0" /><rect x="560" y={GY} width={WORLD + 100} height="14" fill="#e8cf9c" />
          {Array.from({ length: 28 }, (_, i) => <ellipse key={i} cx={20 + i * 50} cy={GY + 40 + (i * 37) % 90} rx="9" ry="5" fill={west(20 + i * 50) ? '#6a5877' : '#bd9c62'} />)}
          {/* 断層のかべ */}
          <rect x="520" y="190" width="55" height={GY - 190} fill="#6f5a80" /><rect x="575" y="190" width="55" height={GY - 190} fill="#d9c08a" />
          {[220, 260, 300, 340, 380, 420].map(y => <rect key={y} x="575" y={y} width="55" height="12" fill={y % 80 < 40 ? '#c4a86a' : '#e8d4a4'} />)}
          <path d="M570 190L580 250L566 320L584 390L572 470H582L592 390L574 320L588 250L578 190Z" fill="#2b2118" />
          <text x="575" y="178" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4d3010" stroke="#fff" strokeWidth="3" paintOrder="stroke">だんそう</text>
          {/* 看板 */}
          <rect x="296" y={GY - 60} width="8" height="60" fill="#7a5230" /><rect x="262" y={GY - 100} width="76" height="42" rx="6" fill="#e9d6a8" stroke="#7a5230" strokeWidth="4" />
          <text x="300" y={GY - 74} textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">だんそう</text><text x="300" y={GY - 60} textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">あんない</text>
          {/* 枕状の岩 */}
          {[[1030, 28, 18], [1070, 30, 20], [1050, 50, 18]].map(([x, rx, ry], i) => <ellipse key={i} cx={x} cy={GY - 10 - (i === 2 ? 28 : 0)} rx={rx} ry={ry} fill="#7a3b2a" stroke="#2b1a10" strokeWidth="3" />)}
          {/* ！ */}
          {OBJS.map(o => !found.includes(o.id) && <g key={o.id} className="bob"><circle cx={o.x} cy={GY - 135} r="14" fill="#ffe066" stroke="#8a6a00" strokeWidth="3" /><text x={o.x} y={GY - 129} textAnchor="middle" fontSize="18" fontWeight="900" fill="#8a4b12">!</text></g>)}
          {px.current < 150 && <g className="bob"><path d="M150 410h50l-12 -16m12 16l-12 16" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" /><path d="M150 410h50l-12 -16m12 16l-12 16" fill="none" stroke="#e8512f" strokeWidth="4" strokeLinecap="round" /></g>}
          <g transform={`translate(${px.current} ${GY - 54}) scale(${face.current} 1)`} style={{ transform: undefined }}>
            <g transform={`translate(-26 ${dir.current ? (Math.floor(px.current / 14) % 2 ? -4 : 0) : 0})`}><Gem size={52} /></g>
          </g>
        </g>
      </svg>
      <Hint s="◀ ▶ で あるいて、「！」を しらべよう！ （3つ）" />
      <div style={{ position: 'absolute', top: '19cqw', left: '4cqw', zIndex: 20, display: 'flex', gap: '1.5cqw' }}>
        {OBJS.map(o => <Gem key={o.id} size={34} style={{ opacity: found.includes(o.id) ? 1 : .25, filter: found.includes(o.id) ? 'none' : 'grayscale(1)' }} />)}
      </div>
      <button className="mv" style={{ left: '3cqw' }} onPointerDown={press(-1)} onPointerUp={rel(-1)} onPointerCancel={rel(-1)} onPointerLeave={rel(-1)} aria-label="ひだりへ">◀</button>
      <button className="mv" style={{ right: '3cqw' }} onPointerDown={press(1)} onPointerUp={rel(1)} onPointerCancel={rel(1)} onPointerLeave={rel(1)} aria-label="みぎへ">▶</button>
      {near && !paused.current && <button className="gbtn warn" style={{ position: 'absolute', bottom: '9cqw', left: '50%', transform: 'translateX(-50%)', zIndex: 22, minWidth: '34cqw', animation: 'blinkgo 1s infinite' }} onClick={open}>しらべる</button>}
      <Cap />
      {Panel && <Panel onFound={() => done(panel)} onClose={() => { setPanel(null); }} />}
      {reveal && <Reveal title={T[reveal.id]} sub={reveal.n + 'こめ！'} n={reveal.n} onDone={afterReveal} />}
      {arrive && <Arrive title="ぜんぶ みつけた！" text="糸魚川《いといがわ》の 断層《だんそう》は、フォッサマグナの 西《にし》の ふち。 まくらの かたちの 岩《いわ》は、むかし 海《うみ》の そこだった しるしだよ。" note="（かべや 岩《いわ》の 絵《え》は ゲームの えんしゅつだよ）" onDone={onAll} />}
    </div>
  );
}

export default function App() {
  const [scr, setScr] = useState('walk');
  return (
    <Shell name="TankenGame" shellName="TankenShell">
      {({ run, again, more }) => (
        <>
          {scr === 'walk' && <World key={run} onAll={() => setScr('end')} />}
          {scr === 'end' && <Ending title="たんけん おわり！" lines={[['🪨', '断層《だんそう》の かべを しらべたよ'], ['🌊', 'まくらの 岩《いわ》は 海《うみ》の そこの しるし'], ['🏅', '糸魚川《いといがわ》の 断層《だんそう》は 国《くに》の 天然記念物《てんねんきねんぶつ》']]} onAgain={() => { setScr('walk'); again(); }} onMore={more} />}
        </>
      )}
    </Shell>
  );
}
