import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createWorld } from './world.js';
import { initAudio, setMuted, sfx, startBgm, stopBgm } from './audio.js';
import { ORDERS, BAKES, TARES, RECIPE, CARDS, SOURCES } from './content.js';
import awaFace from './awacchi.svg';
import shizuFace from '../../../shared/characters/2d/shizu.svg';
import kagiFace from '../../../shared/characters/2d/kagi.svg';

const SAVE = 'lab.mitarashi-awadango.v1';
const load = () => { try { return { cards: [], ...JSON.parse(localStorage.getItem(SAVE) || '{}') }; } catch { return { cards: [] }; } };
const STAGES = ['pond', 'knead', 'boil', 'skewer', 'grill', 'tare', 'serve'];
const NAMES = { pond: '1 あわの 池《いけ》', knead: '2 こねて まるめる', boil: '3 ゆでる', skewer: '4 くしに さす', grill: '5 やく', tare: '6 たれ', serve: '7 どうぞ！' };
const PAGES = [
  '京都《きょうと》の しもがも​神社《じんじゃ》には、「みたらし​池《いけ》」が あるよ。夏《なつ》には 水《みず》に 足《あし》を つけて、元気《げんき》を ねがう おまつりも あるんだ。',
  'むかし、てんのうが 池《いけ》の 水《みず》を すくったら… あわが 1こ、ぽこん。少《すこ》し まって 4こ、ぽこぽこ！ そんな 言《い》いつたえだよ。',
  'その あわを まねたのが、みたらし​団子《だんご》。1こ はなして 4こ。人《ひと》の 体《からだ》に 見《み》立《た》てて、わるいことを はらう ねがいも あるんだって。',
  'こんがり やいて、あまくて しょっぱい たれを ぬる。こねる→やく→たれを ぬる の じゅんだよ。まちがえても だいじょうぶ！ 3人《にん》の お​客《きゃく》さんに とどけよう。',
];
const FACES = { kagi: kagiFace, shizu: shizuFace, awacchi: awaFace };

// ふりがな《》は LabCore 経由
function R({ t, as: Tag = 'span', ...rest }) {
  const ref = useRef(null);
  // ふりがなは 漢字の上だけに：直前の ひらがなを 切りはなす
  useLayoutEffect(() => { window.LabCore.renderRubyText(ref.current, t.replace(/([ぁ-んァ-ン]+)(?=[一-龯々]+《)/g, '$1\u200B')); }, [t]);
  return <Tag ref={ref} {...rest} />;
}
const Btn = ({ children, t, kind = 'main', ...p }) => (
  <button type="button" className={`btn ${kind}`} {...p}>{t ? <R t={t} /> : children}</button>
);
const Say = ({ t, face = awaFace }) => (
  <div className="say"><img src={face} alt="" width="44" height="44" /><R as="p" t={t} /></div>
);

