'use strict';
/* ちぢむ！ぴかり窯 試作版。漢字は「漢字《かな》」と書くと ふりがなになる。 */
const html = htm.bind(React.createElement);
const { useState, useEffect, useRef } = React;

function R(s) {
  const out = [], re = /([一-龠々]+)《([^》]+)》/g;
  let i = 0, m, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > i) out.push(s.slice(i, m.index));
    out.push(React.createElement('ruby', { key: k++ }, m[1], React.createElement('rt', null, m[2])));
    i = re.lastIndex;
  }
  out.push(s.slice(i));
  return out;
}
const Long = ({ t }) => html`<p class="jp"><budoux-ja>${R(t)}</budoux-ja></p>`;

/* ---------- ゲーム上の値（本物の数字ではない） ---------- */
const SHRINK = 0.8;          // 焼くと 8わりの大きさになる
const FIT = 10;              // この差までは「ぴったり」
const MIN_W = 100, MAX_W = 330, STEP = 8, BASE = 262, CX = 180;
const ZONE_LO = 55, ZONE_HI = 80;

const CUSTOMERS = [
  { id: 'sarabanji', name: 'サラバンジ', item: '茶《ちゃ》わん', kind: 'bowl', sizes: [200, 188, 212], fire: false, thin: false,
    order: 'ごはんの 茶《ちゃ》わんが ほしいな。みどりの 線《せん》の 大《おお》きさで おねがい！',
    thanks: 'ぴったり！ まい日《にち》 これで ごはんを 食《た》べるね。' },
  { id: 'kagi', name: 'カーギー', item: 'さら', kind: 'plate', sizes: [232, 220, 244], fire: true, thin: false,
    order: 'くだものを のせる さらを おねがい。こんどは 火《ひ》も 見《み》てね。',
    thanks: 'すてき！ 白《しろ》くて つやつやね。' },
  { id: 'ganjuu', name: 'ガンジュー', item: '光《ひかり》が すける 茶《ちゃ》わん', kind: 'bowl', sizes: [170, 182, 160], fire: true, thin: true,
    order: '光《ひかり》が すける 茶《ちゃ》わんを たのむ。あつさも 考《かんが》えてくれ。',
    thanks: 'おお、光《ひかり》が すける！ これは たからものだ。' },
];
const THICK_WORD = ['', 'とても うすい', 'うすい', 'ふつう', 'あつい', 'とても あつい'];

const CARDS = [
  { id: 'stone', ico: '🪨', t: '石《いし》から土《つち》', d: '磁器《じき》は、とうせき という 石《いし》を くだいて 作《つく》った 土《つち》から 作《つく》るよ。', how: '石《いし》を くだくと もらえる' },
  { id: 'shrink', ico: '📏', t: '焼《や》くと ちぢむ', d: '器《うつわ》は 焼《や》くと 小《ちい》さくなる。だから 大《おお》きめに 作《つく》るんだ。', how: '窯《かま》を あけると もらえる' },
  { id: 'light', ico: '✨', t: '光《ひかり》が すける', d: 'うすい 磁器《じき》は 光《ひかり》が すける。はじくと 高《たか》い 音《おと》が するよ。', how: '光《ひかり》に かざすと もらえる' },
  { id: 'diff', ico: '⚖️', t: '陶器《とうき》と磁器《じき》', d: '陶器《とうき》は ねんど（土《つち》）から。水《みず》を すいやすくて、光《ひかり》は 通《とお》さない。磁器《じき》は 石《いし》の こなから。水《みず》を すわず、うすい 所《ところ》は すける。', how: 'くらべっこで もらえる' },
  { id: 'gosu', ico: '🖌️', t: '青《あお》い 絵《え》の具《ぐ》', d: '白《しろ》い 磁器《じき》の 青《あお》い 絵《え》は「ごす」という 絵《え》の具《ぐ》。コバルトという ものを 多《おお》く ふくむ 石《いし》から できるよ。', how: '絵《え》を かくと もらえる' },
  { id: 'arita', ico: '⛏️', t: '有田《ありた》の 磁器《じき》', d: '1610年代《ねんだい》に、九州《きゅうしゅう》の 有田《ありた》で 磁器《じき》の 石《いし》が 見《み》つかって、日本《にほん》で はじめての 磁器《じき》が 作《つく》られたよ。ちょうせんから 来《き》た 職人《しょくにん》と 日本《にほん》の 職人《しょくにん》が 作《つく》ったんだ。', how: 'ほんとうの お話《はなし》で もらえる' },
  { id: 'tsuboya', ico: '🏺', t: '沖縄《おきなわ》の やちむん', d: '沖縄《おきなわ》では 焼《や》き物《もの》を「やちむん」と よぶよ。つぼややきは 陶器《とうき》。水《みず》や みそを 入《い》れる 大《おお》きな かめ（あらやち）や、ふだん使《づか》いの うわぐすりの 器《うつわ》（じょうやち）が あるんだ。', how: 'ほんとうの お話《はなし》で もらえる' },
  { id: 'sea', ico: '⛵', t: '海《うみ》を わたった磁器《じき》', d: 'りゅうきゅう王国《おうこく》の 時代《じだい》、ゆたかな 人《ひと》たちは 中国《ちゅうごく》の 磁器《じき》を 手《て》に入《い》れていた。首里城《しゅりじょう》の あとからも 見《み》つかっているよ。', how: 'ほんとうの お話《はなし》で もらえる' },
];

/* ---------- 音（Web Audio で自作） ---------- */
const Sound = {
  ctx: null, on: true,
  wake() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { /* 音がなくても遊べる */ }
  },
  tone(f, d, type = 'sine', vol = 0.15, to = null, delay = 0) {
    if (!this.on || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.02);
  },
  play(n) {
    this.wake();
    const T = (...a) => this.tone(...a);
    if (n === 'tap') T(520, .08, 'triangle', .12);
    if (n === 'stone') { T(180, .1, 'square', .12, 90); T(900, .05, 'triangle', .08); }
    if (n === 'size') T(330, .07, 'sine', .08);
    if (n === 'dip') T(500, .35, 'sine', .1, 160);
    if (n === 'wood') { T(150, .09, 'sawtooth', .12, 70); T(1200, .04, 'square', .03, null, .05); }
    if (n === 'open') T(120, .5, 'triangle', .15, 320);
    if (n === 'shrink') T(1100, 1.3, 'sine', .08, 420);
    if (n === 'ping') { T(2637, 1.8, 'sine', .14); T(5274, .9, 'sine', .04); T(3951, 1.1, 'sine', .03); }
    if (n === 'dull') T(420, .25, 'triangle', .12, 330);
    if (n === 'oops') { T(330, .18, 'sine', .14, 220); T(220, .3, 'sine', .12, 165, .18); }
    if (n === 'win') [523, 659, 784, 1047].forEach((f, i) => T(f, .22, 'triangle', .12, null, i * .11));
  },
};

