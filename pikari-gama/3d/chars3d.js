// アルパカすく〜るラボ 共有キャラ（three の 読み込み先だけ 変えた写し）
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
import { buildChinen } from './chinen3d.js'

// アルパカすく〜るラボ 共有キャラ部品（3D）
// もと：deigo-sarabanji/source/src/chars.js（こころの電池地図・星集め・未来のビーチと同じ形）
// 使い方は ../README.md を見てください。形は変えず、色は LOOKS / SHIZU で調整します。

// ラボ「こころの電池地図」と同じ形・色のアルパカ（星集め・未来のビーチと同じ形）
// LAB: 色は LOOKS で調整
export const LOOKS = {
  harly: { fur: 0xebe8e3, fluff: 0xf7f5f1, leg: 0xdad6d0, hoof: 0xa9a39b, ear: 0xdedad3, muzzle: 0xd2ccc4, nose: 0x4a3a30, eye: 0x1e1410 },
  sarabanji: { fur: 0xefe4cd, fluff: 0xf8f1e0, leg: 0xd9cdb3, hoof: 0xcbbfa4, ear: 0xdfd2b7, muzzle: 0xcdbb9b, nose: 0x4a3a30, eye: 0x1e1410 },
  kagi: { fur: 0xfbf1e1, fluff: 0xfffaf2, leg: 0xecdcc4, hoof: 0xd9c3b0, ear: 0xf3d3c8, muzzle: 0xe2c3b0, nose: 0x5a3f3a, eye: 0x2a1a14, bangs: true, lashes: true, flower: true }
}

const SM = c => new THREE.MeshLambertMaterial({ color: c })
function fi(parent, p, r, s, c, detail = 1) {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), SM(c)); m.position.set(...p)
  if (s) m.scale.set(...s); parent.add(m); return m
}

export function buildAlpaca(L) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const alp = new THREE.Group(); alp.scale.setScalar(.68); alp.position.y = .1; body.add(alp)
  const legs = []
  ;[[-.18, .29], [.18, .29], [-.18, -.29], [.18, -.29]].forEach(([x, z]) => {
    const lg = new THREE.Group(); lg.position.set(x, .44, z); alp.add(lg)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.065, .055, .44, 6), SM(L.leg)); m.position.y = -.22; lg.add(m)
    fi(lg, [0, -.44, .03], .068, [1, .6, 1.3], L.hoof); legs.push(lg)
  })
  const trunk = new THREE.Group(); trunk.position.y = .7; alp.add(trunk)
  const torso = fi(trunk, [0, 0, 0], .4, [.8, .76, 1.27], L.fur, 2)
  fi(trunk, [0, .13, -.05], .36, [.72, .58, 1.16], L.fluff, 2)
  fi(trunk, [.14, .05, .27], .19, null, L.fluff); fi(trunk, [-.14, .05, -.29], .19, null, L.fluff)
  const tail = fi(trunk, [0, .12, -.56], .1, null, L.fluff)
  const neck = new THREE.Group(); neck.position.set(0, .15, .41); trunk.add(neck)
  const nm = new THREE.Mesh(new THREE.CylinderGeometry(.105, .135, .66, 8), SM(L.fur)); nm.position.y = .32; neck.add(nm)
  fi(neck, [0, .16, 0], .165, null, L.fluff); fi(neck, [0, .43, 0], .14, null, L.fluff)
  const head = new THREE.Group(); head.position.set(0, .71, -.1); head.rotation.x = -.12; head.scale.setScalar(1.2); neck.add(head)
  ;[-.14, .14].forEach(x => { const c = new THREE.Mesh(new THREE.SphereGeometry(.038, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf7a9a8, transparent: true, opacity: .75 })); c.position.set(x, -.03, .14); c.scale.set(1, .6, .4); head.add(c) })
  fi(head, [0, 0, 0], .2, [.85, 1, 1.05], L.fur)
  fi(head, [0, .165, 0], .18, [1.1, .9, 1.1], L.fluff)
  fi(head, [0, .11, .12], .1, null, L.fluff)
  if (L.bangs) { fi(head, [0, .13, .13], .095, null, L.fluff); fi(head, [-.075, .1, .14], .065, null, L.fluff); fi(head, [.075, .1, .14], .065, null, L.fluff) }
  const mz = new THREE.Group(); mz.position.set(0, -.07, .16); head.add(mz)
  fi(mz, [0, 0, 0], .1, [.9, .8, 1.1], L.muzzle); fi(mz, [0, .02, .1], .03, null, L.nose)
  const eyes = [-.12, .12].map(x => { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(.045, 0), new THREE.MeshBasicMaterial({ color: L.eye })); e.position.set(x, .04, .13); head.add(e); return e })
  if (L.lashes) [[-1, .6], [1, -.6]].forEach(([sx, rz]) => {
    [[.158, .095, rz], [.17, .062, rz / 4]].forEach(([x, y, r]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.06, .014, .014), new THREE.MeshBasicMaterial({ color: L.eye })); l.position.set(sx * x, y, .13); l.rotation.z = r; head.add(l) })
  })
  ;[[-.1, .35], [.1, -.35]].forEach(([x, rz]) => { const eg = new THREE.Group(); eg.position.set(x, L.flower ? .25 : .24, -.04); eg.rotation.z = rz; head.add(eg); fi(eg, [0, 0, 0], .055, L.flower ? [.6, 2.4, .6] : [.7, 2, .7], L.ear) })
  if (L.flower) {
    const fl = new THREE.Group(); fl.position.set(.15, .2, .1); fl.rotation.set(.15, -.45, -.3); fl.scale.setScalar(1.25); head.add(fl)
    for (let a = 0; a < 5; a++) fi(fl, [Math.cos(a * Math.PI * 2 / 5) * .075, Math.sin(a * Math.PI * 2 / 5) * .075, 0], .07, [1, 1, .5], 0xff5b7f)
    fi(fl, [0, 0, .035], .04, null, 0xffd84a)
  }
  g.scale.setScalar(2.3)
  return { g, body, neck, head, eyes, legs, tail, torso, baseY: 0 }
}

