# ラボ一覧ボタン 一時停止と復旧の手順

- 開始：2026-12-04（ユーザー指示「共通CSSにして全部隠す」）
- 位置づけ：公開標準 第2版 §3.1「ラボ一覧へ戻る」の時限例外
- 見直し日：**2026-12-18**（自動では復旧しない。人間が続けるか戻すかを決める）
- 止めているもの：ゲームの中の「ラボ一覧に戻る」ボタン・リンクの**表示だけ**
- 止めていないもの：ラボ一覧ページそのもの、ブラウザの戻る、URLの直接入力、ゲーム内ホーム・リトライ・他ゲームへのリンク
- これはアクセス制限ではない（見た目を隠すだけ）

## しくみ

- 全ゲームの `<head>` が `../lab-common/lab-common.css` を読み込む。
- `lab-common.css` の `LAB-NAV-PAUSE:BEGIN`〜`LAB-NAV-PAUSE:END` のルールが一覧ボタンを `display:none` にしている。
- 各ゲームのボタン本体は残してある（しょうかのたび2教材で削除されていたリンクも 2026-12-04 に履歴から復元済み）。
- ゲームごとの個別 `<style>` による非表示は使わない（星集め・べにいもの分は共通CSSへ統合済み）。

## 一括で戻す（復旧）

1. `main` から作業ブランチを作る。
2. `lab-common/lab-common.css` の `/* LAB-NAV-PAUSE:BEGIN */` から `/* LAB-NAV-PAUSE:END */` までを削除する（読み込み行は各ゲームに残したままでよい）。
3. PR を作る。CI「Lab common CSS / nav pause QA」が、全ページで一覧ボタンが表示に戻ること、他のボタンが変わらないことを確認する。
4. 人間の承認後にマージ → GitHub Pages のデプロイ成功を確認 → 代表ゲームで一覧ボタンが出ることを実機で確認。
   - キャッシュで古いCSSが数分残ることがある。すぐ反映させたいときは各ゲームの `lab-common.css?v=…` を新しい値にそろえる。

## もう一度止める

上の手順の逆。`LAB-NAV-PAUSE` ブロックを戻して PR → CI → 承認 → マージ。

## 新しいゲーム・React再ビルド

- Starter Kit には読み込み行が入っている。消さない。
- React ゲームを再ビルドするときは、ビルド元の index.html にも読み込み行を入れる。漏れると CI が失敗する。

## テストを手元で動かす

```sh
npm install --no-save --ignore-scripts @playwright/test@1.56.1
npx playwright install chromium
npx playwright test -c qa/playwright.lab-nav-pause.config.mjs
```
