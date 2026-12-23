import React from 'react';
import Game from './Game.jsx';
import Bonus from './Bonus.jsx';
import { T, Scroll, Screen } from './labui.jsx';
import { setSoundOn, unlockAudio } from './sfx.js';

const LAB_URL = 'https://lab.alpaca-school.okinawa/';
const ITEM_LIST = [['gecko', '🦎', 'ヤモリ'], ['shell', '🐚', 'かいがら'], ['shisa', '🦁', 'シーサー'], ['crab', '🦀', 'カニ']];

/* ===== 出典・参考文献（検索結果の本文で内容を確かめたものだけ） ===== */
const SOURCES = [
  ['パナソニック「LEDの発光原理と白色LEDの仕組み」（白熱灯はフィラメントの電気抵抗で2000℃以上に熱されて光る／LEDは電子と正孔が再結合するときに光になる）', 'https://www2.panasonic.biz/jp/lighting/led/basics/principle.html'],
  ['キヤノン サイエンスラボ「白熱灯」（フィラメントはタングステンで二重コイル。電子と物質の摩擦で熱が出て光る。電球の中は酸素がなく燃えない）', 'https://global.canon/ja/technology/s_labo/light/002/02.html'],
  ['パナソニック「照明の基礎知識」LEDの発光原理（LEDの光の色は、再結合の前後のエネルギーの差で決まる）', 'https://www2.panasonic.biz/jp/lighting/plam/manual/basic/lighting-basic/'],
  ['MONOist「LED／蛍光灯／白熱電球の違い」（LEDも実際には発熱している）', 'https://monoist.itmedia.co.jp/mn/articles/0904/23/news115_2.html'],
];

/* ===== タイトル ===== */
function Title({ go, cleared }) {
  return (
    <Screen cls="title-screen">
      <div className="dkt-top">
        <a className="btn btn-secondary btn-link dkt-labl" href={LAB_URL}><T text="← 🔬 ラボ 一覧《いちらん》" /></a>
      </div>
      <div className="title-content">
        <p className="eyebrow"><T text="アルパカすく〜るラボ（試作《しさく》）" /></p>
        <h1 style={{ fontSize: 'clamp(30px,9vw,44px)', lineHeight: 1.15 }}>でんしくんの<br />ピカピカ大作戦</h1>
        <T tag="p" className="lead" budoux text="停電《ていでん》の 夜《よる》。でんしくんを はしらせて、あかりを つけよう！" />
        <div className="demo-object" aria-hidden="true">💡</div>
        <button className="btn btn-primary btn-wide" type="button" onClick={() => go('intro')}>はじめる</button>
        {cleared && <button className="btn btn-secondary btn-wide" style={{ marginTop: 12 }} type="button" onClick={() => go('menu')}>すきな ところから</button>}
        <button className="btn btn-secondary btn-wide" style={{ marginTop: 12 }} type="button" onClick={() => go('adult')}><T text="👪 おとなの 方《かた》へ" /></button>
        <T tag="p" className="microcopy" text="試作版《ばん》です。数字《すうじ》や ひかりかたは 仮設定《かりせってい》です。" />
      </div>
    </Screen>
  );
}

/* ===== このゲームのお話（Starter Kit 必須：一行の導入・3つの手順・安心の一言） ===== */
function Intro({ go }) {
  const steps = [
    'でんちを ながおし。でんしくんが はしるよ。',
    'ひかりを つよく して、くらい へやの いきものを みつけよう。',
    'フィラメントや LEDに とりかえて ひかりを くらべよう。',
  ];
  return (
    <Screen cls="reading-screen">
      <Scroll>
        <article className="reading-card">
          <p className="eyebrow"><T text="このゲームの お​話《はなし》" /></p>
          <h2 tabIndex={-1}><T text="停電《ていでん》の 夜《よる》の ふるい おうち" /></h2>
          <div style={{ fontSize: 56, textAlign: 'center', margin: '4px 0 8px' }} aria-hidden="true">🕯️💡</div>
          <T tag="p" className="story-text" budoux text="まっくらに なった おうちに、でんしくんが やって きた。でんちを おして はしらせれば、電球《でんきゅう》が ひかるよ！" />
          <ol className="dk-steps">
            {steps.map((t, i) => <li key={i}><T text={t} /></li>)}
          </ol>
          <T tag="p" className="story-text" text="まちがえても だいじょうぶ。何回《なんかい》でも ためせるよ。" />
        </article>
      </Scroll>
      <nav className="nav nav-sticky safe-bottom" aria-label="お話ページの操作">
        <button className="btn btn-secondary" type="button" onClick={() => go('title')}><T text="◀ 戻《もど》る" /></button>
        <button className="btn btn-primary" type="button" onClick={() => go('play')}>あそぶ ▶</button>
      </nav>
    </Screen>
  );
}

