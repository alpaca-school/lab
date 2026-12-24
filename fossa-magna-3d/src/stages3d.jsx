import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K } from './ui.jsx';
import { Reveal, Arrive, Hint, Cap, vib, useShake, Finger, StageTitle } from './common.jsx';
import { createAway, HONSHU, HOKKAIDO, KYUSHU, SHIKOKU, ASIA, CUT_LAT, CUT_LON0, CUT_LON1 } from './away3d.js';
import { createWorld, NC, U, TARGET, D, HW } from './world3d.js';

const BigBtn = ({ children, onClick }) => <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6cqw', padding: '3.4cqw 4cqw' }} onClick={onClick}>{children}</button></div>;
const SED = ['#c9a46a', '#b8905a', '#d6b27a', '#a98250'];
const ASHC = ['#9a9a9a', '#b5b5b5'];

// 3Dの舞台。WebGLが使えないときは、ことわりを出して先へすすめる
function Stage3D({ stage, onWorld, onTap, onSkip, away }) {
  const ref = useRef(null); const [fail, setFail] = useState(false);
  const tapRef = useRef(); tapRef.current = onTap;
  useEffect(() => {
    let w;
    try { w = away ? createAway(ref.current) : createWorld(ref.current, stage, { onTap: (x, y) => tapRef.current && tapRef.current(x, y) }); onWorld(w); }
    catch (e) { setFail(true); return; }
    return () => { w.dispose(); };
  }, []);
  return (
    <div ref={ref} className="cv" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(#8fd0f5,#e9f7fc 60%)' }}>
      {fail && <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4cqw', padding: '8cqw', textAlign: 'center', fontWeight: 900, fontSize: '4.6cqw' }}>
        <div>この たんまつでは 3Dの え が ひょうじ できません。</div><button className="gbtn" onClick={onSkip}>つぎへ すすむ</button></div>}
    </div>
  );
}


// 右上の小さな地図：いま どこの だんめん（よこから 見た絵）を 見ているか
const BtnFinger = () => <div className="btnfinger"><span className="fring" /><span className="fhand">👆</span></div>;
const Prog = ({ v, max, label }) => <div className="prog2"><span>{label}</span>{Array.from({ length: max }, (_, i) => <i key={i} className={i < v ? 'on' : ''} />)}</div>;
const mapPath = (ll, ox, sx, oy, sy) => ll.map((p, i) => (i ? 'L' : 'M') + ((p[0] - ox) * sx).toFixed(1) + ' ' + ((oy - p[1]) * sy).toFixed(1)).join(' ') + 'Z';
function MiniMap() {
  const f = (a) => mapPath(a, 128, 5.4, 42, 7);
  const x0 = (CUT_LON0 - 128) * 5.4, x1 = (CUT_LON1 - 128) * 5.4, y = (42 - CUT_LAT) * 7, xm = (x0 + x1) / 2, ey = y + 21;
  return (
    <div style={{ position: 'absolute', right: '2.5cqw', bottom: '33cqw', width: '36cqw', background: 'rgba(255,255,255,.94)', borderRadius: '2.5cqw', padding: '1.2cqw', boxShadow: '0 1px 8px rgba(0,0,0,.3)', pointerEvents: 'none', zIndex: 5 }}>
      <svg viewBox="0 0 97 80" style={{ width: '100%', display: 'block' }}>
        <rect width="97" height="80" rx="3" fill="#7cc3ee" />
        <path d={f(ASIA.filter((p) => p[0] >= 126 && p[1] <= 43).concat([[126, 30], [126, 43]]))} fill="#9bc58a" />
        {[HONSHU, HOKKAIDO, KYUSHU, SHIKOKU].map((a, i) => <path key={i} d={f(a)} fill="#5aa860" stroke="#2f7040" strokeWidth=".6" />)}
        <line x1={x0} x2={x1} y1={y} y2={y} stroke="#e01a10" strokeWidth="2.6" />
        <circle cx={x0} cy={y} r="2" fill="#e01a10" /><circle cx={x1} cy={y} r="2" fill="#e01a10" />
        <path d={`M${xm} ${ey - 4} L${xm} ${y + 3}`} stroke="#fff" strokeWidth="2.4" />
        <path d={`M${xm - 4} ${y + 7} L${xm} ${y + 1} L${xm + 4} ${y + 7}Z`} fill="#fff" />
        <ellipse cx={xm} cy={ey + 2} rx="7" ry="4.4" fill="#fff" stroke="#c8281a" strokeWidth="1" />
        <circle cx={xm} cy={ey + 2} r="2.6" fill="#222" />
        <text x={x0 - 1} y={y - 3} fontSize="7" fontWeight="900" fill="#fff" stroke="#c8281a" strokeWidth="2" paintOrder="stroke" textAnchor="start">にし</text>
        <text x={x1 + 1} y={y - 3} fontSize="7" fontWeight="900" fill="#fff" stroke="#c8281a" strokeWidth="2" paintOrder="stroke" textAnchor="end">ひがし</text>
        <text x={xm + 9} y={ey + 4.5} fontSize="6.5" fontWeight="900" fill="#fff" stroke="#2a5a7a" strokeWidth="2" paintOrder="stroke">ここから</text>
      </svg>
      <div style={{ fontSize: '3.2cqw', fontWeight: 900, textAlign: 'center', color: '#c8281a', lineHeight: 1.3 }}>あかい せんを<br />みなみから みているよ</div>
    </div>
  );
}

export function Pull3({ onDone }) {
  const [n, setN] = useState(0); const [sk, shake] = useShake(); const w = useRef(null); const done = useRef(false);
  const tap = () => {
    if (done.current || !w.current) return;
    const v = n + 1; setN(v); sfx.rumble(); vib(35); shake(); w.current.setPull(v / 5);
    const o = 2.0 * v / 5; w.current.burst(-.6 - o, .2, 1, '#e6c98f', 12); w.current.burst(.6 + o, .2, 1, '#e6c98f', 12);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3200); }
  };
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D stage="pull" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <div className="whiteout" />
      <StageTitle n="2" text="ひっぱれ！" />
      <MiniMap />
      <Hint s={n >= 5 ? '大《おお》きく われた！ 日本列島《にほんれっとう》の まん中《なか》が さけたよ！' : '右下《みぎした》の ちずの 赤《あか》い 線《せん》で 地面《じめん》を 切《き》って、よこから 見《み》ているよ。ボタンを タップ！ ひっぱってみよう'} />
      <Prog v={n} max={5} label="タップ" />
      {n === 0 && <BtnFinger />}
      <BigBtn onClick={tap}>ぐーっ！ ⬅➡</BigBtn>
      <Cap />
    </div>
  );
}

