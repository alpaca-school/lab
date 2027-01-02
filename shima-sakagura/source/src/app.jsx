import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { createWorld, portrait, figure, cast } from './scene.js';
import { sound, startBgm, stopBgm, sfx } from './audio.js';
import { STATIONS, MATERIALS, DRINKS, resultOf, SKILLS, AROMA, CARDS, ENDS, QUIZ, INTRO, ASK, ADULT, SOURCES } from './data.js';
import TreeView from './TreeView.jsx';
import harlyFace from './lab/harly.svg';

const FEEDBACK = 'https://ittoushouguu.ryukyu-tane.com/?campaign=alpaca-lab-feedback-2026&game=' + encodeURIComponent('しまのさけぐら');
const KEY = 'shima-sakagura-v1';
const fresh = () => ({ made: [], meters: { f: 2, w: 2, j: 2, c: 2 }, picks: [], end: null });
const load = () => { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return fresh(); } };
const METERS = [['f', '🌾', '{畑|はたけ}'], ['w', '💧', '{水|みず}'], ['j', '🔨', '{仕事|しごと}'], ['c', '🎶', '{文化|ぶんか}']];

// 未来カードで ふえた あと、島の どこが かわるか。見た目が 上限の ときは「ふえた」と いわない（scene.js の island に 合わせる）
const GROW = {
  f: before => before < 5 ? '{畑|はたけ}の {作物|さくもつ}が ふえたよ' : '{畑|はたけ}は もう いっぱいに みのっているよ',
  w: before => before < 5 ? '{池|いけ}と {森|もり}が ひろがったよ' : '{池|いけ}が {大|おお}きくなったよ',
  j: before => before < 5 ? '{小|ちい}さな {家|いえ}が ふえたよ' : '{家|いえ}は もう いっぱいだよ',
  c: before => before < 5 ? 'お{酒|さけ}の かめが ふえたよ' : 'かめは もう ならびきっているよ',
};
const MEAN = { f: '{米|こめ}や サトウキビを そだてる {力|ちから}', w: 'きれいな {水|みず}と {森|もり}', j: '{島|しま}で はたらく ばしょ', c: 'むかしから うけつぐ もの' };

function R({ t }) {
  return String(t).split(/(\{[^|}]+\|[^}]+\})/).map((s, i) => {
    const m = s.match(/^\{([^|]+)\|([^}]+)\}$/);
    return m ? <ruby key={i}>{m[1]}<rt>{m[2]}</rt></ruby> : <span key={i}>{s}</span>;
  });
}
const NAMES = { harly: 'ハーリー', ojii: 'ながみねおじぃ' };
let ojiiUrl = null;
const Face = ({ who = 'harly' }) => <img className="face" alt={NAMES[who]} src={who === 'ojii' ? (ojiiUrl ||= portrait()) : harlyFace} />;
// ぜんぶの 画面で 同じ：左に ハーリーが 立ち、吹き出しで 話す。下は ボタンだけ。ほかの 人の ことばは 顔を つけて 同じ 吹き出しに 入れる
function Talk({ lines, children, stand = true, onEnd }) { // 吹き出しは 一度に 1つ。話す人の 立ち姿から 出す（おじぃは 右、ハーリーは 左）
  const key = lines.map(l => l.join(':')).join('|');
  const [at, setAt] = useState({ key, i: 0 });
  const i = at.key === key ? Math.min(at.i, lines.length - 1) : 0;
  const [who, t] = lines[i], many = lines.length > 1;
  useEffect(() => { if (i === lines.length - 1) onEnd?.(); }, [key, i]);
  useEffect(() => { if (who !== 'ojii') return; cast.ojii++; return () => { cast.ojii--; }; }, [who]);
  const next = () => { sfx('tap'); setAt({ key, i: (i + 1) % lines.length }); };
  const show = who === 'ojii' || stand; let src = null; if (show) { try { src = figure(who); } catch { src = who === 'harly' ? harlyFace : null; } }
  return (<div className={'talk ' + who}>
    {src && <img className="fig" alt={NAMES[who]} src={src} />}
    <div className={'say' + (src ? ' tail' : '') + (many ? ' tap' : '') + (many && i < lines.length - 1 ? ' wait' : '')} role={many ? 'button' : 'status'} tabIndex={many ? 0 : undefined}
      onClick={many ? next : undefined} onKeyDown={many ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } } : undefined}>
      <div className="line" aria-live="polite"><p><b className="name">{NAMES[who]}</b><R t={t} /></p></div>
      {i === 0 && children}
      {many && (i < lines.length - 1
        ? <span className="nextsay go">つづきを <ruby>読<rt>よ</rt></ruby>む ▶</span>
        : <span className="nextsay">↺ はじめから</span>)}
    </div>
  </div>);
}
const Btn = ({ children, kind = 'main', ...p }) => <button type="button" className={'btn ' + kind} {...p}><span>{children}</span></button>;