/* ---------- BGM（自作。琉球音階 ド ミ ファ ソ シ を Web Audio で鳴らす。効果音とは別に切れる） ---------- */
const N = { C3: 130.81, F3: 174.61, G3: 196, C4: 261.63, E4: 329.63, F4: 349.23, G4: 392, B4: 493.88, C5: 523.25, E5: 659.25 };
const TUNE = ('C4 E4 F4 G4 E4 - G4 - ' + 'B4 C5 B4 G4 F4 - E4 - ' + 'F4 G4 B4 C5 E5 - C5 - ' + 'B4 G4 F4 E4 C4 - - - ').trim().split(' ');
const BASS = ['C3', 'G3', 'F3', 'C3'];
const BEAT = 0.3;
const Music = {
  on: true, timer: 0, step: 0, at: 0, bus: null,
  note(f, t, d, type, vol) {
    const c = Sound.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(this.bus); o.start(t); o.stop(t + d + 0.03);
  },
  tick() {
    const c = Sound.ctx;
    if (!c || c.state !== 'running') return;
    if (this.at < c.currentTime) this.at = c.currentTime + 0.05;
    while (this.at < c.currentTime + 0.6) {
      const i = this.step % TUNE.length, k = TUNE[i];
      if (k !== '-') this.note(N[k], this.at, BEAT * 1.8, 'triangle', 0.045);
      if (i % 8 === 0) this.note(N[BASS[i / 8]], this.at, BEAT * 7, 'sine', 0.05);
      this.step++; this.at += BEAT;
    }
  },
  sync() {
    const want = this.on && !!Sound.ctx && !document.hidden;
    if (want && !this.timer) {
      this.bus = Sound.ctx.createGain(); this.bus.connect(Sound.ctx.destination);
      this.at = 0; this.step = 0;
      this.timer = setInterval(() => this.tick(), 150);
    } else if (!want && this.timer) {
      clearInterval(this.timer); this.timer = 0;
      this.bus.disconnect(); this.bus = null;   // 予約ずみの音も すぐ止める
    }
  },
};
/* iPhoneは 指で さわった後でないと 音が出ないので、さいしょの タップで 始める */
['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (Music.on) Sound.wake(); Music.sync(); }, true));
document.addEventListener('visibilitychange', () => Music.sync());

/* ON/OFFの絵。OFFは 赤い ななめ線 */
const Icon = ({ note, on }) => html`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style=${{ display: 'inline-block', verticalAlign: 'middle' }}>
  ${note ? html`<path fill="currentColor" d="M9 4.5 20 2v13.6a3.4 3.2 0 1 1-2-2.9V6.4l-7 1.6v10a3.4 3.2 0 1 1-2-2.9Z"/>`
    : html`<path fill="currentColor" d="M3 9h4l6-5v16l-6-5H3Z"/><path d="M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>`}
  ${!on && html`<line x1="3" y1="3" x2="21" y2="21" stroke="#d92d20" strokeWidth="3" strokeLinecap="round"/>`}
</svg>`;

/* ---------- 3Dの こうぼう ---------- */
const Stage3D = import('./3d/stage.js');
Stage3D.catch(() => {});
function Stage({ state, on, apiRef, label, children }) {
  const cv = useRef(null), api = useRef(null), layer = useRef(null), st = useRef(state), h = useRef(on);
  const [status, setStatus] = useState('load');
  st.current = state; h.current = on;
  useEffect(() => {
    let gone = false;
    Stage3D.then(({ createStage }) => {
      if (gone) return;
      const call = {};
      ['width', 'widthEnd', 'stroke', 'tap'].forEach(k => { call[k] = (...a) => h.current?.[k]?.(...a); });
      call.labels = pos => layer.current?.querySelectorAll('[data-at]').forEach(el => {
        const p = pos[el.dataset.at];
        el.style.visibility = p ? 'visible' : 'hidden';
        if (p) el.style.transform = `translate(${p[0]}px, ${p[1]}px)`;
      });
      api.current = createStage(cv.current, call);
      if (apiRef) apiRef.current = api.current;
      api.current.update({ ...st.current });
      api.current.start();
      setStatus('ok');
    }).catch(() => { if (!gone) setStatus('fail'); });
    return () => { gone = true; api.current?.dispose(); api.current = null; };
  }, []);
  useEffect(() => { api.current?.update({ ...st.current }); });
  return html`<div class="stage3d" data-stage=${status}>
    <canvas ref=${cv} role="img" aria-label=${label || 'こうぼう'}></canvas>
    ${status !== 'ok' && html`<p class="wait">${status === 'load' ? R('こうぼうを じゅんび中《ちゅう》…') : R('この 端末《たんまつ》では 絵《え》が 出《だ》せませんでした')}</p>`}
    <div class="layer" ref=${layer}>${children}</div>
  </div>`;
}

const HomeIcon = () => html`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" style=${{ display: 'inline-block', verticalAlign: 'middle', fill: 'currentColor' }}><path d="M12 3.2 3 10.5v10.3h6v-6h6v6h6V10.5L12 3.2Z"/></svg>`;

/* ---------- タイトルなど ---------- */
function Title({ go, stars, resume, bgm, toggleBgm }) {
  return html`<main class="app title">
    <p>アルパカすく〜るラボ</p>
    <h1 class="pop">ちぢむ！<br/>ぴかり${R('窯《がま》')}</h1>
    <div class="art3d"><${Stage} state=${{ mode: 'title' }} label="火が 入った 窯と ハーリーと シズおばぁ"/></div>
    <div class="col">
      <button class="btn main wide" onClick=${() => go('start')}>▶ はじめる</button>
      ${resume && html`<button class="btn blue wide" onClick=${() => go('resume')}>つづきから</button>`}
      <button class="btn blue wide" onClick=${() => go('compare')}>⚖️ ${R('陶器《とうき》と 磁器《じき》 くらべっこ')}</button>
      <div class="row">
        <button class="btn" onClick=${() => go('adult')}>👪 ${R('おとなの方《かた》へ')}</button>
        <button class="btn" onClick=${() => go('zukan')}>📖 ずかん ${stars > 0 ? '★'.repeat(stars) : ''}</button>
      </div>
      <div class="row">
        <button class="btn" onClick=${toggleBgm} aria-pressed=${bgm}><${Icon} note=${true} on=${bgm}/> BGM ${bgm ? 'ON' : 'OFF'}</button>
        <a class="btn" href="https://lab.alpaca-school.okinawa/" target="_blank" rel="noopener noreferrer"><span>← 🔬 ラボ</span></a>
      </div>
    </div>
  </main>`;
}

const Page = ({ children, nav, grid }) => {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = 0; });
  return html`<main class="app"><div class="scroll" ref=${ref}>${children}</div><nav class=${'nav' + (grid ? ' grid' : '')}>${nav}</nav></main>`;
};

