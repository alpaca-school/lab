# ガネブの ぷくぷくパンこうぼう　作業記録

## 2026-12-29 初版（設計書 v0.2 にもとづく）
- ファイル: index.html（これ1つで遊べる）／source/（React + Three.js + Vite）
- ビルド: `cd source && npm install && npm run build` → dist/index.html
- game_id（予定）: ganebu-pan。ラボには未公開。

### 確認したこと（クラウド上の Chromium、ソフトウェア描画）
- 390×760 / 390×650 / 390×560 / 1280×800 で最初から最後まで通し操作。44px未満・画面外・下パネルのはみ出し・コンソールエラー 0
- 390×625（動きを減らす設定）: カビ→作り直し、ふる の連打、こげこげパン→焼き直し、保存できない環境
- 通し点検の操作は一部を自動化用のクリック送信で代用（指での操作感は未確認）

### 未確認
- iPhone 実機（指でなでる・スワイプ・音・Safe Area）
- 音は鳴り方を耳で確認していない
- 公開標準 第2版の全文との照合
- ラボ公開時に必要な作業: lab-common.css の読み込み、GAME_CONFIG.json（visible:false）、HANDOFF.md、BudouX の扱い（今回は分かち書き＋改行位置指定で代替）

### ゲーム内の事実の出典
| ゲーム内の内容 | 根拠 | 注意 |
|---|---|---|
| ふたを開ける・ふる・泡が増える・数日かかる | https://delishkitchen.tv/recipes/471844853450277287 | りんごの例 |
| 実が浮いてくる | https://cookpad.com/recipe/287826 | なしの例 |
| 白い粉は無理に落とさなくてよい | https://www.maff.go.jp/j/pr/aff/1905_06/pdf/aff1905_06_09.pdf | ぶどう一般 |
| カビが出たら使わない | https://www.tastingtable.com/1601330/red-flags-sourdough-starter-bad/ | サワー種の記事（英語） |
| 似た実に注意（ノブドウ） | https://www.ne.jp/asahi/nonohana/sanpo/sub180.htm | |
| 酒類の定義（おとな向け） | https://www.nta.go.jp/taxes/sake/shiori-gaikyo/shiori/2002/pdf/02.pdf | |

ガネブ（リュウキュウガネブ）そのもので起こした酵母の日数などを示す資料は確認していないため、ゲームには出していません。

## 2026-12-29 修正
- 依頼により「10年後の島に、なにを のこしたい？」の場面（未来の選択と島の景色の変化）と、おとな向けの同じ声かけ例をカット。パンを分けたら、そのまま「ふりかえり」へ進む。