// ガンジュー：ラボ「ガンジューの地下水たんけん」と同じ形（グレーの毛・ピンクのほっぺ・丸い頭）
export function buildGanjuu() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const fur = SM(0xd8dcde), leg = SM(0xbfc4c8), dk = SM(0x3b3538), mzM = SM(0x8c7f82), pk = SM(0xe4b8b4)
  const S_ = r => new THREE.SphereGeometry(r, 16, 12)
  const torso = new THREE.Mesh(S_(.6), fur); torso.scale.set(1, .85, 1.25); torso.position.y = 1.15; body.add(torso)
  ;[[-.35, 1.6, -.2, .32], [.38, 1.55, .1, .3], [0, 1.72, -.5, .34], [-.45, 1.15, .35, .3], [.45, 1.1, -.35, .3], [0, 1.65, .3, .3]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(S_(r), fur); m.position.set(x, y, z); body.add(m) })
  const legs = []
  ;[[-.3, .5], [.3, .5], [-.3, -.5], [.3, -.5]].forEach(([x, z]) => {
    const lg = new THREE.Group(); lg.position.set(x, .78, z); body.add(lg)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, .75, 10), leg); m.position.y = -.38; lg.add(m)
    const h = new THREE.Mesh(S_(.12), dk); h.scale.set(1, .6, 1.2); h.position.set(0, -.74, .02); lg.add(h); legs.push(lg)
  })
  const tail = new THREE.Mesh(S_(.16), fur); tail.position.set(0, 1.35, -.85); body.add(tail)
  const neck = new THREE.Group(); neck.position.set(0, 1.4, .62); body.add(neck)
  const nm = new THREE.Mesh(new THREE.CylinderGeometry(.26, .36, .78, 14), fur); nm.position.y = .38; neck.add(nm)
  const head = new THREE.Group(); head.position.y = .82; neck.add(head)
  const hm = new THREE.Mesh(S_(.36), fur); hm.scale.set(1, 1, 1.05); head.add(hm)
  const top = new THREE.Mesh(S_(.3), fur); top.position.set(0, .26, -.02); head.add(top)
  const mz = new THREE.Mesh(S_(.17), mzM); mz.scale.set(1, .85, 1); mz.position.set(0, -.1, .33); head.add(mz)
  ;[-.06, .06].forEach(x => { const n = new THREE.Mesh(S_(.025), dk); n.position.set(x, -.06, .49); head.add(n) })
  ;[-.19, .19].forEach(x => {
    const e = new THREE.Mesh(new THREE.ConeGeometry(.1, .42, 10), fur); e.position.set(x, .5, -.02); e.rotation.z = x < 0 ? .35 : -.35; head.add(e)
    const i = new THREE.Mesh(new THREE.ConeGeometry(.055, .28, 8), pk); i.position.set(x * 1.02, .48, .03); i.rotation.z = x < 0 ? .35 : -.35; head.add(i)
  })
  const eyes = [-.15, .15].map(x => {
    const e = new THREE.Mesh(S_(.05), dk); e.position.set(x, .08, .3); head.add(e)
    const hl = new THREE.Mesh(S_(.016), new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.position.set(.015, .02, .045); e.add(hl); return e
  })
  ;[-.2, .2].forEach(x => { const c = new THREE.Mesh(S_(.06), pk); c.scale.set(1.2, .7, .4); c.position.set(x, -.04, .3); head.add(c) })
  g.scale.setScalar(1.02)
  return { g, body, neck, head, eyes, legs, tail, torso, baseY: 0 }
}

