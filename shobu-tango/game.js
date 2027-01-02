"use strict";

// 文章の決まり：ルビを付ける漢字の前には「|」か空白か記号を置く。
// 「|」は見えない区切り（U+200B）に置きかえる。置かないと前のかなもルビの親文字になる。
const T = (s) => s.replace(/\|/g, "\u200b");

// 吹き出し（starter-kit 第15節）。一度に1つ。続きはタップで送る
const INTRO = [
  { art: "bath", lines: ["5|月《がつ》の おふろに、|長《なが》い |葉《は》っぱが ういていたら、どうする？"] },
  { art: "bath", lines: [{ home: true, text: "しょうぶ|湯《ゆ》だよ。" }, "|君《きみ》は |聞《き》いたよ。「どうして しょうぶを |入《い》れるの？」"] },
  { art: "bath", lines: ["ひみつを さがして、★を |集《あつ》めよう！\n1 もやもやを |追《お》いはらう\n2 |音《おと》の |札《ふだ》を そろえる\n3 ひみつを つなげる\n4 ちまきを |作《つく》る", "|間《ま》ちがえても だいじょうぶ。|何回《なんかい》でも |試《ため》せるよ。"] }
];

/* おじーの 立ち姿（自作の絵） */
const HOME_FIG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 100"><path d="M12 100 Q12 60 40 60 Q68 60 68 100Z" fill="#1f6f55"/><path d="M33 61 L40 76 L47 61Z" fill="#fff"/><circle cx="40" cy="36" r="24" fill="#efc6a0"/><path d="M16 38 Q12 22 22 20 Q20 30 22 42Z M64 38 Q68 22 58 20 Q60 30 58 42Z" fill="#e8e8e8"/><path d="M27 31 q6 -5 12 0 M41 31 q6 -5 12 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M28 38 q4 -4 8 0 M44 38 q4 -4 8 0" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M26 49 Q33 43 40 47 Q47 43 54 49 Q47 53 40 50 Q33 53 26 49Z" fill="#fff"/><path d="M34 55 q6 5 12 0" stroke="#333" stroke-width="2" fill="none"/></svg>');

const STORY = [
  "<かおり> しょうぶの |葉《は》の |強《つよ》い |香《かお》りには、じゃきを はらう |力《ちから》が あると |信《しん》じられてきました。しょうぶの |葉《は》を おふろに |入《い》れる しょうぶ|湯《ゆ》は、|今《いま》も |行《おこな》われています。",
  "<音> しょうぶの |音《おと》は、|武《ぶ》を |大切《たいせつ》にする「|尚武《しょうぶ》」と |同《おな》じです。「|勝負《しょうぶ》」とも |同《おな》じ |音《おと》です。",
  "<せっく> 5|月《がつ》5|日《にち》の |端午《たんご》の |節句《せっく》は、|男《おとこ》の|子《こ》の |節句《せっく》として |広《ひろ》まりました。",
  "|今《いま》の 5|月《がつ》5|日《にち》は「こどもの|日《ひ》」。こどもの |幸《しあわ》せを |願《ねが》い、お|母《かあ》さんに |感謝《かんしゃ》する |日《ひ》です。",
  "<沖縄> |沖縄《おきなわ》では、|旧《きゅう》れきの 5|月《がつ》5|日《にち》（グングヮチグニチ）に、あまがしを しょうぶの |葉《は》の さじで |食《た》べる |習《なら》わしが |伝《つた》えられています。",
  "<ちまき> |端午《たんご》の |節句《せっく》には、ちまきも |食《た》べます。|米《こめ》の|粉《こな》などを、ササなどの |葉《は》で まいて むした ものです。じゃきを はらうと されています。",
  "<屈原> むかしの |中国《ちゅうごく》に、|屈原《くつげん》という |詩《し》を |作《つく》る |人《ひと》が いました。|川《かわ》で なくなった |屈原《くつげん》を |思《おも》って、|人《ひと》びとが |川《かわ》に ちまきを |入《い》れたのが、はじまりと いわれています。"
];
const HEADS = { "<かおり>": "🌿 |香《かお》り", "<音>": "🔔 |音《おと》", "<せっく>": "🎏 |節句《せっく》", "<沖縄>": "🌺 |沖縄《おきなわ》では", "<ちまき>": "🍃 ちまき", "<屈原>": "📜 |中国《ちゅうごく》の お|話《はなし》" };

