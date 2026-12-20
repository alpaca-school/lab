"use strict";
// 第2版シェル：starter-kit(LabCore) の画面遷移に、React製ゲーム本体(game.js)をつなぐ。
document.addEventListener("DOMContentLoaded", () => {
  const core = window.LabCore;
  if (!core) return;
  core.init();

  const INTRO = {
    text: "ヒスイの 小《ちい》さな つぶに なって、地球《ちきゅう》の ふかい ところから、糸魚川《いといがわ》の かわらまで 旅《たび》を しよう！",
    steps: [
      "ヒスイの つぶを 動《うご》かして、蛇紋岩《じゃもんがん》の 道《みち》を のぼる",
      "フォッサマグナの みぞを ジャンプで こえる",
      "姫川《ひめかわ》の かわらで 石《いし》ひろい。ヒスイを 3こ みつけよう"
    ],
    safe: "まちがえても だいじょうぶ。なんども やりなおせるよ。"
  };
  const ADULT = {
    origin: "このゲームは、新潟県《にいがたけん》糸魚川市《いといがわし》の ヒスイと、日本列島《にほんれっとう》の 大地《だいち》の しくみを、遊《あそ》びながら 知《し》る ための 試作《しさく》です。遠《とお》い 土地《とち》の 話《はなし》を、沖縄《おきなわ》の 子《こ》どもたちにも 身近《みぢか》に 感《かん》じてほしい という ねがいで 作《つく》りました。",
    learn: "学《まな》べること：ヒスイは、プレートが しずみこむ 場所《ばしょ》の 地下《ちか》ふかくで できて、蛇紋岩《じゃもんがん》と いっしょに 地上《ちじょう》へ あがってきた と いわれています。糸魚川《いといがわ》は、フォッサマグナ（本州《ほんしゅう》を 東西《とうざい》に わける 大《おお》きな 溝《みぞ》）の 西《にし》の はしに あたります。石《いし》の 重《おも》さや つやを くらべて 見分《みわ》ける 体験《たいけん》も できます。",
    talk: "遊《あそ》んだ あとに「ヒスイは 重《おも》かった？ 軽《かる》かった？」「どうやって 見《み》つけたの？」と 聞《き》いてみてください。",
    note: "※ 本物《ほんもの》の 川原《かわら》や 海岸《かいがん》で 石《いし》を ひろうときは、ひろって よい 場所《ばしょ》や ルールが あります。小滝川《こたきがわ》と 青海川《おうみがわ》の ヒスイ峡《きょう》（国《くに》の 天然記念物《てんねんきねんぶつ》）では、石《いし》や 植物《しょくぶつ》を とることが 禁止《きんし》されています。かならず おとなと いっしょに、現地《げんち》の ルールを 確《たし》かめてください。ゲームの 石《いし》の 色《いろ》・重《おも》さ・つやは 遊《あそ》びやすく した ものです。本物《ほんもの》は 見《み》た 目《め》だけでは むずかしい ことも あります。"
  };
  const STORY = [
    "ヒスイは、海《うみ》の プレートが 地下《ちか》に しずみこむ ところで、ぎゅっと おされる ような 力《ちから》を うけて できる 石《いし》です。糸魚川《いといがわ》の ヒスイは 約《やく》5億年《おくねん》前《まえ》に できた「世界《せかい》で いちばん 古《ふる》い ヒスイ」と いわれています。",
    "できた ヒスイは、蛇紋岩《じゃもんがん》と いっしょに、長《なが》い 時間《じかん》を かけて 地上《ちじょう》へ うかびあがってきました。",
    "ヒスイは もともと 白《しろ》い 石《いし》で、みどりや むらさきなどの 色《いろ》は、ふくまれる ものの ちがいで 出《で》ます。",
    "ヒスイは 重《おも》くて かたいので、縄文時代《じょうもんじだい》の 人《ひと》たちは、はじめは 石《いし》の ハンマーに つかい、あとで 大珠《たいしゅ》という かざりに しました。",
    "フォッサマグナは ラテン語《ご》で「大《おお》きな 溝《みぞ》」という いみです。ドイツの ナウマン はかせが 見《み》つけて、名前《なまえ》を つけました。糸魚川《いといがわ》は その 西《にし》の はしに あたります。",
    "沖縄《おきなわ》の 近《ちか》くにも、プレートが しずみこむ 琉球海溝《りゅうきゅうかいこう》が あります。沖縄県《おきなわけん》の 資料《しりょう》では、沖縄《おきなわ》の いせきから 糸魚川《いといがわ》で とれた ヒスイが 見《み》つかっているそうです。"
  ];
  const STORY_NOTE = "ゲームの「のぼる」「とびこえる」は えんしゅつで、ほんとうの すがたとは ちがいます。いしの おもさや つやの ちがいも、あそびやすく した ものです。";
  const FINAL = "もっと 知《し》りたく なったら、糸魚川市《いといがわし》の フォッサマグナミュージアムや、糸魚川《いといがわ》ジオパークの ホームページを 見《み》てみよう。";
  const SOURCES = [
    ["糸魚川ジオパーク「ヒスイの生い立ち」パネル", "hisui.geo-itoigawa.com/about/img/panel02.pdf"],
    ["産総研 地質標本館「おすすめ標本ストーリー ひすい」", "gsj.jp/Muse/story/src/story_011.pdf"],
    ["政府広報オンライン「ひすい（国石）」", "gov-online.go.jp/eng/publicity/book/hlj/html/202110/202110_02_jp.html"],
    ["新潟県 糸魚川地域振興局「ヒスイ等の採取」", "pref.niigata.lg.jp/sec/itoigawa_seibi/1356814559754.html"],
    ["新潟県観光協会「ヒスイ探し」「ヒスイ海岸」", "niigata-kankou.or.jp/spot/detail_13134.html"],
    ["フォッサマグナミュージアム（旅マガ新潟）", "tabi-mag.jp/ng0130/"],
    ["産総研 地質ニュース633号「東シナ海における地質構造発達史」（琉球海溝）", "gsj.jp/data/chishitsunews/07_05_08.pdf"],
    ["沖縄県「沖縄の縄文文化」", "pref.okinawa.jp/bunkakoryu/bunkageijutsu/1009673/1009695/1009717/1009719.html"],
    ["ドライブプラザ「石のまち糸魚川の海岸で宝探し」（ヒスイの重さ・色）", "driveplaza.com/trip/michinohosomichi/ver309/"]
  ];

  const put = (id, t) => core.renderRubyText(document.getElementById(id), t, { budoux: true });
  put("intro-text", INTRO.text);
  INTRO.steps.forEach((t, i) => put("intro-step" + (i + 1), t));
  put("intro-safe", INTRO.safe);
  ["origin", "learn", "talk", "note"].forEach((k) => put("adult-" + k, ADULT[k]));
  STORY.forEach((t, i) => put("story-" + (i + 1), t));
  put("story-note", STORY_NOTE);
  put("final-text", FINAL);
  const ol = document.getElementById("sources");
  SOURCES.forEach(([t, u]) => {
    const li = document.createElement("li");
    li.textContent = t;
    const s = document.createElement("span");
    s.textContent = u;
    li.appendChild(s);
    ol.appendChild(li);
  });

  const play = () => {
    core.beep("start");
    core.showScreen("screen-play");
    if (window.HisuiGame) window.HisuiGame.start();
  };
  window.HisuiShell = {
    home: () => core.showScreen("screen-title"),
    finish: () => core.showScreen("screen-story")
  };
  document.getElementById("start-btn").addEventListener("click", () => core.showScreen("screen-intro"));
  document.getElementById("intro-go").addEventListener("click", play);
  document.getElementById("again-btn").addEventListener("click", play);
  document.getElementById("story-back").addEventListener("click", play);
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.addEventListener("click", () => core.showScreen(el.dataset.go));
  });
});