export default function App() {
  const canvasRef = useRef(null), world = useRef(null), handler = useRef(() => {});
  const [screen, setScreen] = useState('title');
  const [mute, setMute] = useState(false);
  const [confirmHome, setConfirmHome] = useState(false);
  const [save, setSave] = useState(load);
  const [run, setRun] = useState(0);
  const [round, setRound] = useState(0);
  const made = useRef({ bake: null, tare: null });
  const order = ORDERS[round % ORDERS.length];
  const playing = STAGES.includes(screen);
  const has3d = playing || screen === 'title' || screen === 'intro';
  const [page, setPage] = useState(0);
  const score = useRef([]);
  const turn = n => { setPage(n); world.current.call('page', n); };

  useEffect(() => { world.current = createWorld(canvasRef.current); return () => { world.current.destroy(); stopBgm(); }; }, []);
  useEffect(() => {
    if (has3d) world.current.load(screen, (type, data) => handler.current(type, data), { who: order.who, page, ...made.current });
  }, [screen, run]); // eslint-disable-line react-hooks/exhaustive-deps

  const unlock = useCallback((key, id) => setSave(s => {
    if (s[key].includes(id)) return s;
    const next = { ...s, [key]: [...s[key], id] };
    try { localStorage.setItem(SAVE, JSON.stringify(next)); } catch { /* 保存できなくても遊べる */ }
    return next;
  }), []);

  // 確認の まどが 開《あ》いている​間《あいだ》は、うしろを 操作《そうさ》できないようにする
  useEffect(() => {
    document.querySelectorAll('.app > :not(.modal)').forEach(el => el.toggleAttribute('inert', confirmHome));
  }, [confirmHome]);

  const go = s => { setConfirmHome(false); setScreen(s); };
  const start = () => { initAudio(); startBgm(); sfx.tap(); setPage(0); go('intro'); };
  const toggleMute = () => { initAudio(); setMuted(!mute); setMute(!mute); };
  const common = { world, handler, unlock, go, order, made, no: round + 1 };
  const play = r => { if (r === 0) score.current = []; made.current = { bake: null, tare: null }; setRound(r); setRun(n => n + 1); go(r === 0 ? 'pond' : 'mission'); };

  return (
    <div className="app">
      <header className="hud">
        {screen !== 'title' ? <button type="button" className="icon" aria-label="タイトル画面にもどる" onClick={() => (playing ? setConfirmHome(true) : go('title'))}>🏠</button> : <span className="icon ghost" />}
        <div className="hud-mid">
          {playing && <><R as="strong" t={NAMES[screen]} /><span className="stamps" aria-label="あわスタンプ">{STAGES.map((s, i) => <i key={s} className={i < STAGES.indexOf(screen) ? 'on' : ''} />)}</span></>}
        </div>
        <button type="button" className="icon" aria-label={mute ? '音をオンにする' : '音をオフにする'} aria-pressed={mute} onClick={toggleMute}>{mute ? '🔇' : '🔊'}</button>
      </header>

      <div className={`stage3d ${has3d ? '' : 'off'}`}><canvas ref={canvasRef} aria-label="3Dの ゲーム画面" /></div>

      {screen === 'title' && (
        <section className="panel title">
          <h1><span>ぽこん、ぽこぽこ！</span><span>みたらし あわだんご</span></h1>
          <R as="p" className="goal" t="ミッション：3人《にん》の お​客《きゃく》さんに、注文《ちゅうもん》どおりの 団子《だんご》を とどけよう！" />
          <Btn onClick={start}>はじめる ▶</Btn>
          <Btn kind="sub" t="👪 おとなの 方《かた》へ" onClick={() => go('adult')} />
          <a className="btn sub btn-link" href="../"><R t="← 🔬 ラボ​一覧《いちらん》" /></a>
        </section>
      )}

      {screen === 'intro' && (
        <section className="panel">
          <R as="p" className="page" t={`お​話《はなし》 ${page + 1}／${PAGES.length}`} />
          <R as="p" className="tale" t={PAGES[page]} />
          <div className="row">
            <Btn kind="sub small" t="◀ もどる" onClick={() => (page ? turn(page - 1) : go('title'))} />
            {page < PAGES.length - 1 ? <Btn t="つぎ ▶" onClick={() => turn(page + 1)} /> : <Btn t="おだんご 作《づく》りへ ▶" onClick={() => play(0)} />}
          </div>
          {page < PAGES.length - 1 && <button type="button" className="skip" onClick={() => play(0)}><R t="お​話《はなし》を とばす" /></button>}
        </section>
      )}

      {screen === 'adult' && (
        <Reading footer={<Btn t="◀ もどる" onClick={() => go('title')} />}>
          <h2><R t="👪 おとなの 方《かた》へ" /></h2>
          <R as="p" t="由来《ゆらい》：京都《きょうと》・しもがも​神社《じんじゃ》の「みたらし​団子《だんご》」の​言《い》い​伝《つた》えをもとにしています。後《ご》だいご​天《てん》のうが、みたらし​池《いけ》の​水《みず》をすくうと、あわが1つ、少《すこ》し​間《ま》をおいて4つういた、というお​話《はなし》です。" />
          <R as="p" t="遊《あそ》びの​内容《ないよう》：手《て》をあらう、こねる、丸《まる》める、ゆでる、くしにさす、焼《や》く、材料《ざいりょう》を​計量《けいりょう》してたれを​作《つく》る、ぬる、注文《ちゅうもん》どおりにとどける。" />
          <R as="p" t="家庭科《かていか》のねらい：衛生《えいせい》、計量《けいりょう》スプーンの​使《つか》い​方《かた》（大《おお》さじ15mL、小《こ》さじ5mL）、火加減《ひかげん》、でんぷんのとろみ。" />
          <R as="p" t="こくとうだれは、沖縄《おきなわ》らしい​味《あじ》として​入《い》れた、ゲームの​中《なか》だけのたれです。しもがもの​由来《ゆらい》とは​関係《かんけい》ありません。" />
          <R as="p" t="声《こえ》かけの​例《れい》：「どのお​客《きゃく》さんに、何《なに》を​作《つく》った？」「大《おお》さじは、何《なん》ばい​入《い》れた？」" />
          <R as="p" t="実際《じっさい》に​作《つく》るときは、大人《おとな》といっしょに。団子《だんご》はのどにつまりやすいので、小《ちい》さく​切《き》って、よくかんで​食《た》べます。" />
          <R as="p" t="むずかしい​読《よ》み​書《か》きが​苦手《にがて》な​子《こ》も、ボタンと​指《ゆび》で​進《すす》められるように​作《つく》りました。" />
          <h3><R t="📚 出典《しゅってん》・参考《さんこう》文献《ぶんけん》" /></h3>
          <ul className="src">{SOURCES.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer"><R t={n} /></a></li>)}</ul>
        </Reading>
      )}

      {screen === 'mission' && (
        <Reading footer={<Btn t="ミッション スタート ▶" onClick={() => go('knead')} />}>
          <div className="mission">
            <p className="tag">ミッション {round + 1}／3</p>
            <img src={FACES[order.who]} alt="" width="72" height="72" />
            <R as="h2" t={`${order.name}に みたらし​団子《だんご》を とどけよう！`} />
            <ol>
              <li><R t="🔥 やき​色《いろ》" /><b>{BAKES[order.bake]}</b></li>
              <li><span>🥣 たれ</span><b>{TARES[order.tare].name}</b></li>
            </ol>
            <R as="p" t="とどけて ⭐、やき​色《いろ》が 合《あ》って ⭐、たれが 合《あ》って ⭐。ぜんぶで ⭐3つ！" />
          </div>
        </Reading>
      )}

      {screen === 'pond' && <Pond key={run} {...common} />}
      {screen === 'knead' && <Knead key={run} {...common} />}
      {screen === 'boil' && <Boil key={run} {...common} />}
      {screen === 'skewer' && <Skewer key={run} {...common} />}
      {screen === 'grill' && <Grill key={run} {...common} />}
      {screen === 'tare' && <Tare key={run} {...common} />}
      {screen === 'serve' && <Serve key={run} {...common} onStars={n => { score.current[round] = n; }} onNext={() => (round < ORDERS.length - 1 ? play(round + 1) : go('ending'))} />}

      {screen === 'ending' && (
        <Reading footer={<div className="grid2">
          <Btn t="もう​一度《いちど》" onClick={() => play(0)} />
          <Btn kind="sub" t="📚 カード" onClick={() => go('final')} />
          <Btn kind="sub" t="🏠 ホーム" onClick={() => go('title')} />
          <a className="btn sub btn-link" href="../"><R t="← 🔬 ラボ​一覧《いちらん》" /></a>
        </div>}>
          <h2 className="end">🎉 おしまい！ 🎉</h2>
          <R as="p" className="ask" t="3人《にん》 みんなに とどけたよ。今日《きょう》の おみせは おしまい！" />
          <p className="total">あわせて ⭐ {score.current.reduce((x, y) => x + y, 0)}／9</p>
          <Recipe />
          {ORDERS.map((o, i) => (
            <div key={o.who} className="card"><img src={FACES[o.who]} alt="" width="44" height="44" /><div><strong>{o.name}</strong><p aria-label={`ほし ${score.current[i]}こ`}>{'⭐'.repeat(score.current[i] || 0)}{'☆'.repeat(3 - (score.current[i] || 0))}</p></div></div>
          ))}
        </Reading>
      )}

      {screen === 'final' && (
        <Reading footer={<><Btn kind="sub" t="◀ もどる" onClick={() => go('ending')} /><Btn t="🏠 ホーム" onClick={() => go('title')} /></>}>
          <h2><R t="📚 あつめた カード" /></h2>
          {CARDS.map(c => (
            <div key={c.id} className={`card ${save.cards.includes(c.id) ? '' : 'locked'}`}>
              <span>{save.cards.includes(c.id) ? c.icon : '？'}</span>
              <div>{save.cards.includes(c.id) ? <><R as="strong" t={c.name} /><R as="p" t={c.text} /></> : <p>まだ ないよ</p>}</div>
            </div>
          ))}
          <h3><R t="📚 出典《しゅってん》・参考《さんこう》文献《ぶんけん》" /></h3>
          <ul className="src">{SOURCES.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer"><R t={n} /></a></li>)}</ul>
        </Reading>
      )}

      {confirmHome && (
        <div className="modal" role="dialog" aria-modal="true">
          <div>
            <R as="p" t="さいしょの 画面《がめん》に もどる？" />
            <Btn kind="sub" onClick={() => setConfirmHome(false)}>つづける</Btn>
            <Btn onClick={() => go('title')}>もどる</Btn>
          </div>
        </div>
      )}
    </div>
  );
}

function Reading({ children, footer }) {
  const ref = useRef(null);
  const [more, setMore] = useState(false);
  const check = () => { const e = ref.current; setMore(e.scrollHeight - e.scrollTop - e.clientHeight > 8); };
  useEffect(() => { check(); window.addEventListener('resize', check); return () => window.removeEventListener('resize', check); }, []);
  return (
    <section className="reading">
      <div className="scroll" ref={ref} onScroll={check}><article>{children}</article></div>
      <button type="button" className={`more ${more ? '' : 'none'}`} onClick={() => ref.current.scrollBy({ top: ref.current.clientHeight * .8, behavior: 'smooth' })}>▼ したに つづきが あるよ</button>
      <nav>{footer}</nav>
    </section>
  );
}

// ── 1 あわの池 ──
function Pond({ world, handler, unlock, go }) {
  // scoop → demo → play → done
  const [phase, setPhase] = useState('scoop');
  const [msg, setMsg] = useState('これは きみの 手《て》。下《した》の ボタンを 長《なが》く おして はなすと、池《いけ》の 水《みず》を すくえるよ。');
  const [count, setCount] = useState(0);
  const s = useRef({ pressAt: 0, taps: 0, first: 0, timers: [] });
  const w = (...a) => world.current.call(...a);
  const later = (ms, fn) => s.current.timers.push(setTimeout(fn, ms));
  useEffect(() => () => s.current.timers.forEach(clearTimeout), []);

  const demo = () => {
    setPhase('demo'); setCount(0); s.current.taps = 0; w('noWait');
    setMsg('おてほん：「ぽこん……ぽこぽこぽこぽこ」');
    later(500, () => { w('pop', 0); w('wait', 900); });
    [1, 2, 3, 4].forEach(i => later(1700 + i * 260, () => w('pop', i)));
    later(3400, () => { setPhase('play'); setMsg('まねしよう。まず 1回《かい》 タップ！'); });
  };
  const press = () => { if (phase === 'scoop' && !s.current.pressAt) { s.current.pressAt = performance.now(); w('dip'); setMsg('手《て》が 水《みず》に 入《はい》った。はなして すくおう。'); } };
  const release = () => {
    if (phase !== 'scoop' || !s.current.pressAt) return;
    const held = performance.now() - s.current.pressAt; s.current.pressAt = 0; w('lift');
    if (held < 500) { setMsg('もう 少《すこ》し 長《なが》く おして みよう。'); return; }
    setPhase('wow'); setMsg('すくえた！ あわが 出《で》て くるよ…');
    later(900, () => { w('hideHands'); demo(); });
  };
  const tap = () => {
    if (phase !== 'play') return;
    const r = s.current;
    if (r.taps === 0) {
      r.taps = 1; r.first = performance.now(); setCount(1); w('pop', 0); w('wait', 800);
      setMsg('きいろい 輪《わ》が できるまで、まって…');
      later(800, () => { if (r.taps === 1) setMsg('今《いま》！ 4回《かい》 タップ！'); });
      return;
    }
    if (r.taps === 1 && performance.now() - r.first < 650) {
      r.taps = 0; setCount(0); w('noWait'); sfx.soft(); setMsg('はやかったね。輪《わ》が できるまで まとう。もう​一度《いちど》！');
      return;
    }
    w('pop', r.taps); r.taps++; setCount(r.taps);
    if (r.taps === 5) { setPhase('done'); unlock('cards', 'pond'); later(400, () => { sfx.fanfare(); setMsg('できた！ 1こ、まって、4こ。あわは 5こ！'); }); }
  };
  handler.current = type => { if (type === 'press') { if (phase === 'play') tap(); else press(); } if (type === 'release') release(); };

  return (
    <section className="panel">
      <Say t={msg} />
      {(phase === 'scoop') && <Btn t="✋ おして… はなす" onPointerDown={e => { e.currentTarget.setPointerCapture?.(e.pointerId); press(); }} onPointerUp={release} onPointerCancel={release}
        onKeyDown={e => { if (!e.repeat && (e.key === ' ' || e.key === 'Enter')) press(); }} onKeyUp={release} onContextMenu={e => e.preventDefault()} />}
      {(phase === 'demo' || phase === 'wow') && <Btn disabled t="よく 見《み》てね" />}
      {phase === 'play' && <>
        <div className="dots" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i} className={`${i < count ? 'on' : ''} ${i === 0 ? 'gap' : ''}`} />)}</div>
        <div className="row"><Btn kind="sub small" t="もう​一度《いちど》 見《み》る" onClick={demo} /><Btn t="🫧 ぽこ！" onClick={tap} /></div>
      </>}
      {phase === 'done' && <Done />}
      {phase === 'done' && <Btn t="おだんごを 作《つく》る ▶" onClick={() => go('mission')} />}
    </section>
  );
}

