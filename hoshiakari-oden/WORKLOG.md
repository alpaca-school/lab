# 作業記録｜星降る夜のおでん屋

## 2026-12-13

- 既存の自己完結HTML（`hoshiakari-oden.html`）を `hoshiakari-oden/index.html` として登録。
- game_id を `hoshiakari-oden` に固定。公開設定は「公開中・visible TRUE・sort_order 320」。
- ラボ共通CSS、冒頭の「このゲームのお話」「おとなの方へ」、再プレイと一灯照隅への感想導線を追加。
- 元の圧縮済み単一HTMLしか編集可能ソースを確認できなかったため、ゲームロジックは変更せず、公開HTMLへの最小差分とした。
- PWAは未実装。通常ブラウザを公開対象とする。
- `viewport-fit=cover`、Safe Area、`100dvh` を適用。
- `node tools/lab_static_check.mjs` とインラインJavaScript構文検査は合格。Playwright用QAを追加したが、実行環境でChromium配布元が403のためローカル実行は未了。
