# ChatGPTへの引き継ぎ（石敢當なおし旅）

- リポジトリ：https://github.com/alpaca-school/lab
- 作業用ブランチ：`work/ishigando-naoshi-tabi`（**このブランチ内だけで作業**）
- 場所：リポジトリ内の `ishigando-naoshi-tabi/` フォルダ（ほかのゲームのフォルダには触れない）
- ビルド済みファイル：`ishigando-naoshi-tabi/index.html`（`source/` で `npm run build` → ラボのルートで `tools/lab_publish.py` で作り直す。README参照）
- 実装済み・動作確認・未実装・既知の問題：`README.md`
- push前に必ずfetchして最新を取り込む。強制pushはしない。

## まずやること
1. `DESIGN_ishigando-naoshi-tabi.md` を読む（企画・伝承と創作の区別・事実の確認表）
2. `WORKLOG.md` を読む
3. このファイルの「ルール」を守って作業する

## ルール（佐渡山さんとの約束）
- 返答は日本語。
- **事実の確認表にない事実を足さない。** 沖縄の伝承や文化は、出典を確認できたものだけ「つたえ」にする。確認できないものは「かりせってい」か、ゲームから外す。
- 伝承と創作を混ぜない。カードのラベル（つたえ／かりせってい／ゲームの そうさく）を必ず付ける。
- 実際の石敢當を「こすってよい・書き足してよい」と受け取れる表現にしない。
- 漢字は小学5年生まで。用語はふりがなを付ける。
- 子どもが怖がりすぎない。マジムンは愛嬌のある見た目のまま。
- 外部公開、課金、個人情報の収集はしない。外部の画像・音・フォントも使わない。
- **次のことは、佐渡山さんの承認を待つ：** mainの変更、PRの作成、公開、ラボ一覧への追加、ブランチの削除。
- 作業したら `WORKLOG.md` の末尾に、日付つきで書き足す（書き換えない）。
- 直したあとは、必ず通しで遊んで確認する（下の「動作確認」）。

## 動かし方
```
npm install
npm run dev      # http://localhost:5173 をスマホ幅（390×844）で開く
npm run build    # dist/index.html（単体ファイル）ができる
```

## ファイル構成
| ファイル | 役割 |
|---|---|
| `source/src/data.js` | **文章・ステージ定義はここ。** カード文、道具、ステージごとの設定（kind／tools／maji／wrongIdx／wrongCh） |
| `source/src/Stage.jsx` | 修復画面の本体。Canvas描画・ドラッグ処理・進み具合・ヒント・完成演出 |
| `source/src/Screens.jsx` | タイトル／ひとことカード／地図／エンディング |
| `source/src/Art.jsx` | マジムン・背景（SVG） |
| `source/src/Chars.jsx` | サラバンジ・シズおばぁの顔（shared/characters/2d から取り込み。形・色は変えない） |
| `source/src/sfx.js` | 効果音（Web Audio）と振動 |
| `source/src/styles.css` | 見た目とアニメーション |
| `source/tools/playtest_5stages.py` | 通しテスト（Playwright） |

## 仕組みの要点（Stage.jsx）
- 石は論理座標 300×420 のCanvas。文字は `CY=[110,212,314]` の3か所。
- ステージの種類 `kind`：`dirt`（よごれ）／`faded`（かすれ）／`wrong`（字まちがい）／`crack`（ひび）／`finale`（よごれ→字まちがい）。
- 「なぞる」判定：字やひびの形（マスク）から4px間隔の点を取り、指が通った点の割合で進み具合を出す。字は88〜90%で完成。
- よごれ：12px格子の「よごれの粒」。みずで濡らした粒だけ、たわしで落とせる。残り6%以下で完成。
- ステージを足すには：`source/src/data.js` の `STAGES` に1つ足す。新しい `kind` が要るときは `Stage.jsx` の `applyAt` と描画に分岐を足す。地図は `STAGES` の数に合わせて自動で増える（`Screens.jsx` の `POS` に座標を足す）。
- テスト用に `window.__ishi` へ内部状態を出している（公開版では外してよい）。

## 動作確認
`source/tools/playtest_5stages.py` は、全5ステージを実際のマウス操作で通す。先に `npm run build` する。
`playwright`（Python）とChromeが必要。ファイル先頭のパス（`URL`）と、`executable_path` を自分の環境に直して使う。
スクリーンショットも保存される。確認する画面サイズ：390×560／390×650／390×760／1280×800（ラボの基準）。

## 未完了（優先度つき）
1. 実機（iPhone／Android）で、こする・なぞる手ごたえと効果音を確認する
2. 事実の確認表の出典を調べて埋める（佐渡山さんに確認しながら）
3. ラボ掲載用の画面（このゲームのお話／おとなの方へ／出典一覧）、noindex
4. 遊びの追加案：前に提案した「置いて止める」遊びを、石を直したあとの追加ステージにする
5. ゲームアイコン（ラボ統一の「飛び出す絵本」型）


## 2026-12-20 更新（第2版・スターターキット対応）
- ソースは `source/` 配下。作業は `cd source`。公開用の `index.html` は `lab_publish.py` で作る（手で編集しない）。
- 新しい画面：お話（Intro）・おとなの方へ（Adult）・出典（Sources）は `Screens.jsx`、文章は `data.js` の INTRO／ADULT／SOURCES。文章のふりがなは `漢字《かな》` 記法（`ruby.jsx`）。
- 守ること：画面の漢字は5年生まで＋ルビ（石敢當は例外）。`python3 -I source/tools/check_kanji.py` が OK になること。出典にない事実を足さない。
- 未確認：iPhone／Android実機、横広げ、音。`QA_CHECKLIST.md` を正直に更新すること。
- 同じ題材の `ishiganto`／`ishiganto-kanji` がラボにある。公開・一覧追加の前に佐渡山さんの判断が必要。
- main・PR・公開・一覧追加は承認後。
