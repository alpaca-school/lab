# WORKLOG: mirai-yamahoko

## 2026-12-24 Claude（初版）
- 佐渡山さんの「制作開始」を受けて、DESIGN_mirai-yamahoko.md をもとに全7場面の初版を作成。
  - 設計書では「ひく」の場面を先に実機で見てもらう順番だったが、今回は全場面をまとめて作った。
- 構成：React 18 + three 0.160.1（esbuildで game.js に束ねる）。3Dは見る場面だけ、指操作は2D。
- キャラは shared/characters のサラバンジ（はっぴは このゲーム側で追加。共通ファイルは変更していない）。
- ビルド（リポジトリ直下。react, react-dom, three@0.160.1, esbuild を入れた場所を NODE_PATH に指定）:
  `esbuild mirai-yamahoko/src/main.jsx --bundle --minify --format=iife --target=safari15 --legal-comments=eof --define:process.env.NODE_ENV='"production"' --outfile=mirai-yamahoko/game.js`

### 確認したこと（ヘッドレスChromium）
- 390×560 / 390×650 / 390×760 / 375×560 / 1280×800 で、タイトルから出典まで通しプレイ。ページエラーなし、44px未満のボタンなし。
- 「ひく」で3回はずすと おたすけに切りかわる。消音ボタン、ホームへ戻る、つづきから表示（390×650）。
- ルビ付き漢字の学年チェック（kanji-dataの学年表。2020年の改定前の表）。5年生をこえるのは 中核語の 鉾・祇・辻 と 地名の 那覇。沖・縄は現行では4年生。

- ラボの見切れチェック（lab_mobile_qa v1.1）：390×625 と 375×560 で NG 0件（各40画面）。町の地図の重なり、「ひく」の輪、出典一覧、つづき合図を直した後の結果。
  - 作業場所の手順コピーに「ボタンが消えたら飛ばす」指定（optional）を1か所足して実行した。正本は変更していない。
  - 390×560／390×650／390×760／1280×800／横広げ は、このチェックでは未実施（上の通しプレイは修正前の版）。

### 未確認
- iPhone実機（指の操作、音、読み上げ、Safariのバーで隠れないか、3Dの重さ）。
- 390×625、横向きの小さい画面、prefers-reduced-motion の見た目。
- 「めんそーれ＝いらっしゃい」はJLectと琉球新報の記事で確認（公的資料ではない。日常会話では あまり使わないという指摘もある）。
- ラボ共通CSSにより「ラボ いちらん」ボタンは今は表示されない（共通側の一時措置のまま。変更していない）。
- BudouXはCDN読み込み。読めない場合も本文は出る。
- アイコンは仮のSVG。

## 2026-12-24 ChatGPT（引き継ぎ）
- DESIGN_mirai-yamahoko.md、WORKLOG.md、HANDOFF.md を指定ブランチから読み、引き継ぎ内容を確認した。
- 次の作業は佐渡山さんのiPhone実機試遊と感想の反映、アイコン、未実施の品質確認。
- この時点ではゲーム本体の変更・再ビルド・再テストは行っていない。
- mainの変更、PR、公開、ラボ一覧への追加、ブランチ削除は佐渡山さんの承認後。強制pushは行わない。

## 2026-12-24 ChatGPT（開発中公開準備）
- 佐渡山さんの「開発中で公開して」「進めて」を受け、開発中の試遊版として公開する方針を確認。正式公開への昇格ではない。
- GAME_CONFIG.json: status=開発中、visible=true、sort_order=390。noindex維持。既存ゲーム本体・共通ファイルは変更しない。
- 公開標準第2版・SECURITY.md・同種先例を確認。ゲーム公開用JSのblob SHA (2a26c63c) とローカル取得物が一致し、node --check合格。前担当の通しテストおよび2画面の見切れ検査は引き継ぐ。
- 今回のChromiumは実行バイナリが欠け、再通しQAは実行不能。未検証の画面サイズ、独立レビュー、iPhone実機の操作・表示・音・読み上げは引き続き未確認。正式版完了とはしない。
- 公開先予定: https://lab.alpaca-school.okinawa/mirai-yamahoko/ 。main反映・Pages success・一覧表示は別途確認後記録する。

### 開発中公開・結果（同日）
- main: dca73017eac224571cdc7b0126a0dd3df6e2a178（対象フォルダの追加と一覧 index.html のフォールバックカードのみ）。変更前main: 37747532678a6d9dea3e7c5b8f855aba8470d3ce。PR・強制push・ブランチ削除なし。
- Pages: https://github.com/alpaca-school/lab/actions/runs/51497442460、head SHA一致、success。
- Google Sheets表示設定 lab!A45:M45 に mirai-yamahoko / 開発中 / TRUE / 390 を登録し、読み戻し・入力規則確認済み。
- 公開URL HTTP 200、ページタイトル取得成功。実際のラボ一覧で『開発中・アイデア募集中』カードと作品URLの掲載を確認。
- クラウドChromeではWebGLが無効のため THREE.WebGLRenderer のコンテキスト生成に失敗し、紺色の空画面。ゲームの起動成功・通しプレイは未確認。iPhone等のWebGL対応端末で試遊する必要あり。正式公開完了ではない。
- WebGL非対応時の明示的な案内と2D代替表示、実機QA、見切れ全条件確認は次回課題。