/* ===== おとなの方へ ===== */
function Adult({ go }) {
  return (
    <Screen cls="reading-screen">
      <Scroll>
        <article className="reading-card">
          <p className="eyebrow"><T text="保護者《ほごしゃ》や 先生《せんせい》、まわりの おとなへ" /></p>
          <h2 tabIndex={-1}><T text="👪 おとなの 方《かた》へ" /></h2>
          <T tag="p" className="story-text" budoux text="「電子《でんし》が おくられ​続《つづ》け、フィラメントに ぶつかって 電球《でんきゅう》が ひかる」という 依頼《いらい》から 作《つく》った 試作版《しさくばん》です。" />
          <p className="story-text" style={{ marginTop: 12 }}><T budoux text="学《まな》べること：白熱電球《はくねつでんきゅう》は フィラメントが 熱《あつ》く なって ひかること。LEDは 熱《ねつ》では なく、電子《でんし》が 光《ひかり》に なる ちがう しくみで ひかること。" /></p>
          <p className="story-text" style={{ marginTop: 12 }}><T budoux text="話《はな》して みよう：「どれが いちばん あかるかった？」「LEDは 電球《でんきゅう》と どこが ちがった？」「家《いえ》の あかりは どれかな？」" /></p>
          <aside className="note-card">
            <strong><T text="仮設定《かりせってい》について" /></strong>
            <T tag="p" budoux text="太《ふと》い・​細《ほそ》い・ぐるぐるの ひかりかたの 差《さ》、でんしくんの はやさや かず、電池《でんち》の へりかた、あつさ・あかるさの 数字《すうじ》は、あそびやすくする ための 仮設定《かりせってい》で、実際《じっさい》の 電球《でんきゅう》の 性能《せいのう》では ありません。確認《かくにん》できた 内容《ないよう》だけを 最後《さいご》の ページに 出典《しゅってん》つきで のせて います。" />
          </aside>
          <p className="dk-small" style={{ marginTop: 10 }}><T budoux text="個人情報《こじんじょうほう》は 集《あつ》めません。記録《きろく》は 保存《ほぞん》せず、ブラウザを 閉《と》じると きえます。" /></p>
        </article>
      </Scroll>
      <nav className="nav nav-sticky safe-bottom" aria-label="おとなの方へページの操作" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <button className="btn btn-secondary" type="button" onClick={() => go('title')}><T text="◀ 戻《もど》る" /></button>
        <button className="btn btn-primary" type="button" onClick={() => go('menu')}><T text="すきな ところから" /></button>
      </nav>
    </Screen>
  );
}

/* ===== えらぶメニュー（ボーナスを おえたら すきな ところから） ===== */
const MENU = [
  ['ステージ 1', 'ほそい フィラメントで ひからせよう', 'play', 0],
  ['ステージ 2', 'フィラメントを とりかえよう', 'play', 1],
  ['ステージ 3', 'ほどよい つよさで ピカピカ', 'play', 2],
  ['ステージ 4', 'LEDと くらべよう', 'play', 3],
  ['ボーナス ✨', 'ひかりの つなぎめ', 'bonus', 0],
];
function Menu({ go }) {
  return (
    <Screen cls="reading-screen">
      <Scroll>
        <article className="reading-card">
          <p className="eyebrow">すきな ところから</p>
          <h2 tabIndex={-1}>どこから あそぶ？</h2>
          <div className="dk-menu">
            {MENU.map(([t, d, to, i]) => (
              <button key={t} type="button" className="dk-menu-btn" onClick={() => go(to, i)}>
                <b>{t}</b><span>{d}</span>
              </button>
            ))}
          </div>
          <nav className="nav nav-final" aria-label="メニューの操作">
            <button className="btn btn-secondary" type="button" onClick={() => go('title')}><T text="◀ タイトル" /></button>
            <button className="btn btn-primary" type="button" onClick={() => go('final')}><T text="まとめを 見《み》る" /></button>
          </nav>
        </article>
      </Scroll>
    </Screen>
  );
}