export function SeaIn3({ onDone }) {
  const [n, setN] = useState(0); const [sk, shake] = useShake(); const w = useRef(null); const done = useRef(false);
  const tap = () => {
    if (done.current || !w.current) return;
    const v = n + 1; setN(v); sfx.splash(); sfx.rumble(); vib(30); shake(); w.current.setSea(v / 5);
    w.current.burst(-2.6, 1, 1, '#9be8ff', 10); w.current.burst(2.6, 1, 1, '#9be8ff', 10);
    if (v >= 5) { done.current = true; sfx.good(); setTimeout(() => sfx.cheer(), 400); setTimeout(onDone, 3200); }
  };
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D stage="sea" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <StageTitle n="3" text="うみが ひろがる！" />
      <MiniMap />
      <Hint s={n >= 5 ? '日本海《にほんかい》が できた！ われめに 海《うみ》が 入《はい》ったよ' : 'ボタンを タップ！ われめに 海《うみ》が 入《はい》って 日本海《にほんかい》に なるよ'} />
      <Prog v={n} max={5} label="タップ" />
      {n === 0 && <BtnFinger />}
      <BigBtn onClick={tap}>ざばーっ！ 🌊</BigBtn>
      <Cap />
    </div>
  );
}

export function Fill3({ onDone }) {
  const [cols, setCols] = useState(() => Array.from({ length: NC }, () => []));
  const [tool, setTool] = useState('sand'); const toolRef = useRef('sand'); toolRef.current = tool;
  const [done, setDone] = useState(false); const [reveal, setReveal] = useState(false); const [tapped, setTapped] = useState(false);
  const [sk, shake] = useShake(); const w = useRef(null); const fin = useRef(false); const cnt = useRef(0); const colsRef = useRef(cols); colsRef.current = cols;
  const hts = cols.map(c => c.length), total = hts.reduce((a, b) => a + b, 0), goal = NC * TARGET, prog = Math.min(1, total / goal);
  useEffect(() => { bgm.intensity(0.2 + 0.7 * prog); if (w.current) w.current.setCols(cols); }, [total]);
  useEffect(() => {
    if (!fin.current && total >= goal * 0.9) {
      fin.current = true; setDone(true); sfx.rumble();
      setTimeout(() => {
        setCols(cs => cs.map((c, i) => { const a = [...c]; while (a.length < TARGET) a.push({ c: SED[(a.length + i) % 4] }); return a; }));
        setTimeout(() => { if (w.current) { w.current.finishFill(); } setReveal(true); shake(); vib([60, 40, 120]); }, 100);
      }, 700);
    }
  }, [total]);
  const onTap = (x) => {
    if (fin.current || !w.current) return; setTapped(true);
    const c = Math.max(0, Math.min(NC - 1, Math.floor((x + HW) / (2 * HW / NC)))); const tl = toolRef.current;
    const top = colsRef.current[c].length; if (top >= TARGET) return;
    tl === 'ash' ? sfx.erupt() : sfx.spark(c);
    w.current.drop(c, tl, () => {
      sfx.land(); w.current.burst(-HW + (c + .5) * (2 * HW / NC), -D + top * U, 1, tl === 'ash' ? '#d0d0d0' : '#e6c98f', 10); if (tl === 'ash') shake();
      setCols(cs => cs.map((u, i) => { const d = i === c ? (tl === 'ash' ? 3 : 2) : (Math.abs(i - c) === 1 ? 1 : 0); const a = [...u]; for (let k = 0; k < d && a.length < TARGET; k++) a.push({ c: tl === 'ash' ? ASHC[(++cnt.current) % 2] : SED[(++cnt.current) % 4] }); return a; }));
    }, top);
  };
  const depth = Math.max(0, (TARGET - Math.max(...hts)) / TARGET);
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D stage="fill" onWorld={x => { w.current = x; x.setCols(colsRef.current); }} onTap={onTap} onSkip={onDone} />
      <div className="gauge"><div className="gl">うみ</div><div className="gtrack"><i style={{ height: (depth * 100) + '%' }} /></div><div className="gl">ふかさ</div></div>
      {!tapped && <Finger x={180} y={380} />}
      <StageTitle n="4" text="うめろ！" />
      <MiniMap />
      <Hint s={done ? 'うみが どんどん あさく なっていく…！' : tool === 'sand' ? 'みぞを タップ！ 川《かわ》から 土砂《どしゃ》が はこばれて つもるよ' : 'みぞを タップ！ 火山《かざん》の ふんかで 火山灰《かざんばい》が つもるよ'} />
      <Prog v={Math.round(prog * 10)} max={10} label="できあがり" />
      <div className="hud">
        <button className={'gbtn tgl' + (tool === 'sand' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('sand'); }}>🏖️ <K s="土砂《どしゃ》" /></button>
        <button className={'gbtn warn tgl' + (tool === 'ash' ? ' on' : '')} onClick={() => { sfx.tap(); setTool('ash'); }}>🌋 <K s="火山灰《かざんばい》" /></button>
      </div>
      <Cap />
      {reveal && <Reveal title="うまった！！" sub="ながい ながい じかん！" ms={2600} onDone={onDone} />}
    </div>
  );
}

