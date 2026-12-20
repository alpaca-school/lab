# でんしくんの ピカピカ大作戦｜ChatGPTへの引き継ぎ

- ゲームID：denkyu-pikapika
- リポジトリ：alpaca-school/lab（公開）
- 作業ブランチ：work/denkyu-pikapika（**main へのマージ・PR・ラボ一覧への掲載・本番公開は佐渡山さんの承認があるまでしない**）
- 状態：試作 第2版（中核の遊びの検証用）。ラボ一覧には載せない
- Claudeでの試遊ページ（非公開）：https://claude.ai/artifact/P9QHaaJChRVSMYqMXPvF2v ※第2版の単体版。Starter Kit対応前の見た目

## ねらい
停電の夜、でんしくんを電池の長押しで走らせ、電球のフィラメントにぶつけて光らせる。光の広がりで暗い部屋の生き物を見つけ、フィラメント（太い・細い・ぐるぐる）とLEDを取り替えて光り方を比べる。IQ80くらいの子がスマホ縦画面で、勉強させられている感なく遊ぶ。

## 遊び方（実装済み）
- 画面下の電池を長押し＝でんしくんが走る（強さ p は押すと上がり、離すとゆっくり下がる）。キーボードはスペース
- でんしくんがフィラメントの原子にぶつかると熱くなり、光る。光る範囲に入った生き物（ステージごとに1つ）を、まるをタップで見つける
- ステージ1：細い（切れない）／2：太い・細い・ぐるぐるを選べる／3：細いから始め、強く押しすぎると切れる／4：ぐるぐるから始め、LEDに取り替えられる。電池が少なく、電球は長押しで電池ぎれ。LEDは長持ち
- 画面：タイトル → このゲームのお話（3つの手順）→ あそぶ（4ステージ）→ 最後のページ（出典・ホーム・もう一度・ラボ一覧）。タイトルから「おとなの方へ」。ゲーム中は 🏠 ホーム、ⓘ かりのせってい、📖 ずかん、🔊 音ON/OFF

## 仮設定（資料で確認していないもの）
- でんしくんの速さ・数、太い／細い／ぐるぐるの光り方の差、熱さ・明るさの数字、電池の減り方（電球0.05／LED0.012）、切れる条件
- 電子の向き（電流の向きと逆）で描いている
- 確認できたのは「出典・参考文献」の4件だけ（検索結果の本文で確認。ページ全体の通読まではしていない）。ここにない事実は足さない

## フォルダの中身
```
denkyu-pikapika/
  index.html            ← ビルド済み（1ファイル。そのまま開いて遊べる）
  HANDOFF.md / WORKLOG.md / DESIGN.md
  source/               ← 開発用ソース（Vite + React 18）
    package.json  vite.config.js  index.html  scripts/copy-dist.mjs
    src/
      main.jsx    入口（BudouX と lab-core.css/js を読み込み）
      lab/        Starter Kit の原本コピー（lab-core.css / lab-core.js。無改変）
      App.jsx     lab の画面（タイトル・お話・おとなの方へ・最後のページ）。漢字《かな》でルビ
      labui.jsx   ルビ表示T・つづき合図・画面枠
      Game.jsx    ゲーム画面（canvas＋操作・HUD・フィラメント選択・クリア）
      engine.js   計算（電子・原子・熱・光・LED・電池）。画面に依存しない
      render.js   canvas描画（部屋・暗闇・電球・電子・電池）
      sfx.js      効果音とBGM（WebAudio合成。音声ファイルなし）
      style.css   ゲーム固有CSS（dk- / dkt- で始める）
  qa/run_qa.py      画面QA（Playwright）
```

## 素材・依存
- 画像・音声ファイル・外部フォント・外部通信なし（絵は canvas と絵文字、音は WebAudio）
- react ^18.3.1、react-dom ^18.3.1、budoux 0.8.4（固定）／vite ^5.4.21、@vitejs/plugin-react ^4.7.0、vite-plugin-singlefile ^2.3.4

## 起動・ビルド・QA
```
cd denkyu-pikapika/source
npm install
npm run dev
npm run build     # dist/index.html を作り、../index.html に自動コピー（ソースを直したら必ず一緒にコミット）
cd .. && python3 qa/run_qa.py   # 4サイズ(390×560/650/760, 1280×800)の画面QA＋最後まで通しプレイ
```
（Playwright と Chrome が必要。Chrome の場所は run_qa.py の executable_path を直す）

## 確認した結果（2026-12-20、Claude側）
- 画面QA：4サイズ × 全画面で、横スクロールなし・ボタン／リンク44px以上・画面外なし（指摘0）。通しプレイ（4ステージ、ぐるぐるの電池ぎれ→LEDで見つける）でJSエラー0
- tools/lab_static_check.mjs：OK
- **未確認：実際のiPhone（Safari）での操作感・音・長押しの反応。ラボ標準の lab_mobile_qa.py（Obsidian内）は使えていない**

## 次の作業（承認が必要なものは★）
1. 実機で遊んで、長押しの反応・光の差（太い/細い/ぐるぐる/LED）の分かりやすさを確かめる（佐渡山さん）
2. lab_mobile_qa で実機向け検査（ChatGPT側）
3. ★ PR作成・mainへのマージ・ラボ一覧への掲載・公開（承認後）
4. 候補：ステージを増やす／LEDの色を選べる／アイコン（lab-game-icons の方針に合わせる）
