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
- 完了（同日）：PR #52 を、確認済みの先頭 03dc346 のままマージ（マージコミット 2dd513e）。自動チェック2件（静的構造・ブラウザ動作）成功、Pages反映成功。
- 公開URL確認：`lab.alpaca-school.okinawa/hisui-itoigawa/` を開き、タイトル→お話（ふりがな表示）まで動くのを確認。
- ラボ一覧：Sheets `lab` シート41行目に game_id=hisui-itoigawa、status=開発中、visible=TRUE、sort_order=350 を追加（重複なしを確認、読み戻しOK）。実際の一覧の「ただいま開発中」に表示されるのを確認。
- 戻し方：一覧から外すだけなら41行目の visible を FALSE。ゲームごとなら PR #52 を revert。
- ブランチ削除・ChatGPT側のマージ・Layer 1への記録は未実施（承認待ち）。

## 2026-12-20 ChatGPT側コミット 21acdd4 の確認（Claudeが実施）
- 範囲：第2版フォルダに入っていたのは、starter-kitの画面だけの `index.html`（石の絵文字1つに「ぬらす・もつ・ヒスイかも？」）、lab-core、事実の確認表、QAチェックリスト。初版のゲーム（のぼる・ジャンプ・石ひろい）は入っていない。
- 動作：390×760/650/560・1280×800で通して操作でき、コンソールエラーなし。ボタンは44px以上（出典のURLリンクのみ高さ20px）。390×560では「はじめにもどる」が画面外。
- 不足：BGM（Web Audio）なし、共通CSS未読み込み、出典は市サイトのトップ2件のみ、タイトルのふりがな「ひすい→ヒスイ」は不要。
- ChatGPT自身の記録：実機・表示QAは未完了（ブラウザからlocalhostに届かない）。所要約2分は、ゲームを作り直さず1画面に絞ったため。
- 所感：今回の比較は「同じ引き継ぎ書から両方が第2版を作る」条件で、「Claudeが作ったものをChatGPTが直す」連携の比較ではない。分担するなら、Claudeがゲームを作って動かして確認し、ChatGPTは文章・出典・アイコン・一覧追加など画面を見なくてよい修正を担当する案。
- 次：「感動、盛り上がりがない」の直し（石を見つけた瞬間・のぼり切り・溝を越えた後の演出）。フォッサマグナとのつながりは、事実表 #8（大きな溝・ナウマン・糸魚川—静岡構造線が西の縁）の範囲で、ジャンプ後の看板などで強める案。