export function Push3({ onDone }) {
  const [n, setN] = useState(0); const [arrive, setArrive] = useState(false); const [sk, shake] = useShake(); const w = useRef(null); const done = useRef(false);
  const go = () => {
    if (done.current || !w.current) return;
    const v = n + 1; setN(v); sfx.boost(); sfx.rumble(); vib(35); shake(); w.current.setPush(v / 6); bgm.intensity(0.6 + v * 0.06);
    w.current.burst(-3.2, -1, 1.5, '#ffe066', 8); w.current.burst(3.2, -1, 1.5, '#ffe066', 8);
    if (v === 3) sfx.good(); if (v === 4) w.current.showPushLabels();
    if (v >= 6) { done.current = true; sfx.big(); w.current.showFossa(); setTimeout(() => setArrive(true), 1400); }
  };
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D stage="push" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <StageTitle n="5" text="おしあげろ！" />
      <MiniMap />
      <Hint s={n >= 6 ? '山《やま》が ならんだ！ 飛騨《ひだ》・越後《えちご》の 山《やま》と、富士山《ふじさん》みたいな 山《やま》。まん中《なか》が フォッサマグナ！（かたちは めやす）' : n >= 3 ? 'いいね！ もっと ぐっと おしあげよう！' : 'ボタンを タップ！ 東西《とうざい》から ぐーっと おして、地層《ちそう》を もりあげよう'} />
      <Prog v={n} max={6} label="タップ" />
      {n === 0 && <BtnFinger />}
      <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6.4cqw', padding: '3.4cqw 4cqw' }} onClick={go}>ぐっ！ ➡⬅</button></div>
      <Cap />
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは、はっきりした 断層《だんそう》が なくて、柏崎《かしわざき》—千葉《ちば》 あたりと 考《かんが》えられて いるよ。" note="（ゲームの 絵《え》は わかりやすく した えんしゅつだよ）" onDone={onDone} />}
    </div>
  );
}