function Sheet({ title, children, nav, talk, extra }) {
  const ref = useRef(null); const [more, setMore] = useState(false);
  const check = () => { const e = ref.current; if (e) setMore(e.scrollHeight - e.scrollTop - e.clientHeight > 1); };
  useEffect(() => { ref.current.scrollTop = 0; check(); const ro = new ResizeObserver(check); ro.observe(ref.current); return () => ro.disconnect(); }, [title]);
  return (<div className="sheet" role="dialog" aria-label={title.replace(/\{([^|]+)\|[^}]+\}/g, '$1')}>
    <h2><R t={title} /></h2>
    <div className="scroll" ref={ref} onScroll={check}>{children}</div>
    {more && <div className="more">▼ {'つづきが あるよ'}</div>}
    {talk && <Talk lines={Array.isArray(talk) ? talk : [['harly', talk]]} />}
    {extra}
    <nav className="sheet-nav">{nav}</nav>
  </div>);
}

/* ---------- 工程ミニゲーム ---------- */
const FIRE = [10, 32, 52, 66, 88]; // まきの 本数ごとの 火の 強さ。45〜70 が ちょうど いい
// 道具の ボタンを 置く 3Dの 場所
const SPOTS = { lid: [-.75, 1.75, .3], wood: [-.75, .25, .7], water: [.78, 1.05, .4] }; // 3Dの 道具を 直接 さわる（見た目は 出さない）