// 人（ヨシおばぁ・花さかじいさんの登場人物）：シンプルな丸い形
export function buildHuman(o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(.38, .62, 1.35, 12), SM(o.robe)); robe.position.y = .68; body.add(robe)
  if (o.belt) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.47, .49, .16, 12), SM(o.belt)); b.position.y = .85; body.add(b) }
  const head = new THREE.Group(); head.position.y = 1.62; body.add(head)
  head.add(new THREE.Mesh(new THREE.SphereGeometry(.36, 16, 12), SM(o.skin || 0xf1c9a5)))
  const eyes = [-.12, .12].map(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2a1a14 })); e.position.set(x, .05, .32); head.add(e); return e })
  ;[-.2, .2].forEach(x => { const c = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf3a0a0, transparent: true, opacity: .7 })); c.scale.set(1.2, .6, .3); c.position.set(x, -.06, .3); head.add(c) })
  if (o.angry) [-1, 1].forEach(s => { const br = new THREE.Mesh(new THREE.BoxGeometry(.14, .03, .03), new THREE.MeshBasicMaterial({ color: 0x2a1a14 })); br.position.set(s * .12, .16, .33); br.rotation.z = s * .4; head.add(br) })
  if (o.hair) { const h = new THREE.Mesh(new THREE.SphereGeometry(.37, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), SM(o.hair)); h.position.y = .03; h.rotation.x = -.25; head.add(h) }
  if (o.bun) { const b = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), SM(o.hair)); b.position.set(0, .3, -.18); head.add(b) }
  if (o.beard) { const b = new THREE.Mesh(new THREE.ConeGeometry(.2, .42, 10), SM(0xf4f4f4)); b.position.set(0, -.36, .22); b.rotation.x = Math.PI; head.add(b) }
  if (o.hat) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, .5, 10), SM(o.hat)); h.position.set(0, .44, -.04); head.add(h) }
  if (o.flower) {
    const fl = new THREE.Group(); fl.position.set(.25, .22, .14); head.add(fl)
    for (let a = 0; a < 5; a++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 5), SM(o.flower)); p.position.set(Math.cos(a * 1.257) * .07, Math.sin(a * 1.257) * .07, 0); fl.add(p) }
  }
  const arms = [-1, 1].map(s => {
    const a = new THREE.Group(); a.position.set(s * .42, 1.2, 0); body.add(a)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.09, .11, .6, 8), SM(o.robe)); m.position.y = -.28; a.add(m)
    const h = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), SM(o.skin || 0xf1c9a5)); h.position.y = -.6; a.add(h)
    a.rotation.z = s * .25; return a
  })
  g.scale.setScalar(o.scale || 1.15)
  return { g, body, head, eyes, arms, legs: [], baseY: 0 }
}

// 歩き・まばたき・呼吸のアニメ
export function animateRig(r, t, moving, seed = 0) {
  const sp = moving ? 11 : 0
  r.legs.forEach((lg, i) => { lg.rotation.x = moving ? Math.sin(t * sp + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * .6 : lg.rotation.x * .8 })
  r.body.position.y = moving ? Math.abs(Math.sin(t * sp)) * .06 : Math.sin(t * 2 + seed) * .015
  if (r.tail) r.tail.rotation.z = Math.sin(t * 3 + seed) * .4
  if (r.neck) r.neck.rotation.z = Math.sin(t * 1.3 + seed) * .04
  const blink = ((t + seed * 1.7) % 3.6) < .12
  r.eyes.forEach(e => { e.scale.y = blink ? .15 : 1 })
  if (r.arms) r.arms.forEach((a, i) => { a.rotation.x = Math.sin(t * 1.5 + i + seed) * .08 })
}

const texCache = new Map()
export function emojiTex(emoji, label = '', bg = null, fg = '#2b2a4a') {
  const key = emoji + '|' + label + '|' + bg + '|' + fg
  if (texCache.has(key)) return texCache.get(key)
  const S = 256, c = document.createElement('canvas'); c.width = S; c.height = S
  const x = c.getContext('2d')
  if (bg) { x.fillStyle = bg; x.beginPath(); x.roundRect ? x.roundRect(8, 8, S - 16, S - 16, 40) : x.rect(8, 8, S - 16, S - 16); x.fill() }
  x.textAlign = 'left'; x.textBaseline = 'middle'
  const fam = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'
  let fs = label ? 100 : 150
  x.font = `${fs}px ${fam}`
  let w = x.measureText(emoji).width
  const maxW = S * .84
  if (w > maxW) { fs = Math.floor(fs * maxW / w); x.font = `${fs}px ${fam}`; w = x.measureText(emoji).width }
  x.fillText(emoji, (S - w) / 2, label ? S * .4 : S * .52)
  if (label) { x.fillStyle = fg; x.font = `900 ${label.length > 4 ? 34 : 44}px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif`; x.fillText(label, S / 2, S * .8) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  texCache.set(key, t); return t
}

// シズおばぁ（案内役）：buildHuman の設定。藍の着物・白いおだんご髪・赤い花
export const SHIZU = { robe: 0x2f4f8a, belt: 0xe9c46a, hair: 0xe8e4de, bun: true, flower: 0xe3242b, scale: 1.05 }
export const buildShizu = () => buildHuman(SHIZU)

// 名前で作る：makeCharacter('sarabanji') など
export function makeCharacter(id) {
  if (id === 'ganjuu') return buildGanjuu()
  if (id === 'shizu') return buildShizu()
  // 互換性のため内部IDは chinen のまま。表示名は長嶺おじぃさん。
  if (id === 'chinen') return buildChinen()
  if (LOOKS[id]) return buildAlpaca(LOOKS[id])
  throw new Error('知らないキャラ: ' + id)
}
