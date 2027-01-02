"use strict";

// 文章の決まり：ルビを付ける漢字の前には「|」か空白か記号を置く。
// 「|」は見えない区切り（U+200B）に置きかえる。置かないと前のかなもルビの親文字になる。
const T = (s) => s.replace(/\|/g, "\u200b");

// 吹き出し（starter-kit 第15節）。一度に1つ。続きはタップで送る
// お話（作り話）：ハーリーが 長嶺おじぃさんに 勝負を いどむ。act は 3Dの 動き
const H = (text) => ({ who: "harly", text });
const O = (text) => ({ who: "oji", text });
const INTRO = [
  { act: "bath", lines: [H("おふろに |長《なが》い |草《くさ》が ういてるぞ。じゃまだぜ！")] },
  { act: "throw", lines: [H("ポイッ！ …わっ、もやもやが |出《で》た！ ズコーッ！")] },
  { act: "oji", lines: [O("その |葉《は》っぱは しょうぶ。|入《い》れるのには、わけが あるんだよ。")] },
  { act: "duel", lines: [H("しょうぶ？ |勝負《しょうぶ》なら まかせろ！ おじぃ、|勝負《しょうぶ》だ！")] },
  { act: "rule", lines: [O("よし。3つの ひみつを |見《み》つけて わけを |言《い》えたら、|君《きみ》の |勝《か》ちだ。"), O("1 |香《かお》り 2 |音《おと》 3 つなげる。|間《ま》ちがえても、|何回《なんかい》でも |試《ため》せるよ。")] }
];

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
  "※ ハーリーと ながみねおじぃさんの |勝負《しょうぶ》や もやもやは |作《つく》り|話《ばなし》です。まよけは |昔《むかし》からの |考《かんが》え|方《かた》の しょうかいで、|効《き》き|目《め》を |約束《やくそく》する ものでは ありません。",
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

  const world = window.Stage3D;
  const face = world ? world.portrait("chinen") : "./harly-talk.png";
  // 3Dに 本人が 立っている画面では、吹き出しの 顔は 出さない（2人に 見えないように）
  const SOLID = ["intro-talk", "scent-say", "chimaki-say", "steam-say", "duel-talk", "title-talk"];
  if (!window.matchMedia("(max-height: 650px)").matches) SOLID.push("final-talk");
  const say = (id, ...lines) => {
    const list = lines.map((line) => (typeof line === "string" ? H(line) : line));
    const noFig = Boolean(world) && SOLID.includes(id);
    $(id).classList.toggle("no-fig", noFig);
    core.talk($(id), list.map((line) => line.who === "oji"
      ? { name: "ながみねおじぃ", text: T(line.text), img: face, right: true }
      : { name: "ハーリー", text: T(line.text), img: "./harly-talk.png" }));
    if (world) {
      world.talk(list[0].who);
      // 続きの せりふに 合わせて、話している人も かえる
      const bubble = $(id).querySelector(".lab-talk-bubble");
      if (list.length > 1) {
        let n = 0;
        const next = bubble.onclick;
        bubble.onclick = () => { next(); n = (n + 1) % list.length; world.talk(list[n].who); };
      }
    }
  };
  document.querySelectorAll("[data-r]").forEach((n) => put(n, n.textContent));

  const totalStars = () => stars.reduce((a, b) => a + b, 0);
  // 画面ごとの 3Dの 場面と、場面を おさめる わく
  const SHOT = {
    "screen-title": ["title", () => document.querySelector('[data-stage="title"]')],
    "screen-intro": ["intro", () => $("intro-stage")],
    "screen-scent": ["scent", () => $("scent-stage")],
    "screen-chimaki": ["chimaki", () => $("chimaki-stage")],
    "screen-steam": ["steam", () => $("steam-stage")],
    "screen-duel": ["intro", () => $("duel-stage")],
    "screen-final": ["title", () => $("final-stage"), { sunset: true }]
  };
  const go = (id) => {
    if (world) {
      const s = SHOT[id];
      world.throwLeaves(false);
      // 舞台の わくが かくれる 低い画面では、うしろの 景色だけに する
      const hiddenStage = id === "screen-final" && window.matchMedia("(max-height: 650px)").matches;
      if (s && !hiddenStage) world.set(s[0], s[1](), s[2]);
      else world.set("back", null, s ? s[2] : undefined);
    }
    if (id === "screen-title") say("title-talk", "おじぃ、|勝負《しょうぶ》だ！ …あの |葉《は》っぱ、なぜ しょうぶ？");
    if (id === "screen-final") {
      $("total-stars").textContent = `あつめた ★ ${totalStars()} / 12`;
      say("final-talk", "もう |葉《は》っぱは すてないぜ！ お|家《いえ》でも |話《はな》すんだ。", O("|身《み》の|回《まわ》りに、|同《おな》じ |音《おと》で えんぎを かつぐ |物《もの》は あるかな？"));
    }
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
    $("intro-count").textContent = `はじめに ${page + 1} / ${INTRO.length}`;
    say("intro-talk", ...p.lines);
    put($("intro-next"), page === INTRO.length - 1 ? "スタート" : "つぎへ");
    if (!world) return;
    world.set("intro", $("intro-stage"), { noOji: p.act === "bath" || p.act === "throw" });
    world.talk(p.lines[0].who);
    world.throwLeaves(p.act === "throw" || p.act === "oji" || p.act === "duel" || p.act === "rule");
    if (p.act === "throw") { world.fall(); core.beep("error"); }
    if (p.act === "duel") world.jump();
  }
  $("start-btn").addEventListener("click", () => { bgm.start(); core.beep("start"); page = 0; go("screen-intro"); showIntro(); });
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
    const m = { id: game.made, a: game.made * 2.4, dist: far, speed: 11 + (game.made % 3) * 4 };
    game.made += 1;
    game.list.push(m);
    place(m);
  }
  function place(m) {
    m.x = Math.cos(m.a) * m.dist * .82;
    m.y = Math.sin(m.a) * m.dist;
    if (world) world.moya(m.id, m.x, m.y);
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
    go("screen-scent");
    if (world) world.clearMoyas();
    game = { hit: 0, rubs: 0, time: 0, made: 0, list: [], wave: -1, waveHit: 0, last: 0, done: false };
    for (let i = 0; i < AT_ONCE; i += 1) spawn(125 + i * 14);
    hud();
    say("scent-say", O("すぐ こすらず、ひきつけてからだよ。まとめて |追《お》いはらえる。"));
    $("rub-btn").hidden = false;
    $("scent-next").hidden = true;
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
    if (game.wave >= 0) {
      game.wave += dt * 1000;
      const r = Math.min(game.wave / WAVE, 1) * REACH;
      if (world) world.wave(r, 1 - game.wave / (WAVE + 150));
      game.list.filter((m) => m.dist <= r).forEach(catchMoya);
      if (game.wave > WAVE && !game.done) {
        game.wave = -1;
        if (world) world.wave(0, 0);
        if (game.waveHit >= 2) { say("scent-say", `どうだ！ ${game.waveHit}つ まとめてだぜ！`); if (world) world.jump(); }
        else if (game.waveHit === 0) { say("scent-say", "ズコーッ！ まだ とどかないぜ。"); if (world) world.fall(); }
      }
    }
    game.list.forEach((m) => {
      m.dist -= m.speed * dt;
      if (m.dist < NEAR) {
        m.dist = 150;
        say("scent-say", O("ちかづいたね。いちど はなれたから、もう|一回《いっかい》。"));
        core.beep("error");
      }
      place(m);
    });
    if (!game.done) hud();
  }
  function catchMoya(m) {
    if (game.done) return;
    game.list.splice(game.list.indexOf(m), 1);
    if (world) world.catchMoya(m.id);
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
    if (world) world.wave(0, 0);
    hud(`　${starText(stars[0])}`);
    core.beep("success");
    say("scent-say", O("1つ|目《め》は |香《かお》り。じゃきを はらう |力《ちから》が あると |考《かんが》えられたんだ。"));
    $("rub-btn").hidden = true;
    $("scent-next").hidden = false;
  }
  function rub() {
    if (game.done || game.wave >= 0 || Date.now() - game.last < 900) return;
    game.last = Date.now();
    game.rubs += 1;
    game.wave = 0;
    game.waveHit = 0;
    if (world) world.shake();
    core.beep("tap");
  }
  $("rub-btn").addEventListener("click", rub);
  $("scent-stage").addEventListener("pointerdown", rub);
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
            say("sound-say", "ぜんぶ「しょうぶ」！ |勝負《しょうぶ》も |同《おな》じ |音《おと》か！");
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
    say("sound-say", O("2つ|目《め》は |音《おと》。ことばと いみの |札《ふだ》を そろえてごらん。"));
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
    say("link-say", O("|左《ひだり》、つぎに |右《みぎ》を おして、わけを つなげよう。"));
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
      say("link-say", O("3つ|目《め》も できた。すじが |通《とお》ったね。"));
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
  say("title-talk", "おじぃ、|勝負《しょうぶ》だ！ …あの |葉《は》っぱ、なぜ しょうぶ？");
  say("adult-talk", O("ここは おとなの |人《ひと》と |読《よ》んでね。"));
  /* 4 ちまき：こなを のせる → 葉で まく → むす。2こ 作る */
  const CHIMAKI_GOAL = 2, WRAPS = 3;
  const STEPS = ["|粉《こな》を のせる", "|葉《は》で まく", "せいろに |入《い》れる"];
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
    say("chimaki-say", O("ひと|休《やす》みだ。|端午《たんご》の |節句《せっく》の ちまきを |作《つく》ろう。まず なにを する？"));
    go("screen-chimaki");
    drawChimaki();
  }
  function drawChimaki() {
    const { made, step, wraps } = chimaki;
    const done = made >= CHIMAKI_GOAL;
    if (world) world.chimaki(made, step, wraps, CHIMAKI_GOAL);
    put($("chimaki-hud"), `ちまき ${made}/${CHIMAKI_GOAL}　|間《ま》ちがい ${chimaki.miss}|回《かい》`);
  }
  function cook(n) {
    if (chimaki.made >= CHIMAKI_GOAL) return;
    if (n !== chimaki.step) {
      chimaki.miss += 1;
      core.beep("error");
      say("chimaki-say", ["おしい！ まずは |米《こめ》の|粉《こな》を のせよう。", "おしい！ |次《つぎ》は |葉《は》で まこう。", "おしい！ まいたら せいろに |入《い》れるよ。"][chimaki.step]);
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
        say("chimaki-say", "1こ せいろに |入《い》れた！ もう 1こ |作《つく》ろう。");
      } else {
        drawChimaki();
        startSteam();
        return;
      }
    }
    drawChimaki();
  }
  /* さいごの 勝負：しょうぶを 使う わけを 2つ えらぶ */
  const ANSWERS = [
    { label: "|強《つよ》い |香《かお》りが あるから", ok: true },
    { label: "「|尚武《しょうぶ》」と |同《おな》じ |音《おと》だから", ok: true },
    { label: "お|湯《ゆ》が |緑《みどり》に なるから", ok: false },
    { label: "|葉《は》で |体《からだ》を ふくから", ok: false }
  ];
  function startDuel() {
    let found = 0;
    go("screen-duel");
    if (world) world.throwLeaves(true);
    say("duel-talk", O("さいごの |勝負《しょうぶ》。|節句《せっく》で しょうぶを |使《つか》う わけは？"));
    $("duel-next").hidden = true;
    $("duel-btns").hidden = false;
    $("duel-btns").replaceChildren(...shuffle(ANSWERS).map((a) => {
      const b = el("button", "btn btn-secondary", undefined);
      b.type = "button";
      b.dataset.ok = a.ok ? "1" : "0";
      b.appendChild(el("span", "", a.label));
      b.addEventListener("click", () => {
        if (!a.ok) {
          core.beep("error");
          b.disabled = true;
          if (world) world.fall();
          say("duel-talk", "ズコーッ！ ちがったか。もう|一回《いっかい》だ！");
          return;
        }
        if (b.classList.contains("picked")) return;
        b.classList.add("picked");
        found += 1;
        core.beep("success");
        if (found < 2) { say("duel-talk", O("1つ |正《ただ》しい。もう1つ あるよ。")); return; }
        $("duel-btns").hidden = true;
        $("duel-next").hidden = false;
        if (world) { world.throwLeaves(false); world.jump(); }
        say("duel-talk", "|香《かお》りと |音《おと》だ！ どうだ！", O("|一本《いっぽん》 とられた。|君《きみ》の |勝《か》ちだよ。しょうぶを おふろに もどそう。"));
      });
      return b;
    }));
  }
  /* むし器：火を 強めて、湯気メーターを ちょうど よい ところに たもつ。しっぱいで 終わりは ない */
  const LOW = 45, HIGH = 75, COOK = 5;
  let steam = null, steamRaf = 0;
  function startSteam() {
    cancelAnimationFrame(steamRaf);
    steam = { heat: 20, cooked: 0, over: 0, zone: "low", done: false, open: false };
    go("screen-steam");
    put($("steam-hud"), "ゆげを たもとう");
    $("steam-fire").hidden = false;
    $("steam-open").hidden = true;
    $("steam-next").hidden = true;
    say("steam-say", O("むし|器《き》の |出番《でばん》だ。|火《ひ》を おして、ゆげを |緑《みどり》の ところに たもとう。"));
    drawSteam();
    let before = 0;
    const frame = (now) => {
      if (steam.done || !$("screen-steam").classList.contains("active")) return;
      const dt = before ? Math.min((now - before) / 1000, .1) : 0;
      before = now;
      steam.heat = Math.max(0, steam.heat - 13 * dt);
      const zone = steam.heat < LOW ? "low" : steam.heat > HIGH ? "high" : "good";
      if (zone !== steam.zone) {
        if (zone === "high") { steam.over += 1; core.beep("error"); say("steam-say", "わっ、ふたが かたかた！ |少《すこ》し |待《ま》つぜ。"); if (world) world.fall(); }
        else if (zone === "good") say("steam-say", "いい ゆげだ！ この ままだぜ。");
        else say("steam-say", "ゆげが |弱《よわ》く なった。|火《ひ》を おそう。");
        steam.zone = zone;
      }
      if (zone === "good") steam.cooked = Math.min(COOK, steam.cooked + dt);
      if (steam.cooked >= COOK) {
        steam.done = true;
        core.beep("success");
        $("steam-fire").hidden = true;
        $("steam-open").hidden = false;
        say("steam-say", O("むし|上《あ》がったよ。ふたを あけてごらん。"));
      }
      drawSteam();
      if (!steam.done) steamRaf = requestAnimationFrame(frame);
    };
    steamRaf = requestAnimationFrame(frame);
  }
  function drawSteam() {
    $("steam-needle").style.left = `${Math.min(100, steam.heat)}%`;
    $("steam-fill").style.width = `${(steam.cooked / COOK) * 100}%`;
    $("steam-gauge").setAttribute("aria-valuenow", String(Math.round(steam.heat)));
    if (world) world.steam(steam.heat, steam.open);
  }
  $("steam-fire").addEventListener("click", () => {
    if (!steam || steam.done) return;
    steam.heat = Math.min(100, steam.heat + 16);
    core.beep("tap");
    drawSteam();
  });
  $("steam-open").addEventListener("click", () => {
    steam.open = true;
    const miss = chimaki.miss + steam.over;
    stars[3] = miss === 0 ? 3 : miss <= 2 ? 2 : 1;
    put($("steam-hud"), `できあがり！ ${starText(stars[3])}`);
    $("steam-open").hidden = true;
    $("steam-next").hidden = false;
    core.beep("success");
    if (world) world.jump();
    say("steam-say", "ほかほかだ！ ちまきも、じゃきを はらうと されているよ。");
    drawSteam();
  });
  $("steam-next").addEventListener("click", startDuel);
  $("duel-next").addEventListener("click", () => { storyPage = 0; showStory(); go("screen-story"); });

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
    say("story-talk", O(chimakiPage ? "ちまきにも お|話《はなし》が あるんだ。" : "|見《み》つけた ひみつを ふりかえろう。"));
    $("screen-story").querySelector("[data-reading-scroll]").scrollTop = 0;
  }
  $("story-back").addEventListener("click", () => {
    if (storyPage === 0) return startDuel();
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