function Intro({ go }) {
  return html`<${Page} nav=${html`<button class="btn" onClick=${() => go('title')}>◀ もどる</button><button class="btn main" onClick=${() => go('play')}>はじめる ▶</button>`}>
    <section class="card">
      <h2>📖 このゲームの お${R('話《はなし》')}</h2>
      <${Long} t=${'夜《よる》の こうぼうで、ハーリーが 小《ちい》さな 窯《かま》を ひらいたよ。お客《きゃく》さんが 器《うつわ》を たのみに くる！'}/>
      <ol class="jp">
        <li>${R('石《いし》を くだいて 土《つち》にする')}</li>
        <li>${R('器《うつわ》の 形《かたち》を 作《つく》る')}</li>
        <li>${R('窯《かま》で 焼《や》いて、わたす')}</li>
      </ol>
      <${Long} t=${'まちがえても だいじょうぶ。何回《なんかい》でも 作《つく》れるよ。'}/>
      <${Long} t=${'⚠️ 本物《ほんもの》の 窯《かま》は とても 熱《あつ》い。火《ひ》あそびや 石《いし》わりを まねしないでね。'}/>
    </section>
  </${Page}>`;
}

function Adult({ go }) {
  return html`<${Page} nav=${html`<button class="btn main" onClick=${() => go('title')}>◀ もどる</button>`}>
    <section class="card">
      <h2>👪 ${R('おとなの方《かた》へ')}</h2>
      <h3>もとにした${R('内容《ないよう》')}</h3>
      <${Long} t=${'磁器《じき》の 作《つく》り方《かた》の 公的《こうてき》な 資料《しりょう》です。こうぼう、お客《きゃく》さん、ちぢむ量《りょう》、火《ひ》の そうさは 作《つく》りばなしと ゲームの くふうです。'}/>
      <${Long} t=${'陶器《とうき》と磁器《じき》の 温度《おんど》や 光《ひかり》・音《おと》・水《みず》の ちがいは、おおまかな 目《め》やすです。器《うつわ》に よって ちがうことも あります。'}/>
      <h3>${R('学《まな》べること')}</h3>
      <${Long} t=${'図工《ずこう》（形《かたち》を作《つく》る）、理科《りか》（熱《ねつ》で物《もの》が かわる、陶器《とうき》と磁器《じき》の 光《ひかり》・音《おと》・水《みず》の ちがい）、社会《しゃかい》（有田《ありた》と 沖縄《おきなわ》の 焼《や》き物《もの》、海《うみ》の 行《い》き来《き》）の 入口《いりぐち》。'}/>
      <h3>${R('声《こえ》かけの例《れい》')}</h3>
      <ul class="jp">
        <li>${R('「どうして 大《おお》きめに 作《つく》ったの？」')}</li>
        <li>${R('「家《いえ》の 茶《ちゃ》わんは 光《ひかり》が すけるかな？」（大人《おとな》と いっしょに、落《お》とさないように）')}</li>
      </ul>
      <p class="jp">${R('これは 試作《しさく》版《ばん》です。個人《こじん》の 情報《じょうほう》は あつめません。')}</p>
    </section>
  </${Page}>`;
}

function Zukan({ go, cards, back }) {
  const [open, setOpen] = useState(null);
  const c = CARDS.find(x => x.id === open), has = c && cards.includes(c.id);
  return html`<${Page} nav=${c
      ? html`<button class="btn main" onClick=${() => setOpen(null)}>◀ ずかんに もどる</button>`
      : html`<button class="btn main" onClick=${() => go(back)}>◀ もどる</button>`}>
    ${c ? html`<section class="card pop" key=${c.id} style=${{ textAlign: 'center' }}>
        <div class="bigico">${has ? c.ico : '❔'}</div>
        <h2>${has ? R(c.t) : '？？？'}</h2>
        <${Long} t=${has ? c.d : c.how}/>
      </section>`
    : html`<section class="card"><h2>📖 ずかん ${cards.length}/${CARDS.length}</h2>
      <p class="jp">${R('カードを おすと お話《はなし》が 読《よ》めるよ。')}</p>
      <div class="cards">${CARDS.map(c => html`<button key=${c.id} data-card=${c.id} class=${'zcard' + (cards.includes(c.id) ? '' : ' locked')} onClick=${() => setOpen(c.id)}><span class="ico">${cards.includes(c.id) ? c.ico : '❔'}</span><br/>${cards.includes(c.id) ? R(c.t) : '？？？'}</button>`)}</div>
    </section>`}
  </${Page}>`;
}

/* 陶器と磁器の ちがいの 表 */
const DIFF = [['もと', 'ねんど（土《つち》）', '石《いし》の こな'], ['焼《や》く 温度《おんど》', '約《やく》800〜1250度《ど》', '約《やく》1300度《ど》'],
  ['光《ひかり》', 'すけない', 'すける'], ['音《おと》', 'コン', 'もっと 高《たか》い キーン'], ['水《みず》', 'すいやすい', 'すわない']];
const Diff = ({ at }) => html`<table class="diff"><thead><tr><th></th><th>${R('陶器《とうき》')}${at ? '＝' + at.pottery : ''}</th><th>${R('磁器《じき》')}${at ? '＝' + at.porcelain : ''}</th></tr></thead>
  <tbody>${DIFF.map(([k, a, b]) => html`<tr key=${k}><th>${R(k)}</th><td>${R(a)}</td><td>${R(b)}</td></tr>`)}</tbody></table>`;

function Story({ go, page }) {
  return page === 1 ? html`<${Page} key="s1" nav=${html`<button class="btn main" onClick=${() => go('story2')}>つぎへ ▶</button>`}>
    <section class="card">
      <h2>ほんとうの お${R('話《はなし》')} 1/2</h2>
      <h3>🪨 ${R('石《いし》から 器《うつわ》')}</h3>
      <${Long} t=${'磁器《じき》は、とうせきという 白《しろ》っぽい 石《いし》を くだいた 土《つち》から 作《つく》るよ。'}/>
      <h3>🔥 ${R('作《つく》る じゅんばんの 例《れい》')}</h3>
      <${Long} t=${'形《かたち》を 作《つく》る → かわかして すやき（800〜950度《ど》ぐらい） → 絵《え》 → うわぐすり → 本《ほん》やき（約《やく》1300度《ど》）'}/>
      <h3>📏 ${R('焼《や》くと ちぢむ')}</h3>
      <${Long} t=${'だから 作《つく》る人《ひと》は、ちぢむ分《ぶん》を 考《かんが》えて 大《おお》きめに 作《つく》るんだ。'}/>
      <h3>✨ ${R('光《ひかり》と 音《おと》')}</h3>
      <${Diff}/>
    </section>
  </${Page}>` : html`<${Page} key="s2" nav=${html`<button class="btn" onClick=${() => go('story')}>◀ もどる</button><button class="btn main" onClick=${() => go('end')}>おわりへ ▶</button>`}>
    <section class="card">
      <h2>ほんとうの お${R('話《はなし》')} 2/2</h2>
      <h3>⛵ ${R('沖縄《おきなわ》と 磁器《じき》')}</h3>
      <${Long} t=${'沖縄《おきなわ》では 焼《や》き物《もの》を「やちむん」と よぶよ。つぼややきは 陶器《とうき》なんだ。'}/>
      <${Long} t=${'りゅうきゅう王国《おうこく》の 時代《じだい》、ゆたかな 人《ひと》たちは 海《うみ》の むこうの 中国《ちゅうごく》の 磁器《じき》を 手《て》に入《い》れていたんだ。'}/>
      <${Long} t=${'首里城《しゅりじょう》の あとからも、青《あお》い 絵《え》の 中国《ちゅうごく》の 磁器《じき》が 見《み》つかっているよ。'}/>
    </section>
  </${Page}>`;
}

