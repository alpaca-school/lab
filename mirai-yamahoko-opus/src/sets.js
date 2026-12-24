// 舞台：作業場・京都の町・沖縄の町
import * as THREE from 'three'
import { Batch, G, canvasTex, glow, glowMat, lambert, person } from './kit.js'
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(4242)
const pick = a => a[Math.floor(rnd() * a.length)]

/* 町家：正面は +z。w はば */
function machiya(b, gl, x, z, ry, w) {
  const h = new Batch(), wall = pick([0xe9d8b5, 0xd9b98a, 0xf0e4cb, 0xc9a077]), wood = pick([0x6b4326, 0x7c4c2a, 0x5a3820]), H = 3.9 + rnd() * .7
  h.box(w, H, 4.4, wall, 0, H / 2, 0).box(w + .04, .16, 4.44, wood, 0, 2.05, 0).box(w - .3, 1.75, .1, wood, 0, .92, 2.2)
  for (let i = 0; i < w * 4; i++) h.box(.07, 1.45, .08, 0xb98452, -w / 2 + .3 + i * .235 > w / 2 - .2 ? 0 : -w / 2 + .3 + i * .235, .95, 2.27)
  h.add(G.gable(w + .5, 1.15, 5.4), 0x59657a, 0, H, 0).cyl(.12, .12, w + .55, 0x465064, 0, H + 1.17, 0, { rz: Math.PI / 2 })
  h.box(w + .2, .1, 1.2, 0x64708a, 0, 2.28, 2.62, { rx: .28 })
  for (let i = 0; i < 7; i++) h.box(w * .1, .62, .06, 0x5a3820, -w * .36 + i * w * .12, 3.12, 2.22)
  const nc = pick([0x2b4478, 0xb93a28, 0x2f7560, 0xd99a2b]);[-1, 0, 1].forEach(i => h.box(.52, .7, .05, nc, i * .56 - w * .12, 1.62, 2.42))
  b.put(h, x, 0, z, ry)
  const c = Math.cos(ry), s = Math.sin(ry), lx = w * .36, lz = 2.95
  const g = new Batch().ball(.24, 0xff9a4a, 0, 0, 0, { sy: 1.35, n: 10 }); gl.put(g, x + lx * c + lz * s, 1.85, z - lx * s + lz * c)
}
function pine(b, x, z, s = 1) { b.cyl(.12 * s, .2 * s, 1.8 * s, 0x7a4f30, x, .9 * s, z);[[0, 2.1, 0, .9], [.6, 1.7, .2, .6], [-.55, 1.8, -.2, .62], [.1, 2.7, 0, .55]].forEach(([a, y, c, r]) => b.add(G.blob(r * s), pick([0x3f8a5a, 0x4c9a5f, 0x357a52]), x + a * s, y * s, z + c * s, { sy: .62 })) }
function hills(b, cx, cz, a0, a1, r, cols) { for (let i = 0; i <= 16; i++) { const a = a0 + (a1 - a0) * i / 16, k = 10 + rnd() * 12; b.add(G.blob(k, 2), pick(cols), cx + Math.cos(a) * r, -k * .28, cz + Math.sin(a) * r, { sy: .85 + rnd() * .3 }) } }

