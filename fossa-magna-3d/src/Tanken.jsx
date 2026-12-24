import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';
import { HONSHU, HOKKAIDO, KYUSHU, SHIKOKU } from './away3d.js';
import { Reveal, Arrive, Ending, Shell, Hint, Cap, vib, Confetti, useBursts, useShake, Finger, StageTitle } from './common.jsx';

const WORLD = 1400, GY = 470, SPEED = 175;
const OBJS = [
  { id: 'sign', x: 300 },
  { id: 'wall', x: 575 },
  { id: 'rock', x: 1050 },
];
const STARS = [140, 215, 380, 450, 690, 770, 880, 960, 1150, 1235, 1320];
const NAME = { sign: 'かんばん', wall: 'だんそう', rock: 'まくらいわ' };
const T = { sign: 'かんばんだ！！', wall: 'だんそうだ！！', rock: 'まくらいわだ！！' };
const Lbl = ({ x, y, t, c = '#fff', st = '#3a5a7a', fs = 14 }) => <text x={x} y={y} textAnchor="middle" fontSize={fs} fontWeight="900" fill={c} stroke={st} strokeWidth="3.5" paintOrder="stroke" pointerEvents="none">{t}</text>;
const Ring = ({ x, y, n, done }) => (
  <g pointerEvents="none">
    {!done && <circle className="pring" cx={x} cy={y} r="22" fill="none" stroke="#fff" strokeWidth="4" />}
    <circle cx={x} cy={y} r="14" fill={done ? '#43b06a' : '#ffe066'} stroke={done ? '#1f6b3a' : '#8a6a00'} strokeWidth="3" />
    <text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="900" fill={done ? '#fff' : '#8a4b12'}>{done ? '✓' : n}</text>
  </g>
);
const Dots = ({ a, b }) => <div style={{ position: 'absolute', right: '14cqw', top: '3.5cqw', fontSize: '4cqw', fontWeight: 900, color: '#8a4b12' }}>{'●'.repeat(a)}{'○'.repeat(b - a)}</div>;
const Foot = () => <div style={{ fontSize: '3.2cqw', color: '#6b5a40', fontWeight: 800 }}>ゲームの え だよ（ほんものとは ちがうよ）</div>;


// ---- ミニ絵本：さわる前に、絵で「どういうこと？」を見せる ----
const STR = ['#c9a36a', '#9a7ab0', '#d9c08a', '#7aa87a', '#c98a6a'];
function WallSlide({ i }) {
  const rows = (x0, x1) => STR.map((c, k) => <rect key={k} x={x0} y={60 + k * 28} width={x1 - x0} height="28" fill={c} stroke="#4d3d5c" strokeWidth="1.5" />);
  return (
    <svg viewBox="0 0 300 230" style={{ width: '100%', display: 'block', borderRadius: '3cqw' }}>
      <rect width="300" height="230" fill="#cdeaf7" /><rect y="0" width="300" height="60" fill="#8fd0f5" />
      <g>{rows(30, 150)}</g>
      <g>{i === 2 && <animateTransform attributeName="transform" type="translate" values="0 0;0 26" dur="1.4s" fill="freeze" />}{rows(150, 270)}</g>
      {i >= 1 && <path d="M150 52L143 90L156 130L145 170L150 206" stroke="#ff3b24" strokeWidth="4" fill="none"><animate attributeName="opacity" values="0;1" dur=".6s" fill="freeze" /></path>}
      {i === 1 && <text x="150" y="40" textAnchor="middle" fontSize="20" fontWeight="900" fill="#d62a14" stroke="#fff" strokeWidth="4" paintOrder="stroke">ビシッ！ われた！</text>}
      {i === 2 && <g><text x="86" y="54" textAnchor="middle" fontSize="26" fontWeight="900" fill="#2a8a3a">⬆</text><text x="214" y="54" textAnchor="middle" fontSize="26" fontWeight="900" fill="#d62a14">⬇</text><text x="150" y="26" textAnchor="middle" fontSize="17" fontWeight="900" fill="#d62a14" stroke="#fff" strokeWidth="4" paintOrder="stroke">われめの ところで ずれた！</text></g>}
      {i === 0 && <text x="150" y="40" textAnchor="middle" fontSize="18" fontWeight="900" fill="#2a2418" stroke="#fff" strokeWidth="4" paintOrder="stroke">じめんの なかは しましま</text>}
    </svg>
  );
}