export function Away3({ onDone }) {
  const [n, setN] = useState(0); const [cut, setCut] = useState(false); const veil = useRef(null); const [sk, shake] = useShake(); const w = useRef(null); const done = useRef(false);
  const tap = () => {
    if (done.current || !w.current) return;
    const v = n + 1; setN(v); sfx.rumble(); vib(35); shake(); w.current.setProgress(v / 6);
    if (v >= 6) { done.current = true; sfx.big(); setTimeout(() => sfx.cheer(), 500); setTimeout(() => { w.current.showCut(); setCut(true); sfx.good(); }, 1400); setTimeout(() => { w.current.dive(() => onDone(), (p) => { if (veil.current) veil.current.style.opacity = String(Math.max(0, Math.min(1, (p - 0.72) / 0.26))); }); }, 4200); }
  };
  const hint = cut ? '赤《あか》い 線《せん》で 地面《じめん》を スパッと 切《き》って、南《みなみ》から よこ向《む》きに 見《み》てみるよ！ 左《ひだり》が 西《にし》、右《みぎ》が 東《ひがし》' : n >= 6 ? 'ひらききった！ 2まいの 扉《とびら》の あいだの この すきまが、北《きた》の フォッサマグナの もとだよ。ぐーっと ちかづくよ…' : n >= 3 ? 'まん中《なか》に すきまが できて、日本海《にほんかい》に 海《うみ》が 入《はい》るよ' : n >= 1 ? '西日本《にしにほん》は 時計《とけい》まわり、東日本《ひがしにほん》は 反時計《はんとけい》まわりに まわって ひらくよ' : 'ボタンを タップ！ 日本《にほん》は 大陸《たいりく》に そって ならんでいたよ。観音開《かんのんびら》きみたいに ひらいていくよ';
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D away stage="away" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <StageTitle n="1" text="ひらけ！" />
      <Hint s={hint} />
      <Prog v={n} max={6} label="タップ" />
      {n === 0 && <BtnFinger />}
      <BigBtn onClick={tap}>ひらく！ ↻↺</BigBtn>
      <Cap />
      <div ref={veil} style={{ position: 'absolute', inset: 0, background: '#fff', opacity: 0, pointerEvents: 'none' }} />
    </div>
  );
}

