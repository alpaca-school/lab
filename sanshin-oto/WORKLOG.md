# WORKLOG — sanshin-oto（おとの さんしん こうぼう）

## 2026-12-15 初版（Claude・素地）
- 題材：三線×音の性質（長さ・張り・弾く強さ → 高さ・大きさ・波形）。ジャンル：パズル×経営（お客の注文の音を作る）。2D。
- 土台：starter-kit（LabCore）。画面：title → intro → play（React）／adult／story／final（出典一覧つき）。
- 状態：status=開発中・visible=false。ラボ一覧への追加、PR、公開は未実施（佐渡山さんの承認待ち）。

## 第2版・Starter Kit への対応
| 項目 | 結果 |
|---|---|
| Starter Kit（LabCore）上で構築 | 済 |
| screen-intro / screen-adult | 済 |
| 出典一覧（実際に確認した3件のみ） | 済 |
| noindex / lab-common.css / PWAなし | 済 |
| ふりがな（《》記法→LabCore.renderRubyText） | HTML側は済。React側はR部品（同じ《》記法）。SVG内の文字はひらがな |
| 漢字（小5まで＝ルビ付き漢字／6年以上＝ひらがな） | 画面文字列を静的に全件照合し、違反0。「飾」は学年外→ひらがな化。弦・弾・琉・図鑑 等もひらがな |
| BGM（外部素材なし・Web Audio） | 済。screen-playの間だけ、音ON時のみ。弾くとき一時的に下げる。ON/OFFはLabCore.toggleMuteと連動。タブ非表示で停止 |
| タップ44px／見切れ | lab_mobile_qa：既定6サイズ＋--wide、NG 0 |
| 長文のBudouX 0.8.4 | 組込み済（CDN。読込めなくても本文は出る） |
| lab_static_check | OK |
| 通しプレイ（Playwright 390×560） | ステージ1〜5を全クリア、JSエラー0 |

## 未確認・引き継ぎ
- iPhone実機（音・BGM・スライダー操作・Visual Viewport）：未確認
- 漢字の学年表は旧学習指導要領の表（KANJIDIC）。2020年の都道府県名漢字の追加は反映されていない。→ 要・目視確認
- aria-label の一部に、ルビなしの漢字がある（画面には出ない）
- 事実：三線の部位（カラクイ）と沖縄音階の説明は出典3件の範囲だけ。ゲームの音は簡易モデル（f=F0·√T/L、倍音4つ）で、本物の音色とは違う（おとなの方へ に明記）
- 試遊でのお客さんの文言、難しさ（許容の幅：70/50/40セント）の調整は未実施

## 2026-12-15 実機確認での直し（Claude）
- ホームのキャラを、アルパカすく〜るのサイトの写真から、three.js で作った3Dのサラバンジ（外部画像なし、src/Alpaca3D.jsx）に変更
- iPhoneで一覧カードがつぶれて文字が重なる不具合を修正（.tabbody>*{flex:none}）
- ホームの「つづき」合図を一覧の上に置いた（カードにかぶらない）
- game.js は three.js を含み約700KB。軽くしたい場合は引き継ぎ先で検討
- 再確認：見切れチェック（通常・横広げ）NG 0、ステージ1〜5通しプレイ OK