const Pillow = ({ x, y, rx, ry, rot = 0, hot }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={hot ? '#d9824f' : '#4f4a55'} stroke="#1d1a20" strokeWidth="4" style={{ transition: 'fill .3s' }} />
    {[0, 1, 2, 3, 4, 5].map((k) => { const a = k * Math.PI / 3 + .3; return <line key={k} x1={x + Math.cos(a) * rx * .22} y1={y + Math.sin(a) * ry * .22} x2={x + Math.cos(a) * rx * .8} y2={y + Math.sin(a) * ry * .8} stroke={hot ? '#f6c9a2' : '#8a8494'} strokeWidth="1.6" opacity=".8" />; })}
  </g>
);
const PILE = [[60, 176, 56, 26, -4], [150, 180, 60, 24, 3], [240, 176, 56, 26, 5], [100, 152, 54, 25, 6], [196, 152, 56, 24, -5], [148, 126, 54, 24, 2], [92, 128, 40, 20, -8], [204, 128, 40, 20, 9]];
function RockSlide({ i }) {
  const pillow = (x, y, rx, ry, k) => <g key={k}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#e07b4a" stroke="#2b1a10" strokeWidth="3" /><path d={`M${x - rx * .5} ${y - ry * .2}q${rx * .5} -${ry * .5} ${rx} 0`} stroke="#f4b48a" strokeWidth="3" fill="none" opacity=".8" /></g>;
  return (
    <svg viewBox="0 0 300 230" style={{ width: '100%', display: 'block', borderRadius: '3cqw' }}>
      <defs><linearGradient id="ssea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58c0e8" /><stop offset="1" stopColor="#1b5f96" /></linearGradient></defs>
      <rect width="300" height="230" fill="url(#ssea)" /><rect y="190" width="300" height="40" fill="#5b4a3a" />
      {i === 0 && <g><path d="M96 190L130 120H170L204 190Z" fill="#7a3b2a" stroke="#2b1a10" strokeWidth="4" /><ellipse cx="150" cy="118" rx="36" ry="9" fill="#ff7a2a" />
        {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={132 + k * 9} cy="110" r={4 + k % 3} fill="#ffd27a"><animate attributeName="cy" values="110;40" dur={1.4 + k * .2 + 's'} repeatCount="indefinite" /><animate attributeName="opacity" values="1;0" dur={1.4 + k * .2 + 's'} repeatCount="indefinite" /></circle>)}
        <text x="150" y="30" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" stroke="#1b5f96" strokeWidth="4" paintOrder="stroke">うみの なかで ふんか！</text></g>}
      {i === 1 && <g><path d="M96 190L130 120H170L204 190Z" fill="#7a3b2a" stroke="#2b1a10" strokeWidth="4" />
        <ellipse cx="150" cy="112" rx="14" ry="9" fill="#ff7a2a" stroke="#2b1a10" strokeWidth="3"><animate attributeName="rx" values="14;46" dur="1.6s" fill="freeze" /><animate attributeName="ry" values="9;28" dur="1.6s" fill="freeze" /><animate attributeName="cy" values="112;84" dur="1.6s" fill="freeze" /><animate attributeName="fill" values="#ff7a2a;#4f4a55" dur="1.8s" fill="freeze" /></ellipse>
        <text x="150" y="30" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" stroke="#1b5f96" strokeWidth="4" paintOrder="stroke">みずで ひえて まるく！</text></g>}
      {i >= 2 && <g>{PILE.map((p, k) => <Pillow key={k} x={p[0]} y={p[1]} rx={p[2]} ry={p[3]} rot={p[4]} />)}
        <text x="150" y="30" textAnchor="middle" fontSize="19" fontWeight="900" fill="#fff" stroke="#1b5f96" strokeWidth="4" paintOrder="stroke">{i === 2 ? 'まくらみたいな まるい 岩！' : 'これが いま 見えるよ！'}</text>
        {i === 2 && <text x="40" y="70" fontSize="34">🛏️</text>}{i === 3 && <text x="248" y="76" fontSize="34">🔍</text>}</g>}
    </svg>
  );
}
function StoryPanel({ title, slides, Slide, onEnd, onClose }) {
  const [i, setI] = useState(0); const last = i === slides.length - 1;
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.8cqw', paddingRight: '12cqw', marginBottom: '2cqw' }}>📖 <K s={title} /></div>
      <Slide key={i} i={i} />
      <div className="ptxt"><K s={slides[i]} /></div>
      <div style={{ textAlign: 'center' }}><button className="gbtn snext" style={{ fontSize: '5cqw', padding: '2.4cqw 7cqw' }} onClick={() => { sfx.pop(); last ? onEnd() : setI(i + 1); }}>{last ? 'しらべよう ▶' : 'つぎへ ▶'}</button></div>
    </div></div>
  );
}
const WALL_S = ['地面《じめん》の 中《なか》は、いろいろな そう（地層《ちそう》）が かさなって いるよ。', 'ぐーっと 大《おお》きな 力《ちから》が かかると、地面《じめん》が われる！', 'われた ところで 地面《じめん》が ずれた。この われめが 断層《だんそう》だよ！'];
const ROCK_S = ['まず、海《うみ》の 中《なか》で 火山《かざん》が ふんか する。', 'とけた 岩《いわ》が 水《みず》に ふれて、まるい かたまりに なる。', '冷《ひ》えて かたまった 黒《くろ》っぽい 岩《いわ》が、まくら（🛏️）みたいに ぎゅっと つみ重《かさ》なるよ。だから 枕状溶岩《まくらじょうようがん》！', 'この 岩《いわ》が 見《み》つかると、そこは むかし 海《うみ》の そこ だったと わかるよ。'];

