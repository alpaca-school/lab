# WORKLOG：hisui-itoigawa

| 日付・時刻 | 誰が | 内容 |
|---|---|---|
| 2026-12-20 | Claude | 初版（試作）を作成。Canvas/SVG/Reactでスマホ縦画面。通しプレイ・エラーなしを確認（headless Chromium）。実機は未確認 |

## 2026-12-20 Claude（work/hisui-itoigawa-claude）第2版 v2/
- 開始 15:20:13 JST（佐渡山さんの「開始」）／終了 15:38:32 JST（約18分）
- v1（hisui-itoigawa/ 直下）は変更なし。v2/ に初版のソースをコピーして作成
- starter-kit の lab-core.css/js・icon.svg を v2/ に取り込み。index.html は starter-kit の画面構成（title/intro/adult/play/story/final）。ゲーム本体(React)は screen-play の中に載せ、shell.js が window.HisuiGame / HisuiShell でつなぐ
- ふりがなは《》記法。React側のKコンポーネントも LabCore.renderRubyText を呼ぶ
- BGM：audio.js にWeb Audioのみで追加（外部素材なし）。ミュートで止まる
- noindex、lab-common.css 読み込み、出典9件、FACTS.md（事実の確認表）
- タップ領域：ゲーム内ボタンに min-height:44px。音・ホームボタンは 44px 以上
- ゲームのCSSの btn/hud/screen を gbtn/ghud/gscreen に改名（lab-core.css と衝突するため）
- ビルド：`cd hisui-itoigawa/v2 && npm i && node build.mjs`（game.js, game.css を出力。どちらもコミット済み）
- 注意：index.html は `../../lab-common/` と `../../`(ラボ一覧) を参照。v2/ をゲームフォルダ直下へ移す時は `../` に直す
- 注意：starter-kit の `.app-shell` は 1280×800 で下が4px切れる → shell.css で高さを補正
- QA（Playwright・自作のタップ44px/はみ出し確認。通しプレイ→結果→出典→もう一度→ホーム）：390×760/650/560、1280×800 で致命的NG 0。残りは「石の当たり判定の箱が画面端に数px」「最終ページのボタンが下にスクロールすると届く」(INFO)
- 未実施：正本の lab_mobile_qa.py（GitHubから取得できず404）、漢字学年の自動チェック（手作業でルビ付け）、iPhone/Android実機
- 手戻り：QAで直した回数 3（①ボタン高さ39px→44px・1280×800下切れ ②結果画面でボタンが石アイコンに重なる・段落の間隔 ③石が右端にはみ出す）。ほかに、自分の置換スクリプトの誤りでソースを壊し、v1から戻してやり直し1回

## 2026-12-20 リリース作業（開発中として掲載）
- 佐渡山さんの指示：「今の状態でリリース。公開中ではなく開発中」。実機（iPhone）確認は未実施のまま、本人の了承で進めた（例外として記録）。
- 配置：ラボの静的チェック（ゲームHTMLはフォルダ1階層目）に合わせ、第2版を `hisui-itoigawa/` 直下へ移動。共通CSS・ラボ一覧リンクのパスを `../` に修正。
- 初版（v1）は公開ツリーから外し、ブランチ `work/hisui-itoigawa-v1`（72e9f07）と履歴に残した。
- 確認：`tools/lab_static_check.mjs` OK、通しQA（390×760/650/560・1280×800）で操作エラーなし、個人情報・鍵の文字列なし。
- 未確認：実機、公式の lab_mobile_qa.py、漢字の学年の自動確認。
