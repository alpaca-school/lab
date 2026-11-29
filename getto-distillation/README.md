# 月桃のしずく — 検証版
- game_id: getto-distillation
- status: 開発中 / visible: FALSE / category: 理科・地域産業 / sort_order: 未決定
- 既存Starter KitのCSS/JS/QAを固定コピー。共通本体は変更しない。
- 中核体験: 加熱と冷却を操作し、蒸気・凝縮・分離・回収を観察、途中結果も比較する。
- index.html が入口、game.css は固有UI、model.js は仮想モデル、game.js は画面・描画。
- 実機未検証、独立レビュー未実施、公開不可。北大東の設備・密度・収量は未確認。油層は模式表現。外部素材・API・個人情報・保存・PWAなし。長文は短いためBudouX CDNなし。
- 今回はスライダー方式。回転ダイヤル・連続音・拡大観察は未移植。
- 復旧: 検証ブランチを本番にマージしない。保守: 共通部品の差分・ブラウザQA・科学資料を公開前に再確認。
- QA_CHECKLIST.md は未検査のまま保持。