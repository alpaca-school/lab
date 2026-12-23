# WORKLOG（fossa-magna-tsukuro）
- 2026-12-23 Claude：DESIGN_fossa-magna-tsukuro.md に従い、hisui-itoigawa をもとに初版を制作（React 18 + esbuild、LabCore、Web Audio）。
  - ブランチ work/fossa-magna-tsukuro（mainには触れていない。PR・公開・ラボ一覧は佐渡山さんの承認待ち）
  - 画面QA：390x760 / 650 / 560 と 1280x800 の通しプレイ（qa/playthrough.py）で問題0件
  - 静的構造チェック（tools/lab_static_check.mjs）OK
  - 見つけて直した不具合：タップ判定の rect が fill=none で反応しなかった（transparent に修正）／絵文字が下の当たり判定をふさいだ（pointer-events none）／ルビの土台にかなが混ざる箇所に空白を入れた
  - 未確認：iPhone実機、公式 lab_mobile_qa.py、音（BGM/効果音）の聞こえ方
  - 更新するときは index.html の ?v=20261223 を新しい日付に変える（スマホのキャッシュ対策）

## 2026-12-23 合体版 fossa-magna
- 「つくろう」(tsukuro) と「たんけん」(tanken) を1本に統合。流れ：①はなれろ（タップで日本が左上→右下へ離れ日本海に水が入る）②ぱっかん（観音開き）③うめろ ④おしあげ ⑤ずかん ⑥いまの糸魚川へ（かんばん・だんそう・まくらいわ）→ エンディング。
- 日本列島の絵を弧の形（北海道・本州・四国・九州）に変更。たんけん側に「ミッション表示」と「つぎへいく」ボタンを追加。
- QA：qa/playthrough.py を4サイズで通しプレイ、問題0件。実機・音は未確認。
- 元の2本（work/fossa-magna-tsukuro, work/fossa-magna-tanken）は残してある。PR・公開・ラボ一覧は未実施（承認待ち）。
