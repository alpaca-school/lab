# 星降る夜のおでん屋｜公開QAチェック

- [x] game_id：`hoshiakari-oden` をラボ一覧・Google Sheets・フィードバックURLで統一
- [x] viewport / Safe Area：`viewport-fit=cover` と `100dvh` を指定
- [x] 共通CSS・「このゲームのお話」・「おとなの方へ」を導入
- [x] ラボ一覧への導線をHTMLに配置（共通CSSの一時停止中は非表示）
- [x] 終了時の次の行動：再プレイ・感想導線を追加
- [x] 静的検査：HTML構造・共通CSS読み込み
- [x] JavaScript構文検査：インライン4本をコンパイル
- [x] Google Sheets 表示設定：`lab!A39:M39` を読戻し・画面確認
- [ ] 375×667：人間による実機確認
- [ ] 390×844：人間による実機確認
- [ ] 430×932：人間による実機確認
- [ ] PC：公開URLで確認
- [ ] iPhone Safari（URLバー表示／縮小後・ピンチズーム）：人間による実機確認
- [ ] PWA：対象外（PWA未実装）

## 実ブラウザ検査の扱い

- Playwrightテスト（`qa/oden.spec.mjs`）を用意。
- この作業環境ではChromiumのダウンロードが配布元403で遮断され、ローカル実行はできなかった。
- 公開後に本番URLで画面確認を実施し、iPhone Safariの確認は残す。

## Security Gate

- [x] 静的HTML。認証・個人情報入力・外部API・秘密情報なし
- [x] 新規依存関係なし（既存の自己完結型Reactバンドルを維持）
- [x] フィードバックリンクは既存の一灯照隅HTTPS導線のみ
- [x] 出典：架空のおでん屋経営ゲームのため、事実主張の外部出典なし
