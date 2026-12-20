# しずくのたび｜ChatGPTへの引き継ぎ

- ゲームID：shizuku-no-tabi
- リポジトリ：alpaca-school/lab（公開）
- 作業ブランチ：work/shizuku-no-tabi（2026-12-20 に PR #53 で main へマージ済み、マージコミット a6d17ca）
- 公開状態：**「開発中」として公開済み** https://lab.alpaca-school.okinawa/shizuku-no-tabi/ ／ ラボ一覧（Sheets lab タブ 42行目、game_id=shizuku-no-tabi、sort_order=360）。本公開（status=公開中）は未承認
- 状態：試作（面白さの検証用）。ラボ一覧には「開発中」で掲載中（本公開は未承認）
- **このファイルが引き継ぎの正本。** 別チャットへの依頼は「alpaca-school/lab の shizuku-no-tabi/HANDOFF.md を読み、「次の作業」の続きを進めて」の一文で足りる。経緯は WORKLOG.md、全体の記録は Obsidian Layer 1（アルパカすく〜る/2026-12-20-しずくのたび-制作・公開作業記録.md）。同じ内容を別の場所に書き写さない
- Claudeでの試遊ページ：https://claude.ai/artifact/VELHMwTcKi3foF5kbZDCTL

## ねらい
雨粒「ポタ」になって、沖縄の森・石灰岩・洞窟・湧き水・海・雲を旅する。IQ80くらいの子がスマホ縦画面で、勉強させられている感なく遊びながら地下水のしくみを知る。

## フォルダの中身
```
shizuku-no-tabi/
  index.html            ← ビルド済み（1ファイル、React込み、そのまま開いて遊べる）
  HANDOFF.md / WORKLOG.md
  source/               ← 開発用ソース（Vite + React 18）
    package.json  vite.config.js  index.html  scripts/copy-dist.mjs
    src/
      main.jsx        入口（lab-core.css/js と BudouX を読み込み）
      lab/            ラボ Starter Kit の原本コピー（lab-core.css / lab-core.js。コミット f9295dc の starter-kit/ から無改変）
      App.jsx         画面（タイトル・お話・おとなの方へ・ステージ選択・プレイ・結果・ずかん・最後のページ）React。漢字《かな》でルビ
      engine.js       ゲーム本体 createGame()（canvas：物理・当たり・描画・入力）
      stages.js       ステージのデータ(STAGES)と数字(MEDIUM, BREAK_SIZE, MAX_SIZE)、スタンプ/★の一覧
      sfx.js          効果音（WebAudioのビープ。音声ファイルなし）
      style.css       画面のCSS
  qa/qa_shizuku.py      自動プレイQA（Playwright）
  qa/run_mobile_qa.py   ラボ標準 lab_mobile_qa に「自動で最後まで遊ぶ」手順(eval)を足して実行する薄いラッパー
  qa/shizuku.steps.json lab_mobile_qa の手順（全13画面：タイトル→お話→プレイ1→結果1→…→最後→おとな→せつめい→選択→ずかん）
```

## 素材
- 画像・音声ファイルは**ありません**。キャラ・背景はすべて canvas で描画、効果音は WebAudio の合成音、アイコンは絵文字（🌳🌊💧🕳️☁️🦙）
- フォントは端末の標準（Hiragino Maru Gothic / BIZ UDPGothic / Yu Gothic / Meiryo）。外部フォント・外部通信なし
- 将来ラボの共通キャラ（lab/shared/characters）や絵柄に合わせる場合は、engine.js の drawDrop() とステージ描画部を差し替える

## 依存ライブラリと設定
- 実行：react ^18.3.1、react-dom ^18.3.1、budoux 0.8.4（固定。長文の折り返し。第2版§29）
- 開発：vite ^5.4.21、@vitejs/plugin-react ^4.7.0、vite-plugin-singlefile ^2.3.4
- 設定：source/vite.config.js（base './'、react と singlefile プラグイン。deigo-sarabanji と同じ）
- Node 18 以上（作成時は Node 22）

## 起動方法・ビルド方法
```
cd shizuku-no-tabi/source
npm install
npm run dev       # 開発サーバー（スマホ実機は同じWi-FiでURLを開く）
npm run build     # dist/index.html を作り、../index.html（ゲーム直下）に自動コピー
```
- 公開側（ラボ）が読むのは、ゲーム直下の index.html（ビルド済み）。ソースを直したら必ず `npm run build` してから一緒にコミットする
- node_modules/ と dist/ はコミットしない（.gitignore済み）
- 自動プレイQA：`python3 qa/qa_shizuku.py`（Playwright と Chrome が必要。終了コード 0 で合格）