/* 京都：四条通は x 方向。西(-x)→東(+x)。交差点(0,0)、川(20)、八坂神社(36) */
export function kyoto() {
  const g = new THREE.Group(), b = new Batch(), gl = new Batch(), flat = new Batch()
  flat.box(150, .1, 150, 0x9fb56f, 0, -.12, 0)
  flat.box(66, .1, 9, 0xdccaa4, -18, 0, 0).box(9, .1, 90, 0xdccaa4, 0, .005, 0).box(34, .1, 6, 0xdccaa4, 32, 0, 0)
  for (const x of [-20, -40]) flat.box(5, .1, 90, 0xd5c199, x, .004, 0)
  for (const z of [-20, 20]) flat.box(62, .1, 5, 0xd5c199, -18, .003, z)
  ;[4.6, -4.6].forEach(z => [[-30, 15], [-10.5, 12]].forEach(([x, w]) => flat.box(w, .16, .35, 0xb9a98a, x, 0, z)))
  // かも川
  flat.box(9, .1, 130, 0x4aa3c4, 20, .02, 0).box(1.6, .3, 130, 0x8fb86a, 14.9, 0, 0).box(1.6, .3, 130, 0x8fb86a, 25.1, 0, 0)
  for (let i = 0; i < 26; i++) flat.box(.1, .02, 1.5 + rnd() * 2, 0xbfe6ee, 16.6 + rnd() * 6.8, .09, -40 + rnd() * 80)
  // 橋
  b.box(12, .3, 6.4, 0xcbb48c, 20, .32, 0);[-3.1, 3.1].forEach(z => { b.box(12, .16, .2, 0x9c5a35, 20, 1.25, z); for (let i = 0; i < 7; i++) { b.box(.22, 1.15, .22, 0x9c5a35, 14.3 + i * 1.9, .8, z); b.ball(.17, 0xe5b33c, 14.3 + i * 1.9, 1.45, z) } })
  // 家なみ
  const row = (x0, x1, z, ry) => { for (let x = x0; x < x1 - 2;) { const w = Math.min(x1 - x, 3.4 + rnd() * 1.1); machiya(b, gl, x + w / 2, z, ry, w - .12); x += w } }
  ;[[-37, -23], [-17, -5.2]].forEach(([a, c]) => { row(a, c, -7.6, 0); row(a, c, 7.6, Math.PI); row(a, c, -14.6, Math.PI); row(a, c, 14.6, 0); row(a, c, -25.4, 0); row(a, c, 25.4, Math.PI) })
  ;[[-7.6, 0], [7.6, Math.PI]].forEach(([z, r]) => row(5.2, 13.2, z, r));[[-15.5, Math.PI], [15.5, 0]].forEach(([z, r]) => row(5.2, 13.2, z, r))
  ;[[-7.6, 0], [7.6, Math.PI]].forEach(([z, r]) => row(27, 31, z, r))
  // 四条の ちょうちん（道の 両がわ）
  for (let x = -36; x < 12; x += 4) if (Math.abs(x) > 6 && Math.abs(x + 20) > 3) [-4.7, 4.7].forEach(z => { b.cyl(.06, .08, 3.4, 0x5a3820, x, 1.7, z); b.box(.9, .08, .08, 0x5a3820, x, 3.35, z);[-.32, .32].forEach(d => gl.ball(.22, 0xffb45c, x + d, 2.98, z, { sy: 1.3, n: 10 })) })
  // 八坂神社：朱色の 二階の 門
  const R = 0xd2432c, W = 0xf6efe0, T = 0x4c5668, yx = 37
  for (let i = 0; i < 5; i++) b.box(1, .32 * (i + 1), 9, 0xc3b8a4, 31.5 + i * .7, .16 * (i + 1), 0)
  b.box(9, 1.6, 15, 0xb9ae99, 39, .8, 0)
  const y0 = 1.6;[-3.4, -1.3, 1.3, 3.4].forEach(z => [-1.4, 1.4].forEach(x => b.cyl(.24, .26, 3, R, yx + x, y0 + 1.5, z)))
  ;[-2.35, 2.35].forEach(z => b.box(2.4, 2.4, 1.6, W, yx, y0 + 1.4, z)); b.box(3.4, .3, 7.6, R, yx, y0 + 2.9, 0).box(4.1, .16, 8.6, R, yx, y0 + 3.55, 0)
  ;[-4.2, 4.2].forEach(z => b.box(4.1, .1, .1, R, yx, y0 + 4.05, z)); b.box(.1, .1, 8.5, R, yx - 2, y0 + 4.05, 0)
  b.box(2.7, 1.7, 6.6, W, yx, y0 + 4.45, 0);[-3.2, -1.2, 1.2, 3.2].forEach(z => b.box(2.8, 1.7, .24, R, yx, y0 + 4.45, z)); b.box(2.86, .22, 6.8, R, yx, y0 + 5.2, 0)
  b.add(G.gable(9.4, 2.1, 5.6), T, yx, y0 + 5.4, 0, { ry: Math.PI / 2 }).cyl(.2, .2, 9.4, 0x3d4658, yx, y0 + 7.55, 0, { rx: Math.PI / 2 })
  ;[-5.6, 5.6].forEach(z => { b.box(2, 2, 3, W, yx, y0 + 1, z).box(2.1, .2, 3.1, R, yx, y0 + 1.9, z).add(G.gable(3.5, .9, 3), T, yx, y0 + 2, z, { ry: Math.PI / 2 }) })
  ;[-2.3, 2.3].forEach(z => gl.ball(.4, 0xffb45c, yx - 1.8, y0 + 2.3, z, { sy: 1.35 }))
  for (let i = 0; i < 26; i++) pine(b, 42 + rnd() * 14, -22 + rnd() * 44, 1.6 + rnd())
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1; pine(b, 27.3 + rnd() * 2, s * (13 + i * 1.8), 1.2) }
  // 三方の 山（北・東・西）
  const cols = [0x4f8f63, 0x5d9b6a, 0x457f68]; hills(b, 0, 0, -Math.PI * 1.06, Math.PI * .16, 74, cols)
  g.add(flat.mesh(lambert, false, true), b.mesh(), gl.mesh(glowMat, false, false))
  ;[-34, -26, -14, -7, 9].forEach(x => [-4.7, 4.7].forEach(z => { const s = glow(0xffa24a, 3.4, .3); s.position.set(x, 3, z); g.add(s) }))
  // 見物の 人
  g.userData.crowd = [];[[-33, -5.4], [-29, 5.4], [-24.5, -5.5], [-15, 5.5], [-12, -5.4], [-8, 5.4], [6.3, -5.5], [8, 5.5], [-6.2, -6.2], [-6, 6.3], [6.5, -7]].forEach(([x, z], i) => { const m = person({ robe: pick([0x5f8fc0, 0xe08a9a, 0xf0c35a, 0x7fb59a, 0x9a7fc0]), sash: pick([0xb93a28, 0x2b4478, 0xf5efe2]), band: 0, bun: i % 2, up: i % 3 === 0 }).mesh(); m.position.set(x, .05, z); m.rotation.y = z < 0 ? 0 : Math.PI; g.add(m); g.userData.crowd.push(m) })
  return g
}