// ---- 調べる画面 ----
function WallPanelI({ onFound, onClose }) {
  const [seen, setSeen] = useState({ l: 0, c: 0, r: 0 });
  const [msg, setMsg] = useState('①②③を タップ！ さっきの 絵《え》と おなじ、ずれた しましまを 見《み》つけよう');
  const fired = useRef(false);
  const tap = (k) => {
    sfx.spark(k === 'l' ? 0 : k === 'c' ? 2 : 4); vib(15);
    setMsg({ l: '①ひだり（西《にし》）の しましま。 これを 目《め》じるしに しよう。', c: '②まんなかの われめが 断層《だんそう》。 さっきの 絵《え》の ように、ここで 地面《じめん》が ずれたんだ！', r: '③この 絵《え》では、みぎ（東《ひがし》）の しましまが、ひだりより 下《した》に ずれて いるね。 ずれた しるしが 断層《だんそう》。 糸魚川《いといがわ》の 断層《だんそう》は フォッサマグナの 西《にし》の ふち！' }[k]);
    const n = { ...seen, [k]: 1 }; setSeen(n);
    if (n.l && n.c && n.r && !fired.current) { fired.current = true; sfx.good(); setTimeout(onFound, 1800); }
  };
  const cnt = seen.l + seen.c + seen.r;
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.8cqw', paddingRight: '12cqw' }}>🔍 <K s="断層《だんそう》の かべ" /></div><Dots a={cnt} b={3} />
      <svg viewBox="0 0 300 230" style={{ width: '100%', display: 'block', marginTop: '2cqw', borderRadius: '3cqw', touchAction: 'manipulation' }}>
        <rect width="300" height="230" fill="#cdeaf7" />
        {Array.from({ length: 8 }, (_, k) => <rect key={'l' + k} x="0" y={30 + k * 28} width="140" height="28" fill={STR[k % 5]} stroke="#4d3d5c" strokeWidth="1.5" />)}
        {Array.from({ length: 9 }, (_, k) => <rect key={'r' + k} x="160" y={4 + k * 28 + 24} width="140" height="28" fill={STR[(k + 4) % 5]} stroke="#4d3d5c" strokeWidth="1.5" />)}
        <path d="M140 30L152 70L132 120L158 170L142 230H162L166 170L142 120L164 70L152 30Z" fill="#2b2118" stroke="#ff3b24" strokeWidth="2.5" />
        <rect x="0" y="0" width="300" height="30" fill="#5cb86a" /><rect x="0" y="22" width="300" height="10" fill="#3f9b5a" />
        <rect x="0" y="30" width="140" height="200" fill={seen.l ? '#ffe066' : 'transparent'} opacity=".28" className="hot" onPointerDown={() => tap('l')} />
        <rect x="134" y="30" width="34" height="200" fill={seen.c ? '#ffe066' : 'transparent'} opacity=".4" className="hot" onPointerDown={() => tap('c')} />
        <rect x="160" y="30" width="140" height="200" fill={seen.r ? '#ffe066' : 'transparent'} opacity=".28" className="hot" onPointerDown={() => tap('r')} />
        <rect x="8" y="36" width="56" height="20" rx="6" fill="#fff" opacity=".9" /><text x="36" y="51" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4d3010">にし がわ</text>
        <rect x="236" y="36" width="56" height="20" rx="6" fill="#fff" opacity=".9" /><text x="264" y="51" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4d3010">ひがし がわ</text>
        <text x="150" y="226" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff" stroke="#c8281a" strokeWidth="3" paintOrder="stroke">↑ だんそう（ずれた われめ）</text>
        <Ring x={68} y={130} n="①" done={seen.l} /><Ring x={150} y={130} n="②" done={seen.c} /><Ring x={232} y={130} n="③" done={seen.r} />
      </svg>
      <div className="ptxt"><K s={msg} /></div><Foot />
    </div></div>
  );
}