// ---- ひとつづきの舞台：ひらく → 海が入る → 土砂がたまる → 山になる（画面は切りかえない）----
const yrs = (ph, v) => Math.round(ph === 'open' ? 2000 - 500 * v / 6 : ph === 'sea' ? 1500 - 200 * v / 4 : ph === 'fill' ? 1300 - 1000 * v / 10 : 300 - 300 * v / 6);
const YearChip = ({ y, tent }) => { const f = Math.max(0, Math.min(1, 1 - y / 2000)); const sh = Math.max(0, 22 - f * 84) - Math.max(0, f * 84 + 22 - 86);
  return (
  <div className="tl"><div className="tlbar"><i style={{ width: f * 100 + '%' }} />
    <div className="tlmark" style={{ left: f * 100 + '%' }}><b style={{ transform: 'translateX(' + sh + 'cqw)' }}>{tent ? <K s="ながい 時間《じかん》（めやす）" /> : y > 0 ? <K s={'やく ' + y + ' 万年前《まんねんまえ》'} /> : 'いま！'}</b><u>▼</u></div></div>
    <div className="tlend"><span><K s="2000 万年前《まんねんまえ》" /></span><span>いま ▼</span></div></div>); };

export function Sim3({ onDone }) {
  const [ph, setPh] = useState('open'); const [n, setN] = useState(0); const [sk, shake] = useShake(); const w = useRef(null); const lock = useRef(false);
  const [reveal, setReveal] = useState(false); const [arrive, setArrive] = useState(false); const [swap, setSwap] = useState(0);
  const next = (p, delay, fn) => { lock.current = true; setTimeout(() => { setPh(p); setN(0); setSwap((s) => s + 1); lock.current = false; if (fn) fn(); }, delay); };
  const tapOpen = () => {
    if (lock.current || !w.current) return; const v = n + 1; setN(v); sfx.rumble(); vib(35); shake(); w.current.setProgress(v / 6);
    if (v >= 6) { sfx.big(); setTimeout(() => sfx.cheer(), 500); next('sea', 2200, () => { w.current.setZoom(1); w.current.setPhaseLabel(1); }); }
  };
  const tapSea = () => {
    if (lock.current || !w.current) return; const v = n + 1; setN(v); sfx.splash(); sfx.rumble(); vib(30); shake(); w.current.setSea(v / 4);
    if (v >= 4) { sfx.good(); setTimeout(() => sfx.cheer(), 400); next('fill', 2600, () => { w.current.setPhaseLabel(2); w.current.setTilt(.85); }); }
  };
  const tapFill = (tool) => {
    if (lock.current || !w.current || n >= 10) return; const v = n + 1; setN(v); tool === 'ash' ? sfx.erupt() : sfx.spark(v); w.current.deposit(tool); bgm.intensity(0.2 + 0.07 * v); if (tool === 'ash') shake();
    w.current.burstAt(tool === 'ash' ? .3 : .7, tool === 'ash' ? .25 : .8, tool === 'ash' ? '#d0d0d0' : '#e6c98f', 12); setTimeout(() => sfx.land(), 250);
    if (v >= 10) { lock.current = true; sfx.rumble(); setTimeout(() => { setReveal(true); shake(); vib([60, 40, 120]); }, 900); }
  };
  const tapPush = () => {
    if (lock.current || !w.current) return; const v = n + 1; setN(v); sfx.boost(); sfx.rumble(); vib(35); shake(); w.current.setPush(v / 6); bgm.intensity(0.6 + v * 0.06); if (v === 3) sfx.good();
    if (v >= 6) { lock.current = true; sfx.big(); w.current.setPhaseLabel(4); setTimeout(() => setArrive(true), 1600); }
  };
  const title = { open: ['1', 'ひらけ！'], sea: ['2', 'うみが ひろがる！'], fill: ['3', 'うめろ！'], push: ['4', 'おしあげろ！'] }[ph];
  const hint = {
    open: n >= 6 ? 'ひらききった！ 日本《にほん》と 大陸《たいりく》の あいだの 陸地《りくち》は しずんで 海《うみ》に なっていくよ。この すきまが、北《きた》の フォッサマグナの もとだよ' : n >= 3 ? '西日本《にしにほん》は 時計《とけい》まわり、東日本《ひがしにほん》は 反時計《はんとけい》まわりに まわって ひらくよ' : 'ボタンを タップ！ 日本《にほん》は 大陸《たいりく》に そって ならんでいたよ。観音開《かんのんびら》き みたいに ひらいていくよ',
    sea: n >= 4 ? '上《うえ》と 下《した》から 海《うみ》が 入《はい》って、つながった！ 日本海《にほんかい》と 太平洋《たいへいよう》を つなぐ 海《うみ》に なったよ' : 'ボタンを タップ！ ひらいた われめの 地面《じめん》が しずんで、日本海《にほんかい》（上《うえ》）からも 太平洋《たいへいよう》（下《した》）からも 海《うみ》が 入《はい》ってくるよ',
    fill: n >= 10 ? 'われめが どんどん うまっていく…！' : 'ボタンを タップ！ 川《かわ》の 土砂《どしゃ》や 火山《かざん》の 火山灰《かざんばい》が われめに つもるよ',
    push: n >= 6 ? '山《やま》が ならんだ！ 飛騨《ひだ》・越後《えちご》の 山《やま》と、富士山《ふじさん》みたいな 山《やま》。南《みなみ》から きた 島《しま》（伊豆《いず》・丹沢《たんざわ》の もと）も ぶつかって 山《やま》に！ まん中《なか》が フォッサマグナ！（かたちは めやす）' : n >= 3 ? 'いいね！ 南《みなみ》の 海《うみ》から きた 島《しま》が ちかづいて ぶつかるよ！ もっと ぐっと おそう！' : 'ボタンを タップ！ 東西《とうざい》から ぐーっと おして、うまった 地面《じめん》を もりあげよう。南《みなみ》の 海《うみ》から 島《しま》も やってくるよ',
  }[ph];
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D away stage="away" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <StageTitle key={ph} n={title[0]} text={title[1]} />
      <Hint s={hint} />
      <div className="bstack">
        <YearChip y={yrs(ph, n)} tent={ph !== 'open'} />
        {ph === 'fill' ? (
          <div className="hud">
            <button className="gbtn tgl on" onClick={() => tapFill('sand')}>🏖️ <K s="土砂《どしゃ》" /></button>
            <button className="gbtn warn tgl on" onClick={() => tapFill('ash')}>🌋 <K s="火山灰《かざんばい》" /></button>
          </div>
        ) : (
          <div className="hud">
            <button className="gbtn" style={{ minWidth: '64%', fontSize: '6cqw', padding: '3.4cqw 4cqw' }} onClick={ph === 'open' ? tapOpen : ph === 'sea' ? tapSea : tapPush}>{ph === 'open' ? 'ひらく！ ↻↺' : ph === 'sea' ? 'しずんで うみに！ 🌊' : 'ぐっ！ ➡⬅'}</button>
            {n === 0 && <div className="btnfinger"><span className="fring" /><span className="fhand">👆</span></div>}
          </div>
        )}
      </div>
      <Cap />
      {reveal && <Reveal title="うまった！！" sub="ながい ながい じかん！" ms={2400} onDone={() => { setReveal(false); next('push', 100, () => { w.current.setPhaseLabel(3); w.current.setTilt(1); }); }} />}
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは、はっきりした 断層《だんそう》が なくて、柏崎《かしわざき》—千葉《ちば》 あたりと 考《かんが》えられて いるよ。" note="（ゲームの 絵《え》は わかりやすく した えんしゅつだよ。年代《ねんだい》は めやすだよ）" onDone={onDone} />}
    </div>
  );
}
