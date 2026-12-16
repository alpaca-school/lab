# キャラ部品集（lab/shared/characters）

アルパカすく〜るラボのゲームで使うキャラクターをまとめた共有の部品です。
**新しいゲームでは、キャラを描き直さずに、ここの部品を読み込んで使います。**
見本ページ：`shared/characters/index.html`（2Dの顔と3Dキャラを確認できます）

## 中身

| ファイル | 中身 | 使う場所 |
|---|---|---|
| `2d/harly.svg` | ハーリーの顔 | 会話の吹き出し・カード・図鑑 |
| `2d/sarabanji.svg` | サラバンジの顔 | 同上 |
| `2d/kagi.svg` | カーギーの顔（前髪・まつげ・花） | 同上 |
| `2d/ganjuu.svg` | ガンジューの顔 | 同上 |
| `2d/shizu.svg` | シズおばぁの顔（藍の着物・白いおだんご・赤い花） | 同上 |
| `3d/chars3d.js` | 3Dキャラ（three.js） | ゲームの中のキャラ |
| `3d/chinen3d.js` | 長嶺おじぃさん（互換ID: `chinen`） | 論理数学・言語のゲーム |
| `STYLE_GUIDE.md` | 絵柄ガイド（色・線・目・ほっぺのルール） | 新しい絵や小物を作るとき |

3Dのもとは `deigo-sarabanji/source/src/chars.js` です（電池地図・星集め・未来のビーチと同じ形）。
シズおばぁの3D設定（`SHIZU`）と、名前で作る `makeCharacter()` を足しました。形は変えていません。

## 使い方

### 2D（会話の顔）
```html
<img src="../shared/characters/2d/shizu.svg" alt="シズおばぁ" width="56" height="56">
```
ゲームのフォルダから見て `../shared/characters/` です。
1ファイルにまとめる（ビルドする）ゲームでは、SVGの中身をそのまま貼りつけてもかまいません。

### 3D（three.js 0.160）
```html
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js"}}</script>
<script type="module">
import * as THREE from 'three'
import { makeCharacter, animateRig } from '../shared/characters/3d/chars3d.js'
const saraba = makeCharacter('sarabanji')   // harly / sarabanji / kagi / ganjuu / shizu / chinen
scene.add(saraba.g)
// 毎フレーム：animateRig(saraba, 時間, 歩いているか)
</script>
```
Vite（React）のゲームでは `import { makeCharacter } from '../../shared/characters/3d/chars3d.js'` のように読み込みます。

| 関数 | 中身 |
|---|---|
| `makeCharacter(id)` | 名前でキャラを作る（`chinen` は長嶺おじぃさん） |
| `buildAlpaca(LOOKS.xxx)` | アルパカ（ハーリー・サラバンジ・カーギー） |
| `buildGanjuu()` | ガンジュー |
| `buildHuman({...})` / `buildShizu()` | 人（シズおばぁ、ほかの登場人物） |
| `animateRig(rig, t, moving)` | 歩き・まばたき・呼吸 |

## ルール（ChatGPTへの指示にもそのまま使えます）
1. キャラの形・色は変えない。ここにないキャラが必要なときは、先に部品集へ足してから使う。
2. ゲームごとに必要な小物（例：さとうきび、くすり壺）は、`STYLE_GUIDE.md` に合わせて作る。かわいさが足りないときは、その小物だけをClaudeに頼む。
3. 毎回ハーリーにしない。題材に合うキャラを選ぶ。

## メモ
- ヒラウコーゲームで使っているサラバンジの顔は、**本物のアルパカの写真**でした。出どころが分からないため、この部品集には入れていません。今後はイラストの `2d/sarabanji.svg` に置き換えるのがおすすめです。
- 2Dの顔は `faces.py` で作っています（色は3Dと同じ）。直すときは、このスクリプトを直して作り直します。