function End({ go, stars, firsts }) {
  return html`<${Page} grid=${true} nav=${html`
      <button class="btn main" onClick=${() => go('again')}>もういちど</button>
      <button class="btn" onClick=${() => go('title')} aria-label="タイトルに もどる"><${HomeIcon}/> ホーム</button>
      <button class="btn" onClick=${() => go('source')}>📚 ${R('出典《しゅってん》')}</button>
      <a class="btn" href="https://lab.alpaca-school.okinawa/" target="_blank" rel="noopener noreferrer"><span>← 🔬 ラボいちらん</span></a>`}>
    <section class="card pop" style=${{ textAlign: 'center' }}>
      <h2>🎉 ${R('注文《ちゅうもん》 ぜんぶ できた！')}</h2>
      <p style=${{ fontSize: '2.2rem', color: '#e0a100' }}>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
      ${firsts > 0 && html`<p class="jp">✨ ${R('1回《かい》で ぴったり：')}${firsts}こ</p>`}
      <${Long} t=${'もういちど 遊《あそ》ぶと、注文《ちゅうもん》の 大《おお》きさが かわるよ。ぜんぶ 1回《かい》で 作《つく》れるかな？'}/>
      <${Long} t=${'⚠️ 本物《ほんもの》の 窯《かま》は 熱《あつ》い。われた 器《うつわ》は さわらず、大人《おとな》に 知《し》らせよう。'}/>
    </section>
  </${Page}>`;
}

const SOURCES = [
  ['長崎《ながさき》県《けん》窯業《ようぎょう》技術《ぎじゅつ》センター「焼《や》き物《もの》の きそ知識《ちしき》」', 'https://www.pref.nagasaki.jp/yogyo/yakimono/pdf/basic_tishiki.pdf'],
  ['長崎《ながさき》県《けん》窯業《ようぎょう》技術《ぎじゅつ》センター「磁器《じき》が できるまで」', 'https://www.pref.nagasaki.jp/yogyo/yakimono/pdf/03dekirumade.pdf'],
  ['かんこうちょうの 解説《かいせつ》データベース（つぼややき）', 'https://www.mlit.go.jp/tagengo-db/common/001554344.pdf'],
  ['かんこうちょうの 解説《かいせつ》データベース（有田焼《ありたやき》の れきし）', 'https://www.mlit.go.jp/tagengo-db/R2-01921.html'],
  ['かんこうちょうの 解説《かいせつ》データベース（青《あお》い 絵《え》の具《ぐ》 ごす）', 'https://www.mlit.go.jp/tagengo-db/common/001558883.pdf'],
  ['沖縄《おきなわ》県《けん》こども向《む》けページ「焼《や》き物《もの》」', 'https://www.pref.okinawa.jp/site/kodomo/land/bunka/koge.html'],
  ['沖縄《おきなわ》県《けん》「首里城《しゅりじょう》京《きょう》の内《うち》のあとから出《で》た 陶磁器《とうじき》」', 'https://www.pref.okinawa.jp/bunkakoryu/bunkageijutsu/1009673/1009695/1009698/1009715.html'],
];
function Source({ go }) {
  return html`<${Page} nav=${html`<button class="btn main" onClick=${() => go('end')}>◀ もどる</button>`}>
    <section class="card"><h2>📚 ${R('出典《しゅってん》・参考《さんこう》文献《ぶんけん》')}</h2>
      <ul class="jp">${SOURCES.map(([t, u]) => html`<li key=${u}><a href=${u} target="_blank" rel="noopener noreferrer">${R(t)}</a></li>`)}</ul>
    </section>
  </${Page}>`;
}

/* ---------- あそぶ画面 ---------- */
const FIRST_STEP = ci => (ci === 0 ? 'crush' : 'shape');