// ── 2 くし ──
function Skewer({ world, handler, unlock, go }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  handler.current = (type, data) => { if (type === 'placed') setN(data); if (type === 'person') { setDone(true); unlock('cards', 'five'); } };
  const msg = done ? '5こ させた！ はなれた 1こは 頭《あたま》、4こは 手《て》と 足《あし》だと いわれるよ。'
    : n === 0 ? 'ゆでたての おだんご！ くしに さそう。はじめは 頭《あたま》の 1こ。'
      : n < 5 ? `すこし はなれて、手《て》と 足《あし》。あと ${5 - n}こ。` : 'できた…！';
  return (
    <section className="panel">
      <Say t={msg} />
      {done && <Done />}
      {done ? <Btn t="やく ▶" onClick={() => go('grill')} /> : <Btn t="🍡 1こ さす" onClick={() => world.current.call('auto')} disabled={n >= 5} />}
    </section>
  );
}

const mark = (made, want) => (made == null ? '⬜' : made === want ? '⭕' : '△');
const Order = ({ order, no, made }) => (
  <div className="order"><img src={FACES[order.who]} alt="" width="34" height="34" />
    <div><R t={`ミッション${no}／3：${order.name}の 注文《ちゅうもん》`} />
      <p><span>{mark(made.current.bake, order.bake)} {BAKES[order.bake]}</span><span>{mark(made.current.tare, order.tare)} {TARES[order.tare].name}</span></p></div>
  </div>
);
const Recipe = () => (
  <div className="recipe"><R as="strong" t="📝 たれの 作《つく》り​方《かた》" />
    <ul>{RECIPE.map(r => <li key={r.name}><span>{r.name}</span><b><R t={r.total} /></b></li>)}</ul>
    <R as="p" t="まぜてから 中火《ちゅうび》。とろみが つくまで まぜつづける。火《ひ》は おとなと いっしょに。" />
  </div>
);
const Done = ({ t = 'できた！' }) => <div className="banner" role="status">🎉 <R t={t} /></div>;
const Bar = ({ v }) => <div className="bar" role="progressbar" aria-valuenow={Math.round(v * 100)}><i style={{ width: `${v * 100}%` }} /></div>;

