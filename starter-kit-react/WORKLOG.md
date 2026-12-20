# WORKLOG（作業記録）

## 2026-12-20

- `main`を起点に作業ブランチ`work/starter-kit-react`を作成。
- 既存`ishigando-naoshi-tabi/source/`から、ルビ処理、読み物画面、つづき合図、ミュート、BGM、Visual Viewport同期、スタイル、QA道具の方針を題材非依存のひな形へ移植。
- `source/src/data.js`、`Stage.jsx`、`App.jsx`、`Screens.jsx`をダミー1画面用に作成。
- `GAME_CONFIG.json`を`visible:false`・`status:開発中`で作成。
- `npm run qa`を実行。ビルド、`lab_publish.py`による公開用HTML作成、静的チェックは合格。
- `jamdict`未導入のため漢字チェックは未実施。通しテスト、`lab_mobile_qa`、実機確認は未実施。
- BudouXは未導入。Vite 5の依存更新は行っていない。
- mainへのマージ、PR、ラボ一覧への追加、公開は行っていない。
