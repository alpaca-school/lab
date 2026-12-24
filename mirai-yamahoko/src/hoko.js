// 山鉾の 3D。前は +z。くむ・かざる・まわす・みらい鉾 で 同じ ものを つかう
import * as THREE from 'three'
import { Batch, G, canvasTex, glow, glowMat, lambert, person } from './kit.js'
const WOOD = 0xb9834e, WOOD2 = 0x94602f, GOLD = 0xe5b33c, RED = 0xc8402c
export const ROOFS = { shu: [0xb93a28, 0xe5b33c], kon: [0x2b4478, 0xe5b33c], midori: [0x2f7560, 0xe5b33c], kin: [0xe3ab2f, 0xb93a28] }

const PAT = {
  nami(x, w, h) { x.fillStyle = '#1f4e86'; x.fillRect(0, 0, w, h); for (let r = 0, y = 24; y < h + 60; y += 26, r++) for (let i = -1; i < 6; i++) { const cx = i * 60 + (r % 2 ? 30 : 0);[30, 22, 14, 6].forEach((q, k) => { x.fillStyle = k % 2 ? '#2f7fb5' : '#f6efdc'; x.beginPath(); x.arc(cx, y, q, Math.PI, 0); x.fill() }) } },
  hana(x, w, h) { x.fillStyle = '#ffd35c'; x.fillRect(0, 0, w, h); const f = (cx, cy, r, c) => { x.fillStyle = '#2f8f6b'; for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(cx + Math.cos(i * 2.1 + .5) * r * 1.2, cy + Math.sin(i * 2.1 + .5) * r * 1.2, r * .7, r * .32, i * 2.1 + .5, 0, 7); x.fill() } x.fillStyle = c; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(cx + Math.cos(i * 1.257) * r * .62, cy + Math.sin(i * 1.257) * r * .62, r * .5, 0, 7); x.fill() } x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(cx, cy, r * .25, 0, 7); x.fill() }; f(74, 82, 44, '#e2453c'); f(186, 60, 32, '#2c64a8'); f(180, 170, 46, '#ef6f8d'); f(66, 200, 34, '#7a4fa3') },
  tori(x, w, h) { x.fillStyle = '#b5322a'; x.fillRect(0, 0, w, h); const b = (cx, cy, s, d) => { x.save(); x.translate(cx, cy); x.scale(s * d, s); x.fillStyle = '#fbf4e2'; x.beginPath(); x.ellipse(0, 0, 26, 12, -.2, 0, 7); x.fill(); x.beginPath(); x.moveTo(-8, -4); x.quadraticCurveTo(-26, -46, 16, -40); x.quadraticCurveTo(2, -20, 12, -4); x.fill(); x.beginPath(); x.moveTo(-20, 2); x.lineTo(-48, 14); x.lineTo(-22, 10); x.fill(); x.beginPath(); x.arc(25, -8, 8, 0, 7); x.fill(); x.fillStyle = '#e8b53c'; x.beginPath(); x.moveTo(32, -10); x.lineTo(44, -6); x.lineTo(32, -4); x.fill(); x.restore() }; b(84, 84, 1.25, 1); b(172, 160, 1.4, -1); x.fillStyle = '#e8b53c';[[190, 60], [60, 180], [120, 220], [30, 40]].forEach(([a, c]) => { x.beginPath(); x.arc(a, c, 10, 0, 7); x.fill() }) },
  niji(x, w, h) { ['#e2453c', '#f0873a', '#ffd35c', '#4fae7b', '#2f8fc4', '#3a4f9e', '#8a5bb0'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(w / 2, h * .95, 210 - i * 26, 0, 7); x.fill() }); x.fillStyle = '#fff8e6'; x.beginPath(); x.arc(w / 2, h * .95, 30, 0, 7); x.fill() },
}
const texes = {}
const clothTex = id => texes[id] ||= canvasTex(256, 256, (x, w, h) => { PAT[id](x, w, h); x.strokeStyle = '#e5b33c'; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16) })

function topShape(id) {
  const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ color: 0xffcf4a, emissive: 0x8a5a00 })
  const add = geo => { const m = new THREE.Mesh(geo, mat); g.add(m); return m }
  if (id === 'tsuki') { const s = new THREE.Shape(); s.absarc(0, 0, .8, .75, Math.PI * 2 - .75, false); s.absarc(.42, 0, .57, -1.277, 1.277, true); const e = new THREE.ExtrudeGeometry(s, { depth: .16, bevelSize: .05, bevelThickness: .05, bevelSegments: 2, curveSegments: 20 }); e.center(); add(e).rotation.z = Math.PI / 2 }
  else if (id === 'taiyo') { add(G.ball(.5, 18)); for (let i = 0; i < 10; i++) { const c = add(new THREE.ConeGeometry(.12, .38, 8)); const a = i * Math.PI / 5; c.position.set(Math.cos(a) * .72, Math.sin(a) * .72, 0); c.rotation.z = a - Math.PI / 2 } }
  else { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .4 : .88; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) } const e = new THREE.ExtrudeGeometry(s, { depth: .14, bevelSize: .07, bevelThickness: .07, bevelSegments: 2 }); e.center(); add(e) }
  g.add(glow(0xffd070, 3.4, .5)); return g
}

