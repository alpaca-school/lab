"use strict";

// 文章の決まり：ルビを付ける漢字の前には「|」か空白か記号を置く。
// 「|」は見えない区切り（U+200B）に置きかえる。置かないと前のかなもルビの親文字になる。
const T = (s) => s.replace(/\|/g, "\u200b");

const INTRO = [
  { art: "bath", text: "5|月《がつ》の おふろに、|長《なが》い |葉《は》っぱが ういていたら、どうする？" },
  { art: "talk", text: "お|家《いえ》の|人《ひと》「しょうぶ|湯《ゆ》だよ」\nきみ「どうして しょうぶを |入《い》れるの？」" },
  { art: "bath", text: "ひみつを さがしに いこう！\n1 かおりを ひろげる\n2 |音《おと》の ふだを めくる\n3 ひみつを つなげる\nまちがえても だいじょうぶ。|何回《なんかい》でも ためせるよ。" }
];

const STORY = [
  "<かおり> しょうぶの |葉《は》の |強《つよ》い かおりには、じゃきを はらう |力《ちから》が あると |信《しん》じられてきました。しょうぶの |葉《は》を おふろに |入《い》れる しょうぶ|湯《ゆ》は、|今《いま》も おこなわれています。",
  "<音> しょうぶの |音《おと》は、|武《ぶ》を |大切《たいせつ》にする「|尚武《しょうぶ》」と |同《おな》じです。「|勝負《しょうぶ》」とも |同《おな》じ |音《おと》です。",
  "<せっく> 5|月《がつ》5|日《にち》の |端午《たんご》の |節句《せっく》は、|男《おとこ》の|子《こ》の |節句《せっく》として |広《ひろ》まりました。",
  "|今《いま》の 5|月《がつ》5|日《にち》は「こどもの|日《ひ》」。こどもの しあわせを ねがい、お|母《かあ》さんに |感謝《かんしゃ》する |日《ひ》です。",
  "<沖縄> |沖縄《おきなわ》では、|旧《きゅう》れきの 5|月《がつ》5|日《にち》（グングヮチグニチ）に、あまがしを しょうぶの |葉《は》の さじで |食《た》べる ならわしが |伝《つた》えられています。"
];
const HEADS = { "<かおり>": "🌿 かおり", "<音>": "🔔 |音《おと》", "<せっく>": "🎏 せっく", "<沖縄>": "🌺 |沖縄《おきなわ》では" };

const ADULT = [
  "このゲームは、|端午《たんご》の |節句《せっく》で しょうぶが |使《つか》われる わけを |題材《だいざい》に しています。",
  "|学《まな》べること：|年中《ねんじゅう》の |行事《ぎょうじ》、|言葉《ことば》の |音《おと》の |重《かさ》なり（|国語《こくご》・|生活《せいかつ》の |学習《がくしゅう》の きっかけに）。",
  "|遊《あそ》んだ あとに「うちでは 5|月《がつ》に |何《なに》を する？」と |話《はな》してみてください。",
  "※ もやもやや |会話《かいわ》の |場面《ばめん》は |作《つく》り|話《ばなし》です。まよけは |昔《むかし》からの |考《かんが》え|方《かた》の しょうかいで、ききめを やくそくする ものでは ありません。",
  "※ おふろに |入《い》れる しょうぶは、おとなと いっしょに |用意《ようい》してください。"
];

// 実際に事実の確認に使った資料だけ
const SOURCES = [
  ["|日本人形協会《にほんにんぎょうきょうかい》「|端午《たんご》の |節句《せっく》」", "https://www.ningyo-kyokai.or.jp/sekku/tango"],
  ["|小学館《しょうがくかん》 HugKum（|勝負《しょうぶ》と |同《おな》じ |音《おと》）", "https://hugkum.sho.jp/483758"],
  ["|内閣府《ないかくふ》「|国民《こくみん》の|祝日《しゅくじつ》」について", "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html"],
  ["|沖縄《おきなわ》の |行事食《ぎょうじしょく》「グングァチグニチ」", "https://www.okigakkyu-shokuiku.com/ccke6h9d1/06/%E3%82%B0%E3%83%B3%E3%82%B0%E3%82%A1%E3%83%81%E3%82%B0%E3%83%8B%E3%83%81"]
];

const CARDS = [
  { word: "|菖蒲《しょうぶ》", note: "かおりの |強《つよ》い |葉《は》っぱ" },
  { word: "|尚武《しょうぶ》", note: "|武《ぶ》を |大切《たいせつ》にする こと" },
  { word: "|勝負《しょうぶ》", note: "かちまけを きめる こと" }
];

const LEFT = [
  { id: "a", label: "|強《つよ》い かおり" },
  { id: "b", label: "「しょうぶ」という |音《おと》" },
  { id: "c", label: "|尚武《しょうぶ》と |同《おな》じ |音《おと》" }
];
const RIGHT = [
  { id: "c", label: "|男《おとこ》の|子《こ》の |節句《せっく》" },
  { id: "a", label: "じゃきを はらう と |考《かんが》えた" },
  { id: "b", label: "「|尚武《しょうぶ》」「|勝負《しょうぶ》」" }
];
const HINTS = {
  a: "かおりは、|何《なに》を おいはらうと |考《かんが》えられたかな？",
  b: "|同《おな》じ |音《おと》の |言葉《ことば》を さがそう。",
  c: "|武《ぶ》を |大切《たいせつ》にする |音《おと》は、どの せっくに つながったかな？"
};

