# WORKLOG — jidai-tanken（時代たんけん）

## 2026-12-16 初版（素地を作る側）
- 設計：DESIGN_jidai-tanken.md（C案 探検）。佐渡山さん承認「1→C案 2→はい 3→はい」、「制作して」の合図で制作
- 技術：Vite + React 18 + three 0.160（3D）+ vite-plugin-singlefile → index.html 1枚。lab-core.js は同じフォルダ。source/ にソース一式
- 内容：ハブ「ねんぴょうの ひろば」＋5つの時代の町（戦国／秦と漢／三国／宋／琉球と明）＋「いまの沖縄」（3人をかけらで助ける）→「わたしの みらいの沖縄」カード
- カギ（kagi）は lab/shared/characters の3Dデータを利用
- BGM は Web Audio のみ（外部素材なし）。ふりがなは LabCore.renderRubyText（《》）
- 事実：おとなの方へ画面に出典6件（秦の統一、魏蜀呉、宋江と水滸伝、琉球と明の交流など）。人物の発言や戦いの人数、現在の統計は使っていない

## 設計からの変更点
- ★3つ目の条件：「もちものを使い切る」→「ずかんカードを全部あつめる」に変更
- ハブのとびら・文字は ひらがな中心（漢字は5年生まで、用語はふりがな付き）
- とびらの柱を細くして、歩ける幅を確保（5つのとびらの間を通ってゲートへ行ける）

## QA（Playwright・swiftshader）
- 390×560 / 390×650 / 390×760：タイトル→5つの町→年表そろえ→ゲート→いまの沖縄→エンディング→ずかん まで通しでクリア、コンソールエラー0
- 1280×800：スマホ幅の枠で表示（見た目確認のみ）
- ふりがな lint：子ども向け本文の抜けは0（残りは おとな向け・aria-label）

## 未了（承認待ち）
- iPhone 実機確認
- 作業用ブランチ work/jidai-tanken への push、PR、公開、ラボ一覧への追加（visible:false で開発中）は佐渡山さんの承認後

## 2026-12-16 引き継ぎ
- 佐渡山さん承認：ChatGPTへ引き継ぎ、作業記録と push。作業用ブランチ `work/jidai-tanken` に `jidai-tanken/` フォルダだけを push（main・PR・公開・ラボ一覧には触れない）
- ChatGPTの作業は、このブランチ内だけ。作業したら日付つきでここに追記する

## 2026-12-16 琉球王国5時代版への方向転換（未公開）
- 佐渡山さんから旧版の公開停止と、第一尚氏・第二尚氏を中心にした琉球史5時代版への変更を指示された。続けて「これで進めてください」と制作方針承認。
- 新たな設計案 `DESIGN_RYUKYU_5_ERAS.md` とシナリオ `SCENARIOS_RYUKYU_5_ERAS.md` を作成。元の中国史版のsource/indexは削除・変更していない。
- 史実の候補は沖縄県・県立図書館・首里城公園・文化庁の公開資料に限定し、会話・頼みごとは創作と区別する方針。
- **新作ゲーム実装・Vite build・lab_publish・ふりがなlint・画面通しQA・iPhone実機QAは未実施。** 新版を動くものとして扱わない。
- **公開停止**：main・PR・公開・ラボ一覧の可視化は未実施。開発ブランチ内の企画書とシナリオのみ更新。公開の再承認は未取得。

## 2026-12-16 琉球史データの作業用下書き
- `source/src/ryukyu-history.js.new` に、5つの時代・王名・代表年・出典6件・各町の創作ミッションを記述した。新ソースはまだゲーム本体から参照しておらず、ビルド・画面QAは未実施。
- 元の `source/src/data.js`・`App.jsx`・`engine.js`・`index.html` は変更しなかった。**旧内容の誤公開防止のため、新データの差し替え・公開は未実施**。

## 2026-12-16 琉球王国版ソースを作業ブランチに反映（公開しない）
- GitHub作業先：alpaca-school/lab / work/jidai-tanken / jidai-tanken/ のみ。
- 既存ファイルの変更に先立ち、source/src/data.js.new、engine.js.new、App.jsx.new、style.css.new、source/index.html.new を作成したうえで各ソースを差し替えた。旧版のGit履歴は残る。
- source/src/data.js：5時代（三山／尚巴志／尚円／尚真／尚寧と尚泰）・時代ごとの創作ミッション・5つのかけら・図鑑計10枚・おとなの方へ出典6件へ変更。最後の時代では1609年と1879年の2つの記録を別々に収集する。旧セーブと区別するキーに変更。
- source/src/engine.js：以前の中国史風の5町の装飾を、琉球史の模式的なジオラマへ変更。第5章では1609・1879の年号札を別々に置く。iPhone対策としてpixelRatio最大1.5、描画30fps上限。建築物・衣装の復元考証は未実施であり、史実再現と主張しない。
- source/src/App.jsx・style.css：歴史時代の扉名、年表ヒント、BGM音階、未来カードの言葉を更新。3Dタップ補助の「つぎの ばしょ」48px以上ボタンを追加。source/index.htmlはタイトルを更新しnoindexは保持。
- 静的検査：data.jsとengine.jsのJavaScript構文PASS。5章の要求物取得可能、図鑑カード2枚ずつ取得可能、出典6件、子ども向けdata.jsのルビ未設定0件。screen-intro / screen-adult、noindex、旧セーブ分離を確認。検査の細目はQA_RYUKYU.md。
- **未実施**：Viteビルド・lab_publish・既存lint.mjsの実行・4サイズのブラウザ通しQA・iPhone実機QA・承認済みPNGアイコン反映。作業環境からgithub.comへのDNSアクセスができずnpm依存も未導入のため、ビルド/画面QAを実施できなかった。静的PASSは完成判定ではない。
- **旧ビルド成果物 jidai-tanken/index.html は旧版のまま**。main変更、PR作成、公開、ラボ一覧への表示変更はいずれも未実施。公開停止を継続する。