function Play({ ci, round, stars, sound, toggleSound, bgm, toggleBgm, onHome, onCard, onWin, onNext }) {
  const cust = CUSTOMERS[ci];
  const target = cust.sizes[round % 3];
  const [step, setStep] = useState(FIRST_STEP(ci));
  const [hits, setHits] = useState(0);
  const [w, setW] = useState(144);
  const [thick, setThick] = useState(cust.thin ? 4 : 3);
  const [strokes, setStrokes] = useState([]);
  const [fire, setFire] = useState({ heat: 0, time: 0, good: 0, hot: 0, lit: false, result: null, feeds: 0 });
  const [anim, setAnim] = useState(0);        // ちぢむ動き 0→1
  const [opened, setOpened] = useState(false);
  const [tries, setTries] = useState(0);
  const [guide, setGuide] = useState(false);
  const [hint, setHint] = useState(false);
  const [lit, setLit] = useState(false);
  const [rang, setRang] = useState(0);
  const [dipped, setDipped] = useState(false);
  const [mat, setMat] = useState(null);       // 1人目の 材料えらび
  const api = useRef(null);
  const timers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const raf = useRef(0);
  useEffect(() => () => { timers.current.forEach(clearTimeout); cancelAnimationFrame(raf.current); }, []);

  const post = Math.round(w * SHRINK);
  const size = Math.abs(post - target) <= FIT ? 'ok' : post < target ? 'small' : 'big';
  const thin = !cust.thin || thick === 2 ? 'ok' : thick === 1 ? 'thin' : thick === 3 ? 'half' : 'thick';
  const fr = fire.result;
  const win = size === 'ok' && thin === 'ok' && fr === 'ok';
  const look = fr || 'ok';

  /* 火。お客さん1人目は シズおばぁが 見てくれる */
  useEffect(() => {
    if (step !== 'fire' || !fire.lit || fire.result) return;
    const id = setInterval(() => setFire(f => {
      if (f.result) return f;
      if (!cust.fire) {
        const heat = Math.min(68, f.heat + 3.4), time = f.time + .1;
        return { ...f, heat, time, feeds: Math.min(6, 2 + Math.floor(time * 1.6)), result: time >= 3 ? 'ok' : null };
      }
      const heat = Math.max(0, f.heat - 1.1);
      const started = f.time > 0 || heat >= ZONE_LO;
      if (!started) return { ...f, heat };
      const time = f.time + .1;
      const hot = f.hot + (heat > ZONE_HI ? .1 : 0);
      const good = f.good + (heat >= ZONE_LO && heat <= ZONE_HI ? .1 : 0);
      const result = time >= 8 ? (hot >= 2 ? 'hot' : good >= 4.5 ? 'ok' : 'weak') : null;
      return { ...f, heat, time, hot, good, result };
    }), 100);
    return () => clearInterval(id);
  }, [step, fire.lit, fire.result]);

  const resize = d => { setW(v => Math.max(MIN_W, Math.min(MAX_W, v + d))); Sound.play('size'); };
  const picking = ci === 0 && mat !== 'stone' && hits === 0;
  const choose = m => { setMat(m); Sound.play(m === 'stone' ? 'stone' : 'dull'); };

  const hitStone = () => {
    if (hits >= 3 || picking) return;
    Sound.play('stone');
    const n = hits + 1; setHits(n);
    if (n === 3) onCard('stone');
  };

  const bisque = () => { setStep('bisquing'); Sound.play('open'); later(() => setStep('paint'), 1300); };
  const dip = () => { if (step !== 'glaze') return; setStep('dipping'); Sound.play('dip'); later(() => { setDipped(true); }, 600); later(() => setStep('fire'), 1400); };
  const feed = () => { Sound.play('wood'); setFire(f => ({ ...f, lit: true, feeds: f.feeds + 1, heat: Math.min(100, f.heat + (f.lit ? 11 : 30)) })); };

  const openLid = () => {
    setOpened(true); setStep('open'); Sound.play('open'); onCard('shrink');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setAnim(1); return; }
    later(() => {
      Sound.play('shrink');
      const t0 = performance.now();
      const run = now => {
        const k = Math.min(1, (now - t0) / 1300);
        setAnim(1 - Math.pow(1 - k, 3));
        if (k < 1) raf.current = requestAnimationFrame(run);
      };
      raf.current = requestAnimationFrame(run);
    }, 2000);
  };
  const check = () => {
    setHint(false);
    if (win) { setStep('deliver'); Sound.play('win'); }
    else { setStep('fail'); Sound.play('oops'); setTries(t => t + 1); if (size !== 'ok') setGuide(true); }
  };
  const retry = () => {
    Sound.play('tap');
    setStep('shape'); setFire({ heat: 0, time: 0, good: 0, hot: 0, lit: false, result: null, feeds: 0 });
    setAnim(0); setOpened(false); setDipped(false); setStrokes([]); setHint(false);
  };
  const ring = () => {
    Sound.play('ping'); setRang(n => n + 1);
    if (!rang) { onCard('light'); onWin(ci, tries === 0); }
  };

  const tapBowl = () => { if (lit) ring(); else { setLit(true); Sound.play('tap'); } };
  const shownW = w * (1 - (1 - SHRINK) * anim);

  /* 焼けたら ふたが しまる */
  useEffect(() => { if (step === 'fire' && fire.result) later(() => Sound.play('dull'), 700); }, [fire.result]);

  /* ---- ふきだし ---- */
  let who = cust.id, say = cust.order;
  if (step === 'crush') say = hits < 3 ? cust.order : 'いい土《つち》が できた！ 形《かたち》を 作《つく》ろう。';
  if (step === 'crush' && picking && mat === null) { who = 'shizu'; say = '注文《ちゅうもん》は 磁器《じき》だよ。どっちで 作《つく》るかねぇ？'; }
  if (step === 'crush' && mat === 'clay') { who = 'shizu'; say = 'それは ねんど。焼《や》くと 陶器《とうき》に なるよ。磁器《じき》は 白《しろ》い 石《いし》！'; }
  if (step === 'crush' && mat === 'stone' && hits < 3) { who = 'shizu'; say = 'そう！ とうせき という 石《いし》。3回《かい》 たたいてね。'; }
  if (step === 'shape' && tries > 0) { who = 'harly'; say = guide ? '白《しろ》い 点線《てんせん》は ちぢむ前《まえ》の めやすだぜ。もういちど！' : 'オレたちなら できる。もういちど！'; }
  if (step === 'bisquing') { who = 'harly'; say = 'かわかして、すやきだ！'; }
  if (step === 'paint') { who = 'harly'; say = '指《ゆび》で 青《あお》い 絵《え》を かけるぜ。かかなくても OK！'; }
  if (step === 'glaze' || step === 'dipping') { who = 'harly'; say = '器《うつわ》を うわぐすりに ひたすぜ。'; }
  if (step === 'fire') {
    if (!cust.fire) { who = 'shizu'; say = fr ? 'よく 焼《や》けたよ。ふたを あけてごらん。' : '磁器《じき》は 約《やく》1300度《ど》で 焼《や》くよ。はじめは おばぁが 見《み》るね。'; }
    else {
      who = 'harly';
      say = fr ? '焼《や》けたぜ！ ふたを あけよう。' : !fire.lit ? '磁器《じき》は 約《やく》1300度《ど》！ まきで だいだい色《いろ》を たもて！'
        : fire.heat < ZONE_LO ? 'まだ 弱《よわ》い。まきを くべろ！' : fire.heat <= ZONE_HI ? 'いい色《いろ》！ その ちょうしだぜ。' : 'あつすぎ！ ちょっと 待《ま》て！';
    }
  }
  if (step === 'open') { who = 'harly'; say = anim === 0 ? 'ふたを あけるぜ……そーっと！' : anim < 1 ? 'さあ、どうなる……？' : 'おおっ、ちぢんで 出《で》てきた！'; }
  if (step === 'deliver') say = rang ? cust.thanks : lit ? 'きれい！ こんどは 指《ゆび》で はじいてみて。' : '光《ひかり》に かざして みせて。';
  if (step === 'fail') say = fr === 'hot' ? 'あれれ、器《うつわ》が ぐにゃりと まがってる。' : size === 'small' ? 'あれ？ 思《おも》ったより 小《ちい》さいよ。' : size === 'big' ? 'わあ、ぶかぶか！ 大《おお》きすぎるよ。' : fr === 'weak' ? '光《ひかり》が すけないね。' : thin === 'thin' ? 'うすすぎて、ふちが ゆがんだよ。' : 'おしい！ 光《ひかり》が もうひとつ。';
  if (hint) {
    who = 'shizu';
    if (step === 'shape') say = cust.thin && size === 'ok' ? '光《ひかり》が すけるのは うすい器《うつわ》。でも うすすぎると ゆがむよ。' : ci === 0 && tries === 0 ? '焼《や》くと 器《うつわ》は どうなるかねぇ？ まず 作《つく》って ごらん。' : '焼《や》くと ちぢむよ。みどりの線《せん》より 大《おお》きく 作《つく》るんだよ。';
    else if (step === 'fire') say = '火《ひ》は だいだい色《いろ》が ちょうどいい。ゆっくり まきを くべてね。';
    else if (step === 'crush') say = picking ? '磁器《じき》は 石《いし》から、陶器《とうき》は ねんどから 作《つく》るよ。' : '白《しろ》い 石《いし》を 3回《かい》 たたいてごらん。';
    else say = '下《した》の ボタンを おすと すすめるよ。';
  }
  const names = { harly: 'ハーリー', shizu: 'シズおばぁ', [cust.id]: cust.name };

  /* ---- 絵（3D） ---- */
  const guideOn = guide && tries > 0;
  const done = step === 'open' ? anim >= 1 : true;
  const after = ['open', 'deliver', 'fail'].includes(step);
  const scene = {
    mode: step, kind: cust.kind, w: after ? shownW : w, thick, strokes,
    look: after ? look : step === 'paint' || (step === 'glaze' && !dipped) ? 'bisque' : step === 'glaze' || step === 'dipping' ? (dipped ? 'glaze' : 'bisque') : 'clay',
    warp: after && done && (fr === 'hot' || thin === 'thin'),
    target: step === 'shape' || after ? target : 0, before: guideOn ? target / SHRINK : 0,
    hits, picking, heat: fire.heat, lit: step === 'fire' ? fire.lit : lit,
    half: step === 'fail' && fr === 'ok' && thin === 'half',
    rang, happy: rang > 0, teacher: !cust.fire, cust: cust.id,
    feeds: fire.feeds, closed: step === 'fire' && !!fr,
  };
  const actions = {
    width: v => { if (step === 'shape') setW(Math.round(Math.max(MIN_W, Math.min(MAX_W, v)))); },
    widthEnd: () => Sound.play('size'),
    stroke: (p, start) => setStrokes(s => (start || !s.length ? [...s, [p, p]] : s.map((l, i) => (i === s.length - 1 ? [...l, p] : l)))),
    tap: what => {
      if (step === 'crush') { if (picking) choose(what === 'clay' ? 'clay' : 'stone'); else hitStone(); }
      else if (what === 'dip') dip();
      else if (step === 'deliver') tapBowl();
    },
  };
  const art = html`<${Stage} state=${scene} on=${actions} apiRef=${api} label=${step === 'fire' || step === 'bisquing' ? '窯《かま》' : 'こうぼうの 作業台'}>
    ${step === 'shape' && html`<span data-at="left" class="handle">◀</span><span data-at="right" class="handle">▶</span>`}
    ${(step === 'shape' || step === 'open' || step === 'fail') && html`<span data-at="order" class="tag">ちゅうもん</span>`}
    ${step === 'crush' && !picking && hits < 3 && html`<span class="count">👆 ${3 - hits}</span>`}
    ${step === 'crush' && picking && html`<span data-at="sL" class="pick">${R('白《しろ》い 石《いし》')}</span><span data-at="sR" class="pick">${R('茶色《ちゃいろ》い 土《つち》')}</span>`}
    ${rang > 0 && step === 'deliver' && html`<span key=${rang} class="word pop">キーン♪</span>`}
  </${Stage}>`;

  /* ---- 下のボタン ---- */
  let panel;
  if (step === 'crush') panel = picking
    ? html`<div class="row">
        <button class="btn main" data-mat="stone" onClick=${() => choose('stone')}>${R('白《しろ》い 石《いし》')}</button>
        <button class="btn blue" data-mat="clay" onClick=${() => choose('clay')}>${R('茶色《ちゃいろ》い 土《つち》')}</button>
      </div>`
    : hits < 3
    ? html`<button class="btn main wide" onClick=${hitStone}>🔨 ${R('石《いし》を たたく')}</button>`
    : html`<button class="btn main wide" onClick=${() => { setStep('shape'); Sound.play('tap'); }}>${R('形《かたち》を 作《つく》る ▶')}</button>`;
  if (step === 'shape') panel = html`
    <div class="row">
      <button class="btn blue" onClick=${() => resize(-STEP)}>➖ ${R('小《ちい》さく')}</button>
      <button class="btn blue" onClick=${() => resize(STEP)}>➕ ${R('大《おお》きく')}</button>
    </div>
    ${cust.thin && html`<div class="row" style=${{ alignItems: 'center' }}>
      <button class="btn" disabled=${thick <= 1} onClick=${() => { setThick(t => t - 1); Sound.play('size'); }}>うすく</button>
      <p class="note" data-thick=${thick}>あつさ<br/>${THICK_WORD[thick]}</p>
      <button class="btn" disabled=${thick >= 5} onClick=${() => { setThick(t => t + 1); Sound.play('size'); }}>あつく</button>
    </div>`}
    <button class="btn main wide" onClick=${() => { setStep('bisque'); setHint(false); Sound.play('tap'); }}>これで きめた！</button>`;
  if (step === 'bisque' || step === 'bisquing') panel = html`<button class="btn main wide" disabled=${step === 'bisquing'} onClick=${bisque}>🔥 かわかして すやきする</button>`;
  if (step === 'bisque') { who = 'harly'; say = 'まずは かわかして、すやきだぜ。'; }
  if (step === 'paint') panel = html`<div class="row">
    <button class="btn" disabled=${!strokes.length} onClick=${() => setStrokes(s => s.slice(0, -1))}>↩ けす</button>
    <button class="btn blue" data-fish onClick=${() => { const f = api.current?.fish(); if (f) setStrokes(s => [...s, ...f]); Sound.play('tap'); }}>🐟 さかな</button>
    <button class="btn main" onClick=${() => { if (strokes.length) onCard('gosu'); setStep('glaze'); Sound.play('tap'); }}>できた ▶</button></div>`;
  if (step === 'glaze' || step === 'dipping') panel = html`<button class="btn main wide" disabled=${step === 'dipping'} onClick=${dip}>🫗 ひたす</button>`;
  if (step === 'fire') panel = fr
    ? html`<button class="btn main wide" onClick=${openLid}>${R('窯《かま》の ふたを あける')}</button>`
    : cust.fire ? html`
      <div class="meter" role="meter" aria-label="火の つよさ" aria-valuenow=${Math.round(fire.heat)} data-heat=${Math.round(fire.heat)}>
        <span class="zone" style=${{ left: ZONE_LO + '%', width: (ZONE_HI - ZONE_LO) + '%' }}></span><span class="needle" style=${{ left: fire.heat + '%' }}></span>
      </div>
      <div class="progress" aria-label="焼けぐあい"><i style=${{ width: Math.min(100, fire.time / 8 * 100) + '%' }}></i></div>
      <button class="btn fire wide" onClick=${feed}>🪵 まきを くべる</button>`
    : html`<div class="progress"><i style=${{ width: Math.min(100, fire.time / 3 * 100) + '%' }}></i></div>
      <button class="btn fire wide" disabled=${fire.lit} onClick=${() => { Sound.play('wood'); setFire(f => ({ ...f, lit: true, feeds: 2 })); }}>🔥 ${R('火《ひ》を つける')}</button>`;
  if (step === 'open') panel = html`<button class="btn main wide" disabled=${anim < 1} onClick=${check}>たしかめる ▶</button>`;
  if (step === 'deliver') panel = rang
    ? html`<button class="btn main wide" onClick=${onNext}>${R(ci < 2 ? 'つぎの お客《きゃく》さん ▶' : 'ほんとうの お話《はなし》へ ▶')}</button>`
    : !lit
      ? html`<button class="btn main wide" onClick=${tapBowl}>☀️ ${R('光《ひかり》に かざす')}</button>`
      : html`<button class="btn main wide" onClick=${tapBowl}>👆 はじく</button>`;
  if (step === 'fail') {
    const bad = [];
    if (size !== 'ok') bad.push('📏 大《おお》きさ：' + (size === 'small' ? '小《ちい》さい' : '大《おお》きい'));
    if (fr !== 'ok') bad.push('🔥 火《ひ》：' + (fr === 'hot' ? '強《つよ》すぎた' : '弱《よわ》かった'));
    if (thin !== 'ok') bad.push('✨ あつさ：' + (thin === 'thin' ? 'うすすぎた' : 'まだ あつい'));
    panel = html`<ul class="result-list">${bad.map(b => html`<li key=${b}>${R(b)}</li>`)}</ul>
      <button class="btn main wide" onClick=${retry}>${R('もういちど 作《つく》る')}</button>`;
  }

  const canHint = ['crush', 'shape', 'fire'].includes(step) && !fr;
  return html`<main class="app play" data-step=${step} data-w=${w} data-target=${target} data-ci=${ci}>
    <header class="hud">
      <button aria-label="タイトルに もどる" onClick=${onHome}><${HomeIcon}/></button>
      <div class="mid"><span class="nw">${R('お客《きゃく》さん')}</span> <span class="nw">${ci + 1}/3</span> <span class="stars nw">${stars.map(s => (s ? '★' : '☆')).join('')}</span></div>
      <button class=${canHint && tries > 0 && !hint && step === 'shape' ? 'glow' : ''} disabled=${!canHint} onClick=${() => { setHint(h => !h); Sound.play('tap'); }}>💡ヒント</button>
      <button data-bgm aria-label=${bgm ? 'BGMを けす' : 'BGMを だす'} aria-pressed=${bgm} onClick=${toggleBgm}><${Icon} note=${true} on=${bgm}/></button>
      <button aria-label=${sound ? '効果音を けす' : '効果音を だす'} aria-pressed=${sound} onClick=${toggleSound}><${Icon} on=${sound}/></button>
    </header>
    <div class="bubble" aria-live="polite">
      <img src=${'chars/' + who + '.svg'} alt=${names[who]}/>
      <p class="jp">${R(say)}</p>
    </div>
    <div class=${'stage' + (step === 'shape' || step === 'paint' ? ' touch' : '')}>${art}</div>
    <div class="panel">${panel}</div>
  </main>`;
}