const ADULT = [
  "「しょうぶ|湯《ゆ》には なぜ |葉《は》っぱを |入《い》れるの？」と |気《き》になる |小学生《しょうがくせい》に |向《む》けて |作《つく》りました。",
  "このゲームは、|端午《たんご》の |節句《せっく》で しょうぶが |使《つか》われる わけを |題材《だいざい》に しています。",
  "|学《まな》べること：|年中《ねんじゅう》の |行事《ぎょうじ》、|言葉《ことば》の |音《おと》の |重《かさ》なり（|国語《こくご》・|生活《せいかつ》の |学習《がくしゅう》の きっかけに）。",
  "|遊《あそ》んだ あとに「うちでは 5|月《がつ》に |何《なに》を する？」と |話《はな》してみてください。",
  "※ もやもやや |会話《かいわ》の |場面《ばめん》は |作《つく》り|話《ばなし》です。まよけは |昔《むかし》からの |考《かんが》え|方《かた》の しょうかいで、|効《き》き|目《め》を |約束《やくそく》する ものでは ありません。",
  "※ ちまきの お|話《はなし》には、|人《ひと》が なくなる |場面《ばめん》が |出《で》てきます。こわがる ときは、くわしく |話《はな》さなくて だいじょうぶです。",
  "※ おふろに |入《い》れる しょうぶは、おとなと いっしょに |用意《ようい》してください。"
];

// 実際に事実の確認に使った資料だけ
const SOURCES = [
  ["|世田谷《せたがや》|区《く》「|端午《たんご》の |節句《せっく》」", "https://www.city.setagaya.lg.jp/documents/3022/gosekku_tango.pdf"],
  ["|川口《かわぐち》|市《し》「|楚《そ》、|厄《やく》よけの|風習《ふうしゅう》」", "https://www.city.kawaguchi.lg.jp/material/files/group/185/010_4tangonohimitu.pdf"],
  ["|神戸新聞《こうべしんぶん》「こどもの|日《ひ》に ちまき・かしわもち」", "https://www.kobe-np.co.jp/rentoku/keyword/201805/sp/0011217818.shtml"],
  ["|日本人形協会《にほんにんぎょうきょうかい》「|端午《たんご》の |節句《せっく》」", "https://www.ningyo-kyokai.or.jp/sekku/tango"],
  ["|小学館《しょうがくかん》 HugKum（|勝負《しょうぶ》と |同《おな》じ |音《おと》）", "https://hugkum.sho.jp/483758"],
  ["ないかくふ「|国民《こくみん》の|祝日《しゅくじつ》」について", "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"],
  ["|沖縄《おきなわ》|観光《かんこう》コンベンションビューロー「|旧《きゅう》れきの |行事《ぎょうじ》」", "https://okinawastory.jp/contents/kurashi/calendar4_6"],
  ["|沖縄《おきなわ》の |行事食《ぎょうじしょく》「グングァチグニチ」", "https://www.okigakkyu-shokuiku.com/ccke6h9d1/06/%E3%82%B0%E3%83%B3%E3%82%B0%E3%82%A1%E3%83%81%E3%82%B0%E3%83%8B%E3%83%81"]
];

const CARDS = [
  { word: "|菖蒲《しょうぶ》", note: "|香《かお》りの |強《つよ》い |葉《は》っぱ" },
  { word: "|尚武《しょうぶ》", note: "|武《ぶ》を |大切《たいせつ》にする こと" },
  { word: "|勝負《しょうぶ》", note: "|勝《か》ち|負《ま》けを |決《き》める こと" }
];

const LEFT = [
  { id: "a", label: "|強《つよ》い |香《かお》り" },
  { id: "b", label: "「しょうぶ」という |音《おと》" },
  { id: "c", label: "|尚武《しょうぶ》と |同《おな》じ |音《おと》" }
];
const RIGHT = [
  { id: "c", label: "|男《おとこ》の|子《こ》の |節句《せっく》" },
  { id: "a", label: "じゃきを はらう と |考《かんが》えた" },
  { id: "b", label: "「|尚武《しょうぶ》」「|勝負《しょうぶ》」" }
];
const HINTS = {
  a: "|香《かお》りは、|何《なに》を |追《お》いはらうと |考《かんが》えられたかな？",
  b: "|同《おな》じ |音《おと》の |言葉《ことば》を さがそう。",
  c: "|武《ぶ》を |大切《たいせつ》にする |音《おと》は、どの |節句《せっく》に つながったかな？"
};