// ── こねて まるめる ──
function Knead({ world, handler, go, order, made, no }) {
  const [p, setP] = useState(0);
  const [phase, setPhase] = useState('wash');
  const [n, setN] = useState(0);
  handler.current = (type, data) => {
    if (type === 'knead') setP(data);
    if (type === 'kneaded') setPhase('round');
    if (type === 'rolled') setN(data);
  };
  const done = n === 5;
  return (
    <section className="panel">
      <Order order={order} no={no} made={made} />
      <Say t={done ? 'まんまる！ つぎは ゆでよう。' : phase === 'round' ? `おだんごを タップして まるめよう。あと ${5 - n}こ。` : phase === 'wash' ? '料理《りょうり》の はじめは、手《て》あらい！' : 'お​米《こめ》の こなと ぬるま​湯《ゆ》。耳《みみ》たぶ くらいの やわらかさまで こねよう！'} />
      {done && <Done />}
      <Bar v={phase === 'round' ? n / 5 : p} />
      {done ? <Btn t="ゆでる ▶" onClick={() => go('boil')} />
        : phase === 'wash' ? <Btn t="🧼 手《て》を あらう" onClick={() => { world.current.call('wash'); setPhase('knead'); }} />
        : phase === 'round' ? <Btn t="🤲 ころころ まるめる" onClick={() => world.current.call('rollNext')} />
          : <Btn t="✊ ぎゅっと こねる" onClick={() => world.current.call('push')} />}
    </section>
  );
}

