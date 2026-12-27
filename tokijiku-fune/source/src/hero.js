import { buildHuman, makeCharacter } from './chars/chars3d.js'
import { ball } from './three.js'
// 共有の buildHuman を 色と かざりだけ 指定して 使う。形は 変えない
export const buildTajima = () => buildHuman({ robe: 0x2e8b6e, belt: 0xf4e3c3, hair: 0x2a1a14, hat: 0x2a1a14, scale: .95 })
// ここから下は この ゲームの オリジナル
export const buildKoharu = adult => buildHuman({ robe: 0xe8788c, belt: 0xfff2d8, hair: 0x2a1a14, bun: true, flower: 0xffd84a, scale: adult ? .9 : .6 })
export const buildHonoka = () => {
  const r = buildHuman({ robe: 0xf2b134, belt: 0xffffff, hair: 0x7a4a2a, bun: true, scale: .9 })
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; r.head.add(ball(.085, i % 3 ? 0x3c8c4a : 0xffffff, [Math.cos(a) * .35, .2, Math.sin(a) * .35], [1, .7, 1])) }
  return r
}
export const buildKid = i => buildHuman({ robe: [0x4a9ad8, 0xf0c040][i], belt: 0xffffff, hair: 0x2a1a14, bun: i === 1, scale: .6 })
// サラバンジの せの高さ：たじまもりの かみの てっぺん（もとの形で 2.31）に、頭（1.43）を そろえる 倍率。
// rig('sarabanji', s) の s には、いっしょに いる 人と 同じ 数を 入れる
export const SARA = 1.6
export const rig = (id, s) => {
  const r = { tajima: buildTajima, koharu: () => buildKoharu(false), koharu2: () => buildKoharu(true), honoka: buildHonoka, kid0: () => buildKid(0), kid1: () => buildKid(1) }[id]?.() || makeCharacter(id)
  if (s) r.g.scale.setScalar(id === 'sarabanji' ? s * SARA : s); return r
}
