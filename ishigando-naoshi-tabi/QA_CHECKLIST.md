# 石敢當なおし旅｜QA_CHECKLIST（2026-12-20 時点・正直版）

基準：ラボ 制作・公開標準 第2版＋追補案1・2、starter-kit/QA_CHECKLIST.md。
凡例：✅ 実施して合格　⬜ 未実施（合格とは言えない）　➖ 対象外

## 自動で確認したもの（Chrome headless / Playwright）
- ✅ 全5ステージを実操作で通して遊べる。JSエラー 0（tools/playtest_5stages.py）
- ✅ 見切れチェック（lab_mobile_qa v1.1 の検査）：390×560／390×625／375×560／390×650／390×760／1280×800、各18画面（タイトル・おとなの方へ・出典・お話・各ステージ・カード・地図・エンディング）で NG 0
  - 注：出典ページの長いリストで、元のチェッカーは「スクロール箱で隠れた部分」まで数えて 2件NGを出した（390×560）。テスト側で「見えている部分で判定」に補正して NG 0。補正は tools/playtest_5stages.py（LAB_QA_PATCH=0 で元のまま実行可）。チェッカー本体（Obsidian側）は変えていない。
- ✅ 漢字チェック：tools/check_kanji.py で、画面の漢字は5年生まで＋ルビ。例外は石敢當（核になる語）と、まちがい字などゲームの絵（kanji-ok）。出典の書名は原題のまま
- ✅ 静的チェック：tools/lab_static_check.mjs OK（lab-common.css リンク、viewport、charset、title）
- ✅ viewport に maximum-scale／user-scalable=no なし。touch-action:none は石のキャンバスだけ
- ✅ 押せる物は44px以上（見切れチェックで確認）
- ✅ prefers-reduced-motion で動きを止める CSS あり（動作の目視は未）

- ✅ 横広げ（iOSの字幅を想定）：390×560・390×625 で NG 0（他サイズは未）
- ✅ Visual Viewport 同期（§32.2）をコードに追加後、375×560・1280×800 ほかで再確認 NG 0
- ⚠ npm audit：Critical 1・moderate 1（Vite5／esbuild の開発サーバー用。公開ファイルには入らない）。未解決、要判断
- 項目別の状態は SECOND_EDITION_CHECK.md

## 未実施（公開前に必要）
- ⬜ iPhone 実機（Safari UI 表示中・回転・ピンチズーム）
- ⬜ Android 実機
- ⬜ 音・BGM の実機確認（ミュート切替と連動はコード上のみ）
- ⬜ prefers-reduced-motion 有効時の目視
- ⬜ 佐渡山さんの試遊
- ⬜ 同題材の既存ゲーム（ishiganto／ishiganto-kanji）との重なりの判断
- ⬜ アイコン（ラボ一覧用）、PWA は対象外（pwa:false）

## 公開の定義（§24）に対する状態
- main への push ➖ していない（作業用ブランチのみ）／ Pages・URL ➖ なし／ ラボ一覧 ➖ GAME_CONFIG の visible=false