/* ---------- 絵 ---------- */
const leaf = (x, h, tilt) =>
  `<g transform="translate(${x} 0) rotate(${tilt} 0 170)"><path d="M0 170 C-13 ${170 - h * .5} -8 ${170 - h * .85} 2 ${170 - h} C10 ${170 - h * .7} 13 ${170 - h * .35} 0 170Z" fill="#2f8f57"/><path d="M0 168 L2 ${176 - h}" stroke="#a9d9a0" stroke-width="2" fill="none"/></g>`;
const leaves = (x = 150) =>
  `<g class="leaves">${leaf(x - 26, 112, -12)}${leaf(x - 6, 148, -3)}${leaf(x + 14, 130, 7)}${leaf(x + 32, 98, 18)}</g>`;
const tub = '<path d="M50 140 H250 L232 192 Q150 206 68 192Z" fill="#c98f5a"/><ellipse cx="150" cy="140" rx="100" ry="17" fill="#8fd3ea" stroke="#a46d3f" stroke-width="5"/>';
const kabuto = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M-6 -30 C-30 -38 -44 -56 -46 -76 C-30 -62 -14 -52 0 -36 C14 -52 30 -62 46 -76 C44 -56 30 -38 6 -30Z" fill="#e0a100"/><path d="M-42 8 Q-40 -34 0 -34 Q40 -34 42 8Z" fill="#34495e"/><path d="M-58 30 L-42 6 H42 L58 30 Q0 16 -58 30Z" fill="#b63d3d"/><circle cx="0" cy="-28" r="8" fill="#e0a100"/></g>`;
const svg = (body, label) => `<svg viewBox="0 0 300 210" role="img" aria-label="${label}">${body}</svg>`;

const ART = {
  title: svg(leaves() + tub, "しょうぶの葉がうかぶ おふろ"),
  bath: svg(leaves() + tub, "しょうぶの葉がうかぶ おふろ"),
  goal: svg(`<g transform="translate(-55 0)">${leaves()}${tub}</g>` + kabuto(245, 150), "しょうぶ湯と かぶと")
};

function moya(i, x, y) {
  return `<g class="moya" data-i="${i}"><g fill="#9d93b8" opacity=".9"><circle cx="${x}" cy="${y}" r="19"/><circle cx="${x - 17}" cy="${y + 6}" r="13"/><circle cx="${x + 17}" cy="${y + 6}" r="13"/></g><path d="M${x - 10} ${y - 4} l6 3 M${x + 10} ${y - 4} l-6 3 M${x - 6} ${y + 10} q6 -5 12 0" stroke="#3b3354" stroke-width="2.5" fill="none"/></g>`;
}