/* ===== 最後のページ ===== */
function Final({ go, collected }) {
  return (
    <Screen cls="reading-screen">
      <Scroll>
        <article className="reading-card">
          <p className="eyebrow"><T text="もっと 知《し》ろう" /></p>
          <h2 tabIndex={-1}><T text="あかりの ひみつ" /></h2>
          <div className="dk-final-items" aria-label="みつけた いきもの">
            {ITEM_LIST.map(([id, em, name]) => {
              const ok = collected.includes(id);
              return <span key={id} className={ok ? '' : 'no'}>{ok ? em : '❓'}<small>{ok ? name : '？？？'}</small></span>;
            })}
          </div>
          <T tag="p" className="story-text" budoux text="白熱電球《はくねつでんきゅう》は、フィラメントが 熱《あつ》く なって ひかります。LEDは 電子《でんし》と 正孔《せいこう》が 出会《であ》う ときに 光《ひかり》が 出《で》ます。ひかりかたが ちがうんだね。" />
          <section className="source-card dk-src" aria-labelledby="source-title">
            <h3 id="source-title">📚 出典・参考文献</h3>
            <p><T text="このゲームで 使《つか》った 説明《せつめい》の 根拠《こんきょ》です（数字《すうじ》や ひかりかたの 差《さ》は ゲーム 用《よう》の 仮設定《かりせってい》です）。" /></p>
            <ul>
              {SOURCES.map(([t, u]) => (
                <li key={u}>{t}<a className="dk-link" href={u} target="_blank" rel="noopener noreferrer">{u}</a></li>
              ))}
            </ul>
          </section>
          <nav className="nav nav-final" aria-label="最終ページの操作">
            <button className="btn btn-secondary" type="button" onClick={() => go('title')}><T text="◀ タイトル" /></button>
            <button className="btn btn-primary" type="button" onClick={() => go('menu')}><T text="すきな ところから" /></button>
            <a className="btn btn-secondary btn-link" href={LAB_URL} style={{ gridColumn: '1 / -1' }}><T text="ラボ 一覧《いちらん》" /></a>
          </nav>
        </article>
      </Scroll>
    </Screen>
  );
}

export default function App() {
  const [screen, setScreen] = React.useState('title');
  const [run, setRun] = React.useState(0);
  const [sound, setSoundS] = React.useState(true);
  const [collected, setCollected] = React.useState([]);
  const [startAt, setStartAt] = React.useState(0);
  const [cleared, setCleared] = React.useState(false); // ボーナスまで おわったら メニューを ひらく
  const setSound = (v) => { setSoundOn(v); setSoundS(v); };
  const go = (id, idx = 0) => {
    if (id === 'play') { setStartAt(idx); if (idx === 0) setCollected([]); setRun((r) => r + 1); }
    if (id === 'bonus') setRun((r) => r + 1);
    setScreen(id);
  };
  React.useEffect(() => {
    const f = () => unlockAudio();
    document.addEventListener('pointerdown', f, { once: true, capture: true });
    return () => document.removeEventListener('pointerdown', f, true);
  }, []);
  React.useEffect(() => {
    const sc = document.querySelector('[data-reading-scroll]');
    if (sc) sc.scrollTop = 0;
    const hd = document.querySelector('h1,h2[tabindex="-1"]');
    if (hd && hd.focus) hd.focus({ preventScroll: true });
  }, [screen]);

  if (screen === 'play') {
    return <Game key={run} startAt={startAt} sound={sound} setSound={setSound} onExit={() => go('title')} onFinish={() => go('final')} onBonus={() => go('bonus')}
      onCollected={(id) => setCollected((c) => (c.includes(id) ? c : [...c, id]))} />;
  }
  if (screen === 'bonus') {
    return <Bonus key={run} sound={sound} setSound={setSound} onExit={() => go('title')} onFinish={() => { setCleared(true); go('menu'); }}
      onCollected={(id) => setCollected((c) => (c.includes(id) ? c : [...c, id]))} />;
  }
  if (screen === 'menu') return <Menu go={go} />;
  if (screen === 'intro') return <Intro go={go} />;
  if (screen === 'adult') return <Adult go={go} />;
  if (screen === 'final') return <Final go={go} collected={collected} />;
  return <Title go={go} cleared={cleared} />;
}
