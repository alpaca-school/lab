"use strict";
// 第2版シェル：starter-kit(LabCore) の画面遷移に、React製ゲーム本体(game.js)をつなぐ。
document.addEventListener("DOMContentLoaded", () => {
  const core = window.LabCore;
  if (!core) return;
  core.init();

  const INTRO = {"text": "ヒスイの つぶと 糸魚川《いといがわ》の だんそうを たんけん！ かべの 左《ひだり》と 右《みぎ》で、なにが ちがうかな？", "steps": ["◀ ▶ ボタンで あるいて すすむ", "かべの 左《ひだり》と 右《みぎ》、われめを タップして しらべる", "東《ひがし》へ すすんで、まるい いわを さがす（3つ みつけたら クリア）"], "safe": "まちがえても だいじょうぶ。なんども しらべて いいよ。"};
  const ADULT = {"origin": "『フォッサマグナ たんけん たい』は、「ひすいの つぶ、ちじょうへ！」の スピンオフです。糸魚川《いといがわ》に ある 断層《だんそう》（フォッサマグナの 西《にし》の ふち）を、歩《ある》いて 見《み》つける 体験《たいけん》を 試作《しさく》しました。", "learn": "学《まな》べること：糸魚川《いといがわ》の 断層《だんそう》は、日本列島《にほんれっとう》の 地質《ちしつ》を 東《ひがし》と 西《にし》に 分《わ》ける 大《おお》きな 断層《だんそう》で、フォッサマグナの 西《にし》の ふちです。断層《だんそう》を はさんで、とても 古《ふる》い 地層《ちそう》と ずっと 新《あたら》しい 地層《ちそう》が となりあって います。東《ひがし》へ 歩《ある》くと 枕状溶岩《まくらじょうようがん》が 見《み》られ、そこが むかし 海《うみ》の そこだった ことが わかります。", "talk": "遊《あそ》んだ あとに「かべの 左《ひだり》と 右《みぎ》は どう ちがった？」「まくらの かたちの いわは どうして できるの？」と 聞《き》いてみてください。", "note": "※ ゲームの 絵《え》（かべ・いわ・ 道《みち》）は、わかりやすく かいた ものです。本物《ほんもの》の 色《いろ》や 形《かたち》とは ちがいます。年《ねん》の 数《かず》は、資料《しりょう》で ちがいが あるため のせていません。現地《げんち》（フォッサマグナパーク）は、12月《がつ》ごろから 4月《がつ》はじめまで 雪《ゆき》の ため 入《はい》れない と 紹介《しょうかい》されています。行《い》く 前《まえ》に 最新《さいしん》の 情報《じょうほう》を 確《たし》かめてください。"};
  const STORY = ["糸魚川《いといがわ》には、フォッサマグナの 西《にし》の ふち「糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》」の 断層《だんそう》が あります。日本列島《にほんれっとう》の 地質《ちしつ》を 東《ひがし》と 西《にし》に 分《わ》ける 大《おお》きな 断層《だんそう》です。", "断層《だんそう》を はさんで、とても 古《ふる》い 地層《ちそう》と、ずっと 新《あたら》しい 地層《ちそう》が となりあって いて、ちがいを 見《み》くらべる ことが できます。", "断層《だんそう》から 東《ひがし》へ 歩《ある》くと、枕状溶岩《まくらじょうようがん》が 見《み》られます。", "枕状溶岩《まくらじょうようがん》は、水《みず》の 中《なか》の ふんかで できる 岩《いわ》です。だから、むかしの フォッサマグナは 海《うみ》の そこだった ことが わかります。", "この 断層《だんそう》は、2021年《ねん》3月《がつ》に 国《くに》の 天然記念物《てんねんきねんぶつ》に なりました。たいせつに まもられて いる 場所《ばしょ》です。", "フォッサマグナは ラテン 語《ご》で「大《おお》きな 溝《みぞ》」と いう いみです。"];
  const STORY_NOTE = "ゲームの かべや いわの 絵《え》は あそび 用《よう》です。ほんものの 色《いろ》や 形《かたち》とは ちがいます。";
  const FINAL = "もっと 知《し》りたく なったら、糸魚川《いといがわ》ジオパークや フォッサマグナミュージアムの ホームページを 見《み》てみよう。まえの ゲーム「ひすいの つぶ、ちじょうへ！」も あそんでね。";
  const SOURCES = [["糸魚川ジオパーク パンフレット（フォッサマグナの説明）", "geo-itoigawa.com/wp-content/uploads/2025/08/GeoparkPamphlet.pdf"], ["新潟県「フォッサマグナ（糸魚川-静岡構造線）大断層見学」", "pref.niigata.lg.jp/green2rhythm/370588.html"], ["新潟県「糸魚川ユネスコ世界ジオパーク」", "pref.niigata.lg.jp/green2rhythm/370582.html"], ["糸魚川ジオパーク「ヒスイの生い立ち」パネル（前作の出典・ナウマンの命名）", "hisui.geo-itoigawa.com/about/img/panel02.pdf"], ["旅マガ新潟「フォッサマグナパーク」（見学できる時期）", "tabi-mag.jp/ng0380/"]];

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
    if (window.TankenGame) window.TankenGame.start();
  };
  window.TankenShell = {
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