function Stage({ mat, step, choices, world, onNext }) {
  const drink = { color: step.color || mat.color };
  const [p, setP] = useState(0);
  const [msg, setMsg] = useState('');
  const [wood, setWood] = useState(1);
  const [lid, setLid] = useState(false);
  const [warm, setWarm] = useState(false);
  const [touched, setTouched] = useState(false);
  const warmed = useRef(false); const spots = useRef(null);
  const fire = FIRE[wood];
  const [picked, setPicked] = useState([]);
  const [asked, setAsked] = useState(false); // 問いが 出てから 選択肢を 出す
    const ptr = useRef(null); const prog = useRef(0); const held = useRef(0); const timer = useRef(null);
  const done = p >= 1;
  const t = step.t;

  useEffect(() => {
    const fx = world.fx; fx.picked = []; fx.fire = FIRE[1]; fx.hold = false;
    if (t === 'gather') world.set('gather', { item: step.item, need: step.need });
    else if (t === 'koji') world.set('koji', { kind: step.kind });
    else if (t === 'sprout') world.set('koji', { sprout: true });
    else if (t === 'steam') world.set('steam');
    else if (t === 'stir') world.set('stir');
    else if (t === 'distill') world.set('distill', { color: drink.color });
    else if (t === 'press') world.set('press', { color: drink.color, mode: step.mode, item: step.item || '' });
    else if (t === 'age') world.set('age', { vessel: step.vessel });
    else if (t === 'fork') { if (step.st === 3) world.set('stir'); else if (step.st === 4) world.set('distill', { color: mat.color }); else if (mat.id === 'agave') world.set('gather', { item: 'agave', need: 3 }); else world.set('steam'); if (step.st === 4) { world.fx.p = 1; setTimeout(() => { world.fx.p = 1; }, 0); } }
    else if (t === 'aroma') world.set('aroma');
    else world.set('gather', { item: mat.id, need: 3 });
    return () => clearInterval(timer.current);
  }, []);
  useEffect(() => { world.fx.p = p; }, [p]);

  const add = (d, snd) => {
    if (prog.current >= 1) return;
    const before = prog.current; const next = Math.min(1, before + d); prog.current = next; setP(next); world.fx.act = .6;
    if (snd && Math.floor(before * 6) !== Math.floor(next * 6)) sfx(snd);
    if (next >= 1) sfx('good');
  };
  const spin = d => { world.fx.spin += d; };

  // 蒸す：おしつづけて、みどり（55〜85%）ではなす
  const holdStart = () => {
    if (done || timer.current) return; setMsg(''); held.current = 0; world.fx.hold = true; sfx('tap');
    timer.current = setInterval(() => { held.current = Math.min(1, held.current + .012); setP(held.current * .999); if (held.current >= 1) holdEnd(); }, 50);
  };
  const holdEnd = () => {
    if (!timer.current) return; clearInterval(timer.current); timer.current = null; world.fx.hold = false;
    const v = held.current;
    if (v >= .5 && v <= .9) { prog.current = 1; setP(1); setMsg('ふっくら できた！'); sfx('good'); }
    else { setP(0); sfx('no'); setMsg(v < .5 ? 'まだ かたいよ。もう すこし {長|なが}く おそう。' : 'やわらかく しすぎたよ。{早|はや}めに はなそう。'); }
  };
  // 蒸留：ふた・まき・冷やす水が そろっている 間だけ しずくが たまる
  const flow = t === 'distill' && !done && lid && !warm && fire >= 45 && fire <= 70;
  useEffect(() => { if (t !== 'distill') return; Object.assign(world.fx, { fire, wood, lid: lid || done, warm: warm && !done }); }, [wood, lid, warm, done]);
  useEffect(() => {
    if (!flow) return;
    const id = setInterval(() => { add(.035, 'drop'); if (!warmed.current && prog.current >= .5 && prog.current < 1) { warmed.current = true; setWarm(true); sfx('no'); } }, 160);
    return () => clearInterval(id);
  }, [flow]);
  // あわの 音：火が 強いほど はやく 鳴る
  useEffect(() => {
    if (t !== 'distill' || done || !touched || fire < 25) return;
    const id = setInterval(() => sfx('bubble'), fire > 70 ? 260 : fire >= 45 ? 650 : 1500);
    return () => clearInterval(id);
  }, [fire, touched, done]);
  // さわれる 場所を 3Dの 道具の 上に 合わせる
  useEffect(() => {
    if (t !== 'distill' || done) return;
    let raf; const place = () => {
      raf = requestAnimationFrame(place); const box = spots.current; if (!box || !world.project) return;
      for (const el of box.children) { const q = world.project(SPOTS[el.dataset.spot]); el.style.left = q.x + 'px'; el.style.top = q.y + 'px'; }
    }; place(); return () => cancelAnimationFrame(raf);
  }, [done]);
  const tool = fn => () => { setTouched(true); sfx('tap'); fn(); };
  const still = !lid ? 'ふたが {開|あ}いていると、{湯気|ゆげ}が にげるぜ。ふたを タップしよう。'
    : fire < 45 ? 'あわが {少|すく}ないぜ。まきを くべよう。'
    : fire > 70 ? 'こげくさいぞ！ まきを {引|ひ}いて、{火|ひ}を {弱|よわ}めよう。'
    : warm ? '{冷|ひ}やす {水|みず}が ぬるくなった！ {水|みず}を {足|た}そう。'
    : 'ぽこぽこ いい {音|おと}！ しずくが {出|で}ているよ。';

  const down = e => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    ptr.current = { x: e.clientX, y: e.clientY, a: null };
    if (t === 'steam') holdStart();
  };
  const move = e => {
    const s = ptr.current; if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y, dist = Math.hypot(dx, dy);
    if (t === 'koji' || t === 'sprout') add(dist / 1100, 'tap');
    else if (t === 'press' && step.mode !== 'mill') { if (dy > 0) add(dy / 600, 'drop'); }
    else if (t === 'stir' || t === 'age' || t === 'press') {
      const r = e.currentTarget.getBoundingClientRect();
      const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
      if (s.a !== null) { let d = a - s.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) < 1.5) { spin(d); add(Math.abs(d) / (Math.PI * (t === 'press' ? 5 : 7)), t === 'stir' ? 'bubble' : t === 'press' ? 'drop' : 'tap'); } }
      s.a = a;
    } else if (t === 'gather' && dist > 0) { s.sum = (s.sum || 0) + dist; if (s.sum > 90) { s.sum = 0; add(1 / step.need + .001, 'get'); } }
    s.x = e.clientX; s.y = e.clientY;
  };
  const up = () => { ptr.current = null; if (t === 'steam') holdEnd(); };

  const choose = id => {
    if (done) return; sfx('get');
    const n = picked.includes(id) ? picked.filter(x => x !== id) : [...picked, id].slice(-2);
    setPicked(n); world.fx.picked = n;
    if (n.length === 2) {
      if (n.includes('juniper')) { prog.current = 1; setP(1); setMsg('いい {香|かお}り！ {自分|じぶん}だけの くみあわせだね。'); sfx('good'); }
      else { setMsg('ジンには ジュニパーベリーが いるよ。'); sfx('no'); }
    } else setMsg('');
  };

  const gestureType = { gather: 'drag', koji: 'swipe', sprout: 'swipe', stir: 'circle', age: 'circle', press: step.mode === 'mill' ? 'circle' : 'down', steam: 'hold' }[t];
  const actions = {
    gather: ['🧺 かごに いれる', () => add(1 / step.need + .001, 'get')],
    koji: ['✋ ひろげる', () => add(.17, 'get')],
    sprout: ['💧 {水|みず}を まく', () => add(.17, 'drop')],
    stir: ['🥄 まぜる', () => { spin(1.6); add(.13, 'bubble'); }],
    age: ['👆 おして {時間|じかん}を すすめる', () => { spin(1.6); add(.13, 'tap'); }],
    press: step.mode === 'mill' ? ['🦙 ひいて {歩|ある}く', () => { spin(1.6); add(.17, 'drop'); }] : [step.mode === 'bottle' ? '🍾 びんに つめる' : step.mode === 'sap' ? '🥄 しるを くむ' : '⬇️ ぎゅっと しぼる', () => add(.17, 'drop')],
  }[t];
  const bad = !done && (t === 'distill' ? touched && lid && fire > 70 : !!msg);
  const line = t === 'skip' || t === 'fork' ? step.say : done ? step.done || msg || step.say : t === 'distill' && touched ? still : bad ? msg : step.say;

  return (<>
    <div className={'gesture ' + (gestureType ? '' : 'off')} data-mode={step.mode} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {gestureType && !done && p === 0 && <div className={'hand ' + gestureType} aria-hidden="true">👆</div>}
    </div>
    {t === 'distill' && !done && <div className="spots" ref={spots} aria-hidden="true">
      <button type="button" tabIndex="-1" data-spot="lid" onClick={tool(() => setLid(v => !v))} />
      <button type="button" tabIndex="-1" data-spot="wood" onClick={tool(() => setWood(v => Math.min(4, v + 1)))} />
      <button type="button" tabIndex="-1" data-spot="water" onClick={tool(() => setWarm(false))} />
    </div>}
    <div className={'panel ' + (t === 'distill' ? 'still' : '')}>
      <Talk stand={step.mode !== 'mill'} lines={t === 'skip' && done ? [['harly', step.why]] : [[bad ? 'ojii' : 'harly', line], ...(t === 'skip' ? [['harly', step.q]] : [])]} onEnd={() => setAsked(true)} />
      {(t === 'skip' ? asked || done : !done) && <div className="ctrl">
      {t !== 'skip' && t !== 'fork' && t !== 'aroma' && t !== 'distill' && t !== 'age' && (
        <div className={'gauge ' + (t === 'steam' ? 'steam' : '')} role="progressbar" aria-valuenow={Math.round(p * 100)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: p * 100 + '%' }} /></div>)}

      {t === 'age' && (<div className="years" role="progressbar" aria-label="すすんだ時間" aria-valuenow={Math.round(Math.min(1, p) * 100)} aria-valuemin="0" aria-valuemax="100">
        <div className="ends"><span>いま</span><span><R t="ずっと あと" /></span></div>
        <ol aria-hidden="true">{['🌸', '🌻', '🍁', '⛄', '🌸', '🌻', '🍁', '⛄'].map((s, i) => <li key={i} className={i < Math.floor(p * 8 + .01) ? 'on' : ''}>{s}</li>)}</ol>
      </div>)}

      {t === 'skip' && (<>
        <div className="pair">{[step.ok, step.ng].map((o, i) => <Btn key={i} kind={'choice' + (done && i === 0 ? ' ok' : '')} style={{ order: (mat.id.length + i) % 2 }} disabled={done}
          onClick={() => { if (i === 0) { prog.current = 1; setP(1); setMsg(''); sfx('good'); } else { setMsg('もう いちど {考|かんが}えてみよう。'); sfx('no'); } }}><R t={o} /></Btn>)}</div>
      </>)}
      {t === 'aroma' && !done && <div className="grid2">{AROMA.map(([id, n]) => <Btn key={id} kind={'choice' + (picked.includes(id) ? ' ok' : '')} aria-pressed={picked.includes(id)} onClick={() => choose(id)}><R t={n} /></Btn>)}</div>}
      {t === 'fork' && <div className="forks">{step.options.map((o, i) => <button type="button" key={i} className="fork" onClick={() => { sfx('get'); onNext(o); }}><b><R t={o.label} /></b><small><R t={o.sub} /></small></button>)}</div>}
      {t === 'distill' && !done && <ol className={'flow mini' + (flow ? ' on' : '')}>{['あたためる', 'ゆげ', 'ひやす', 'しずく'].map((x, i) => <li key={i}>{'①②③④'[i]}{x}</li>)}</ol>}
      {t === 'distill' && !done && <div className="gauge" role="progressbar" aria-label="たまった しずく" aria-valuenow={Math.round(p * 100)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: p * 100 + '%' }} /></div>}
      {t === 'distill' && !done && <div className="tools">
        <button type="button" className={lid ? '' : 'call'} aria-pressed={lid} onClick={tool(() => setLid(v => !v))}><i aria-hidden="true">🫕</i>{lid ? <R t="ふた{開|あ}け" /> : 'ふたする'}</button>
        <button type="button" className={lid && fire < 45 ? 'call' : ''} disabled={wood >= 4} aria-label="まきを くべる（火を強くする）" onClick={tool(() => setWood(v => Math.min(4, v + 1)))}><i aria-hidden="true">🪵</i>くべる</button>
        <button type="button" className={fire > 70 ? 'call' : ''} disabled={wood <= 0} aria-label="まきを引く（火を弱くする）" onClick={tool(() => setWood(v => Math.max(0, v - 1)))}><i aria-hidden="true">🔥</i><R t="{引|ひ}く" /></button>
        <button type="button" className={warm ? 'call' : ''} disabled={!warm} onClick={tool(() => setWarm(false))}><i aria-hidden="true">💧</i><R t="{水|みず}{足|た}す" /></button>
      </div>}
      {t === 'distill' && !done && <p className="play"><R t="{道具|どうぐ}の そうさは {遊|あそ}び{用|よう}だよ" /></p>}
      </div>}

      {done ? <Btn key="next" onClick={() => onNext()}>つぎへ ▶</Btn>
        : t === 'steam' ? <Btn key="hold" onPointerDown={e => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); holdStart(); }} onPointerUp={holdEnd} onPointerCancel={holdEnd}
            onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) holdStart(); }} onKeyUp={holdEnd} onContextMenu={e => e.preventDefault()}>{p >= .5 && p <= .9 ? '✨ いま！ はなして' : '♨️ おしつづける'}</Btn>
        : actions ? <Btn key="act" kind={t === 'age' ? 'main beat' : 'main'} onClick={actions[1]}><R t={actions[0]} /></Btn> : null}
    </div>
  </>);
}