/* 作業場 */
export function workshop() {
  const g = new THREE.Group(), b = new Batch(), gl = new Batch()
  b.box(40, .2, 40, 0xc99a63, 0, -.1, 0); for (let i = -9; i < 10; i++) b.box(.05, .03, 40, 0xa87745, i * 2, .01, 0)
  b.box(40, 22, .4, 0xead9b6, 0, 11, -11);[-12, -7, 7, 12].forEach(x => b.box(.6, 22, .6, 0x7c4c2a, x, 11, -10.6)); b.box(40, .7, .7, 0x7c4c2a, 0, 14.4, -10.5).box(40, 1.6, .5, 0x94602f, 0, .8, -10.6)
  // まるい まど と はた
  b.add(G.torus(3, .22, 32), 0x7c4c2a, 0, 8.4, -10.6); gl.cyl(2.95, 2.95, .1, 0xffd9a0, 0, 8.4, -10.75, { rx: Math.PI / 2, n: 32 }); b.box(6, .14, .14, 0x7c4c2a, 0, 8.4, -10.6).box(.14, 6, .14, 0x7c4c2a, 0, 8.4, -10.6)
  ;[[-9.5, 0xb93a28], [9.5, 0x2b4478]].forEach(([x, c]) => { b.box(2.4, 6.5, .08, c, x, 8.5, -10.4); b.cyl(.8, .8, .1, 0xf6efe0, x, 9.4, -10.32, { rx: Math.PI / 2, n: 24 }); b.cyl(.1, .1, 3, 0x7c4c2a, x, 11.9, -10.3, { rz: Math.PI / 2 }) })
  // なわの 山・木ばこ
  ;[[-5.8, -5], [-6.9, -3.6]].forEach(([x, z]) => { for (let i = 0; i < 4; i++) b.add(G.torus(.75 - i * .04, .16, 18), i % 2 ? 0xe9c985 : 0xd9b46c, x, .2 + i * .27, z, { rx: Math.PI / 2 }) })
  b.box(1.8, 1.4, 1.6, 0xb9834e, 6.6, .7, -5.6).box(1.9, .14, 1.7, 0x94602f, 6.6, 1.4, -5.6)
  g.add(b.mesh(lambert, true, true), gl.mesh(glowMat, false, false)); return g
}

