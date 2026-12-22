# 石敢當なおし旅（試作 v0.1・5ステージ）

スマホ縦画面向けのReactゲーム。字が汚れたり、かすれたり、まちがったりして効かなくなった「石敢當」を、道具で直し、T字路にたまったマジムンを帰して、村から村へ旅する。

- ゲームID：`ishigando-naoshi-tabi`
- 状態：**試作（未公開）。** 作業用ブランチ `work/ishigando-naoshi-tabi` のみ。main・ラボ一覧には入っていない。
- 設計書：`DESIGN_ishigando-naoshi-tabi.md`　引き継ぎ：`HANDOFF_FOR_CHATGPT.md`　作業記録：`WORKLOG.md`

## 起動方法・ビルド方法
必要：Node.js 18以上。
```
cd ishigando-naoshi-tabi
npm install
npm run dev        # 開発サーバー。スマホ幅（390×844）で開く
npm run build      # dist/index.html（外部ファイルなしの単体ファイル）ができる
npm run preview    # ビルド結果の確認
```
**フォルダ構成（2026-12-20 から）**：`source/`＝開発用ソース一式（`src/`・`package.json`・`tools/` など。`npm` はここで実行）、`index.html`＝ビルド済みの公開用ファイル（約197KB。`../lab-common/lab-common.css` を読むので、ラボのルートから開く）、`GAME_CONFIG.json`、`QA_CHECKLIST.md`。

作り直し手順：`cd source && npm install && npm run build` → ラボのルートで `python3 tools/lab_publish.py ishigando-naoshi-tabi/source/dist/index.html ishigando-naoshi-tabi`（共通CSSを足して index.html を置き、静的チェックまで行う）。`source/dist/` はgitに入れない。

## 依存ライブラリと設定ファイル
| 種類 | 内容 |
|---|---|
| 実行時 | react ^18.3.1 / react-dom ^18.3.1 |
| ビルド | vite ^5.4.11 / @vitejs/plugin-react ^4.3.4 / vite-plugin-singlefile ^2.0.3 |
| 設定 | `package.json`、`package-lock.json`、`vite.config.js`（react＋singlefile、`base: './'`）、`index.html`（viewport） |
| テスト用（任意） | Python `playwright` と Google Chrome（`source/tools/playtest_5stages.py`） |

## 素材（画像・音声・フォント）
**外部素材はない。** 絵はすべてSVG（`src/Art.jsx`）とCanvas、効果音はWeb Audioで合成（`src/sfx.js`）、フォントは端末のものを使う。BGMはWeb Audioで合成した短い琉球音階（ミュートボタンで効果音と一緒に止まる）。

## 実装済み機能
- 画面の流れ：タイトル → 石（5つ）→ ひとことカード → 地図で移動 → … → エンディング（もういちど あそぶ）
- 5つの石と遊び：①よごれ（みず→たわし）②かすれ（すみふでで字をなぞる）③字まちがい（おてほんと見くらべタップ→のみ→すみ）④ひびわれ（しっくいでなぞる）⑤ボス（①＋③の複合）
- 道具5種。新しい道具に「NEW」印。道具をまちがえると、ガンちゃんが理由つきのヒントを出す（失敗・ゲームオーバーはない）
- マジムンは進み具合34%／67%／完成で帰っていく。完成すると空が夕方→朝へ明るくなる
- ミスの数で★1〜3（≤1で★3、≤4で★2）。エンディングで平均を表示
- 効果音（Web Audio）、振動（`navigator.vibrate`）、ミュートボタン
- ひとことカードに「つたえ／かりせってい／ゲームの そうさく」のラベル（伝承と創作の区別）
- 1本指のタップ・ドラッグのみ。時間制限なし

## 動作確認結果（2026-12-20）
- 方法：`source/tools/playtest_5stages.py`（headless Chrome、390×844、dpr2）が、実際のマウス操作で全5ステージを通して遊ぶ。
- 結果：全5ステージが完了。道具のまちがいヒントも表示。コンソールエラー 0（`errors: []`）。
- 画面を目で確認した範囲：タイトル、5ステージ、カード、地図、エンディング。見切れ・重なりは直した。
- **確認していないこと：** 実機（iPhone／Android）の手ごたえ、実機での音と振動、390×560 など低い画面での見切れ、1280×800、ラボの `lab-mobile-qa` 基準、Safariでの動作。

## 未実装事項
- ラボ掲載に必要な画面：このゲームのお話（screen-intro）、おとなの方へ（screen-adult）、出典一覧。noindex。ふりがなのラボ共通処理（LabCore）への対応
- 事実の確認表（`DESIGN_*.md` §4）の**出典がすべて空**。確認できるまで、カード文は仮のもの
- BGM、ゲームアイコン（ラボ統一の「飛び出す絵本」型）、ラボ一覧への追加
- 前に提案した「置いて止める」遊びの追加案（まもり隊）

## 既知の問題・注意
- `window.__ishi` にテスト用の内部状態を出している（公開前に外す）。
- 実機で効果音が鳴るか、iOSで最初のタップで音が有効になるか、未確認。
- 低い画面（高さ560px前後）で、石の画面の下端（道具ボタン）が見切れないか未確認。
- 文化の内容（カード文・「富」「右」を直す設定・ウフマジの由来など）は、出典未確認。確認できないものは「かりせってい」にするか外す。
- 実際の石敢當は、勝手にこすったり書き足したりしてはいけない大切な石。エンディングの注意書き（「ほんものの 石は さわらずに…」）は消さない。

## ファイル構成
`src/data.js`（文章・ステージ定義）／`src/Stage.jsx`（修復画面）／`src/Screens.jsx`（タイトル・カード・地図・エンディング）／`src/Art.jsx`（SVG絵）／`src/sfx.js`（音）／`src/styles.css`／`source/tools/playtest_5stages.py`


## 2026-12-20 追加：第2版への対応
お話・おとなの方へ・出典の画面、ふりがな（5年生まで漢字＋ルビ、それ以上はひらがな）、ラボ一覧リンクとゲーム内ホーム、ミュート連動BGM、44px、ピンチズーム許可、reduced-motion、ヒントは1ステージ1回、noindex、GAME_CONFIG、QA_CHECKLIST。結果の正直な一覧は `QA_CHECKLIST.md`。通しテスト：`cd source && LAB_MOBILE_QA=<lab_mobile_qa.py> CHROME_PATH=<chrome> python3 tools/playtest_5stages.py <ラボのルート> 390 650`。漢字：`python3 -I tools/check_kanji.py`（jamdict が必要）。