// ── ゆでる ──
function Boil({ world, handler, go }) {
  const [up, setUp] = useState(0);
  const [got, setGot] = useState(0);
  handler.current = (type, data) => { if (type === 'floated') setUp(data); if (type === 'scooped') setGot(data); };
  return (
    <section className="panel">
      <Say t={got === 5 ? '5こ ぜんぶ すくえた！ つやつや！' : up > got ? 'ぷかっと ういた！ タップして おたまで すくおう。' : 'ぐつぐつ… ういて くるまで まってね。'} />
      {got === 5 && <Done />}
      <Bar v={got / 5} />
      {got === 5 ? <Btn t="くしに さす ▶" onClick={() => go('skewer')} /> : <Btn t="🥄 おたまで すくう" disabled={up <= got} onClick={() => world.current.call('scoopNext')} />}
    </section>
  );
}

// ── やく ──
function Grill({ world, handler, go, order, made, no }) {
  const [heat, setHeat] = useState(0);
  const [took, setTook] = useState(null);
  handler.current = (type, data) => {
    if (type === 'heat') setHeat(data);
    if (type === 'took') { made.current.bake = data; setTook(data); }
  };
  const now = heat < .35 ? null : heat < .65 ? 'light' : heat < .95 ? 'gold' : 'dark';
  return (
    <section className="panel">
      <Order order={order} no={no} made={made} />
      <Say t={took ? `「${BAKES[took]}」に やけた！` : now ? `今《いま》は「${BAKES[now]}」。ちょうど よければ「とる」！` : '横《よこ》に なぞって、くるくる やこう。'} />
      {took && <Done t="やけた！" />}
      <div className="meter" aria-label="やき色"><i style={{ left: `${Math.min(heat / 1.2, 1) * 100}%` }} />
        <span className="raw">しろい</span>{['light', 'gold', 'dark'].map(id => <span key={id} className={`${id} ${order.bake === id ? 'want' : ''}`}>{BAKES[id]}</span>)}</div>
      {took ? <Btn t="たれを 作《つく》る ▶" onClick={() => go('tare')} />
        : <div className="row"><Btn t="🔥 まわす" onClick={() => world.current.call('turn')} /><Btn kind="sub" t="✋ とる" disabled={!now} onClick={() => world.current.call('take')} /></div>}
    </section>
  );
}

