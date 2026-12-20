# スマホ見切れチェックの手順（作る途中から回す）

第2版 §22「文字の見切れの自動チェック」の実行手順です。**公開前に1回ではなく、画面を1つ作るたびに回します**（実機で見切れを指摘されてから直すと、修正が増えます）。

## いつ回すか
1. 新作を `starter-kit/` からコピーした直後（ひな形のまま NG 0 を確認）
2. 画面（お話・体験・結果・最終・おとなの方へ）を1つ追加・変更するたび
3. 公開前（既定サイズ＋ `--wide`）

## 手順
1. ツール本体 `lab_mobile_qa.py` と詳しい説明は Obsidian Layer 2 の「スマホ見切れチェック手順」が正本（`.claude/skills/lab-mobile-qa/SKILL.md` に所在あり）。作業場所にコピーする
2. Playwright と Chromium を用意：`pip install playwright && playwright install chromium`
3. `qa/mobile-qa.steps.json` をゲームのフォルダの `qa/` にコピーし、画面名とセレクタを合わせる（`file` はゲームの `index.html`、実行はそのフォルダで）
4. 実行：
   ```
   python3 lab_mobile_qa.py qa/mobile-qa.steps.json --out qa-out
   python3 lab_mobile_qa.py qa/mobile-qa.steps.json --sizes 390x625 --wide --out qa-wide
   ```
5. NG 0 件になるまで直す。スクリーンショットも目で見て、結果（サイズ・NG件数）を作業記録に残す

## 注意
- 自動チェックは iPhone 実機確認の代わりではない。
- 画面遷移が `data-go` でない作り（React等）は、`click` のセレクタをボタンの文字（例 `button:has-text('はじめる')`）で書く。ルビ付きの文字は見た目の文字が変わるので、部分一致にする。
- Starter Kit の `index.html` は、BudouX を CDN（unpkg）から読む。ネットワークを制限した環境では「Failed to load resource」が 1 件出るが、見切れの判定には影響しない。
- 本ひな形は Starter Kit 自身（6 画面）で NG 0 件を確認済み（390×625、BudouX の読み込み失敗 1 件を除く）。