/* ---------- くらべっこ じっけん（陶器と磁器） ---------- */
const TESTS = [
  { id: 'light', ico: '☀️', name: '光《ひかり》', ask: 'うしろから 光《ひかり》を あてたよ。光《ひかり》が すけたのは どっち？', word: ['すけた！', 'すけない'] },
  { id: 'sound', ico: '👆', name: '音《おと》', ask: 'じゅんばんに はじくよ。よく 聞《き》いて。高《たか》く ひびくのは どっち？', word: ['キーン♪', 'コン'] },
  { id: 'water', ico: '💧', name: '水《みず》', ask: 'うわぐすりの ない そこに 水《みず》を たらすよ。どうなるかな？', word: ['水《みず》の 玉《たま》', 'しみた'] },
];
function Compare({ sound, toggleSound, bgm, toggleBgm, onHome, onCard, onDone, inGame }) {
  const [kinds] = useState(() => (Math.random() < .5 ? ['porcelain', 'pottery'] : ['pottery', 'porcelain']));
  const [test, setTest] = useState(null);
  const [testN, setTestN] = useState(0);
  const [seen, setSeen] = useState({});
  const [show, setShow] = useState(false);
  const [answer, setAnswer] = useState(null);
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const run = id => {
    clear(); setShow(false); setTest(id); setTestN(n => n + 1);
    if (id === 'sound') kinds.forEach((k, i) => later(() => Sound.play(k === 'porcelain' ? 'ping' : 'dull'), i * 900));
    else if (id === 'water') later(() => Sound.play('dip'), 450);
    else Sound.play('tap');
    later(() => { setShow(true); setSeen(s => ({ ...s, [id]: true })); }, id === 'light' ? 500 : id === 'sound' ? 1300 : 1900);
  };
  const all = TESTS.every(t => seen[t.id]);
  const right = answer !== null && kinds[answer] === 'porcelain';
  const guess = i => {
    setAnswer(i);
    if (kinds[i] === 'porcelain') { Sound.play('win'); onCard('diff'); setTest('light'); setTestN(n => n + 1); setShow(true); }
    else Sound.play('oops');
  };
  const cur = TESTS.find(t => t.id === test);
  const porcelainAt = 'あい'[kinds.indexOf('porcelain')];
  const say = right ? 'せいかい！ 磁器《じき》は「' + porcelainAt + '」。どっちも 大切《たいせつ》な やちむんの なかまだよ。'
    : answer !== null ? 'おしい！ もう一回《いっかい》 しらべて、光《ひかり》が すけた方《ほう》を 思《おも》い出《だ》してね。'
    : cur ? cur.ask
    : 'にた 器《うつわ》が 2つ。片方《かたほう》は 陶器《とうき》、片方《かたほう》は 磁器《じき》。しらべて 当《あ》ててね。';
  return html`<main class="app play" data-compare data-porcelain=${kinds.indexOf('porcelain')}>
    <header class="hud">
      <button aria-label="タイトルに もどる" onClick=${onHome}><${HomeIcon}/></button>
      <div class="mid"><span class="nw">くらべっこ</span> <span class="nw">じっけん</span></div>
      <button data-bgm aria-label=${bgm ? 'BGMを けす' : 'BGMを だす'} aria-pressed=${bgm} onClick=${toggleBgm}><${Icon} note=${true} on=${bgm}/></button>
      <button aria-label=${sound ? '効果音を けす' : '効果音を だす'} aria-pressed=${sound} onClick=${toggleSound}><${Icon} on=${sound}/></button>
    </header>
    <div class="bubble" aria-live="polite"><img src="chars/shizu.svg" alt="シズおばぁ"/><p class="jp">${R(say)}</p></div>
    <div class="stage">
      <${Stage} state=${{ mode: 'compare', kinds, test, testN, flip: test === 'water' }} label="2つの 器"/>
    </div>
    ${!right && html`<div class="names">${[0, 1].map(i => html`<p key=${i} class="name"><span>${'あい'[i]}</span><em class=${show && cur ? 'pop' : 'empty'}>${show && cur ? R(cur.word[kinds[i] === 'porcelain' ? 0 : 1]) : '？'}</em></p>`)}</div>`}
    <div class="panel">
      ${right ? html`<div class="result"><${Diff} at=${{ porcelain: porcelainAt, pottery: 'あい'[kinds.indexOf('pottery')] }}/></div>
          <button class="btn main wide" onClick=${onDone}>${R(inGame ? 'つぎの お客《きゃく》さん ▶' : 'タイトルに もどる')}</button>`
        : html`<div class="row tests">${TESTS.map(t => html`<button key=${t.id} class="btn blue" data-test=${t.id} onClick=${() => { setAnswer(null); run(t.id); }}>${t.ico} ${R(t.name)}${seen[t.id] ? html`<i class="seen" aria-label="しらべた">✓</i>` : ''}</button>`)}</div>
          ${all ? html`<p class="note">${R('磁器《じき》は どっち？')}</p>
              <div class="row"><button class="btn main" data-guess="0" onClick=${() => guess(0)}>あ</button><button class="btn main" data-guess="1" onClick=${() => guess(1)}>い</button></div>`
            : html`<p class="note">${R('3つ ぜんぶ しらべると 答《こた》えられるよ')}</p>`}`}
    </div>
  </main>`;
}

