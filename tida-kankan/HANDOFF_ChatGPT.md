# ChatGPTへの引き継ぎ（てぃだカンカン）

最終更新：2026-12-15（Claude）／ブランチ `work/tida-kankan`／フォルダ `tida-kankan/`

## 1. まず読む（この順）
1. `DESIGN_tida-kankan.md`（設計書。事実の確認表 F1〜F10、遊び方、漢字方針）
2. `WORKLOG.md`（作業記録。作業したら、日付つきで末尾の上に足す）
3. `source/src/game.js`（遊びの決まり。むずかしさの数字は `CFG`）

## 2. ゲームの中身（いま）
かげ追いアクション。ラボ共通のキャラ「ガンジュー」（3D）を、日よけのかげに入れ続けながら💧を5つ集める。朝7:30〜夕16:30（約40秒）で、太陽もかげも動く。ステージ1〜3＋おまけ（北回帰線の夏）。スマホ縦画面・React・three.js・音はWeb Audioのみ（外部素材なし）。

## 3. ファイルの場所
- 公開される1枚HTML：`tida-kankan/index.html`（ビルドの出力。直接は直さない）
- 元のコード：`tida-kankan/source/`（`src/App.jsx` 画面、`src/Scene.jsx` 3D、`src/game.js` 遊び、`src/content.js` 文章、`src/sun.js` 太陽の計算、`src/audio.js` 音、`src/ganjuu.js` ガンジューの3D）
- 画面QA：`source/qa_run_qa.py`（Playwright）、遊びの強さの確認：`source/qa_bot.mjs`

## 4. 作り直しの手順
```
cd tida-kankan/source        # 別の場所にコピーして作業してもよい
npm install
npm run build                # dist/index.html ができる（外部CDNなしの1枚HTML）
cd ../..                     # リポジトリ直下
python3 tools/lab_publish.py tida-kankan/source/dist/index.html tida-kankan
```
`lab_publish.py` が共通CSSの1行を入れ、静的構造チェックまで行う。`dist/` と `node_modules/` はpushしない。

## 5. 守ること
- 作業は `work/tida-kankan` ブランチの `tida-kankan/` フォルダの中だけ。**main・PR・公開・ラボ一覧とシートへの追加・ブランチ削除は、佐渡山さんの承認後。**
- 事実は確認表（F1〜F10）にあるものだけ。確認できないことは足さない。「日差しが強い・暑い」などの説明は入れていない。
- 漢字は5年生まで。それより上は「漢字《かな》」でルビ。
- ガンジューの形・色は変えない（大きさと、小さな水のつぶ＝あせを添えるだけ）。ほかのブランド・既存キャラは使わない。新しいキャラが要るときは、先に `shared/characters/` へ足す。
- BGM・効果音はWeb Audioのまま。音オフで両方止まる。iPhoneはタップで鳴り始める（ボタンのタップの中で `audio.unlock()`）。
- このリポジトリは**公開**。個人情報・秘密は入れない。
- push前に必ず最新をfetchして取り込む。強制pushはしない。弾かれたら相手の変更を消さずに載せ直す。

## 6. いまの課題（佐渡山さんの試遊しだい）
- iPhone実機での確認：ガンジューの大きさ・向き、指でなぞる操作、3Dの見え方、音、Safariの画面。
- むずかしさ：💧の数、歩くはやさ、げんきの減り方（`CFG`）。IQ80の子が楽しめるか。
- 未実施：独立レビュー、Security Gateの記録、正式な `lab_mobile_qa.py`（Obsidian正本）、制作・公開標準 第2版の本文の確認。

## 7. 直したあとの確認（最低限）
- `?qa=1` を付けて `source/qa_run_qa.py` を実行（4サイズ×19画面。見切れ・44px・重なり・漢字）。サーバーは `tida-kankan/` を `/tida-kankan/` で配る。
- `node source/qa_bot.mjs`（パスを直して）で、じっとしていると負け・かげを追うとクリアになることを確認。