function Story({ back, go }) {
  const [i, setI] = useState(0); const n = INTRO.pages.length;
  if (i < n) { const [who, head, text] = INTRO.pages[i];
    return <Sheet title={`📖 お{話|はなし} ${i + 1}/${n}`} nav={<><Btn kind="sub" onClick={() => i ? setI(i - 1) : back()}>◀ もどる</Btn><Btn kind="sub" onClick={() => setI(n)}>とばす</Btn><Btn onClick={() => { sfx('tap'); setI(i + 1); }}>つぎ ▶</Btn></>}>
      <div className="theatre" key={i}><Face who={who} /><b className="name">{NAMES[who]}</b><p className="head"><R t={head} /></p><p><R t={text} /></p></div>
    </Sheet>; }
  return <Sheet title="🧺 あそびかた" talk="むずかしく ないぜ。{読|よ}んだら はじめよう！" nav={<><Btn kind="sub" onClick={() => setI(n - 1)}>◀ もどる</Btn><Btn onClick={go}>はじめる ▶</Btn></>}>
    <ol>{INTRO.steps.map((s, k) => <li key={k}><R t={s} /></li>)}</ol>
    <p><R t={INTRO.safe} /></p>
    <div className="rule"><strong>✋ やくそく</strong>{INTRO.rules.map((s, k) => <p key={k}><R t={s} /></p>)}</div>
    <p className="note"><R t={INTRO.fiction} /></p>
  </Sheet>;
}

