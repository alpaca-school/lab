import * as THREE from 'three'
import { M, ball, box, glowM, rnd, rod, shade, still } from './three.js'

const dbl = c => new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide })
const canvas = c => { const m = dbl(c); m.emissive.setHex(c); m.emissiveIntensity = .22; return m }

export function makeSea(color = 0x2bb3a3, amp = 1, seg = 50) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(80, 80, seg, seg), M(color)); m.rotation.x = -Math.PI / 2; m.position.z = -20
  m.userData.move = (t, k = amp) => {
    if (still()) return
    const p = m.geometry.attributes.position
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) * .9 - t * 2.2) * .09 * k + Math.cos(p.getX(i) * .7 + t * 1.1) * .06 * k)
    p.needsUpdate = true; if (k > 2) m.geometry.computeVertexNormals()
  }
  return m
}

// サバニ風の ふね（ゲームの 演出）。へさきは -z
export function makeBoat() {
  const g = new THREE.Group(), N = 18, K = 10, pos = [], idx = []
  const W = s => .56 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 2.6)), .75), top = s => .34 + .34 * s * s
  for (let i = 0; i <= N; i++) { const s = i / N * 2 - 1; for (let j = 0; j <= K; j++) { const a = j / K * Math.PI; pos.push(W(s) * Math.cos(a), top(s) - (.44 + .16 * (1 - s * s)) * Math.sin(a), s * 1.75) } }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + K + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals()
  g.add(new THREE.Mesh(geo, dbl(0xa8683a)))
  ;[1, -1].forEach(k => {
    const c = new THREE.CatmullRomCurve3([...Array(13)].map((_, i) => { const s = i / 6 - 1; return new THREE.Vector3(k * W(s), top(s), s * 1.75) }))
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, .035, 6), M(0x6b3d22)))
  })
  // 船の 形に あわせた ゆか（海の 水が 中に 見えない 高さ）
  const FY = .2, half = s => { const k = (top(s) - FY) / (.44 + .16 * (1 - s * s)); return k >= 1 ? 0 : W(s) * Math.sqrt(1 - k * k) }
  const ss = [...Array(25)].map((_, i) => i / 12 - 1), floor = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([...ss.map(s => new THREE.Vector2(half(s) + .004, -s * 1.75)), ...ss.slice().reverse().map(s => new THREE.Vector2(-half(s) - .004, -s * 1.75))])), dbl(0x8a5530))
  floor.rotation.x = -Math.PI / 2; floor.position.y = FY; g.add(floor)
  const seat = box(.98, .06, .2, 0xc98a55, [0, .36, -.6]); g.add(box(.9, .06, .2, 0xc98a55, [0, .36, .95]), seat)   // seat は サラバンジが 立つ 場面で かくす
  const rigging = new THREE.Group(); rigging.position.set(0, 0, -.25); g.add(rigging)
  rigging.add(rod(.035, .045, 2.1, 0x6b3d22, [0, 1.15, 0]))
  const sailGeo = hole => {
    const s = new THREE.Shape([[.03, .1], [1.05, .25], [.95, 1.35], [.03, 1.6]].map(p => new THREE.Vector2(...p)))
    if (hole) s.holes.push(new THREE.Path([[.35, .45], [.62, .7], [.5, .85], [.8, 1.15], [.45, 1.05], [.3, 1.2], [.32, .8], [.2, .7]].map(p => new THREE.Vector2(...p))))
    return new THREE.ShapeGeometry(s)
  }
  const sail = new THREE.Mesh(sailGeo(false), canvas(0xfff0d0)), torn = new THREE.Mesh(sailGeo(true), canvas(0xf0dfbe)); sail.position.y = torn.position.y = .5
  const patch = new THREE.Group(); patch.position.set(.5, 1.32, 0)
  ;[.015, -.015].forEach(z => { const p = new THREE.Mesh(new THREE.PlaneGeometry(.56, .62), dbl(0x5aa8d8)); p.position.z = z; p.rotation.z = .12; patch.add(p) })
  rigging.add(sail, torn, patch); torn.visible = patch.visible = false
  const state = s => { sail.visible = s !== 'torn'; torn.visible = s === 'torn'; patch.visible = s === 'patched' }
  return { g, rigging, seat, state }
}