export const CORNERS = [[1.25, 1.45], [-1.25, 1.45], [-1.25, -1.45], [1.25, -1.45]]
export function makeHoko() {
  const g = new THREE.Group(), tilt = new THREE.Group(); g.add(tilt)
  const H = { g, tilt, wheels: [], pillars: [], ropes: [], cloths: [], joints: [] }
  // 車輪
  CORNERS.forEach(([x, z]) => {
    const b = new Batch()
    b.add(G.torus(.92, .15, 24), WOOD2, 0, 0, 0, { sz: 1.35 }).add(G.torus(.78, .05, 24), 0x6e4420, 0, 0, .1)
    b.cyl(.27, .27, .5, 0x5b3a1e, 0, 0, 0, { rx: Math.PI / 2 }).cyl(.15, .15, .56, GOLD, 0, 0, 0, { rx: Math.PI / 2 })
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; b.box(.6, .1, .13, WOOD, Math.cos(a) * .53, Math.sin(a) * .53, 0, { rz: a }) }
    const m = b.mesh(), h = new THREE.Group(); m.rotation.y = 0; h.add(m); h.rotation.y = Math.PI / 2; h.position.set(Math.sign(x) * 1.72, 1.06, z); g.add(h); H.wheels.push(m)
  })
  // 台
  const base = new Batch()
  ;[-1.25, 1.25].forEach(x => base.box(.32, .36, 5.2, WOOD, x, 1.5, 0))
  ;[-1.45, 0, 1.45].forEach(z => base.box(3.5, .28, .28, WOOD2, 0, 1.24, z))
  base.box(2.9, .12, 3.5, 0xd7a769, 0, 1.74, 0)
  ;[-1.25, 1.25].forEach(x => [2.6, -2.6].forEach(z => base.box(.36, .4, .1, GOLD, x, 1.5, z)))
  tilt.add(base.mesh())
  // 柱と なわ
  CORNERS.forEach(([x, z], i) => {
    const p = new Batch().cyl(.17, .19, 3.7, 0xcf9a5e, 0, 0, 0).cyl(.2, .2, .12, GOLD, 0, 1.75, 0).mesh(); p.position.set(x, 3.6, z); tilt.add(p); H.pillars.push(p)
    const pts = []; for (let k = 0; k <= 150; k++) { const u = k / 150, a = u * Math.PI * 2 * 7; const r = .27 + .035 * Math.sin(u * 40); pts.push(new THREE.Vector3(Math.cos(a) * r, -.32 + u * .64, Math.sin(a) * r)) }
    const rg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, .055, 6), r = new THREE.Mesh(rg, new THREE.MeshLambertMaterial({ color: 0xf0d08a })); r.castShadow = true
    r.position.set(x, 2.35, z); tilt.add(r); H.ropes.push(r); H.joints.push(new THREE.Vector3(x, 2.35, z))
  })
  // 横の はり（柱が 4本 そろうと 出る）
  const beams = new Batch();[2.35, 3.3].forEach(y => { [-1.45, 1.45].forEach(z => beams.box(2.9, .17, .17, WOOD2, 0, y, z));[-1.25, 1.25].forEach(x => beams.box(.17, .17, 3.3, WOOD2, x, y, 0)) }); H.beams = beams.mesh(); tilt.add(H.beams)
  // 二階：おはやしの 人と らんかん
  H.upper = new THREE.Group(); tilt.add(H.upper)
  const up = new Batch(); up.box(3.3, .2, 3.9, 0xd7a769, 0, 3.72, 0).box(3.36, .1, 3.96, RED, 0, 3.86, 0)
  ;[4.12, 4.42].forEach(y => { [-1.6, 1.6].forEach(x => up.box(.09, .09, 3.9, RED, x, y, 0));[-1.9, 1.9].forEach(z => up.box(3.3, .09, .09, RED, 0, y, z)) })
  for (let i = -2; i <= 2; i++) { [-1.9, 1.9].forEach(z => up.box(.09, .7, .09, RED, i * .8, 4.15, z));[-1.6, 1.6].forEach(x => up.box(.09, .7, .09, RED, x, 4.15, i * .95)) }
  ;[[-1.6, 1.9], [1.6, 1.9], [-1.6, -1.9], [1.6, -1.9]].forEach(([x, z]) => up.ball(.13, GOLD, x, 4.6, z))
  H.upper.add(up.mesh())
  H.band = [[-.75, 1.1], [.05, 1.25], [.8, 1.1]].map(([x, z], i) => { const m = person({ robe: [0xf5efe2, 0x5f8fc0, 0xf5efe2][i], sash: RED }).mesh(); m.scale.setScalar(.62); m.position.set(x, 3.9, z); H.upper.add(m); return m })
  const lan = new Batch(), cap = new Batch(); for (let i = 0; i < 5; i++) [-1.78, 1.78].forEach(x => { lan.ball(.2, 0xffd9a0, x, 5.1, -1.5 + i * .75, { sy: 1.3, n: 10 }); cap.cyl(.1, .1, .06, 0x3a2a24, x, 5.38, -1.5 + i * .75) })
  for (let i = 0; i < 4; i++) { lan.ball(.2, 0xffb070, -1.05 + i * .7, 5.1, 2.12, { sy: 1.3, n: 10 }) }
  H.lanterns = lan.mesh(glowMat, false, false); H.upper.add(H.lanterns, cap.mesh())
  // 屋根
  H.roofG = new THREE.Group(); H.roofG.position.y = 5.55; tilt.add(H.roofG)
  // 真木（まんなかの 高い 柱）と てっぺん
  const pole = new Batch().cyl(.09, .16, 5.6, 0xcf9a5e, 0, 9.6, 0).cyl(.02, .75, 1.5, RED, 0, 7.8, 0, { n: 20 }).cyl(.35, .35, .12, GOLD, 0, 8.4, 0)
  ;[9.2, 9.9, 10.6].forEach(y => pole.box(.75, .1, .1, GOLD, 0, y, 0)); for (let i = 0; i < 9; i++) pole.add(G.blob(.2), 0x3f8a5a, Math.cos(i * 2.4) * .28, 11 + i * .09, Math.sin(i * 2.4) * .28)
  H.pole = pole.mesh(); tilt.add(H.pole)
  H.top = new THREE.Group(); H.top.position.y = 13; tilt.add(H.top)
  H.mirai = {}; H.miraiG = new THREE.Group(); tilt.add(H.miraiG)

  const key = {}
  H.setDeco = ({ roof, cloth, top }) => {
    if (key.roof !== roof) { key.roof = roof; H.roofG.clear(); const [c, e] = ROOFS[roof] || [0xcfa877, 0xb9834e]; const b = new Batch()
      const big = G.gable(5, 1.45, 4.3); big.rotateY(Math.PI / 2); b.add(big, c)
      ;[-2.45, 2.45].forEach(z => { const s = new THREE.Shape(); s.moveTo(-2.15, -.02); s.quadraticCurveTo(-.86, .61, 0, 1.45); s.quadraticCurveTo(.86, .61, 2.15, -.02); s.lineTo(1.7, -.02); s.quadraticCurveTo(.7, .46, 0, 1.13); s.quadraticCurveTo(-.7, .46, -1.7, -.02); const x = new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: false }); b.add(x, e, 0, 0, z - .06 + Math.sign(z) * .08); b.ball(.2, e, 0, .45, z + Math.sign(z) * .06, { sz: .5 }) })
      b.cyl(.13, .13, 5.2, e, 0, 1.47, 0, { rx: Math.PI / 2 });[-1, 1].forEach(s => b.box(.1, .14, 5.1, e, s * 2.13, -.05, 0))
      H.roofG.add(b.mesh()) }
    if (key.cloth !== cloth) { key.cloth = cloth; H.cloths.forEach(m => tilt.remove(m)); H.cloths = []
      if (cloth) { const mat = new THREE.MeshLambertMaterial({ map: clothTex(cloth), side: THREE.DoubleSide })
        ;[[0, 1.72, 0, 2.9], [0, -1.72, Math.PI, 2.9], [1.52, 0, Math.PI / 2, 3.3], [-1.52, 0, -Math.PI / 2, 3.3]].forEach(([x, z, ry, w]) => { const p = new THREE.PlaneGeometry(w, 1.95, 6, 6); p.translate(0, -.98, 0); const m = new THREE.Mesh(p, mat); m.position.set(x, 3.66, z); m.rotation.y = ry; m.castShadow = true; tilt.add(m); H.cloths.push(m) }) } }
    if (key.top !== top) { key.top = top; H.top.clear(); if (top) H.top.add(topShape(top)) }
  }
  // くみたての ようす
  H.setBuild = ({ pillars = 4, ropes = 4, prog = 0, done = true }) => {
    H.pillars.forEach((p, i) => { p.visible = i < pillars })
    H.ropes.forEach((r, i) => { const n = r.geometry.index.count, k = i < ropes ? 1 : i === ropes ? prog : 0; r.visible = k > 0; r.geometry.setDrawRange(0, Math.floor(n * k / 6) * 6) })
    H.beams.visible = pillars >= 4
    ;[H.upper, H.roofG, H.pole, H.top].forEach(o => { o.visible = done })
  }
  // みらい鉾の かざり
  const orn = {
    umi: b => { [[-1, 0], [1, .3]].forEach(([x, z]) => { b.cyl(.09, .14, .8, 0xff7a6b, x, .4, z); b.cyl(.06, .08, .5, 0xff7a6b, x + .2, .6, z, { rz: -.7 }); b.cyl(.06, .08, .5, 0xff9a5b, x - .2, .5, z, { rz: .7 }) }); b.ball(.34, 0x2f9fd0, 0, .75, .2, { sz: .5, sx: 1.4 }).add(new THREE.ConeGeometry(.26, .35, 6), 0xffd35c, -.6, .75, .2, { rz: -Math.PI / 2, sz: .4 }).ball(.06, 0x1e1410, .28, .82, .36) },
    kotoba: b => { [[-.6, .7, 0xffffff], [.6, 1, 0xffe08a]].forEach(([x, y, c]) => { b.ball(.48, c, x, y, 0, { sz: .35, sy: .78 }); b.add(new THREE.ConeGeometry(.14, .4, 8), c, x + .15, y - .45, 0, { rz: Math.PI - .3 });[-.18, 0, .18].forEach(d => b.ball(.05, 0x2f4f8a, x + d, y, .17)) }) },
    matsuri: b => { b.cyl(.42, .42, .5, RED, 0, .55, .1, { rx: Math.PI / 2, n: 18 }).cyl(.4, .4, .54, 0xfff3dc, 0, .55, .1, { rx: Math.PI / 2, n: 18 });[-1, 1].forEach(s => b.ball(.24, 0xffb45c, s * .95, .8, 0, { sy: 1.25 }).cyl(.03, .03, .8, 0x5a4636, s * .95, .3, 0)) },
    mori: b => { [[-.9, 0, .9], [0, -.1, 1.2], [.9, .1, .8]].forEach(([x, z, h]) => { b.cyl(.08, .11, h, 0x8a5a34, x, h / 2, z); b.add(G.blob(.42), 0x3f9a5a, x, h + .15, z).add(G.blob(.28), 0x68b86a, x + .22, h - .05, z + .15) }) },
    yui: b => { [-.8, 0, .8].forEach((x, i) => b.put(person({ robe: [0xe2703c, 0x2bb3a3, 0xd9577f][i], up: true, band: 0 }), x, 0, 0, 0, .62)) },
    heiwa: b => { [[-.65, .6, 1], [.55, .95, -1]].forEach(([x, y, d]) => { b.ball(.3, 0xffffff, x, y, 0, { sx: 1.4, sy: .8 }).ball(.17, 0xffffff, x + d * .38, y + .2, 0).add(new THREE.ConeGeometry(.05, .16, 6), 0xf0a030, x + d * .58, y + .2, 0, { rz: -d * Math.PI / 2 }).add(new THREE.ConeGeometry(.24, .75, 6), 0xf3f3f0, x - d * .08, y + .35, 0, { rz: d * .5, sz: .3 }).cyl(.02, .02, y, 0xd8c08a, x, y / 2, 0) }) },
  }
  const SLOT = [[0, 7.15, 1.15], [0, 7.15, -1.15], [0, 1.9, 2.55]]
  H.setMirai = ids => { H.miraiG.clear(); ids.forEach((id, i) => { const b = new Batch(); orn[id](b); const m = b.mesh(); const [x, y, z] = [[-1.15, 6.35, 2.2], [1.15, 6.35, 2.2], [0, 7.1, 2.3]][i] || SLOT[0]; m.position.set(x, y, z); m.scale.setScalar(.95); m.userData.born = performance.now(); H.miraiG.add(m) }) }
  H.anim = (t, sway) => {
    tilt.rotation.z = Math.sin(t * 5) * .012 * sway + Math.sin(t * 1.1) * .003; tilt.rotation.x = Math.sin(t * 4.1 + 1) * .008 * sway
    H.cloths.forEach((m, i) => { const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); p.setZ(k, -y * .05 * Math.sin(t * 2.2 + p.getX(k) * 2 + i) + -y * .03 * (1 + sway)) } p.needsUpdate = true })
    H.top.rotation.y = Math.sin(t * .8) * .35
    H.band.forEach((m, i) => { m.position.y = 3.9 + Math.abs(Math.sin(t * 5 + i)) * .05 })
    H.miraiG.children.forEach((m, i) => { const k = Math.min(1, (performance.now() - m.userData.born) / 450); m.scale.setScalar(.95 * (k < 1 ? k * (2.2 - 1.2 * k) : 1)); m.rotation.y = Math.sin(t * 1.4 + i) * .18 })
  }
  H.setDeco({}); H.setBuild({})
  return H
}