/* ---------- 絵 ---------- */
const leaf = (x, h, tilt) =>
  `<g transform="translate(${x} 0) rotate(${tilt} 0 170)"><path d="M0 170 C-13 ${170 - h * .5} -8 ${170 - h * .85} 2 ${170 - h} C10 ${170 - h * .7} 13 ${170 - h * .35} 0 170Z" fill="#2f8f57"/><path d="M0 168 L2 ${176 - h}" stroke="#a9d9a0" stroke-width="2" fill="none"/></g>`;
const leaves = (x = 150) =>
  `<g class="leaves">${leaf(x - 26, 112, -12)}${leaf(x - 6, 148, -3)}${leaf(x + 14, 130, 7)}${leaf(x + 32, 98, 18)}</g>`;
const tub = '<path d="M50 140 H250 L232 192 Q150 206 68 192Z" fill="#c98f5a"/><ellipse cx="150" cy="140" rx="100" ry="17" fill="#8fd3ea" stroke="#a46d3f" stroke-width="5"/>';
const face = (x, y, r, hair, smile = true) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7d3b0"/><path d="M${x - r} ${y - 3} Q${x} ${y - r * 1.9} ${x + r} ${y - 3} Q${x} ${y - r * .6} ${x - r} ${y - 3}Z" fill="${hair}"/><circle cx="${x - r * .35}" cy="${y + 2}" r="3" fill="#333"/><circle cx="${x + r * .35}" cy="${y + 2}" r="3" fill="#333"/><path d="M${x - 8} ${y + r * .45} q8 ${smile ? 8 : 0} 16 0" stroke="#333" stroke-width="2.5" fill="none"/>`;
const kabuto = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M-6 -30 C-30 -38 -44 -56 -46 -76 C-30 -62 -14 -52 0 -36 C14 -52 30 -62 46 -76 C44 -56 30 -38 6 -30Z" fill="#e0a100"/><path d="M-42 8 Q-40 -34 0 -34 Q40 -34 42 8Z" fill="#34495e"/><path d="M-58 30 L-42 6 H42 L58 30 Q0 16 -58 30Z" fill="#b63d3d"/><circle cx="0" cy="-28" r="8" fill="#e0a100"/></g>`;
const svg = (body, label) => `<svg viewBox="0 0 300 210" role="img" aria-label="${label}">${body}</svg>`;

const ART = {
  title: svg(leaves() + tub, "しょうぶの葉がうかぶ おふろ"),
  bath: svg(leaves() + tub, "しょうぶの葉がうかぶ おふろ"),
  talk: svg(face(90, 100, 42, "#5a3a22") + face(205, 130, 32, "#222", false) + '<text x="240" y="80" font-size="46" fill="#1f6f55">？</text>', "お家の人と話す子ども"),
  goal: svg(`<g transform="translate(-55 0)">${leaves()}${tub}</g>` + kabuto(245, 150), "しょうぶ湯と かぶと")
};