export const FRUIT = 0xffb020
export const flower = (k = 1) => { const f = new THREE.Group(); for (let a = 0; a < 5; a++) f.add(ball(.075 * k, 0xffffff, [Math.cos(a * 1.257) * .09 * k, Math.sin(a * 1.257) * .09 * k, 0])); f.add(ball(.055 * k, 0xffd84a, [0, 0, .05 * k])); return f }
export function makeTree({ fruit = 0, flowers = 0, color = 0x3c8c4a, size = .19, fc = FRUIT } = {}) {
  const g = new THREE.Group(); g.add(rod(.16, .26, 1.5, 0x8a5a3b, [0, .75, 0]))
  const crown = new THREE.Group(); crown.position.y = 2.15; g.add(crown)
  ;[[0, 0, 0, .9], [-.55, -.25, .2, .6], [.55, -.2, .2, .62], [0, .55, 0, .62]].forEach(([a, b, c, r]) => crown.add(ball(r, color, [a, b, c])))
  const spots = [[-.6, -.35, .74], [.02, -.12, .95], [.62, -.3, .75], [-.3, .5, .66], [.36, .48, .66], [-.72, .08, .55], [.3, .1, .9], [-.3, .02, .92]]
  const fruits = [], blossoms = new THREE.Group(); crown.add(blossoms)
  spots.slice(0, fruit).forEach(p => { const f = ball(size, fc, p); f.add(ball(size * .37, 0x2f7a3a, [0, size * .95, 0], [1.3, .5, 1])); crown.add(f); fruits.push(f) })
  spots.slice(0, flowers).forEach(p => { const f = flower(); f.position.set(...p); blossoms.add(f) })
  return { g, crown, fruits, blossoms }
}
export function bareTree(snow) {
  const g = new THREE.Group(); g.add(rod(.09, .18, 1.5, 0x7a5a48, [0, .75, 0]))
  ;[[.5, .7, 1.4], [-.5, .75, 1.5], [.2, .8, 1.85], [-.25, .6, 1.9], [.75, .45, 1.8], [-.8, .4, 1.85]].forEach(([rz, h, y]) => { const b = rod(.03, .07, h, 0x7a5a48, [Math.sin(rz) * h / 2, y, 0]); b.rotation.z = -rz; g.add(b); if (snow) g.add(ball(.12, 0xffffff, [Math.sin(rz) * h, y + Math.cos(rz) * h / 2, 0], [1.6, .6, 1])) })
  return g
}
export function house() {
  const g = new THREE.Group(), roof = new THREE.Mesh(new THREE.ConeGeometry(2, .95, 4), M(0xc8503a)); roof.position.y = 1.5; roof.rotation.y = Math.PI / 4; roof.scale.z = .85
  g.add(box(2.2, 1.05, 1.5, 0xf4e3c3, [0, .52, 0]), roof, box(.6, .8, .06, 0x6b3d22, [-.5, .4, .76]), box(.75, .45, .06, 0x9a6a42, [.5, .55, .76]), box(2.4, .1, .4, 0xb58a5a, [0, .12, .92]))
  for (let i = -2; i <= 2; i++) { const r = rod(.04, .04, 1.45, 0xf7e8dc, [i * .28, 1.5, .62]); r.rotation.x = -.98; r.scale.y = .75; g.add(r) }
  // やねの シーサー
  g.add(ball(.13, 0xe8804a, [0, 2.02, .06]), ball(.11, 0xe8804a, [0, 2.17, .14]), ball(.05, 0xf8c070, [-.09, 2.26, .12]), ball(.05, 0xf8c070, [.09, 2.26, .12]))
  return g
}
export function gajumaru() {
  const g = new THREE.Group()
  for (let i = 0; i < 6; i++) { const r = rod(.06, .13, 1.7, 0x8a7360, [(i - 2.5) * .15, .85, (i % 2) * .18]); r.rotation.z = (i - 2.5) * .07; g.add(r) }
  g.add(ball(.9, 0x2f7a3a, [0, 2, 0], [1.35, .8, 1]), ball(.6, 0x3c8c4a, [.75, 1.8, .2]), ball(.6, 0x378543, [-.75, 1.85, .1]))
  return g
}
export function stoneWall(n, len) { const g = new THREE.Group(); for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) g.add(ball(len / n * .62, [0xcfc8ba, 0xbdb5a6, 0xdad4c8][(i + k) % 3], [(i + (k ? .5 : 0)) / n * len - len / 2, .16 + k * .26, 0], [1, .75, .8])); return g }
export function bush(c = 0xe3242b) { const g = new THREE.Group(); g.add(ball(.42, 0x3c8c4a, [0, .3, 0]), ball(.32, 0x4a9a55, [.35, .22, .1])); [[-.15, .5, .33], [.2, .42, .4], [.45, .4, .32], [0, .2, .42]].forEach(p => { const f = ball(.085, c, p); f.add(ball(.03, 0xffd84a, [0, .02, .08])); g.add(f) }); return g }
export function clouds(scene, list, c = 0xffffff) {
  const all = list.map(([x, y, z, s]) => { const g = new THREE.Group(); [[0, 0, 0, .8], [.8, -.1, 0, .6], [-.8, -.1, 0, .6], [.2, .35, 0, .6]].forEach(([a, b, d, r]) => { const m = ball(r, c, [a, b, d], [1.2, .7, .6]); m.material.fog = false; m.material.emissive.setHex(c); m.material.emissiveIntensity = .25; g.add(m) }); g.scale.setScalar(s); g.position.set(x, y, z); g.userData.x = x; scene.add(g); return g })
  const f = t => all.forEach((g, i) => { if (!still()) g.position.x = g.userData.x + Math.sin(t * .1 + i) * .5 }); f.show = v => all.forEach(g => { g.visible = v }); return f
}
// 雪・雨・花びら・光の つぶ
export function flakes(scene, n, c, { r = .045, w = 7, h = 5, speed = .7, sway = .3, long = 1, up = false, z0 = -3, d = 6 } = {}) {
  const list = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 5), glowM(c)); m.scale.y = long; m.userData = { x: rnd(i) * w - w / 2, z: z0 + rnd(i + 99) * d, k: (i * .7548) % 1 }; scene.add(m); return m })
  const f = t => list.forEach((m, i) => { const u = m.userData, k = still() ? u.k : (u.k + t * speed / h) % 1; m.position.set(u.x + Math.sin(t + i) * sway * (still() ? 0 : 1), up ? k * h : h - k * h, u.z) })
  f.show = v => list.forEach(m => { m.visible = v }); f.color = v => list.forEach(m => m.material.color.setHex(v)); return f
}
export const COLORS = { jar: 0x9a5b3a, cloth: 0x5aa8d8, rope: 0xd8b070 }
export function jar() { const g = new THREE.Group(); g.add(ball(.2, COLORS.jar, [0, .2, 0], [1, 1.1, 1]), rod(.1, .13, .14, COLORS.jar, [0, .43, 0]), rod(.12, .12, .04, 0x3aa8e8, [0, .5, 0])); return g }
export function foods() { const g = new THREE.Group(); g.add(rod(.26, .2, .16, 0xc99a5a, [0, .08, 0])); [[-.1, 0], [.1, 0], [0, .12]].forEach(([x, z]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(.12, .2, 3), M(0xffffff)); c.position.set(x, .25, z); g.add(c, box(.09, .08, .1, 0x23402f, [x, .19, z + .03])) }); return g }
export function clothRoll() { const g = new THREE.Group(); const r = rod(.13, .13, .6, COLORS.cloth, [0, .13, 0]); r.rotation.z = Math.PI / 2; const e = rod(.06, .06, .62, 0xd8f0ff, [0, .13, 0]); e.rotation.z = Math.PI / 2; g.add(r, e); return g }
export function ropeCoil() { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(.2 - i * .02, .045, 8, 20), M(COLORS.rope)); m.rotation.x = Math.PI / 2; m.position.y = .05 + i * .08; g.add(m) } return g }
export function snowman() { const g = new THREE.Group(); g.add(ball(.24, 0xffffff, [0, .22, 0]), ball(.17, 0xffffff, [0, .56, 0]), ball(.025, 0x23304a, [-.06, .6, .16]), ball(.025, 0x23304a, [.06, .6, .16]), ball(.03, 0xff8a3a, [0, .55, .18], [1, 1, 2])); return g }
// かごに 入れた 実と えだ
export function basket(n = 8) {
  const g = new THREE.Group(), leaves = [], fruits = []
  g.add(rod(.42, .32, .36, 0xc99a5a, [0, .18, 0])); [.08, .2, .32].forEach(y => { const t = new THREE.Mesh(new THREE.TorusGeometry(.35 + y * .27, .025, 6, 24), M(0x9a6a3a)); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t) })
  const plant = new THREE.Group(); plant.position.y = .34; g.add(plant); plant.add(rod(.38, .38, .04, 0x7a5236, [0, 0, 0]))
  ;[[-.2, .35], [0, 0], [.2, -.35]].forEach(([x, rz], i) => { const s = new THREE.Group(); s.position.x = x; s.rotation.z = rz; plant.add(s); s.add(rod(.025, .035, .7, 0x7a5a38, [0, .35, 0])); for (let k = 0; k < 6; k++) { const l = ball(.15, 0x3c8c4a, [(k % 2 ? 1 : -1) * .13, .25 + k * .1, (k % 3 - 1) * .1], [1.3, .35, .7]); l.rotation.z = (k % 2 ? .4 : -.4); s.add(l); leaves.push(l) } })
  for (let i = 0; i < n; i++) { const f = ball(.105, FRUIT, [-.3 + (i % 4) * .2, i < 4 ? .3 : .62, .2 - (i < 4 ? 0 : .06)]); plant.add(f); fruits.push(f) }
  return { g, plant, leaves, fruits }
}
export function pine() { const g = new THREE.Group(); g.add(rod(.1, .16, 1.2, 0x7a5236, [0, .6, 0])); [[0, 1.2, .8], [.1, 1.65, .62], [0, 2.05, .42]].forEach(([x, y, r]) => g.add(ball(r, 0x2c6e4a, [x, y, 0], [1.2, .42, 1]))); return g }
export { shade }