// ── たれ ──
function Tare({ world, handler, unlock, go, order, made, no }) {
  // choose → measure → mix → heat → cook → paint
  const [phase, setPhase] = useState('choose');
  const [kind, setKind] = useState(null);
  const [step, setStep] = useState(0);
  const [cnt, setCnt] = useState(0);
  const [hint, setHint] = useState('');
  const [mix, setMix] = useState(0);
  const [p, setP] = useState(0);
  const [n, setN] = useState(0);
  const w = (...a) => world.current.call(...a);
  const next = name => { setHint(''); setPhase(name); w('phase', name); };
  handler.current = (type, data) => {
    if (type === 'mix') setMix(data);
    if (type === 'stir') setP(data);
    if (type === 'thick') { unlock('cards', 'recipe'); next('paint'); }
    if (type === 'sauced') setN(data);
  };
  const choose = id => { made.current.tare = id; setKind(id); setPhase('measure'); w('choose', id); w('target', 0); };
  const ing = RECIPE[step];
  const name = i => (i === 1 && kind === 'kokuto' ? 'こくとう' : RECIPE[i].name);
  const put = v => { if (v < 0 || v > ing.max) return; setHint(''); setCnt(v); w('measure', step, v); };
  const ok = () => {
    if (cnt !== ing.n) { setHint(cnt < ing.n ? 'まだ たりないよ。レシピを 見《み》て みよう。' : '多《おお》いよ。「へらす」で もどそう。'); sfx.soft(); return; }
    sfx.ok(); setCnt(0); setHint('');
    if (step < RECIPE.length - 1) { setStep(step + 1); w('target', step + 1); } else next('mix');
  };
  const fire = id => { if (id === 'mid') { sfx.ok(); next('cook'); } else { sfx.soft(); setHint(id === 'high' ? '強火《つよび》だと、すぐ こげて しまうよ。' : '弱火《よわび》だと 時間《じかん》が かかるね。はじめは どれかな？'); } };
  const done = n === 5;
  const msg = hint || (done ? 'つやつやの みたらし​団子《だんご》、できあがり！'
    : phase === 'choose' ? '注文《ちゅうもん》は どっちの たれ？ 上《うえ》の ミッションを 見《み》てね。'
      : phase === 'measure' ? `${name(step)}を「${ing.label}」はかろう。`
        : phase === 'mix' ? (mix >= 1 ? 'かたくりこが とけた！ これで 火《ひ》を つけられる。' : '火《ひ》を つける 前《まえ》に、よく まぜて かたくりこを とかそう。')
          : phase === 'heat' ? '火《ひ》の 強《つよ》さは どれかな？'
            : phase === 'cook' ? (p < .5 ? 'こげないように、まぜつづけて！' : '白《しろ》い しるが、とろ〜り つやつやに なって きた！')
              : 'ハケで ぬろう。おだんごを なぞってね。');
  return (
    <section className="panel">
      <Order order={order} no={no} made={made} />
      <Say t={msg} />
      {done && <Done />}
      {phase === 'choose' && <div className="grid2">{Object.entries(TARES).map(([id, t]) => <button key={id} type="button" data-tare={id} className="choice" onClick={() => choose(id)}><span aria-hidden="true">{t.icon}</span><R t={t.name} /></button>)}</div>}
      {phase === 'measure' && <>
        <ul className="list">{RECIPE.map((r, i) => <li key={r.name} className={i === step ? 'now' : i < step ? 'ok' : ''}><span>{i < step ? '✅ ' : ''}{name(i)}</span><R t={r.total} /></li>)}</ul>
        <p className="count" aria-live="polite"><R t={ing.tool} />：{Array.from({ length: Math.max(ing.n, cnt) }, (_, i) => <i key={i} className={i < cnt ? (i < ing.n ? 'on' : 'over') : ''} />)}<b>{cnt * ing.per}{ing.unit}</b></p>
        <div className="row three"><Btn kind="sub small" t="へらす" disabled={!cnt} onClick={() => put(cnt - 1)} /><Btn t={`＋${ing.one}`} data-act="add" onClick={() => put(cnt + 1)} /><Btn kind="sub small" t="これで OK" disabled={!cnt} onClick={ok} /></div>
      </>}
      {phase === 'mix' && <><Bar v={mix} />{mix >= 1 ? <Btn t="火《ひ》に かける ▶" onClick={() => next('heat')} /> : <Btn t="🥄 ぐるぐる まぜる" onClick={() => w('stir')} />}</>}
      {phase === 'heat' && <div className="grid3">{[['low', '弱火《よわび》'], ['mid', '中火《ちゅうび》'], ['high', '強火《つよび》']].map(([id, t], i) => <button key={id} type="button" data-fire={id} className="choice" onClick={() => fire(id)}><span aria-hidden="true">{'🔥'.repeat(i + 1)}</span><R t={t} /></button>)}</div>}
      {phase === 'cook' && <><Bar v={p} /><Btn t="🥄 ぐるぐる まぜる" onClick={() => w('stir')} /></>}
      {phase === 'paint' && <><Bar v={n / 5} />{done ? <Btn t="どうぞ しに いく ▶" onClick={() => go('serve')} /> : <Btn t="🖌️ ハケで ぬる" onClick={() => w('pourNext')} />}</>}
    </section>
  );
}