/* 沖縄：道は x 方向。海は +z、家と 山は -z */
export function okinawa() {
  const g = new THREE.Group(), b = new Batch(), flat = new Batch(), U = g.userData
  flat.box(500, .1, 70, 0x8fc46a, 0, -.12, -31).box(500, .1, 9, 0xf1e3c2, 0, 0, 0).box(500, .1, 5, 0xfaf0d4, 0, -.06, 6.2).box(500, .08, 300, 0x36bfc4, 0, -.12, 158).box(500, .06, 300, 0x1c8fc0, 0, -.09, 169).box(500, .05, .45, 0xffffff, 0, -.05, 8.6)
  const house = (x, z, w) => {
    const h = new Batch(); h.box(w, 2.3, 4.4, 0xf3e6cb, 0, 1.35, 0).box(w + .2, .3, 4.7, 0x9c8a70, 0, .15, 0).box(w * .6, 1.7, .1, 0x7c4c2a, -.2, 1.2, 2.2).box(w * .5, 1.5, .12, 0xfdf6e3, -.2, 1.2, 2.22)
    ;[-w / 2 - .3, w / 2 + .3, 0].forEach(q => h.cyl(.1, .1, 2.3, 0x7c4c2a, q, 1.2, 3))
    const rg = new THREE.ConeGeometry(1, 1.9, 4, 1); rg.rotateY(Math.PI / 4); h.add(rg, 0xc8553a, 0, 3.4, .2, { sx: (w + 2) * .72, sz: 4.7 }); for (let i = -4; i <= 4; i++) h.cyl(.06, .06, 2.6, 0xfbeedd, i * w * .1, 3.33, 1.65 + 0 * i, { rx: .95, rz: 0, sx: 1 })
    h.box(w * .35, .3, .45, 0xfbeedd, 0, 4.36, .2)
    h.ball(.28, 0xd98a4a, 0, 4.05, 1.25).ball(.22, 0xd98a4a, 0, 4.4, 1.42).ball(.32, 0xb8662f, 0, 4.4, 1.3, { sz: .5 }).ball(.05, 0xffffff, -.08, 4.45, 1.63).ball(.05, 0xffffff, .08, 4.45, 1.63)
    b.put(h, x, 0, z)
  }
  ;[[-34, 7], [-22, 6], [-10, 7.4], [3, 6], [15, 7.4], [28, 6.4], [40, 7]].forEach(([x, w], i) => house(x, -11 - (i % 2) * 1.2, w))
  // 石がき と 花
  for (let x = -44; x < 46; x += .95) if (((x + 44) % 12.4) > 2.6) for (let r = 0; r < 2; r++) b.add(G.blob(.55, 0), pick([0xcfc4ae, 0xbdb29c, 0xdcd2bd]), x + r * .4, .35 + r * .6, -5.8, { sy: .75, sz: .8, rx: rnd() * 3 })
  for (let i = 0; i < 24; i++) { const x = -44 + i * 3.8 + rnd(); b.add(G.blob(.8), pick([0x3f9a5a, 0x55ab62]), x, 1.3, -7.2);[[.3, .4], [-.35, .2], [0, -.1]].forEach(([a, c]) => b.add(G.blob(.17), pick([0xe8344a, 0xff5b7f, 0xffb03a]), x + a, 1.45 + c, -6.45)) }
  // やしの木
  const palm = (x, z, s) => { for (let k = 0; k < 6; k++) b.cyl(.17 * s, .21 * s, 1.05 * s, 0xb08a5c, x + k * k * .035 * s, (k + .5) * s, z); const tx = x + 1.2 * s; for (let k = 0; k < 8; k++) { const a = k * .785; b.ball(1, k % 2 ? 0x46a55a : 0x3a9150, tx + Math.cos(a) * 1.15 * s, 5.75 * s, z + Math.sin(a) * 1.15 * s, { sx: 1.35 * s, sy: .12 * s, sz: .3 * s, ry: -a, rz: 0, n: 10 }) } b.ball(.2 * s, 0x8a5a34, tx, 5.7 * s, z) }
  ;[-38, -25, -13, 1, 12, 24, 36].forEach((x, i) => palm(x, -8.2 - (i % 2), 1.05 + (i % 3) * .12))
  hills(b, 0, -62, -Math.PI * 1.02, .02, 62, [0x5fae66, 0x72bb70, 0x4f9c62]); for (let i = 0; i < 18; i++) b.add(G.blob(3 + rnd() * 3, 2), pick([0x6ab86a, 0x58a862]), -60 + i * 7, -.6, -26 - rnd() * 8, { sy: .7 })
  for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) b.add(G.blob(2 + rnd() * 1.6, 2), 0xffffff, -70 + i * 18 + k * 2.6, 24 + (i % 3) * 5, -60 + (i % 2) * 14, { sy: .55 })
  g.add(flat.mesh(lambert, false, true), b.mesh())
  // えらんだ ものに よって 町が かわる
  U.eff = {}
  const E = (id, f) => { const q = new THREE.Group(); f(q); q.visible = false; g.add(q); U.eff[id] = q }
  E('umi', q => { const c = new Batch(); for (let i = 0; i < 44; i++) { const x = -40 + rnd() * 80, z = 9.4 + rnd() * 9, col = pick([0xff7a6b, 0xff9ab0, 0xffc04a, 0xb98be0]);[0, 1, 2].forEach(k => c.cyl(.07, .13, .9 + rnd() * .7, col, x + (k - 1) * .3, .2, z, { rz: (1 - k) * .45 })) } q.add(c.mesh()); q.userData.fish = []; for (let i = 0; i < 12; i++) { const col = [0xffa02e, 0x3a6fe0, 0xffe04a][i % 3]; const f = new Batch().ball(.5, col, 0, 0, 0, { sx: 1.35, sz: .5 }).add(new THREE.ConeGeometry(.36, .5, 6), col, -.78, 0, 0, { rz: -Math.PI / 2, sz: .35 }).ball(.08, 0x1e1410, .42, .12, .2).ball(.08, 0x1e1410, .42, .12, -.2).box(.14, .8, .52, 0xffffff, .1, 0, 0).mesh(); f.userData = { x: -34 + i * 5.6, z: 9.8 + (i % 3) * 1.8, p: i * .83 }; q.add(f); q.userData.fish.push(f) } })
  E('mori', q => { const c = new Batch(); for (let i = 0; i < 60; i++) { const x = -46 + rnd() * 92, z = -16.5 - rnd() * 7, h = 3 + rnd() * 3; c.cyl(.2, .3, h, 0x8a5a34, x, h / 2, z); c.add(G.blob(1.7 + rnd()), pick([0x2f8a4e, 0x43a05a, 0x78c46a]), x, h + .6, z) } c.box(4, .1, 26, 0x5cc8e0, 9, .03, -18).box(2.6, 9, .6, 0x9fe3f2, 9, 4.4, -26); q.add(c.mesh()) })
  E('matsuri', q => { const c = new Batch(), l = new Batch(); for (let x = -40; x < 42; x += 8) { [-4.6, 4.9].forEach(z => c.cyl(.07, .09, 5, 0xb9834e, x, 2.5, z)); for (let k = 0; k < 7; k++) l.ball(.27, k % 2 ? 0xff6a4a : 0xffd35c, x, 4.9 - Math.sin(k / 6 * Math.PI) * .9, -4.4 + k * 1.5, { sy: 1.3, n: 10 }) } q.add(c.mesh(), l.mesh(glowMat, false, false)); q.userData.drum = []; for (let i = 0; i < 8; i++) { const p = person({ robe: 0x2b3f7a, sash: 0xffd35c, band: 0xc8402c, up: true }).cyl(.36, .36, .34, 0xc8402c, 0, 1, .55, { rx: Math.PI / 2, n: 16 }).cyl(.33, .33, .37, 0xfff3dc, 0, 1, .55, { rx: Math.PI / 2, n: 16 }).mesh(); p.position.set(-30 + i * 9, 0, i % 2 ? 5.6 : -4.9); p.rotation.y = i % 2 ? Math.PI : 0; q.add(p); q.userData.drum.push(p) } })
  E('yui', q => { const c = new Batch(); for (let i = 0; i < 6; i++) { const x = -33 + i * 12;[0, 1, 2, 3].forEach(k => c.put(person({ robe: pick([0xe2703c, 0x2bb3a3, 0xd9577f, 0xf0c35a]), up: true, band: 0, bun: k % 2 }), x + k * 1.25, 0, -4.85, 0, k === 3 ? .7 : 1)) } q.add(c.mesh()) })
  E('kotoba', q => { q.userData.talk = []; for (let i = 0; i < 6; i++) { const p = person({ robe: pick([0x2f4f8a, 0x7fb59a, 0xe08a9a]), sash: 0xf5efe2, band: 0, hair: i % 2 ? 0xe8e4de : 0x3a2a24, bun: i % 2 }).mesh(); p.position.set(-31 + i * 11, 0, i % 2 ? 6 : -5); p.rotation.y = i % 2 ? Math.PI : 0; q.add(p); q.userData.talk.push(p) } })
  E('heiwa', q => { q.userData.birds = []; for (let i = 0; i < 12; i++) { const d = new THREE.Group(), bd = new Batch().ball(.36, 0xffffff, 0, 0, 0, { sx: .7, sz: 1.5, sy: .7 }).ball(.22, 0xffffff, 0, .16, .55).add(new THREE.ConeGeometry(.07, .2, 6), 0xf0a030, 0, .14, .82, { rx: Math.PI / 2 }).mesh(); d.add(bd); d.userData.w = [-1, 1].map(s => { const w = new THREE.Group(), m = new Batch().ball(.5, 0xffffff, s * .55, 0, 0, { sy: .1, sz: .55, sx: 1.2 }).mesh(); w.add(m); d.add(w); return w }); d.userData.p = i; q.add(d); q.userData.birds.push(d) }
    ;[0xe2453c, 0xf0873a, 0xffd35c, 0x4fae7b, 0x2f8fc4, 0x8a5bb0].forEach((c, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(40 - i * 1.3, .7, 6, 50, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .55, fog: false })); m.position.set(-55, -4, 0); m.rotation.y = Math.PI / 2; q.add(m) }) })
  // 旗頭
  U.hata = [[-4, -5.2], [9, 5.9]].map(([x, z], i) => {
    const h = new THREE.Group(), c = new Batch(); c.cyl(.12, .16, 9.5, 0xcf9a5e, 0, 5.6, 0); c.box(1.05, 4.4, .08, i ? 0x2b4478 : 0xb93a28, 0, 7, .1).box(.7, 3.7, .1, 0xfff3dc, 0, 7, .11)
    c.ball(.75, 0xffd35c, 0, 10.8, 0, { sy: 1.15 }); for (let k = 0; k < 8; k++) { const a = k * .785; c.add(G.blob(.38), k % 2 ? 0xff5b7f : 0x2bb3a3, Math.cos(a) * .95, 10.8 + Math.sin(a) * .95, 0) } c.ball(.5, 0xc8402c, 0, 12.1, 0)
    c.put(person({ robe: 0x2b3f7a, sash: 0xffd35c, pull: true, band: 0xc8402c }), 0, 0, -.65).put(person({ robe: 0x2b3f7a, sash: 0xffd35c, up: true, band: 0xc8402c }), -1.2, 0, .1).put(person({ robe: 0x2b3f7a, sash: 0xffd35c, up: true, band: 0xc8402c }), 1.2, 0, .1)
    h.add(c.mesh()); h.position.set(x, 0, z); h.rotation.y = Math.PI / 2; g.add(h); return h
  })
  U.anim = t => {
    const e = U.eff
    e.umi.userData.fish.forEach(f => { const u = f.userData, k = (t * .42 + u.p) % 2; f.visible = k < 1; const a = k * Math.PI; f.position.set(u.x + k * 3.4, Math.sin(a) * 3 - .3, u.z); f.rotation.z = Math.cos(a) * .9 })
    e.matsuri.userData.drum.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 4 + i)) * .3; p.rotation.z = Math.sin(t * 4 + i) * .1 })
    e.kotoba.userData.talk.forEach((p, i) => { p.rotation.z = Math.sin(t * 2.4 + i) * .06 })
    e.heiwa.userData.birds.forEach((d, i) => { const a = t * .35 + i * .52, r = 9 + (i % 4) * 4; const cx = U.focus || 0; d.position.set(cx + Math.cos(a) * r, 11 + (i % 3) * 1.8 + Math.sin(t + i) * .6, Math.sin(a) * r * .7); d.rotation.y = -a; d.userData.w.forEach((w, k) => { w.rotation.z = (k ? 1 : -1) * Math.sin(t * 9 + i) * .6 }) })
    U.hata.forEach((h, i) => { h.position.y = Math.abs(Math.sin(t * 2.6 + i)) * .35; h.rotation.z = Math.sin(t * 1.3 + i) * .05 })
  }
  return g
}