function Quiz({ back }) {
  const [i, setI] = useState(0); const [ans, setAns] = useState(null); const [score, setScore] = useState(0); const [missed, setMissed] = useState(false);
  if (i >= QUIZ.length) return <Sheet title="クイズ おわり！" nav={<><Btn kind="sub" onClick={() => { setI(0); setScore(0); }}>もういちど</Btn><Btn onClick={back}>しまへ ▶</Btn></>}><p className="big">⭐ {score} / {QUIZ.length}</p><p><R t="1{回目|かいめ}で できた かずだよ。" /></p></Sheet>;
  const [q, opts, why] = QUIZ[i];
  const order = [(i + 1) % 3, (i + 2) % 3, i % 3];
  return <Sheet title={`くらべる クイズ ${i + 1}/${QUIZ.length}`} talk={ans === null ? 'くらべて {考|かんが}えて みようぜ！' : ans === 0 ? '⭕ ' + why : 'おしい！ もう いちど えらんでね。'} nav={<><Btn kind="sub" onClick={back}>しまへ</Btn><Btn disabled={ans !== 0} onClick={() => { setI(i + 1); setAns(null); setMissed(false); }}>つぎへ ▶</Btn></>}>
    <p className="q"><R t={q} /></p>
    {order.map(k => <Btn key={k} kind={'choice' + (ans === k ? (k === 0 ? ' ok' : ' ng') : '')} onClick={() => { if (ans === 0) return; setAns(k); if (k === 0) { sfx('good'); if (!missed) setScore(score + 1); } else { sfx('no'); setMissed(true); } }}><R t={opts[k]} /></Btn>)}
  </Sheet>;
}