// ── どうぞ ──
function Serve({ world, handler, unlock, order, made, no, onStars, onNext }) {
  const [stars, setStars] = useState(0);
  handler.current = () => {};
  const okBake = made.current.bake === order.bake, okTare = made.current.tare === order.tare;
  const give = () => {
    const s = 1 + (okBake ? 1 : 0) + (okTare ? 1 : 0);
    setStars(s); onStars(s); world.current.call('give', s);
    unlock('cards', order.who);
  };
  const msg = !stars ? `${order.name}：${order.say}`
    : stars === 3 ? 'ちゅうもん どおり！ おいしい〜！ ありがとう！'
      : `おいしい！ ${!okBake ? `つぎは「${BAKES[order.bake]}」も ためしてね。` : `つぎは「${TARES[order.tare].name}」も ためしてね。`}`;
  return (
    <section className="panel">
      <Say face={FACES[order.who]} t={msg} />
      {stars ? <>
        <Done t={`${no}人目《にんめ》 できあがり！`} />
        <ul className="list result">
          <li className="ok"><R t="とどけた" /><span>⭕ ⭐</span></li>
          <li className={okBake ? 'ok' : ''}><R t={`やき​色《いろ》：${BAKES[order.bake]}`} /><span>{okBake ? '⭕ ⭐' : '△'}</span></li>
          <li className={okTare ? 'ok' : ''}><R t={TARES[order.tare].name} /><span>{okTare ? '⭕ ⭐' : '△'}</span></li>
        </ul>
        <p className="mine" aria-label={`ほし ${stars}こ`}>{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</p>
        <Btn t={no < 3 ? `つぎの 人《ひと》へ（あと${3 - no}人《にん》） ▶` : 'おみせを しめる（おしまい） ▶'} onClick={onNext} />
      </> : <Btn t="🍡 はい、どうぞ！" onClick={give} />}
    </section>
  );
}