## 遊び方（コア）
- 指を左右にドラッグ → ポタが指のほうへ流れる
- タップ → 近くの仲間の雨粒を引き寄せて合体し大きくなる（ステージ3だけ「ふわっと のぼる」。押した瞬間に上昇）
- ★ → ガンジューが起きて豆知識（読む間は時間が0.2倍。タップで閉じる／7秒で自動）
- 失敗なし：海に出ても水蒸気→雲→また雨（水の循環がやり直し）
- 詰まり防止：3秒動けないと、ひと回り小さくなって抜ける

## 実装済み機能
- タイトル／ステージ選択（3つとも最初から選べる）／結果（スタンプ・もういちど・つぎへ）／ずかん（スタンプ5種・★9個、localStorageに保存）
- ステージ1「やんばるの もり」：葉・土・かたい岩。分かれ道（左＝土の道→「森のたくわえ」／右＝川→「うみ」）
- ステージ2「なんぶの せっかいがん」：石灰岩→洞窟→泥岩。大きさ5未満＝泥岩の上を流れて「わきみず」、5以上＝泥岩をやぶって「ふかい地下水」
- ステージ3「くもへ のぼろう」：海から水蒸気になってタップで雲へ
- 仲間の雨粒（合体で大きさ1〜10）、★9個（豆知識）、ガンジュー、効果音（🔊/🔇）、パーティクル、画面ゆれ、操作ヒント（最初の数秒）

## 動作確認結果（2026-12-20・第2版/Starter Kit 対応後）
- `qa/qa_shizuku.py`（Chrome、Playwright）：3ステージとも自動プレイでクリア（①うみ ②ふかい地下水 ③くも）、JSエラー 0。横スクロールなし：390×844・375×667・360×640。HUDのはみ出しなし
- **lab_mobile_qa（ラボ標準の見切れチェック）**：`python3 qa/run_mobile_qa.py <lab_mobile_qa.pyのパス> qa/shizuku.steps.json --sizes 390x625 --out qa-out`
  - 13画面（タイトル・お話・プレイ×2・結果×3・最後のページ・おとなの方へ・せつめい・ステージ選択・ずかん）を、実際に最後まで遊んで通す
  - サイズ 390×560／390×625／390×650／390×760／375×560／1280×800：**NG 0件**
  - 横広げ（--wide）390×625／390×560／375×560／390×760／1280×800：**NG 0件**
  - 44px未満のボタン・画面外・重なり・横スクロール・未処理ルビ：なし（長いページは「▼ したに つづきが あるよ」の合図つき）
- 目視：タイトル・お話・プレイ（★の吹き出し）・結果・最後のページ・おとなの方へのスクリーンショットを確認
- ビルド：`npm run build` で index.html を再現（約607KB）

## 第2版・Starter Kit との対応（2026-12-20）
| 項目 | 状態 |
|---|---|
| lab-core.css/js（Starter Kit原本）の利用、Visual Viewport（--app-height） | ✅ `source/src/lab/` に無改変コピー、LabCore.init() |
| タイトル「← 🔬 ラボ一覧」、最後のページに ホームアイコン（aria-label）・もう一度・ラボ一覧 | ✅ |
| 📖 せつめい（role=dialog, aria-modal, とじる） | ✅ |
| お話（§13.4）・おとなの方へ（§13.4、出所は事実のみ・学校名なし） | ✅ |
| ルビ（漢字《かな》）＋BudouX 0.8.4 | ✅（学年照合は未照合） |
| 📚 出典・参考文献（実際に使った資料8件、target=_blank rel=noopener noreferrer） | ✅ |
| viewport から maximum-scale/user-scalable=no を除去、noindex | ✅（ピンチ拡大の実機確認は未） |
| タッチ領域 44px 以上（HUDの⬅🔊含む） | ✅ lab_mobile_qa で確認 |
| 見切れチェック（lab_mobile_qa） | ✅ NG 0 |
| game_id／Sheets lab タブ／data-game-id／lab-common.css・lab-intro.js | ⏸ 承認後（一覧登録の作業） |
| iPhone実機・Safari・回転・ピンチ拡大 | ❌ 未実施 |