## 2026-12-16 公開承認・main反映
- 佐渡山さんの「公開してリンク開けるようにしてください」により公開承認を取得。
- GitHub Actionsで `npm i`、`node lint.mjs`、`npx vite build`、`tools/lab_publish.py` が成功。Playwrightの4サイズ（390×560 / 650 / 760、1280×800）のタイトル→説明→3D起動スモークテストが成功。通しプレイ全工程とiPhone実機は未実施。
- 初回のQAは `App.jsx` の補助ヒントがモード初期化より前に呼ばれたため失敗。初期化済みモードのみ表示する修正後、再QAで成功。
- 作業ブランチの最新ビルドHTMLを `jidai-tanken/index.html` に生成し、mainへ `jidai-tanken/index.html` と `jidai-tanken/lab-core.js` の2ファイルのみ反映。他ゲームやラボ一覧の表示設定は変更していない。
- mainコミット: `dfab0c1d9609ee8beff7872dff1975bbe407d204`。公開予定URL: https://lab.alpaca-school.okinawa/jidai-tanken/ 。main側の新HTMLとnoindexをGitHubで検証。公開URLそのものはこの環境のWebアクセスで未確認。
- テスト用ワークフロー `.github/workflows/jidai-tanken-build.yml` はworkブランチのみ。mainへは反映していない。

## 2026-12-16 ヒント・ルビ・ラボ公式ファビコン（公開版更新）
- 夕焼け工房（glaze-workshop-qa）の💡ヒント開閉UIを参照。「つぎの ばしょ」による自動移動を廃止し、「💡 ヒント」→文章と3Dの光る目印→「✕ とじる」に変更。
- ルビを第2版・starter-kit README/QA_CHECKLISTと照合。`ruby.jsx` のLabCore不在時もDOMのruby/rtを出すフォールバック、ボタンや見出しのR適用、子ども向け語句の漢字＋ルビ変換を実施。第6学年以降の「違」「割」はひらがなに戻した。3D Canvas看板はHTMLルビ不可のためひらがな表記。
- テストでは4サイズ（390×560、390×650、390×760、1280×800）でヒント開閉、タップ領域、初期表示、タイトル・説明・ヒントDOMに実ruby/rtがあることを確認。iPhone実機QAと最終画面までの通しプレイは引き続き未実施。
- 公式ラボトップページのファビコン `lab-alpaca-approved-icon-20261209.png` を参照し、ゲームのsource/index.htmlに `rel=icon` と `apple-touch-icon` を設定。元の `data:,` は削除。公式アイコン画像本体はmainのルートに既存。
- GitHub Actionsで `npm i` / ruby lint / Vite build / 4画面ブラウザヒントQA成功。公開mainにビルド済み `jidai-tanken/index.html` だけ更新、commit `a651555dcdfefac58bbb914eb4b0fa245858afb1`。表示先 `https://lab.alpaca-school.okinawa/jidai-tanken/`。GitHubでmain内のファビコン・ヒントを確認、URLのHTTP到達は別途未確認。

## 2026-12-16 振り返り：Claude Code → ChatGPTの制作連携
- ユーザーからの所感：「Claude Codeで形を作ってからChatGPTへ引き継ぎ、チャットで改修を重ね、元の内容を沖縄版へ変える連携がよかった。編集もしやすく、今後も活かしたい」。
- 今回の確認できる工程：Claude Code等による初期ゲームをGitHub作業ブランチに保存 → ChatGPTが既存ソースと設計・作業記録を参照 → 中国史中心の5章を琉球王国の5章へ設計変更 → ヒントやルビなどを対話で改修 → GitHub Actionsでビルド・一部QA → 公開承認後にmainへ反映。
- 今後の再利用候補（提案）：①最初の1ステージと操作基盤を作る ②設計書・WORKLOG・QA・出典・未完了事項を引き継ぐ ③内容変更はデータ・ゲームエンジン・UIを分けて改修 ④ユーザーの試遊コメントを小刻みに反映 ⑤ビルド・ruby/rt・複数画面の自動QAをゲートにする ⑥本番公開とiPhone実機QAの状態を区別する。
- この評価はユーザー自身の振り返りであり、定量的な効率改善・作業時間削減は未計測。全通しプレイとiPhone実機QAも未完了。汎用手順として標準化する際には別案件で再現性を確認する。