function RockPanelI({ onFound, onClose }) {
  const [t, setT] = useState([0, 0, 0]); const [step, setStep] = useState(0);
  const [msg, setMsg] = useState('①②③の まるい かたまりを タップ！');
  const fired = useRef(false);
  const tap = (i) => {
    sfx.pop(); vib(15);
    const n = t.map((v, j) => j === i ? 1 : v); setT(n);
    const c = n.reduce((a, b) => a + b, 0);
    setMsg(c < 3 ? 'ぷくっ！ まくらみたいな かたち だね。 ほかも タップ！' : 'ぜんぶ 見《み》つけた！ これが 枕状溶岩《まくらじょうようがん》。 水《みず》の 中《なか》で できる 岩《いわ》で、ここは むかし 海《うみ》の 中《なか》だった しるし！');
    if (c >= 3 && !fired.current) { fired.current = true; sfx.good(); setTimeout(onFound, 2400); }
  };
  const P = [[85, 150, 62, 38], [195, 145, 66, 40], [140, 95, 58, 34]];
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.8cqw', paddingRight: '12cqw' }}>🔍 まるい いわ</div><Dots a={t.reduce((a, b) => a + b, 0)} b={3} />
      <svg viewBox="0 0 300 230" style={{ width: '100%', display: 'block', marginTop: '2cqw', borderRadius: '3cqw', touchAction: 'manipulation' }}>
        <defs><linearGradient id="rsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58c0e8" /><stop offset="1" stopColor="#1b5f96" /></linearGradient></defs>
        <rect width="300" height="230" fill="url(#rsea)" /><rect y="185" width="300" height="45" fill="#5b4a3a" />
        {[40, 120, 200, 260].map((x, i) => <circle key={i} className="bubl" style={{ animationDelay: `${i * -.7}s` }} cx={x} cy="180" r="4" fill="#fff" opacity=".7" />)}
        <g className="fish" style={{ animationDuration: '7s' }}><ellipse cx="0" cy="40" rx="12" ry="6" fill="#ffb04d" /><path d="M-12 40l-9 -7v14z" fill="#ff8a2a" /></g>
        {P.map(([x, y, rx, ry], i) => <g key={i} className="hot" onPointerDown={() => tap(i)}><Pillow x={x} y={y + 20} rx={rx} ry={ry} hot={t[i]} /></g>)}
        {P.map(([x, y], i) => <Ring key={i} x={x} y={y + 20} n={['①', '②', '③'][i]} done={t[i]} />)}
        {step >= 1 && <g pointerEvents="none">
          <rect width="300" height="230" fill="#0b2a44" opacity=".72" />
          <rect y="185" width="300" height="45" fill="#5b4a3a" />
          <path d="M96 185L130 120H170L204 185Z" fill="#7a3b2a" stroke="#2b1a10" strokeWidth="4" />
          {step >= 2 && [0, 1, 2, 3, 4].map((i) => <circle key={i} className="bubl" style={{ animationDelay: `${i * -.5}s` }} cx={140 + i * 6} cy="116" r={4 + (i % 3)} fill="#ff9a3c" />)}
          <ellipse cx="150" cy="110" rx="38" ry="10" fill="#ff7a2a" opacity=".85" />
          {step >= 3 && P.map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y + 20} rx={rx * .6} ry={ry * .6} fill="#e07b4a" stroke="#2b1a10" strokeWidth="3" />)}
          <rect x="14" y="14" width="272" height="44" rx="10" fill="#fffdf3" /><text x="150" y="42" textAnchor="middle" fontSize="17" fontWeight="900" fill="#2a2418">{step === 1 ? '①水の なかで ふんか！' : step === 2 ? '②まるい かたまりが できる' : '③まくらの かたちの 岩に！'}</text>
        </g>}
      </svg>
      <div className="ptxt"><K s={step === 3 ? 'いま 見《み》えるのは、そのときの 岩《いわ》。 だから ここは むかし 海《うみ》の そこ だったと わかるんだ！' : msg} /></div><Foot />
    </div></div>
  );
}

