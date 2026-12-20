# starter-kit-react

アルパカすく〜るラボ用のReactゲームひな形です。題材と`Stage.jsx`の遊びだけを差し替えます。

## 使い方

1. このフォルダをコピーし、`GAME_CONFIG.json`の`game_id`とタイトルを決める。
2. `source/src/data.js`の`INTRO`・`ADULT`・`SOURCES`・カードを書き換える。
3. `source/src/Stage.jsx`に代表1場面の遊びを作る。
4. `cd source && npm install && npm run qa`を実行する。

QAは、漢字チェック、ビルド、`tools/lab_publish.py`による公開用`index.html`作成、静的存在チェックを行い、`QA_CHECKLIST.md`へ追記します。通しテストと見切れチェックは、環境依存のため未実施として明記します。Obsidian側の`lab_mobile_qa`を使う場合は、既存ゲームの`playtest_5stages.py`にあるスクロール箱の補正方針を踏襲してください。チェッカー本体は変更しません。

未確認の実機（iPhone・Android）を合格とは書きません。BudouXは導入していません。導入する場合は`ruby.jsx`のルビ処理と長文表示箇所を差し替え、依存追加の判断を先に行います。

Vite 5の`npm audit` Criticalは開発サーバー用の依存に関するものとして、勝手に大きな更新をせず、QA記録と判断待ち事項に残します。