/* ---------- 音楽（外部素材なし。ゆったりした5音の くりかえし） ---------- */
const bgm = (() => {
  const NOTES = [392, 440, 523, 587, 523, 440, 392, 330, 392, 440, 392, 330, 294, 330, 392, 0];
  let ctx = null, timer = 0, step = 0, on = true, started = false;
  function tone(freq, dur, vol, type) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .05);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + .02);
  }
  function tick() {
    const f = NOTES[step % NOTES.length];
    if (f) tone(f, .6, .035, "triangle");
    if (step % 4 === 0) tone(step % 8 === 0 ? 196 : 147, 1.6, .025, "sine");
    step += 1;
  }
  function run() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !on || !started || timer || document.hidden) return;
    ctx = ctx || new AC();
    ctx.resume().catch(() => {});
    timer = setInterval(tick, 430);
  }
  function stop() { clearInterval(timer); timer = 0; }
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : run()));
  return {
    start() { started = true; run(); },
    toggle() { on = !on; on ? (started = true, run()) : stop(); return on; },
    get playing() { return Boolean(timer); }
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  const core = window.LabCore;
  const $ = (id) => document.getElementById(id);
  const put = (el, text, long = false) => core.renderRubyText(el, T(text), { budoux: long });
  const el = (tag, cls, text, long) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) put(node, text, long);
    return node;
  };
  core.init();

  const say = (id, ...lines) => core.talk($(id), lines.map((line) => line.home
    ? { name: "おじー", text: T(line.text), img: HOME_FIG, right: true }
    : { name: "ハーリー", text: T(line), img: "./harly-talk.png" }));

  document.querySelectorAll("[data-r]").forEach((n) => put(n, n.textContent));
  document.querySelectorAll("[data-art]").forEach((n) => { n.innerHTML = ART[n.dataset.art]; });

  const go = (id) => {
    if (id === "screen-final") put($("total-stars"), `|集《あつ》めた ★ ${stars.reduce((a, b) => a + b, 0)} / 12`);
    if (id === "screen-final") say("final-talk", "おじーに わけを |話《はな》せたね。", "|身《み》の|回《まわ》りに、|同《おな》じ |音《おと》で えんぎを かつぐ |物《もの》は あるかな？");
    core.showScreen(id);
    $("home-btn").hidden = id === "screen-title";
  };
  document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
  $("home-btn").addEventListener("click", () => go("screen-title"));
  $("sound-btn").addEventListener("click", (e) => core.toggleMute(e.currentTarget));
  $("bgm-btn").addEventListener("click", (e) => {
    const on = bgm.toggle();
    e.currentTarget.setAttribute("aria-pressed", String(!on));
    e.currentTarget.setAttribute("aria-label", on ? "音楽を止める" : "音楽を流す");
  });

  /* 長い画面は「つづき」の合図を出す */
  document.querySelectorAll("[data-reading-scroll]").forEach((box) => {
    const more = el("button", "more", "▼ |下《した》に |続《つづ》きが あるよ");
    more.type = "button";
    box.after(more);
    const update = () => more.classList.toggle("show", box.scrollHeight - box.clientHeight - box.scrollTop > 1);
    more.addEventListener("click", () => box.scrollBy({ top: box.clientHeight * .7, behavior: "smooth" }));
    box.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(box);
    ro.observe(box.firstElementChild);
  });

  /* お話（3まい。とばせて、タイトルから何度でも読める） */
  let page = 0;
  function showIntro() {
    const p = INTRO[page];
    put($("intro-count"), `|初《はじ》めに ${page + 1} / ${INTRO.length}`);
    $("intro-art").innerHTML = ART[p.art];
    say("intro-talk", ...p.lines);
    put($("intro-next"), page === INTRO.length - 1 ? "スタート" : "|次《つぎ》へ");
    $("screen-intro").querySelector("[data-reading-scroll]").scrollTop = 0;
  }
  $("start-btn").addEventListener("click", () => { bgm.start(); core.beep("start"); page = 0; showIntro(); go("screen-intro"); });
  $("adult-btn").addEventListener("click", () => { bgm.start(); go("screen-adult"); });
  $("intro-back").addEventListener("click", () => { if (page === 0) return go("screen-title"); page -= 1; showIntro(); });
  $("intro-next").addEventListener("click", () => { core.beep("tap"); if (page === INTRO.length - 1) return startScent(); page += 1; showIntro(); });
  $("intro-skip").addEventListener("click", () => startScent());

  /* ★：3つの 場面で 3こずつ。まちがえても ★1は もらえる */
  const stars = [0, 0, 0, 0];
  const starText = (n) => "★".repeat(n) + "☆".repeat(3 - n);

  /* 1 かおり：もやもやが おふろに ちかづく。ひきつけて こすると まとめて おいはらえる */
  const GOAL = 10, AT_ONCE = 5, REACH = 112, NEAR = 48, WAVE = 600, CX = 150, CY = 100;
  let game = null, raf = 0;
  function spawn(far) {
    const a = game.made * 2.4, dist = far;
    const node = document.createElementNS("http://www.w3.org/2000/svg", "g");
    node.innerHTML = moya(game.made, 0, 0);
    const m = { a, dist, speed: 11 + (game.made % 3) * 4, node };
    game.made += 1;
    game.list.push(m);
    $("scent-stage").querySelector("#moyas").appendChild(node);
    place(m);
  }
  function place(m) {
    m.x = CX + Math.cos(m.a) * m.dist * 1.15;
    m.y = CY + Math.sin(m.a) * m.dist * .75;
    m.node.setAttribute("transform", `translate(${m.x} ${m.y})`);
  }
  let shown = "";
  function hud(tail = "") {
    const text = `もやもや ${game.hit}/${GOAL}　${Math.floor(game.time)}|秒《びょう》${tail}`;
    // 毎フレーム 作り直さない（ふりがなの ちらつきを ふせぐ）
    if (text === shown && $("scent-hud").firstChild) return;
    shown = text;
    put($("scent-hud"), text);
  }
  function startScent() {
    cancelAnimationFrame(raf);
    game = { hit: 0, rubs: 0, time: 0, made: 0, list: [], wave: -1, waveHit: 0, last: 0, done: false };
    $("scent-stage").innerHTML = svg(
      `<g class="leaf-hit">${leaves()}<rect x="90" y="15" width="130" height="150" fill="transparent"/></g>${tub}<circle id="wave" class="wave" cx="${CX}" cy="${CY}" r="0"/><g id="moyas"></g>`,
      "しょうぶの葉と ちかづく もやもや");
    for (let i = 0; i < AT_ONCE; i += 1) spawn(125 + i * 14);
    hud();
    say("scent-say", "もやもやを |引《ひ》きつけて、|葉《は》っぱを こすろう。まとめて |追《お》いはらえるよ！");
    $("rub-btn").hidden = false;
    $("scent-next").hidden = true;
    const hit = $("scent-stage").querySelector(".leaf-hit");
    hit.addEventListener("pointerdown", rub);
    hit.addEventListener("pointermove", (e) => { if (e.buttons) rub(); });
    go("screen-scent");
    let before = 0;
    const frame = (now) => {
      if (game.done || !$("screen-scent").classList.contains("active")) return;
      // 画面を はなれていた ぶんは すすめない
      const dt = before ? Math.min((now - before) / 1000, .1) : 0;
      before = now;
      step(dt);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  }
  function step(dt) {
    game.time += dt;
    const wave = $("scent-stage").querySelector("#wave");
    if (game.wave >= 0) {
      game.wave += dt * 1000;
      const r = Math.min(game.wave / WAVE, 1) * REACH;
      wave.setAttribute("r", String(r));
      wave.style.opacity = String(1 - game.wave / (WAVE + 150));
      game.list.filter((m) => m.dist <= r).forEach(catchMoya);
      if (game.wave > WAVE && !game.done) {
        game.wave = -1;
        wave.setAttribute("r", "0");
        if (game.waveHit >= 2) say("scent-say", `すごい！ ${game.waveHit}つ まとめて |追《お》いはらった！`);
        else if (game.waveHit === 0) say("scent-say", "まだ とどかないよ。|近《ちか》くに |来《く》るまで |待《ま》とう。");
      }
    }
    game.list.forEach((m) => {
      m.dist -= m.speed * dt;
      if (m.dist < NEAR) {
        m.dist = 150;
        say("scent-say", "おっと、|近《ちか》づいた！ もやもやは |一度《いちど》 はなれたよ。");
        core.beep("error");
      }
      place(m);
    });
    if (!game.done) hud();
  }
  function catchMoya(m) {
    if (game.done) return;
    game.list.splice(game.list.indexOf(m), 1);
    m.node.firstElementChild.classList.add("gone");
    setTimeout(() => m.node.remove(), 1100);
    game.hit += 1;
    game.waveHit += 1;
    core.beep(game.waveHit > 1 ? "success" : "start");
    if (navigator.vibrate) navigator.vibrate(20);
    if (game.hit >= GOAL) return finishScent();
    if (game.made < GOAL) spawn(150);
  }
  function finishScent() {
    game.done = true;
    stars[0] = game.rubs <= 6 ? 3 : game.rubs <= 9 ? 2 : 1;
    $("scent-stage").querySelector("#wave").setAttribute("r", "0");
    hud(`　${starText(stars[0])}`);
    core.beep("success");
    say("scent-say", "|強《つよ》い |香《かお》りには、じゃきを はらう |力《ちから》が あると |考《かんが》えられてきました。");
    $("rub-btn").hidden = true;
    $("scent-next").hidden = false;
  }
  function rub() {
    if (game.done || game.wave >= 0 || Date.now() - game.last < 900) return;
    game.last = Date.now();
    game.rubs += 1;
    game.wave = 0;
    game.waveHit = 0;
    const group = $("scent-stage").querySelector(".leaves");
    group.classList.remove("shake");
    void group.getBoundingClientRect();
    group.classList.add("shake");
    core.beep("tap");
  }
  $("rub-btn").addEventListener("click", rub);
  $("scent-next").addEventListener("click", startSound);

  /* 2 音：ことばの ふだ（左）と いみの ふだ（右）を そろえる 神経すいじゃく */
  let flipTimer = 0;
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  function startSound() {
    let first = null, busy = false, found = 0, miss = 0;
    clearTimeout(flipTimer);
    const box = $("cards");
    $("sound-next").disabled = true;
    const count = (tail = "") => put($("sound-hud"), `そろった ${found}/3　|間《ま》ちがい ${miss}|回《かい》${tail}`);
    const close = (b) => { b.className = "card back"; put(b, b.dataset.back); };
    const words = shuffle(CARDS.map((c, i) => ({ i, side: "word", back: "|言葉《ことば》？", face: c.word })));
    const notes = shuffle(CARDS.map((c, i) => ({ i, side: "note", back: "|意味《いみ》？", face: c.note })));
    box.replaceChildren(...words.flatMap((w, n) => [w, notes[n]]).map((c) => {
      const b = el("button", "card back", c.back);
      b.type = "button";
      b.dataset.pair = c.i;
      b.dataset.side = c.side;
      b.dataset.back = c.back;
      b.addEventListener("click", () => {
        if (busy || !b.classList.contains("back")) return;
        b.className = `card ${c.side}`;
        b.replaceChildren(el("span", "", c.face));
        core.beep("tap");
        if (!first) { first = b; return; }
        if (first.dataset.side === b.dataset.side) { close(first); first = b; return; }
        if (first.dataset.pair === b.dataset.pair) {
          first.classList.add("done");
          b.classList.add("done");
          first = null;
          found += 1;
          core.beep("success");
          if (found === CARDS.length) {
            stars[1] = miss <= 2 ? 3 : miss <= 4 ? 2 : 1;
            say("sound-say", "|全部《ぜんぶ》 |同《おな》じ「しょうぶ」！ |名前《なまえ》にも ひみつが あったね。");
            $("sound-next").disabled = false;
          } else {
            say("sound-say", "そろった！ |次《つぎ》も さがそう。");
          }
          count(found === CARDS.length ? `　${starText(stars[1])}` : "");
          return;
        }
        miss += 1;
        core.beep("error");
        busy = true;
        const other = first;
        first = null;
        say("sound-say", "おしい！ |場所《ばしょ》を |覚《おぼ》えて おこう。");
        count();
        flipTimer = setTimeout(() => { close(other); close(b); busy = false; }, 1200);
      });
      return b;
    }));
    count();
    say("sound-say", "|言葉《ことば》と |意味《いみ》の |札《ふだ》を そろえよう。どれも |読《よ》み|方《かた》は「しょうぶ」だよ。");
    go("screen-sound");
  }
  $("sound-next").addEventListener("click", startLink);

  /* 3 つなげる */
  let picked = null, done = [], linkMiss = 0;
  function startLink() {
    picked = null;
    done = [];
    linkMiss = 0;
    $("link-hud").textContent = "つながり 0/3";
    $("link-next").disabled = true;
    [["col-left", LEFT, "left"], ["col-right", RIGHT, "right"]].forEach(([colId, list, side]) => {
      $(colId).replaceChildren(...list.map((item) => {
        const b = el("button", "node", item.label);
        b.type = "button";
        b.dataset.id = item.id;
        b.dataset.side = side;
        b.addEventListener("click", () => pick(b));
        return b;
      }));
    });
    say("link-say", "|左《ひだり》の |札《ふだ》、|次《つぎ》に |右《みぎ》の |札《ふだ》を おして つなげよう。");
    go("screen-link");
    drawLines();
  }
  function pick(b) {
    const id = b.dataset.id;
    if (b.classList.contains("done")) return;
    if (b.dataset.side === "left") {
      if (picked) picked.classList.remove("sel");
      picked = b;
      b.classList.add("sel");
      core.beep("tap");
      say("link-say", "つながる |右《みぎ》の |札《ふだ》は どれ？");
      return;
    }
    if (!picked) {
      say("link-say", "|先《さき》に |左《ひだり》の |札《ふだ》を |選《えら》んでね。");
      return;
    }
    if (picked.dataset.id !== id) {
      linkMiss += 1;
      core.beep("error");
      say("link-say", "おしい！ " + HINTS[picked.dataset.id]);
      return;
    }
    picked.classList.remove("sel");
    picked.classList.add("done");
    b.classList.add("done");
    picked = null;
    done.push(id);
    core.beep("success");
    drawLines();
    $("link-hud").textContent = `つながり ${done.length}/3`;
    if (done.length === LEFT.length) {
      stars[2] = linkMiss === 0 ? 3 : linkMiss <= 2 ? 2 : 1;
      $("link-hud").textContent += `　${starText(stars[2])}`;
      say("link-say", "|全部《ぜんぶ》 つながった！ これが しょうぶの ひみつだよ。");
      $("link-next").disabled = false;
    } else {
      say("link-say", "つながった！ |次《つぎ》の |札《ふだ》も つなげよう。");
    }
  }
  function drawLines() {
    const lines = $("lines");
    const base = $("link-stage").getBoundingClientRect();
    lines.replaceChildren(...done.map((id) => {
      const a = document.querySelector(`#col-left [data-id="${id}"]`).getBoundingClientRect();
      const b = document.querySelector(`#col-right [data-id="${id}"]`).getBoundingClientRect();
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", a.right - base.left);
      line.setAttribute("y1", a.top + a.height / 2 - base.top);
      line.setAttribute("x2", b.left - base.left);
      line.setAttribute("y2", b.top + b.height / 2 - base.top);
      return line;
    }));
  }
  new ResizeObserver(drawLines).observe($("link-stage"));
  $("link-next").addEventListener("click", startChimaki);

  /* まとめ・おとなの方へ・出典 */
  say("title-talk", "5|月《がつ》の おふろの |葉《は》っぱ、 なぜ しょうぶ？");
  say("adult-talk", "ここは おとなの |人《ひと》と |読《よ》んでね。");
  /* 4 ちまき：こなを のせる → 葉で まく → むす。2こ 作る */
  const CHIMAKI_GOAL = 2, WRAPS = 3;
  const STEPS = ["|粉《こな》を のせる", "|葉《は》で まく", "むす"];
  let chimaki = null;
  function startChimaki() {
    chimaki = { made: 0, step: 0, wraps: 0, miss: 0 };
    $("chimaki-btns").replaceChildren(...shuffle([0, 1, 2]).map((n) => {
      const b = el("button", "btn btn-primary", undefined);
      b.type = "button";
      b.dataset.step = n;
      b.appendChild(el("span", "", STEPS[n]));
      b.addEventListener("click", () => cook(n));
      return b;
    }));
    $("chimaki-btns").hidden = false;
    $("chimaki-next").hidden = true;
    say("chimaki-say", "|端午《たんご》の |節句《せっく》には、ちまきも |食《た》べるよ。まず なにを するかな？");
    drawChimaki();
    go("screen-chimaki");
  }
  function drawChimaki() {
    const { made, step, wraps } = chimaki;
    const done = made >= CHIMAKI_GOAL;
    const cone = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -62 L34 44 Q0 62 -34 44Z" fill="#4e9a51"/><path d="M0 -62 L6 52 M-18 -8 L22 22 M-27 20 L28 42" stroke="#a9d9a0" stroke-width="3" fill="none"/><path d="M-20 6 Q0 18 20 6 M-26 30 Q0 44 26 30" stroke="#e0a100" stroke-width="4" fill="none"/></g>`;
    const sasa = '<path d="M30 150 Q150 90 270 150 Q150 200 30 150Z" fill="#4e9a51"/><path d="M36 150 Q150 142 264 150" stroke="#a9d9a0" stroke-width="3" fill="none"/>';
    const dough = '<ellipse cx="150" cy="142" rx="52" ry="24" fill="#fffaf0" stroke="#d8cbb0" stroke-width="3"/>';
    let body;
    if (done) body = cone(100, 120, 1.25) + cone(200, 120, 1.25);
    else if (step === 0) body = sasa;
    else if (step === 1) body = sasa + dough + Array.from({ length: wraps }, (_, i) => `<path d="M${88 + i * 38} 118 q40 30 10 66 l34 -6 q26 -36 -10 -66Z" fill="#3f8a45" stroke="#a9d9a0" stroke-width="2"/>`).join("");
    else body = cone(150, 125, 1.4);
    if (!done && made) body += cone(44, 48, .5);
    $("chimaki-stage").innerHTML = svg(body, done ? "できあがった ちまき 2こ" : "ちまきを 作る ところ");
    put($("chimaki-hud"), `ちまき ${made}/${CHIMAKI_GOAL}　|間《ま》ちがい ${chimaki.miss}|回《かい》${done ? `　${starText(stars[3])}` : ""}`);
  }
  function cook(n) {
    if (chimaki.made >= CHIMAKI_GOAL) return;
    if (n !== chimaki.step) {
      chimaki.miss += 1;
      core.beep("error");
      say("chimaki-say", ["おしい！ まずは |米《こめ》の|粉《こな》を のせよう。", "おしい！ |次《つぎ》は |葉《は》で まこう。", "おしい！ まいたら むすよ。"][chimaki.step]);
      drawChimaki();
      return;
    }
    core.beep("tap");
    if (n === 0) {
      chimaki.step = 1;
      chimaki.wraps = 0;
      say("chimaki-say", "のせたね。|次《つぎ》は どうする？");
    } else if (n === 1) {
      chimaki.wraps += 1;
      if (chimaki.wraps < WRAPS) say("chimaki-say", `くるっ。あと ${WRAPS - chimaki.wraps}|回《かい》 まこう。`);
      else { chimaki.step = 2; say("chimaki-say", "まけた！ さいごは どうする？"); }
    } else {
      chimaki.made += 1;
      chimaki.step = 0;
      core.beep("success");
      if (chimaki.made < CHIMAKI_GOAL) {
        say("chimaki-say", "ほかほか、1こ できた！ もう 1こ |作《つく》ろう。");
      } else {
        stars[3] = chimaki.miss === 0 ? 3 : chimaki.miss <= 2 ? 2 : 1;
        say("chimaki-say", "できた！ ちまきも、じゃきを はらうと されているよ。");
        $("chimaki-btns").hidden = true;
        $("chimaki-next").hidden = false;
      }
    }
    drawChimaki();
  }
  $("chimaki-next").addEventListener("click", () => { storyPage = 0; showStory(); go("screen-story"); });

  /* まとめは 1ページに 1つの わけ。長く スクロールしないように 分ける */
  const STORY_PAGES = [[0], [1], [2, 3], [4], [5], [6]];
  let storyPage = 0;
  function showStory() {
    $("story-count").textContent = `まとめ ${storyPage + 1} / ${STORY_PAGES.length}`;
    $("story-body").replaceChildren(...STORY_PAGES[storyPage].flatMap((i) => {
      const s = STORY[i];
      const m = s.match(/^<[^>]+> /);
      const body = el("p", "", m ? s.slice(m[0].length) : s, true);
      return m ? [el("h3", "", HEADS[m[0].trim()]), body] : [body];
    }));
    const chimakiPage = STORY_PAGES[storyPage][0] >= 5;
    put($("story-title"), chimakiPage ? "ちまきの わけは？" : "なぜ しょうぶ なの？");
    say("story-talk", chimakiPage ? "ちまきにも お|話《はなし》が あるんだ。" : "これが しょうぶの ひみつだよ。");
    $("screen-story").querySelector("[data-reading-scroll]").scrollTop = 0;
  }
  $("story-back").addEventListener("click", () => {
    if (storyPage === 0) return go("screen-chimaki");
    storyPage -= 1;
    showStory();
  });
  $("story-next").addEventListener("click", () => {
    core.beep("tap");
    if (storyPage === STORY_PAGES.length - 1) return go("screen-final");
    storyPage += 1;
    showStory();
  });
  showStory();
  $("adult-body").replaceChildren(...ADULT.map((s) => el("p", "", s, true)));
  $("sources").replaceChildren(...SOURCES.map(([label, url]) => {
    const li = document.createElement("li");
    const a = el("a", "", undefined);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const span = el("span", "", label);
    a.appendChild(span);
    li.appendChild(a);
    return li;
  }));
  $("feedback-link").href = "https://ittoushouguu.ryukyu-tane.com/?campaign=alpaca-lab-feedback-2026&game=" + encodeURIComponent("しょうぶの力");
  $("source-toggle").addEventListener("click", (e) => {
    const list = $("sources");
    list.hidden = !list.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!list.hidden));
  });
  $("again-btn").addEventListener("click", () => startScent());
});
