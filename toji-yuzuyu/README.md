# ゆずの ひかり湯（toji-yuzuyu）
React 18＋three.js 0.160＋Vite。`npm ci && npx vite build` で `dist/index.html` 1枚になる。

- `src/main.jsx` 画面と進み方／`src/data.js` 文・図鑑・出典／`src/scene.js` 3D／`src/sound.js` 音／`src/Ruby.jsx` ふりがなと改行
- `src/chars/` はラボの共有キャラ（形は変えない）
- 文は `{漢字|かな}` で書く。漢字は小学5年生まで。例外は「冬至」だけ
- 保存は端末内（localStorage `toji-yuzuyu`）だけ。外部への送信なし
- ラボに載せるとき: `lab-common.css` を読み込む。一覧へ戻るボタン（`.lab-home-link`）は `style.css` で隠してある