function moya(i, x, y) {
  const dx = x < 150 ? -70 : 70;
  const dy = y < 105 ? -45 : 35;
  return `<g class="moya" data-i="${i}" style="--dx:${dx}px;--dy:${dy}px"><g fill="#9d93b8" opacity=".9"><circle cx="${x}" cy="${y}" r="19"/><circle cx="${x - 17}" cy="${y + 6}" r="13"/><circle cx="${x + 17}" cy="${y + 6}" r="13"/></g><path d="M${x - 10} ${y - 4} l6 3 M${x + 10} ${y - 4} l-6 3 M${x - 6} ${y + 10} q6 -5 12 0" stroke="#3b3354" stroke-width="2.5" fill="none"/></g>`;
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

  document.querySelectorAll("[data-r]").forEach((n) => put(n, n.textContent));
  document.querySelectorAll("[data-art]").forEach((n) => { n.innerHTML = ART[n.dataset.art]; });

  const go = (id) => {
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
    const more = el("button", "more", "▼ したに つづきが あるよ");
    more.type = "button";
    box.after(more);
    const update = () => more.classList.toggle("show", box.scrollHeight - box.clientHeight - box.scrollTop > 2);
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
    $("intro-art").innerHTML = ART[p.art];
    put($("intro-body"), p.text, true);
    put($("intro-next"), page === INTRO.length - 1 ? "スタート" : "つぎへ");
    $("screen-intro").querySelector("[data-reading-scroll]").scrollTop = 0;
  }
  $("start-btn").addEventListener("click", () => { bgm.start(); core.beep("start"); page = 0; showIntro(); go("screen-intro"); });
  $("adult-btn").addEventListener("click", () => { bgm.start(); go("screen-adult"); });
  $("intro-back").addEventListener("click", () => { if (page === 0) return go("screen-title"); page -= 1; showIntro(); });
  $("intro-next").addEventListener("click", () => { core.beep("tap"); if (page === INTRO.length - 1) return startScent(); page += 1; showIntro(); });
  $("intro-skip").addEventListener("click", () => startScent());

  /* 1 かおり：葉を こする／ボタン。もやもやを 5つ おいはらう */
  const SPOTS = [[45, 45], [255, 50], [40, 125], [262, 128], [230, 22]];
  let cleared = 0, lastRub = 0;
  function startScent() {
    cleared = 0;
    lastRub = 0;
    $("scent-stage").innerHTML = svg(
      `<g class="leaf-hit">${leaves()}<rect x="90" y="15" width="130" height="150" fill="transparent"/></g>${tub}<g id="rings"></g>${SPOTS.map((s, i) => moya(i, s[0], s[1])).join("")}`,
      "しょうぶの葉と もやもや");
    put($("scent-say"), "|葉《は》っぱを こするか、|下《した》の ボタンを おしてね。", true);
    $("rub-btn").hidden = false;
    $("scent-next").hidden = true;
    const hit = $("scent-stage").querySelector(".leaf-hit");
    hit.addEventListener("pointerdown", rub);
    hit.addEventListener("pointermove", (e) => { if (e.buttons) rub(); });
    go("screen-scent");
  }
  function rub() {
    const now = Date.now();
    if (cleared >= SPOTS.length || now - lastRub < 450) return;
    lastRub = now;
    const stage = $("scent-stage");
    const group = stage.querySelector(".leaves");
    group.classList.remove("shake");
    void group.getBoundingClientRect();
    group.classList.add("shake");
    const ring = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    ring.setAttribute("class", "ring");
    ring.setAttribute("cx", "150");
    ring.setAttribute("cy", "90");
    ring.setAttribute("r", "50");
    ring.addEventListener("animationend", () => ring.remove());
    stage.querySelector("#rings").appendChild(ring);
    stage.querySelector(`.moya[data-i="${cleared}"]`).classList.add("gone");
    cleared += 1;
    core.beep(cleared === SPOTS.length ? "success" : "tap");
    if (cleared < SPOTS.length) {
      put($("scent-say"), `ふわっ！ もやもやは あと ${SPOTS.length - cleared}つ。`);
      return;
    }
    put($("scent-say"), "|強《つよ》い かおりには、じゃきを はらう |力《ちから》が あると |考《かんが》えられてきました。", true);
    $("rub-btn").hidden = true;
    $("scent-next").hidden = false;
  }
  $("rub-btn").addEventListener("click", rub);
  $("scent-next").addEventListener("click", startSound);

  /* 2 音：3まいの ふだ */
  function startSound() {
    let opened = 0;
    const box = $("cards");
    box.replaceChildren();
    $("sound-next").disabled = true;
    put($("sound-say"), "ふだを タップしてね。|中《なか》は どんな しょうぶかな？", true);
    CARDS.forEach((c) => {
      const b = el("button", "card back", "しょうぶ？");
      b.type = "button";
      b.addEventListener("click", () => {
        if (!b.classList.contains("back")) return;
        b.classList.remove("back");
        b.replaceChildren(el("span", "", c.word), el("small", "", c.note));
        opened += 1;
        core.beep(opened === CARDS.length ? "success" : "tap");
        if (opened === CARDS.length) {
          put($("sound-say"), "ぜんぶ |同《おな》じ「しょうぶ」！ |名前《なまえ》にも ひみつが あったね。", true);
          $("sound-next").disabled = false;
        }
      });
      box.appendChild(b);
    });
    go("screen-sound");
  }
  $("sound-next").addEventListener("click", startLink);

  /* 3 つなげる */
  let picked = null, done = [];
  function startLink() {
    picked = null;
    done = [];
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
    put($("link-say"), "まず、|左《ひだり》の ふだを えらんでね。", true);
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
      put($("link-say"), "つながる |右《みぎ》の ふだは どれ？", true);
      return;
    }
    if (!picked) {
      put($("link-say"), "さきに |左《ひだり》の ふだを えらんでね。", true);
      return;
    }
    if (picked.dataset.id !== id) {
      core.beep("error");
      put($("link-say"), "おしい！ " + HINTS[picked.dataset.id], true);
      return;
    }
    picked.classList.remove("sel");
    picked.classList.add("done");
    b.classList.add("done");
    picked = null;
    done.push(id);
    core.beep("success");
    drawLines();
    if (done.length === LEFT.length) {
      put($("link-say"), "ぜんぶ つながった！ これが しょうぶの ひみつだよ。", true);
      $("link-next").disabled = false;
    } else {
      put($("link-say"), "つながった！ つぎの ふだも つなげよう。", true);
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
  $("link-next").addEventListener("click", () => go("screen-story"));

  /* まとめ・おとなの方へ・出典 */
  $("story-body").replaceChildren(...STORY.flatMap((s) => {
    const m = s.match(/^<[^>]+> /);
    const body = el("p", "", m ? s.slice(m[0].length) : s, true);
    return m ? [el("h3", "", HEADS[m[0].trim()]), body] : [body];
  }));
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