function WallPanel(p) { const [s, setS] = useState(true); return s ? <StoryPanel title="断層《だんそう》って なに？" slides={WALL_S} Slide={WallSlide} onEnd={() => setS(false)} onClose={p.onClose} /> : <WallPanelI {...p} />; }
function RockPanel(p) { const [s, setS] = useState(true); return s ? <StoryPanel title="まくら岩《いわ》って なに？" slides={ROCK_S} Slide={RockSlide} onEnd={() => setS(false)} onClose={p.onClose} /> : <RockPanelI {...p} />; }
const jp = (ll) => ll.map((p, i) => (i ? 'L' : 'M') + ((p[0] - 129) * 5).toFixed(1) + ' ' + ((46 - p[1]) * 6).toFixed(1)).join(' ') + 'Z';
function SignPanel({ onFound, onClose }) {
  const [s, setS] = useState([0, 0, 0]); const fired = useRef(false);
  const [msg, setMsg] = useState('かんばんの ①②③を タップして よんでみよう！');
  const tap = (i) => {
    sfx.spark(i * 2); vib(15); const n = s.map((v, j) => j === i ? 1 : v); setS(n);
    setMsg(['①あかい 線《せん》が 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 フォッサマグナの 西《にし》の ふち だよ。', '②この 線《せん》の 東《ひがし》がわに、むかし 海《うみ》だった フォッサマグナが ひろがって いるよ。', '③この 断層《だんそう》は 2021年《ねん》3月《がつ》に 国《くに》の 天然記念物《てんねんきねんぶつ》に なって、たいせつに まもられて いるよ。 糸魚川《いといがわ》ジオパークは 2009年《ねん》に、日本《にっぽん》で はじめて 選《えら》ばれた 世界《せかい》ジオパークの 一《ひと》つだよ。'][i]);
    if (n.every(Boolean) && !fired.current) { fired.current = true; sfx.good(); setTimeout(onFound, 3000); }
  };
  const x0 = (137.86 - 129) * 5, y0 = (46 - 37.04) * 6, x1 = (138.38 - 129) * 5, y1 = (46 - 34.97) * 6;
  return (
    <div className="panel"><div className="pbox">
      <button className="pclose" onClick={onClose} aria-label="とじる">✕</button>
      <div style={{ fontWeight: 900, fontSize: '4.8cqw', paddingRight: '12cqw' }}>🔍 かんばん</div><Dots a={s.reduce((a, b) => a + b, 0)} b={3} />
      <svg viewBox="0 0 300 250" style={{ width: '100%', display: 'block', marginTop: '2cqw', borderRadius: '3cqw', touchAction: 'manipulation' }}>
        <rect width="300" height="250" fill="#bfe6f5" /><rect y="214" width="300" height="36" fill="#6f5a80" /><rect y="210" width="300" height="9" fill="#5cb86a" />
        <rect x="140" y="170" width="20" height="50" fill="#7a5230" />
        <rect x="14" y="10" width="272" height="170" rx="12" fill="#e9d6a8" stroke="#7a5230" strokeWidth="6" />
        <text x="150" y="34" textAnchor="middle" fontSize="14" fontWeight="900" fill="#4d3010">いといがわ ー しずおか こうぞうせん</text>
        {/* 1: 日本地図と赤い線 */}
        <g className="hot" onPointerDown={() => tap(0)}>
          <rect x="22" y="44" width="116" height="126" rx="8" fill="#7cc3ee" stroke="#7a5230" strokeWidth="2" />
          <g transform="translate(22 46) scale(1.3)">
            {[HONSHU, HOKKAIDO, KYUSHU, SHIKOKU].map((a, i) => <path key={i} d={jp(a)} fill="#5aa860" stroke="#2f7040" strokeWidth=".7" />)}
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#e01a10" strokeWidth="3" />
          </g>
        </g>
        {/* 2: 西と東 */}
        <g className="hot" onPointerDown={() => tap(1)}>
          <rect x="146" y="44" width="132" height="60" rx="8" fill="#fff7d8" stroke="#7a5230" strokeWidth="2" />
          <rect x="152" y="58" width="52" height="30" rx="5" fill="#a89cc0" /><rect x="224" y="58" width="48" height="30" rx="5" fill="#58b8e0" />
          <text x="178" y="52" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">にし</text><text x="248" y="52" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">ひがし</text>
          <path d="M206 73h14l-4 -5m4 5l-4 5" stroke="#e01a10" strokeWidth="3" fill="none" /><text x="248" y="78" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fff">うみ</text>
          <text x="212" y="100" textAnchor="middle" fontSize="10" fontWeight="900" fill="#c8281a">▲ ここが にしの ふち</text>
        </g>
        {/* 3: 天然記念物 */}
        <g className="hot" onPointerDown={() => tap(2)}>
          <rect x="146" y="112" width="132" height="58" rx="8" fill="#fff7d8" stroke="#7a5230" strokeWidth="2" />
          <circle cx="178" cy="141" r="20" fill="#e0452b" stroke="#8a1f10" strokeWidth="3" /><text x="178" y="146" textAnchor="middle" fontSize="14" fontWeight="900" fill="#fff">国</text>
          <text x="228" y="136" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">てんねん</text><text x="228" y="152" textAnchor="middle" fontSize="12" fontWeight="900" fill="#4d3010">きねんぶつ</text>
        </g>
        <Ring x={30} y={52} n="①" done={s[0]} /><Ring x={154} y={52} n="②" done={s[1]} /><Ring x={154} y={120} n="③" done={s[2]} />
      </svg>
      <div className="ptxt"><K s={msg} /></div><Foot />
    </div></div>
  );
}