/* ---------- 本体 ---------- */
function App() {
  const [screen, setScreen] = useState(() => { const d = window.claude?.hot?.data?.screen; return ['home', 'zukan', 'jar', 'sources', 'adult'].includes(d) ? d : 'title'; });
  useEffect(() => { window.claude?.hot?.snapshot?.(() => ({ screen: screen === 'play' ? 'home' : screen })); }, [screen]);
  const [save, setSave] = useState(load);
  const [matId, setMat] = useState(null);
  const [steps, setSteps] = useState([]);
  const [choices, setChoices] = useState({});
  const [result, setResult] = useState(null);
  const [isNew, setNew] = useState(false);
  const [n, setN] = useState(0);
  const [run, setRun] = useState(0);
  const [snd, setSnd] = useState({ ...sound });
  const [world, setWorld] = useState(null);
  const [err, setErr] = useState(false);
  const [again, setAgain] = useState(false);
  const [about, setAbout] = useState(false);
  const [gain, setGain] = useState([]);
  const [ztab, setZtab] = useState('list');
  const canvas = useRef(null), app = useRef(null);
  const mat = MATERIALS.find(m => m.id === matId);
  const drink = DRINKS.find(d => d.id === result);

  useEffect(() => { try { setWorld(createWorld(canvas.current)); } catch (e) { setErr(true); } }, []);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} }, [save]);
  useEffect(() => {
    if (!world) return;
    world.fx.meters = save.meters; world.fx.lights = !!save.end; world.fx.deco = Math.min(18, save.made.length + save.picks.length);
    if (screen === 'done') world.set('bottle', { color: drink.color });
    else if (screen !== 'play') world.set('island', { v: JSON.stringify(save.meters) + world.fx.deco + !!save.end });
  }, [world, screen, save]);
  // 絵を、上の表示と下のパネルの間に置く
  useLayoutEffect(() => {
    if (!world) return;
    const measure = () => {
      const r = app.current.getBoundingClientRect();
      const top = app.current.querySelector('.hud, .title-head'), bot = app.current.querySelector('.panel, .title-foot');
      world.setArea(top ? Math.round(top.getBoundingClientRect().bottom - r.top) : 40, bot ? Math.round(r.bottom - bot.getBoundingClientRect().top) : 40);
    };
    measure(); const ro = new ResizeObserver(measure); app.current.querySelectorAll('.hud, .panel, .title-head, .title-foot').forEach(e => ro.observe(e)); ro.observe(app.current);
    return () => ro.disconnect();
  });

  const go = s => { sfx('tap'); setAbout(false); setAgain(false); setScreen(s); };
  const toggle = k => { sound[k] = !sound[k]; setSnd({ ...sound }); if (k === 'bgm') sound.bgm ? startBgm() : stopBgm(); else sfx('tap'); };
  const begin = id => { setMat(id); setSteps(MATERIALS.find(m => m.id === id).steps()); setChoices({}); setResult(null); setN(0); setRun(r => r + 1); go('play'); };
  const next = o => {
    const c = o ? { ...choices, ...o.set } : choices;
    const list = o ? [...steps.slice(0, n + 1), ...o.then()] : steps;
    if (o) { setChoices(c); setSteps(list); }
    if (n + 1 < list.length) { sfx('tap'); setN(n + 1); return; }
    const id = resultOf(matId, c);
    setResult(id); setNew(!save.made.includes(id));
    setSave(s => ({ ...s, made: s.made.includes(id) ? s.made : [...s.made, id] })); sfx('good'); setScreen('done');
  };
  const choose = c => {
    setAbout(false); setGain(Object.entries(c.eff).map(([k, v]) => ({ k, before: save.meters[k], add: Math.min(9, save.meters[k] + v) - save.meters[k] })).filter(g => g.add > 0));
    setSave(s => { const m = { ...s.meters }; Object.entries(c.eff).forEach(([k, v]) => m[k] = Math.min(9, m[k] + v)); return { ...s, meters: m, picks: [...s.picks, c.id] }; });
    sfx('good'); setScreen('changed');
  };
  const cards = [0, 1, 2].map(i => CARDS[(save.picks.length * 2 + i) % CARDS.length]);
  const found = DRINKS.filter(d => save.made.includes(d.id));
  const skills = new Set(found.flatMap(d => d.skill));
  const nextDrink = DRINKS.find(d => !save.made.includes(d.id));
  // つぎの 問い：いまの 材料で まだの ものを 先に
  const askId = (DRINKS.find(d => !save.made.includes(d.id) && d.mat === matId) || nextDrink)?.id;
  const ask = askId ? ASK[askId] : 'ぜんぶ {見|み}つけたね。どの {道|みち}を だれに {話|はな}したい？';
  const skipped = i => !!mat && ((i === 1 && (['cane', 'grape', 'pine'].includes(mat.id) || choices.agave === 'sap')) || (i === 3 && choices.distill === 'no'));
  const hint = d => { const m = MATERIALS.find(x => x.id === d.mat); return m ? `ヒント：${m.name}から` : 'ヒント：{香|かお}りを つける'; };

  const Sound = () => (<div className="snd">
    <button type="button" aria-pressed={snd.bgm} aria-label="BGM" className={snd.bgm ? '' : 'mute'} onClick={() => toggle('bgm')}>🎵<small>{snd.bgm ? 'ON' : 'OFF'}</small></button>
    <button type="button" aria-pressed={snd.sfx} aria-label="効果音" className={snd.sfx ? '' : 'mute'} onClick={() => toggle('sfx')}>🔔<small>{snd.sfx ? 'ON' : 'OFF'}</small></button>
  </div>);
  const Home = () => <button type="button" className="home" aria-label="タイトル画面にもどる" onClick={() => go('title')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 11v10h6v-6h6v6h6V11z" /></svg></button>;
  const meters = (<div className="growth">
    <button type="button" className="meters-btn" aria-expanded={about} onClick={() => { sfx('tap'); setAbout(!about); }}>
      <span className="meters-head"><R t="{島|しま}の そだち" /> <i aria-hidden="true">？</i></span>
      <span className="meters">{METERS.map(([k, i, l]) => <span key={k}>{i}<R t={l} /><b>{save.meters[k]}</b></span>)}</span>
    </button>
    {about && <div className="about" role="region" aria-label="そだちの せつめい">
      {METERS.map(([k, i, l]) => <p key={k}>{i} <b><R t={l} /></b>：<R t={MEAN[k]} /></p>)}
      <p><R t="{島|しま}の {未来|みらい}を えらぶと ふえるよ。{点数|てんすう}では ないよ。" /></p>
      <button type="button" className="btn sub" onClick={() => { sfx('tap'); setAbout(false); }}><span>とじる</span></button>
    </div>}
  </div>);

  return (<div className="app" ref={app} onPointerDownCapture={startBgm}>
    <canvas ref={canvas} aria-hidden="true" />
    {err && <p className="err">3Dの えが だせません。ボタンで あそべます。</p>}

    {screen === 'title' && <>
      <div className="title-head"><div className="corner"><Sound /></div>
        <h1><small><R t="ミライの 100ねん クース" /></small>しまの<br />さけぐら</h1>
      </div>
      <div className="title-foot">
        <Talk lines={[['harly', '{島|しま}の お{酒|さけ}づくり、いっしょに {見|み}に {行|い}こうぜ！']]} />
        <Btn onClick={() => go('intro')} disabled={!world && !err}>はじめる ▶</Btn>
        <div className="row"><Btn kind="sub" onClick={() => go('adult')}>👪 おとなの<R t="{方|かた}" />へ</Btn></div>
      </div>
    </>}

    {screen === 'intro' && <Story back={() => go('title')} go={() => go('home')} />}

    {screen === 'adult' && <Sheet title="👪 おとなの{方|かた}へ" talk="ここは おとなの {方|かた}への ページだぜ。" nav={<Btn onClick={() => go('title')}>◀ もどる</Btn>}>
      {ADULT.map(([h, b]) => <section key={h}><h3><R t={h} /></h3><p><R t={b} /></p></section>)}
      <Btn kind="sub" onClick={() => go('sources')}>📚 しゅってん</Btn>
    </Sheet>}

    {screen === 'sources' && <Sheet title="📚 しゅってん" talk="{調|しら}べた もとは ここに あるぜ。" nav={<><Btn kind="sub" onClick={() => go('title')}>タイトル</Btn><Btn onClick={() => go('home')}>しまへ ▶</Btn></>}>
      {SOURCES.map(([name, url]) => <p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></p>)}
    </Sheet>}

    {screen === 'home' && <>
      <div className="hud"><div className="bar"><Home /><b className="where"><R t="みんなの {島|しま}" /></b><Sound /></div>{meters}</div>
      <div className="panel">
        <Talk lines={[['ojii', ask], ...(found.length < 3 ? [['harly', '🏺は お{酒|さけ}を 3つ {作|つく}ると ひらくぜ。']] : [])]} />
        <Btn onClick={() => go('select')}>🧺 <R t="{材料|ざいりょう}から {作|つく}る" />（{found.length}/{DRINKS.length}）</Btn>
        <div className="row three">
          <Btn kind="sub" onClick={() => go('zukan')}>📕 ずかん</Btn>
          <Btn kind="sub" onClick={() => go('quiz')}>❓ クイズ</Btn>
          <Btn kind="sub" disabled={found.length < 3} onClick={() => go('jar')}>🏺 100ねん</Btn>
        </div>
      </div>
    </>}

    {screen === 'select' && <Sheet title="どの {材料|ざいりょう}で {作|つく}る？" talk="どれに する？ {分|わ}かれ{道|みち}で えらぶと、できる ものが かわるぜ。" nav={<Btn kind="sub" onClick={() => go('home')}>◀ しまへ</Btn>}>
      <div className="grid2">{MATERIALS.map(m => <button type="button" key={m.id} className="card" style={{ borderColor: m.color }} onClick={() => begin(m.id)}>
        <span className="ic">{m.icon}</span><b><R t={m.name} /></b><small>はっけん {found.filter(d => d.mat === m.id).length}/{DRINKS.filter(d => d.mat === m.id).length}{m.note ? `・${m.note}` : ''}</small></button>)}</div>
    </Sheet>}

    {screen === 'play' && mat && world && steps[n] && <>
      <div className="hud">
        <div className="bar play-bar"><button type="button" className="home" aria-label="しまにもどる" onClick={() => go('home')}>◀</button><b className="where"><R t={`${mat.name}から {作|つく}る`} /></b><Sound /></div>
        <ol className="map">{STATIONS.map((s, i) => <li key={i} className={(steps[n].st === i ? 'now ' : steps[n].st > i ? 'past ' : '') + (skipped(i) ? 'skip' : '')}><span><R t={s} /></span></li>)}</ol>
      </div>
      <Stage key={run + '-' + n} mat={mat} step={steps[n]} choices={choices} world={world} onNext={next} />
    </>}

    {screen === 'done' && drink && <>
      <div className="hud"><div className="bar"><Home /><b className="where">{isNew ? '✨ はっけん！' : 'できた！'}</b><Sound /></div><p className="big"><R t={drink.name} /></p></div>
      <div className="panel">
        <Talk lines={[['ojii', drink.point], ['harly', ['kusu', 'whisky'].includes(result) ? '{待|ま}つと かわるのか…。すげえな！' : isNew ? 'やったぜ！ {新|あたら}しい はっけんだ！' : 'もう {一回|いっかい} できたぜ！']]} />
        <Btn onClick={() => go('future')}><R t="{島|しま}の {未来|みらい}を えらぶ ▶" /></Btn>
        <Btn kind="sub" onClick={() => begin(matId)}>🔀 ちがう {""}<R t="{道|みち}を ためす" /></Btn>
      </div>
    </>}

    {screen === 'future' && <Sheet title="この わざで、{何|なに}を する？" talk="{正|ただ}しい こたえは 1つじゃ ないぜ。" nav={<Btn kind="sub" onClick={() => go('home')}>あとで</Btn>}>
      {cards.map(c => <button type="button" key={c.id} className="future" onClick={() => choose(c)}>
        <span className="ic">{c.icon}</span><span><b><R t={c.name} /></b><small>😊 <R t={c.good} /></small><small>💦 <R t={c.hard} /></small></span></button>)}
    </Sheet>}

    {screen === 'changed' && <>
      <div className="hud"><div className="bar"><Home /><b className="where"><R t="{島|しま}が かわった！" /></b><Sound /></div>{meters}</div>
      <div className="panel">
        <Talk lines={[['ojii', ask]]}>
          {gain.length > 0 && <ul className="gain">{gain.map(g => { const [, i, l] = METERS.find(m => m[0] === g.k); return <li key={g.k}>{i} <b><R t={l} /> +{g.add}</b>：<R t={GROW[g.k](g.before)} /></li>; })}</ul>}
        </Talk>
        <Btn onClick={() => go('home')}>しまへ もどる ▶</Btn>
      </div>
    </>}

    {screen === 'zukan' && <Sheet key={ztab} title={ztab === 'tree' ? '🌳 {酒造|さけづく}りの {分|わ}かれ{道|みち}' : '📕 ずかん'} talk={ztab === 'tree' ? 'ひらくと {道|みち}が {見|み}えるぜ。まだの {道|みち}も ためそう！' : '{見|み}つけた お{酒|さけ}が ならんで いくぜ。'} nav={<Btn onClick={() => go('home')}>◀ しまへ</Btn>}>
      <div className="tabs">{[['list', '📕 お{酒|さけ}の ずかん'], ['tree', '🌳 {分|わ}かれ{道|みち}']].map(([k, l]) => <button type="button" key={k} aria-pressed={ztab === k} onClick={() => { sfx('tap'); setZtab(k); }}><R t={l} /></button>)}</div>
      {ztab === 'tree' ? <TreeView made={save.made} R={R} tap={() => sfx('tap')} onMake={id => world && begin(id)} /> : <>
      <h3><R t="お{酒|さけ}" /></h3>
      {DRINKS.map(d => <div key={d.id} className="entry">{save.made.includes(d.id) ? <><b><R t={d.name} /></b><p><R t={d.point} /></p></> : <><b>？？？</b><p><R t={hint(d)} /></p></>}</div>)}
      <h3>わざ</h3>
      {Object.entries(SKILLS).map(([k, [name, text]]) => <div key={k} className="entry">{skills.has(k) ? <><b><R t={name} /></b><p><R t={text} /></p></> : <b>？？？</b>}</div>)}
      </>}
      <div className="rule">{INTRO.rules.map((s, i) => <p key={i}><R t={s} /></p>)}</div>
    </Sheet>}

    {screen === 'quiz' && <Quiz back={() => go('home')} />}

    {screen === 'jar' && <Sheet key={save.end || 'open'} title="🏺 100ねんの かめ" nav={<><Btn kind="sub" onClick={() => go('home')}>◀ しまへ</Btn>{save.end && <Btn onClick={() => go('sources')}>しゅってん ▶</Btn>}</>}
      talk={save.end ? [['ojii', 'いい {顔|かお}に なったね。{島|しま}の あかりが ふえたよ。'], ['harly', 'ふたを したぜ。すぐ {開|あ}けないで {待|ま}つ！ {何|なん}{回|かい}でも えらびなおせるぜ。']] : 'のこしたい {島|しま}を 1つ えらんで、ふたを しようぜ。'}>
      {ENDS.map(e => <button type="button" key={e.k} className={'future' + (save.end === e.k ? ' sel' : '')} onClick={() => { sfx('good'); setSave(s => ({ ...s, end: e.k })); }}>
        <span><b><R t={e.name} /></b><small><R t={e.text} /></small></span></button>)}
      {save.end && <Btn kind="sub" onClick={() => { if (!again) { setAgain(true); sfx('tap'); return; } setAgain(false); setSave(fresh()); go('title'); }}>{again ? '🔁 きろくを けして はじめる？ もう いちど おす' : '🔁 もういちど あそぶ'}</Btn>}
      {save.end && <a className="btn sub fb" href={FEEDBACK} target="_blank" rel="noopener noreferrer">💬 <R t="{感想|かんそう}を {送|おく}る" /></a>}
    </Sheet>}
  </div>);
}
createRoot(document.getElementById('root')).render(<App />);
