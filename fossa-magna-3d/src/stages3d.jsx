import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K } from './ui.jsx';
import { Reveal, Arrive, Hint, Cap, vib, useShake, Finger, StageTitle } from './common.jsx';
import { createAway } from './away3d.js';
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
      <StageTitle n="2" text="ひっぱれ！" />
      <Hint s={n >= 5 ? '大《おお》きく われた！ 日本列島《にほんれっとう》の まん中《なか》が さけたよ！' : 'さっきの われめを よこから 見《み》てみよう。ボタンを タップ！ もっと ひっぱると まん中《なか》が われるよ'} />
      <div className="prog"><i style={{ width: (n / 5 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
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
      <Hint s={n >= 5 ? '日本海《にほんかい》が できた！ われめに 海《うみ》が 入《はい》ったよ' : 'ボタンを タップ！ われめに 海《うみ》が 入《はい》って 日本海《にほんかい》に なるよ'} />
      <div className="prog"><i style={{ width: (n / 5 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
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
      <Hint s={done ? 'うみが どんどん あさく なっていく…！' : tool === 'sand' ? 'みぞを タップ！ 川《かわ》から 土砂《どしゃ》が はこばれて つもるよ' : 'みぞを タップ！ 火山《かざん》の ふんかで 火山灰《かざんばい》が つもるよ'} />
      <div className="prog"><i style={{ width: (prog * 100) + '%' }} /></div>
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
      <Hint s={n >= 6 ? '山《やま》と 盆地《ぼんち》が できた！ まん中《なか》の 大《おお》きな 地帯《ちたい》が フォッサマグナ！' : n >= 3 ? 'いいね！ もっと ぐっと おしあげよう！' : 'ボタンを タップ！ 東西《とうざい》から ぐーっと おして、地層《ちそう》を もりあげよう'} />
      <div className="prog"><i style={{ width: (n / 6 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={590} />}
      <div className="hud"><button className="gbtn" style={{ minWidth: '64%', fontSize: '6.4cqw', padding: '3.4cqw 4cqw' }} onClick={go}>ぐっ！ ➡⬅</button></div>
      <Cap />
      {arrive && <Arrive title="ふちが 見《み》えた！" text="西《にし》の ふちは 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》。 東《ひがし》の ふちは 柏崎《かしわざき》—千葉《ちば》 構造線《こうぞうせん》だよ。" note="（ゲームの 絵《え》は わかりやすく した えんしゅつだよ）" onDone={onDone} />}
    </div>
  );
}

export function Away3({ onDone }) {
  const [n, setN] = useState(0); const [fade, setFade] = useState(false); const [sk, shake] = useShake(); const w = useRef(null); const done = useRef(false);
  const tap = () => {
    if (done.current || !w.current) return;
    const v = n + 1; setN(v); sfx.rumble(); vib(35); shake();
    if (v <= 3) w.current.setProgress(v / 3); else w.current.setRift((v - 3) / 3);
    if (v >= 6) { done.current = true; sfx.big(); setTimeout(() => sfx.cheer(), 500); setTimeout(() => { setFade(true); w.current.dive(() => onDone()); }, 1800); }
  };
  const hint = n >= 6 ? 'パカン！ われめに ぐーっと ちかづくよ…' : n >= 3 ? 'つぎは 東西《とうざい》に ひっぱるよ！ まん中《なか》が われるよ' : n >= 1 ? '観音開《かんのんびら》きみたいに ひらきながら はなれていく…！' : 'ボタンを タップ！ 大陸《たいりく》から 日本《にほん》が 左上《ひだりうえ》から 右下《みぎした》へ はなれるよ';
  return (
    <div className={'gscreen ' + sk}>
      <Stage3D away stage="away" onWorld={x => { w.current = x; }} onSkip={onDone} />
      <StageTitle n="1" text="はなれろ！" />
      <Hint s={hint} />
      <div className="prog"><i style={{ width: (n / 6 * 100) + '%' }} /></div>
      {n === 0 && <Finger x={180} y={575} />}
      <BigBtn onClick={tap}>{n < 3 ? 'ぐーっ！ ↘' : 'パカッ！ ↔'}</BigBtn>
      <Cap />
      <div style={{ position: 'absolute', inset: 0, background: '#fff', opacity: fade ? 1 : 0, transition: 'opacity 1.1s ease-in 1.5s', pointerEvents: 'none' }} />
    </div>
  );
}