## BGM・お話（2026-12-20追加）
- BGM：音声ファイルなし、WebAudioの合成（琉球音階）。画面ごとに雰囲気を変える（お話・タイトル=calm／ステージ1=forest／2=cave／3=sky）。音ボタン（🔊/🔇）と連動、タブが裏に回ると停止。最初のタップで音のロック解除（sfx.js: unlockAudio / setBgmMood）。**iPhone実機でBGMが鳴るかは未確認**（第2版§13.4の注意）
- お話：3ページの紙芝居（空からぽとん／ガンジューとであう／あそびかた）。「とばして はじめる」あり、タイトルの「🦙 お話」から読み返せる。ポタとガンジューのお話は創作（おとなの方へに明記）

## 未実装・未確認
- **iPhone実機での確認はまだ**（ドラッグの追従、タップの合体、音、ガンジューの吹き出しの読みやすさ）
- 漢字の学年照合：5年生までの漢字にルビ・6年以上はひらがな、で書いたが、**学年別漢字配当表との機械照合は未実施（未照合）**。例外として「石灰岩・泥岩・沖縄」を中核語としてルビ付きの漢字で表示。出典リストの資料名とURLは書誌情報のため漢字のまま
- 宮古島の地下ダムステージ（おまけ案）は未実装
- ラボ共通のキャラ・絵柄・ゲーム一覧への登録（game_id・Googleスプレッドシート labタブ・data-game-id・lab-common.css/lab-intro.js 読み込み）は**承認が必要なため未対応**。いまは単体の index.html で動く（ラボ一覧リンクは https://lab.alpaca-school.okinawa/ の絶対URL）
- 第2版 §24「公開完了の定義」は未達（iPhone実機・Safari・回転・ピンチ拡大・公開前チェックは未実施）
- BGMは簡易版（ランダムな旋律）。曲としての作り込み・音量バランスは実機で調整が必要
- 図鑑のカード見た目は最小限

## 既知の問題・注意
- 地層の配置・速さ・大きさの数字、「ふかい地下水」の場面は**あそびやすさのための仮設定**。事実として出さない
- 豆知識は一般的な説明に限定。具体的な洞窟名・湧水名（玉泉洞、垣花樋川など）は画面に出していない。出す場合は「事実の確認表」で確認してから
- ステージ3は連打ゲーム気味（押した瞬間に上昇）。難しさは実機で調整が必要
- 泥岩をやぶる大きさ BREAK_SIZE=5 が適切かは未検証（仲間が足りないと「もっと あつめよう!」と出る）
- 大きい粒でせまい所に当たると、詰まり防止で小さくなる（意図した保険）
- 画面の高さが違う端末でカメラの見え方が変わる（縦の見える範囲は viewH で計算）
- window.__game はQA用のデバッグ口。公開前に外すかどうか判断してよい
- ビルド済み index.html は約600KB（BudouXの辞書データが約440KB）。重ければ、長文だけCSSの折り返しにして外す案もある
- 画面の文字を canvas に描く部分（ステージ内の「つち」「でいがん」、スタンプ名など）はルビを付けられないため、ひらがなだけにしている
- `npm audit --omit=dev` の moderate 2件（uuid, gaxios）は budoux のCLI用の依存。ブラウザ用バンドルには含まれない（index.html に該当コードなし）

## 守ること
1. 「開発中」→「公開中」への切り替え（本公開）は、依頼者の承認があるまでしない。他のゲームのフォルダ・共通ファイルは変更しない
2. 未確認の事実は画面に出さない（仮設定は仮設定と書く）
3. 長い説明を読ませない。操作しながら遊び方が分かるようにする
4. 失敗しても気軽にやり直せる作りを保つ
5. 個人情報の収集・課金・管理機能は入れない
6. 作業ごとに WORKLOG.md に記録し、この「未実装・未確認」を更新する

## 次の作業（優先順）
1. iPhone実機で操作感の確認（ドラッグ、タップ、音、★の吹き出し、ピンチ拡大、回転）→ 結果を WORKLOG.md に
2. 漢字の学年別配当表との機械照合（未照合のまま）
3. BREAK_SIZE とステージ3の難しさの調整
4. 宮古島の地下ダムステージ（おまけ案。出典は内閣官房「日本の地下水」宮古島の抜粋）
5. BudouX 除去の実験（ブランチ exp/shizuku-no-budoux、627KB→202KB、QA合格）：iPhone Safari で長文画面の折り返しを確認 → 問題なければPRで公開版へ反映
6. 本公開（開発中→公開中）の判断：独立レビュー・Safari実機・漢字学年照合の後
