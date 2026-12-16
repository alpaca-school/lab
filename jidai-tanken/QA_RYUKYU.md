# 琉球王国5時代版 QAチェック
date: 2026-12-16
status: in_progress / unpublished
game_id: jidai-tanken
branch: work/jidai-tanken

## 実施した静的チェック（2026-12-16）
- [x] 5章のデータが存在する（三山・尚巴志・尚円・尚真・尚寧と尚泰）
- [x] 各町の進行に必要な物を入手できる（第5章は1609年・1879年の二つの記録）
- [x] 各町に図鑑カードが2枚あり、NPCまたは調査ポイントから取得できる（計10枚）
- [x] data.js / engine.js のJavaScript構文解析に成功（React JSXはこの検査対象外）
- [x] 子ども向けdata.jsの漢字《ふりがな》の抜け0件（単体検査）
- [x] screen-intro・screen-adult・出典6件・noindexを保持
- [x] 旧版セーブデータと混同しない新しいlocalStorageキー
- [x] 作業ブランチ以外にコミットしていない。PRやmain変更なし

## 未実施（確認前は合格扱いにしない）
- [ ] npm i && npx vite build（外部ホストに接続不能のため未実施）
- [ ] python3 tools/lab_publish.py <build index.html> jidai-tanken（ビルド未実施のため未実施）
- [ ] node source/lint.mjs または相当の既存lint（実環境での実行は未実施）
- [ ] Playwright 390×560（タイトル→5町→年表→沖縄→未来カード→図鑑）
- [ ] Playwright 390×650 同上
- [ ] Playwright 390×760 同上
- [ ] Playwright 1280×800 同上
- [ ] 375×560・390×625追加QA
- [ ] iPhone Safari実機でタップ44px・Safe Area・音声再開・描画負荷を確認
- [ ] 実機で読みやすさ、ふりがな、文字切れ、最終カードまでの進行を確認
- [ ] ビルド後の index.html に出典・noindex・最新データが残ることを確認
- [ ] 公開前の史実レビュー（年代異説、表現、年表の区切り）
- [ ] 承認済みPNGアイコンのゲーム組込み

## 特記事項
旧ビルド成果物 jidai-tanken/index.html は中国史版のまま。現行ソースの新版をビルドして置き換えるまで、旧版を新ゲームとして紹介しない。ラボ一覧の visible:false は一覧ファイルが作業範囲 jidai-tanken/ の外なので編集していない。公開・main・PR・一覧の表示は佐渡山さんの別途承認を得る。
## 2026-12-16 現行公開版の追補（上記は初期計画時点の記録）
- 公開承認後、琉球5時代版のビルド済みHTMLをmainに反映済み。2026-12-16の最新公開コミット: `a651555dcdfefac58bbb914eb4b0fa245858afb1`。
- [x] GitHub Actionsで `npm i`、`node lint.mjs`、`npx vite build`、`tools/lab_publish.py` が成功。
- [x] Playwrightで390×560、390×650、390×760、1280×800の4サイズについて、タイトル→説明→3D起動、ヒント開閉、44px以上のタップ領域、ヒントで自動移動しないことを検証。
- [x] タイトル・説明・ヒントで実際のHTML `ruby/rt` 要素が生成され、未処理の《》が表示されないことを検証。
- [x] 第2版・Starter Kitを参照し、5年生までの漢字はルビ、配当外の「違」「割」はひらがな、王名など中核用語は漢字＋ルビとした。
- [x] 3D CanvasでHTMLルビが使えない場所はひらがなで表記。
- [x] 公式ファビコンとApple Touch Iconの参照先をラボトップページの `/lab-alpaca-approved-icon-20261209.png` に統一。
- [x] `jidai-tanken/index.html` の本番ファイルをGitHubのmainで確認。ヒント・ルビ・ファビコン・noindexを保持。
- [ ] iPhone Safariでの実機QA、5つの町から未来カードまでの全通しプレイ、公開URLへの実際のHTTPアクセス、GitHub Pages配信完了の確認は未実施・未確認。
- [ ] 375×560・390×625での追加QA、および画面上すべての漢字と学年別漢字配当表の網羅的照合は未実施。
- 先頭の「unpublished」「旧ビルド成果物は中国史版」などは**初期時点の記録**であり、現在状態ではない。現在はmainに琉球5時代版を配置済み。ラボ一覧の表示設定は変更なし。
- 自動QA合格はiPhone実機QA合格を意味しない。
