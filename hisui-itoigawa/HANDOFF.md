# HANDOFF：ひすいのつぶ、ちじょうへ！（hisui-itoigawa）

糸魚川・ヒスイ・蛇紋岩・フォッサマグナを題材にした、IQ80前後の子向けスマホ縦画面ゲームの**試作（初版）**です。
作業はこのブランチ `work/hisui-itoigawa` の中だけで行ってください。main・PR・公開・ラボ一覧への追加は、佐渡山さんの承認後です。

## 初版は残す（佐渡山さんの指示）
- 初版（v1）のファイル `index.html` / `src/` / `build.mjs` / `package.json` は**変更しない・消さない**
- 初版はブランチ `work/hisui-itoigawa-v1`（コミット 72e9f07）にも保存済み。このブランチには触らない
- 第2版は `hisui-itoigawa/v2/` フォルダに、初版をコピーして作る。修正はすべて `v2/` の中だけ

## いまの状態
- `index.html`：初版を1ファイルにまとめた完成物（そのまま開いて遊べる）
- `src/`：React＋Canvasのソース。`npm i && npm run build` で `dist/` に出る（`dist/single.html` が1ファイル版）
- 場面：のぼる（Canvas）→フォッサマグナをジャンプ（Canvas）→川（SVG）→河原の石ひろい（SVG）→おしまい
- 初版は **starter-kit（LabCore）を使っていません**。ふりがなは `<ruby>` を直接書いています。

## 第2版・starter-kit への修正タスク（共通・`v2/` の中で行う）
1. `starter-kit/` を土台に取り込む（`lab-core.css` / `lab-core.js`、`LabCore.init()`、`showScreen`）
2. 必須画面：`screen-intro`（このゲームのお話）、`screen-adult`（おとなの方へ）、出典一覧
3. `noindex` を入れる
4. ふりがなは `《》` 記法で書き、`LabCore.renderRubyText` 経由にする
5. タップ領域は44px以上。BGMは外部素材なし（Web Audio）
6. **事実の確認表**を作る。確認できない事実（沖縄の蛇紋岩、ヒスイの海上交易、ふかさ60kmなど）はゲームに出さない。出すなら「かりせってい」のままにせず、出典つきで確認できたものだけ
7. 画面QA：390×560 / 650 / 760、1280×800。通しで遊んでエラーなし（`lab-mobile-qa`、`starter-kit/QA_CHECKLIST.md`）
8. 漢字は小学5年生まで。用語はふりがな付き

## ルール
- 作業のたびに `WORKLOG.md` に日付・時刻つきで記録する
- 事実の確認表にない事実を足さない
- pushの前に必ず最新をfetchして取り込む。強制pushはしない
- ラボ一覧には載せない（`visible:false` のまま）