const Mtn = ({ f, cam, c, h, y, w = 160 }) => {
  let d = `M-60 ${y}`; for (let x = -60; x < 1200; x += w) d += `L${x + w / 2} ${y - h * (0.7 + 0.3 * Math.abs(Math.sin(x))) }L${x + w} ${y}`;
  return <path transform={`translate(${-cam * f} 0)`} d={d + `V${y + 200}H-60Z`} fill={c} />;
};
const Gtree = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${GY}) scale(${s})`}><rect x="-3" y="-30" width="6" height="30" fill="#6b4a2a" /><circle cy="-42" r="18" fill="#2f8f55" /><circle cx="-9" cy="-34" r="11" fill="#43b06a" /><circle cx="9" cy="-36" r="10" fill="#56c47a" /></g>
);

// ---- 歩く世界 ----
export function Tanken({ onAll }) {
  const [, tick] = useState(0);
  const px = useRef(60), dir = useRef(0), face = useRef(1), paused = useRef(false), tgt = useRef(null), tgtObj = useRef(null), got = useRef({});
  const [found, setFound] = useState([]);
  const [stars, setStars] = useState(0);
  const [panel, setPanel] = useState(null);
  const [reveal, setReveal] = useState(null);
  const [flood, setFlood] = useState(false);
  const [arrive, setArrive] = useState(false);
  const [moved, setMoved] = useState(false);
  const [add, bnode] = useBursts(); const [sk, shake] = useShake();
  paused.current = !!(panel || reveal || arrive || flood);
  const openRef = useRef(); openRef.current = (id) => { dir.current = 0; tgt.current = null; sfx.tap(); setPanel(id); };
  const addRef = useRef(); addRef.current = add;
  useEffect(() => {
    let raf, last = performance.now(), step = 0, camNow = 0;
    const loop = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!paused.current) {
        let d = dir.current;
        if (tgt.current != null) {
          const df = tgt.current - px.current;
          if (Math.abs(df) < 8) { tgt.current = null; d = 0; if (tgtObj.current) { const id = tgtObj.current; tgtObj.current = null; openRef.current(id); } } else d = Math.sign(df);
        }
        if (d) {
          px.current = Math.max(30, Math.min(WORLD - 30, px.current + d * SPEED * dt)); face.current = d;
          step += dt; if (step > 0.26) { step = 0; sfx.step(); }
        }
        camNow = Math.max(0, Math.min(WORLD - 360, px.current - 180));
        STARS.forEach((sx, i) => { if (!got.current[i] && Math.abs(sx - px.current) < 24) { got.current[i] = 1; sfx.spark(i); vib(10); addRef.current(sx - camNow, GY - 80, '#ffe066', 8); setStars(n => n + 1); } });
      }
      tick(n => (n + 1) % 1e6); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const kd = (e) => { if (e.key === 'ArrowRight') { dir.current = 1; tgt.current = null; } if (e.key === 'ArrowLeft') { dir.current = -1; tgt.current = null; } setMoved(true); };
    const ku = (e) => { if ((e.key === 'ArrowRight' && dir.current === 1) || (e.key === 'ArrowLeft' && dir.current === -1)) dir.current = 0; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, []);
  const cam = Math.max(0, Math.min(WORLD - 360, px.current - 180));
  const near = OBJS.find(o => Math.abs(px.current - o.x) < 70);
  const press = (d) => (e) => { e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} dir.current = d; tgt.current = null; tgtObj.current = null; setMoved(true); };
  const rel = (d) => () => { if (dir.current === d) dir.current = 0; };
  const worldTap = (e) => {
    if (paused.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const wx = cam + (e.clientX - r.left) / r.width * 360, wy = (e.clientY - r.top) / r.height * 640;
    const o = OBJS.find(o => Math.abs(wx - o.x) < 46 && wy > 220 && wy < GY + 10);
    setMoved(true); sfx.tap();
    if (o) { if (Math.abs(px.current - o.x) < 60) openRef.current(o.id); else { tgt.current = o.x; tgtObj.current = o.id; } }
    else { tgt.current = Math.max(30, Math.min(WORLD - 30, wx)); tgtObj.current = null; add(wx - cam, GY, '#ffffff', 6); }
  };
  const open = () => { if (near) openRef.current(near.id); };
  const done = (id) => { const nf = found.includes(id) ? found : [...found, id]; setFound(nf); setPanel(null); setReveal({ id, n: nf.length }); if (id === 'wall') shake(); };
  const afterReveal = () => {
    const r = reveal; setReveal(null);
    if (r.id === 'rock') { setFlood(true); sfx.splash(); setTimeout(() => { setFlood(false); if (r.n >= 3) setArrive(true); }, 4200); }
    else if (r.n >= 3) setArrive(true);
  };
  const Panel = { wall: WallPanel, rock: RockPanel, sign: SignPanel }[panel];
  const next = OBJS.find(o => !found.includes(o.id));
  const goNext = () => { if (!next || paused.current) return; tgt.current = next.x; tgtObj.current = next.id; dir.current = 0; setMoved(true); sfx.tap(); };
  const walking = !!(dir.current || tgt.current != null);
  const left = 3 - found.length;
  const hint = found.length >= 3 ? 'ぜんぶ みつけた！' : !moved && found.length === 0 ? 'さっき つくった フォッサマグナの あかしを さがしに いこう！' : near ? 'ついた！ 「しらべる」を タップ！' : `つぎは「${NAME[next.id]}」を さがそう！ 下《した》の ボタンで いけるよ`;
  return (
    <div className={'gscreen ' + sk} style={{ background: 'linear-gradient(#8fd0f5,#e9f7fc 62%)' }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" onPointerDown={worldTap}>
        <circle cx="290" cy="120" r="34" fill="#ffe066" opacity=".95" />
        {[[40, 110, 34], [210, 160, 40], [420, 100, 30], [640, 150, 38], [900, 120, 34]].map(([x, y, w], i) => <g key={i} transform={`translate(${x - cam * .15} ${y})`}><ellipse rx={w} ry={w * .35} fill="#fff" opacity=".92" /><ellipse cx={w * .5} cy={-w * .15} rx={w * .6} ry={w * .3} fill="#fff" /></g>)}
        <Mtn f={.3} cam={cam} c="#a9c4d6" h={170} y={400} w={200} /><Mtn f={.55} cam={cam} c="#7fa890" h={110} y={440} w={150} />
        <g transform={`translate(${-cam} 0)`}>
          <rect x="-50" y={GY} width="610" height="220" fill="#7d6b8a" /><rect x="560" y={GY} width={WORLD + 100} height="220" fill="#d2b27a" />
          <rect x="-50" y={GY} width="610" height="12" fill="#5cb86a" /><rect x="560" y={GY} width={WORLD + 100} height="12" fill="#8cc06a" />
          {Array.from({ length: 30 }, (_, i) => { const x = 20 + i * 47; return <ellipse key={i} cx={x} cy={GY + 38 + (i * 37) % 100} rx="10" ry="5" fill={x < 560 ? '#6a5877' : '#bd9c62'} />; })}
          {[60, 200, 420, 690, 860, 1180, 1290].map((x, i) => <Gtree key={i} x={x} s={.7 + (i % 3) * .15} />)}
          {[250, 520, 740, 800, 1000, 1100, 1250].map((x, i) => <g key={i} transform={`translate(${x} ${GY - 4})`}><circle r="4" fill={['#ff8fb3', '#fff', '#ffb04d'][i % 3]} /><rect x="-1" y="0" width="2" height="8" fill="#3f9b5a" /></g>)}
          {/* 断層のかべ */}
          <rect x="515" y="170" width="60" height={GY - 170} fill="#6f5a80" /><rect x="575" y="170" width="60" height={GY - 170} fill="#d9c08a" />
          {[200, 240, 280, 320, 360, 400, 440].map((y, i) => <rect key={y} x="575" y={y} width="60" height="14" fill={i % 2 ? '#e8d4a4' : '#c4a86a'} />)}
          {[210, 270, 330, 390].map(y => <path key={y} d={`M515 ${y}l15 -6l15 7l15 -6l15 6`} stroke="#4d3d5c" strokeWidth="3" fill="none" />)}
          <path d="M570 170L582 240L566 320L586 390L572 470H584L594 390L574 320L590 240L580 170Z" fill="#2b2118" stroke="#ffe066" strokeWidth="1.5" />
          <rect x="515" y="162" width="120" height="10" fill="#5cb86a" />
          <Lbl x="575" y="150" t="だんそう" fs={15} st="#4d3010" />
          {/* 看板 */}
          <rect x="296" y={GY - 62} width="9" height="62" fill="#7a5230" /><rect x="258" y={GY - 108} width="86" height="48" rx="7" fill="#e9d6a8" stroke="#7a5230" strokeWidth="4" />
          <text x="301" y={GY - 82} textAnchor="middle" fontSize="13" fontWeight="900" fill="#4d3010">だんそう</text><text x="301" y={GY - 66} textAnchor="middle" fontSize="13" fontWeight="900" fill="#4d3010">あんない</text>
          {/* 枕状の岩 */}
          {[[1025, 30, 19, 0], [1072, 32, 21, 0], [1048, 30, 18, -30]].map(([x, rx, ry, dy], i) => <g key={i}><ellipse cx={x} cy={GY - 12 + dy} rx={rx} ry={ry} fill="#7a3b2a" stroke="#2b1a10" strokeWidth="3" /><path d={`M${x - rx * .5} ${GY - 18 + dy}q${rx * .4} -${ry * .5} ${rx * .8} 0`} stroke="#f4b48a" strokeWidth="2.5" fill="none" opacity=".7" /></g>)}
          {/* ほし */}
          {STARS.map((sx, i) => !got.current[i] && <g key={i} className="bob" style={{ animationDelay: `${i * -.2}s` }}><path d={`M${sx} ${GY - 92}l5 10l11 2l-8 8l2 11l-10 -5l-10 5l2 -11l-8 -8l11 -2z`} fill="#ffe066" stroke="#d99a00" strokeWidth="2" /></g>)}
          {/* ！ */}
          {OBJS.map(o => !found.includes(o.id) && <g key={o.id} className="bob"><circle cx={o.x} cy={GY - 150} r="17" fill="#ffe066" stroke="#8a6a00" strokeWidth="3.5" /><text x={o.x} y={GY - 143} textAnchor="middle" fontSize="22" fontWeight="900" fill="#8a4b12">!</text><Lbl x={o.x} y={GY - 178} t={NAME[o.id]} fs={13} st="#4d3010" /><path d={`M${o.x - 6} ${GY - 134}l6 9l6 -9z`} fill="#ffe066" stroke="#8a6a00" strokeWidth="2" /></g>)}
          <ellipse cx={px.current} cy={GY + 4} rx="22" ry="5" fill="rgba(0,0,0,.25)" />
          <g transform={`translate(${px.current} ${GY - 54}) scale(${face.current} 1)`}>
            <g transform={`translate(-26 ${walking ? (Math.floor(px.current / 12) % 2 ? -6 : 0) : 0})`}><Gem size={52} /></g>
          </g>
        </g>
      </svg>
      {bnode}
      {!moved && <Finger x={OBJS[0].x - cam} y={GY - 130} />}
      <StageTitle n="6" text="いまの いといがわへ！" />
      <Hint s={hint} />
      <div style={{ position: 'absolute', top: '17cqw', left: '3cqw', right: '17cqw', zIndex: 20, display: 'flex', gap: '1.5cqw', alignItems: 'center' }}>
        {OBJS.map((o, i) => { const d = found.includes(o.id), cur = next && next.id === o.id; return (
          <div key={o.id} style={{ flex: 1, textAlign: 'center', padding: '1.2cqw 0', borderRadius: '3cqw', fontWeight: 900, fontSize: '3.1cqw', whiteSpace: 'nowrap', background: d ? '#43b06a' : cur ? '#ffe066' : 'rgba(255,255,255,.7)', color: d ? '#fff' : '#6b4a10', border: cur ? '.7cqw solid #e0a000' : '.5cqw solid rgba(0,0,0,.15)' }}>{d ? '✓' : i + 1} {NAME[o.id]}</div>); })}
      </div>
      <div style={{ position: 'absolute', top: '26cqw', left: '3cqw', zIndex: 20, fontWeight: 900, fontSize: '4cqw', color: '#fff', textShadow: '0 .4cqw 0 rgba(0,0,0,.5)' }}>⭐ {stars}</div>
      <button className="mv" style={{ left: '3cqw' }} onPointerDown={press(-1)} onPointerUp={rel(-1)} onPointerCancel={rel(-1)} onPointerLeave={rel(-1)} aria-label="ひだりへ">◀</button>
      <button className="mv" style={{ right: '3cqw' }} onPointerDown={press(1)} onPointerUp={rel(1)} onPointerCancel={rel(1)} onPointerLeave={rel(1)} aria-label="みぎへ">▶</button>
      {!near && next && !paused.current && <button className="gbtn" style={{ position: 'absolute', bottom: '9cqw', left: '50%', transform: 'translateX(-50%)', zIndex: 22, minWidth: '40cqw', fontSize: '4.2cqw', whiteSpace: 'nowrap', padding: '2.6cqw 3cqw' }} onClick={goNext}>{next.x < px.current ? '◀ ' : ''}{NAME[next.id]}へ いく{next.x < px.current ? '' : ' ▶'}</button>}
      {near && !paused.current && <button className="gbtn warn" style={{ position: 'absolute', bottom: '9cqw', left: '50%', transform: 'translateX(-50%)', zIndex: 22, minWidth: '34cqw', animation: 'blinkgo 1s infinite' }} onClick={open}>しらべる</button>}
      <Cap />
      {Panel && <Panel onFound={() => done(panel)} onClose={() => { setPanel(null); }} />}
      {reveal && <Reveal title={T[reveal.id]} sub={reveal.n + 'こめ！'} n={reveal.n} onDone={afterReveal} />}
      {flood && (
        <div className="flood">
          <svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {[0, 1, 2, 3].map(i => <g key={i} className="fish" style={{ animationDelay: `${-i * 1.5}s`, animationDuration: '5s' }}><ellipse cx="0" cy={200 + i * 90} rx="14" ry="7" fill={['#ffb04d', '#ff8fb3', '#ffe066', '#9be37a'][i]} /><path d={`M-14 ${200 + i * 90}l-10 -8v16z`} fill="#fff" opacity=".7" /></g>)}
            {[60, 140, 220, 300].map((x, i) => <circle key={i} className="bubl" style={{ animationDelay: `${i * -.7}s` }} cx={x} cy="560" r="5" fill="#fff" opacity=".7" />)}
          </svg>
          <div className="bubble big" style={{ position: 'absolute', left: '6cqw', right: '6cqw', top: '38%', fontSize: '5.6cqw' }}><K s="むかし ここは 海《うみ》の そこ だったんだ！" /></div>
        </div>
      )}
      {arrive && <Arrive title="ぜんぶ みつけた！" text="糸魚川《いといがわ》の 断層《だんそう》は、フォッサマグナの 西《にし》の ふち。 まくらの かたちの 岩《いわ》は、むかし 海《うみ》の そこだった しるしだよ。" note="（かべや 岩《いわ》の 絵《え》は ゲームの えんしゅつだよ）" onDone={onAll} />}
    </div>
  );
}