/* ---------- 全体 ---------- */
const load = () => { try { return JSON.parse(localStorage.getItem('pikari-gama-v1')) || {}; } catch (e) { return {}; } };
const save = d => { try { localStorage.setItem('pikari-gama-v1', JSON.stringify(d)); } catch (e) { /* 保存できなくても遊べる */ } };

function App({ start }) {
  const saved = useRef(load()).current;
  const [screen, setScreen] = useState(start.screen || 'title');
  const [ci, setCi] = useState(start.ci || 0);
  const [round, setRound] = useState(start.round ?? saved.round ?? 0);
  const [stars, setStars] = useState(start.stars || [false, false, false]);
  const [firsts, setFirsts] = useState(start.firsts || 0);
  const [cards, setCards] = useState(start.cards || saved.cards || []);
  const [sound, setSound] = useState(true);
  const [bgm, setBgm] = useState(() => { Music.on = saved.bgm !== false; return Music.on; });
  const [run, setRun] = useState(0);
  const nStars = stars.filter(Boolean).length;

  useEffect(() => { save({ cards, round, bgm }); }, [cards, round, bgm]);
  useEffect(() => { window.claude?.hot?.snapshot?.(() => ({ screen, ci, round, stars, firsts, cards })); });

  const card = id => setCards(c => (c.includes(id) ? c : [...c, id]));
  const fresh = () => { setCi(0); setStars([false, false, false]); setFirsts(0); setRun(n => n + 1); };
  const [cmpRun, setCmpRun] = useState(0);
  const inGame = useRef(false);
  const go = to => {
    Sound.wake();
    if (to !== 'resume') Sound.play('tap');
    if (to === 'start') { fresh(); setScreen('intro'); }
    else if (to === 'again') { setRound(r => r + 1); fresh(); setScreen('play'); }
    else if (to === 'resume') setScreen('play');
    else {
      if (to === 'story') { card('arita'); }
      if (to === 'story2') { card('tsuboya'); card('sea'); }
      if (to === 'compare') { inGame.current = false; setCmpRun(n => n + 1); }
      setScreen(to);
    }
  };
  const resume = (ci > 0 || stars[0]) && !stars[2];
  const toggleSound = () => { Sound.on = !sound; setSound(!sound); Sound.play('tap'); };

  const toggleBgm = () => { Music.on = !bgm; setBgm(!bgm); Sound.wake(); Music.sync(); };

  if (screen === 'intro') return html`<${Intro} go=${go}/>`;
  if (screen === 'adult') return html`<${Adult} go=${go}/>`;
  if (screen === 'zukan') return html`<${Zukan} go=${go} cards=${cards} back="title"/>`;
  if (screen === 'story' || screen === 'story2') return html`<${Story} go=${go} page=${screen === 'story' ? 1 : 2}/>`;
  if (screen === 'end') return html`<${End} go=${go} stars=${nStars} firsts=${firsts}/>`;
  if (screen === 'source') return html`<${Source} go=${go}/>`;
  if (screen === 'compare') return html`<${Compare} key=${cmpRun} sound=${sound} toggleSound=${toggleSound} bgm=${bgm} toggleBgm=${toggleBgm}
      inGame=${inGame.current} onHome=${() => go('title')} onCard=${card}
      onDone=${() => { Sound.play('tap'); if (inGame.current) setScreen('play'); else setScreen('title'); }}/>`;
  if (screen === 'play') return html`<${Play} key=${run + '-' + ci} ci=${ci} round=${round} stars=${stars} sound=${sound} toggleSound=${toggleSound} bgm=${bgm} toggleBgm=${toggleBgm}
      onHome=${() => go('title')} onCard=${card}
      onWin=${(i, first) => { setStars(s => s.map((v, j) => v || j === i)); if (first) setFirsts(n => n + 1); }}
      onNext=${() => {
        if (ci === 0) { setCi(1); inGame.current = true; setCmpRun(n => n + 1); setScreen('compare'); Sound.play('tap'); }
        else if (ci < 2) { setCi(ci + 1); Sound.play('tap'); }
        else go('story');
      }}/>`;
  return html`<${Title} go=${go} stars=${nStars} resume=${resume} bgm=${bgm} toggleBgm=${toggleBgm}/>`;
}

/* 見えている高さに合わせる（ピンチズーム中は変えない） */
function syncHeight() {
  const vv = window.visualViewport;
  if (vv && Math.abs(vv.scale - 1) > 0.08) return;
  const h = Math.min(vv ? vv.height : Infinity, window.innerHeight, document.documentElement.clientHeight || Infinity);
  document.documentElement.style.setProperty('--vh', Math.round(h) + 'px');
}
syncHeight();
window.visualViewport?.addEventListener('resize', syncHeight);
window.addEventListener('resize', syncHeight);

const boot = data => ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} start=${data || {}}/>`);
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
