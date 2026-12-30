# HANDOFF：ガネブのぷくぷくパンこうぼう（ganebu-pan）

山ぶどう（リュウキュウガネブ）の天然酵母づくりと石窯パン焼きを題材にした、IQ80前後の子向けスマホ縦画面3D Reactゲーム。
2026-12-30 に「開発中」としてラボへ公開（作業ブランチ work/ganebu-pan）。

## 状態
- 公開は「開発中」。iPhone実機QA・独立レビューは未実施。
- 第2版チェックの結果は WORKLOG.md を参照。公式lab_mobile_qa は390×780・375×560以外の再実行が未了。
- ソースは `source/`（Vite＋vite-plugin-singlefile、`npm i && npm run build` で dist/index.html）。公開物はビルド済みの `index.html`。

## 次にやること
1. iPhoneで、なでる・こねる、BGM/効果音、Safari下バーを実機確認
2. 独立レビュー、残りのサイズでlab_mobile_qa再実行
3. 問題がなければ「公開中」へ（Sheets lab タブの status 更新）
