# HANDOFF：ガネブのぷくぷくパンこうぼう（ganebu-pan）

山ぶどう（リュウキュウガネブ）の天然酵母づくりと石窯パン焼きを題材にした、IQ80前後の子向けスマホ縦画面3D Reactゲーム。
2026-12-30 に「開発中」としてラボへ公開。2026-12-31 に実機確認（依頼者）を受けて「公開中」へ切り替え。

## 状態
- 公開は「公開中」（Sheets lab タブ・GAME_CONFIG.json とも）。実機確認は依頼者が実施。独立レビューは未実施。
- 第2版チェックの結果は WORKLOG.md を参照。公式lab_mobile_qa は390×780・375×560以外の再実行が未了。
- ソースは `source/`（Vite＋vite-plugin-singlefile、`npm i && npm run build` で dist/index.html）。公開物はビルド済みの `index.html`。

## 次にやること
1. 独立レビュー、残りのサイズでlab_mobile_qa再実行
2. 設計書（PC側 Claude-cowork）を現状に合わせて更新（10年後の場面カット・アンケートボタン・各場面のアルパカ・はねる演出）
3. Obsidian側の記録（WORKLOG等）の更新
