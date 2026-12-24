import * as THREE from 'three'
import { makeCharacter, buildHuman, animateRig } from '../../shared/characters/3d/chars3d.js'
import { makeViews } from './views.js'

const mats = new Map()
const M = c => { if (!mats.has(c)) mats.set(c, new THREE.MeshLambertMaterial({ color: c })); return mats.get(c) }
const box = (p, w, h, d, c, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); p.add(m); return m }
const cyl = (p, rt, rb, h, c, x = 0, y = 0, z = 0, s = 12) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, s), M(c)); m.position.set(x, y, z); p.add(m); return m }
const ball = (p, r, c, x = 0, y = 0, z = 0, det = 1) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, det), M(c)); m.position.set(x, y, z); p.add(m); return m }
const roofShape = (p, w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4), M(c)); m.rotation.y = Math.PI / 4; const g = new THREE.Group(); g.add(m); g.scale.set(w, h, d); g.position.set(x, y, z); p.add(g); return g }
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

// 飾り布の もようは このゲームで描いた もの
function clothTex(kind) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 192; const x = c.getContext('2d')
  const bg = { nami: '#14486b', hana: '#8e1f2f', tori: '#1f5a4a' }[kind]
  x.fillStyle = bg; x.fillRect(0, 0, 256, 192)
  x.strokeStyle = '#e9c46a'; x.lineWidth = 10; x.strokeRect(8, 8, 240, 176); x.lineWidth = 5
  if (kind === 'nami') for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) for (const k of [24, 13]) { x.strokeStyle = k > 20 ? '#bfe6f2' : '#6cc0d8'; x.beginPath(); x.arc(i * 48 + (r % 2) * 24, 60 + r * 36, k, Math.PI, 0); x.stroke() }
  if (kind === 'hana') [[70, 70], [180, 120], [185, 50], [70, 142]].forEach(([a, b]) => { for (let i = 0; i < 5; i++) { x.fillStyle = '#ff8a9a'; x.beginPath(); x.ellipse(a + Math.cos(i * 1.256) * 17, b + Math.sin(i * 1.256) * 17, 17, 13, i * 1.256, 0, 7); x.fill() } x.fillStyle = '#ffd84a'; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill() })
  if (kind === 'tori') [[80, 70], [170, 110], [90, 140], [185, 50]].forEach(([a, b]) => { x.strokeStyle = '#fff4dd'; x.lineWidth = 8; x.beginPath(); x.moveTo(a - 32, b - 8); x.quadraticCurveTo(a - 12, b - 28, a, b); x.quadraticCurveTo(a + 12, b - 28, a + 32, b - 8); x.stroke() })
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}

function makeHoko() {
  const g = new THREE.Group(), sway = new THREE.Group(); g.add(sway)
  const wheels = []
  ;[[-1.55, 1.2], [1.55, 1.2], [-1.55, -1.2], [1.55, -1.2]].forEach(([x, z]) => {
    const w = new THREE.Group(); w.position.set(x, .95, z); g.add(w)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.82, .13, 8, 20), M(0x3b2618)); rim.rotation.y = Math.PI / 2; w.add(rim)
    for (let i = 0; i < 4; i++) box(w, .08, 1.6, .1, 0x6b4226).rotation.x = i * Math.PI / 4
    cyl(w, .18, .18, .3, 0xd9a520).rotation.z = Math.PI / 2
    wheels.push(w)
  })
  const base = new THREE.Group(); sway.add(base); box(base, 2.8, .35, 3.4, 0x6b4226, 0, 1.45, 0)
  const pillars = [], ropes = []
  ;[[-1.2, 1.45], [1.2, 1.45], [-1.2, -1.45], [1.2, -1.45]].forEach(([x, z]) => {
    pillars.push(box(sway, .24, 2.7, .24, 0xb98552, x, 2.95, z))
    const r = new THREE.Group(); r.position.set(x, 1.75, z); sway.add(r)
    for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.21, .05, 6, 14), M(0xe6d29a)); t.rotation.x = Math.PI / 2 + (i % 2 ? .25 : -.25); t.position.y = i * .09; r.add(t) }
    ropes.push(r)
  })
  const upper = new THREE.Group(); sway.add(upper)
  box(upper, 3, .3, 3.6, 0x6b4226, 0, 4.35, 0)
  for (const z of [-1.7, 1.7]) box(upper, 3, .09, .09, 0xb83a2b, 0, 4.95, z)
  for (const x of [-1.42, 1.42]) box(upper, .09, .09, 3.5, 0xb83a2b, x, 4.95, 0)
  const roofG = new THREE.Group(); sway.add(roofG)
  ;[[-1.2, 1.45], [1.2, 1.45], [-1.2, -1.45], [1.2, -1.45]].forEach(([x, z]) => box(roofG, .16, 1.5, .16, 0x2a1a14, x, 5.2, z))
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x2c3e6b })
  const rf = roofShape(roofG, 4.2, 1.5, 4.8, 0x2c3e6b, 0, 6.7, 0); rf.children[0].material = roofMat
  box(roofG, 3.2, .12, 3.8, 0xd9a520, 0, 5.95, 0)
  const clothMats = []
  const clothG = new THREE.Group(); sway.add(clothG)
  ;[[0, 3, 1.76, 0, 2.6], [0, 3, -1.76, Math.PI, 2.6], [1.51, 3, 0, Math.PI / 2, 3.1], [-1.51, 3, 0, -Math.PI / 2, 3.1]].forEach(([x, y, z, ry, w]) => {
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }); clothMats.push(mat)
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.1, 8, 1), mat); m.position.set(x, y, z); m.rotation.y = ry; clothG.add(m)
  })
  const lanterns = []
  for (let i = 0; i < 5; i++) for (const z of [1.98, -1.98]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd58a })); l.scale.y = 1.35; l.position.set(-1.2 + i * .6, 5.45, z); sway.add(l); lanterns.push(l) }
  const players = [-.7, .7].map((x, i) => { const h = buildHuman({ robe: i ? 0x2c3e6b : 0x1f5a4a, belt: 0xfff4dd, hair: 0x2a1a14, scale: .55 }); h.g.position.set(x, 4.5, 1.25); upper.add(h.g); return h })
  const pole = new THREE.Group(); sway.add(pole)
  cyl(pole, .07, .11, 4.6, 0x8a5a33, 0, 9.4, 0, 8)
  for (let i = 0; i < 4; i++) box(pole, .7 - i * .1, .1, .1, 0xd9a520, 0, 8.4 + i * .7, 0)
  const tops = {}
  const moon = new THREE.Mesh(new THREE.TorusGeometry(.55, .14, 8, 24, Math.PI * 1.35), M(0xffdf7a)); moon.rotation.z = Math.PI * .83; tops.tsuki = moon
  const sun = new THREE.Group(); ball(sun, .38, 0xff8a3d, 0, 0, 0, 2); for (let i = 0; i < 8; i++) { const r = box(sun, .1, .32, .1, 0xffd84a, Math.cos(i * .785) * .6, Math.sin(i * .785) * .6, 0); r.rotation.z = i * .785 - Math.PI / 2 } tops.taiyo = sun
  const star = new THREE.Group(); for (let i = 0; i < 5; i++) { const a = i * 1.2566; const c = new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 4), M(0xffe27a)); c.position.set(-Math.sin(a) * .42, Math.cos(a) * .42, 0); c.rotation.z = a; star.add(c) } ball(star, .25, 0xffe27a); tops.hoshi = star
  Object.values(tops).forEach(t => { t.position.y = 12.1; pole.add(t) })
  return { g, sway, wheels, pillars, ropes, upper, roofG, roofMat, clothG, clothMats, pole, tops, lanterns, players, base }
}

function house(p, x, z, wall, roof, h = 2.2) {
  const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g)
  box(g, 2.8, h, 2.8, wall, 0, h / 2, 0); roofShape(g, 3.8, 1.1, 3.8, roof, 0, h + .55, 0)
  const s = x < 0 ? 1.42 : -1.42
  box(g, .05, .9, 1.1, 0x4a2e1c, s, .46, -.4); box(g, .05, .5, .8, 0xffe0a0, s, 1.35, .7)
  return g
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(42, 1, .1, 400)
  scene.add(new THREE.HemisphereLight(0xfff2dd, 0x5a4a6a, 2.1))
  const sun = new THREE.DirectionalLight(0xffe2b0, 1.6); sun.position.set(6, 14, 8); scene.add(sun)

  // ── 京都の町（ごばんの目） ──
  const kyoto = new THREE.Group(); scene.add(kyoto)
  box(kyoto, 120, .1, 160, 0x8d7f6a, 0, -.06, 20)
  box(kyoto, 8, .02, 150, 0xb9ad98, 0, .01, 20)
  for (const z of [-24, 30, 62]) box(kyoto, 100, .03, 7, 0xb9ad98, 0, .012, z)
  const walls = [0xd8c3a0, 0x9a6b45, 0xe8ddc4, 0x7a5236]
  for (let z = -40; z < 84; z += 4.2) {
    if ([-24, 30, 62].some(c => Math.abs(z - c) < 5.5)) continue
    for (const x of [-7, -11.5, 7, 11.5]) {
      if (x > 0 && z > -2 && z < 19) continue
      house(kyoto, x, z, walls[Math.floor(rnd() * 4)], 0x3d4352, 1.8 + rnd())
    }
  }
  for (let i = 0; i < 16; i++) { const a = -1.9 + i * .25; const m = new THREE.Mesh(new THREE.ConeGeometry(16, 12 + rnd() * 7, 7), M(i % 2 ? 0x4f6b5a : 0x3f5a52)); m.position.set(Math.sin(a) * 70, 3, -20 - Math.cos(a) * 55); kyoto.add(m) }
  for (const z of [6.6, 10.8]) for (let k = 0; k < 7; k++) box(kyoto, .06, 1, .05, 0xd9b88a, -5.54, 1.35, z + .42 + k * .11)
  // かも川と橋
  const river = box(kyoto, 7, .05, 150, 0x4f9bc4, 22, .03, 20)
  box(kyoto, 9, .5, 3, 0x9a6b45, 22, .3, 30)
  // 八坂神社の 門（かんたんな 形）
  const shrine = new THREE.Group(); shrine.position.set(12, 0, 8); kyoto.add(shrine)
  { const RED = 0xd9482b, DARK = 0xa8321c, WHITE = 0xfff4dd, ROOF = 0x3f6b55, GOLD = 0xd9a520, STONE = 0xbab2a0
    // 石段（手前が -x）
    for (let i = 0; i < 6; i++) box(shrine, .42, .2, 7.6 - i * .12, i % 2 ? STONE : 0xa59c8c, -3.6 + i * .42, .1 + i * .18, 0)
    box(shrine, 2.6, 1.1, 6.6, STONE, .2, .55, 0)
    // 下の 段：朱の 柱と 白い かべ、まん中の 通り口
    for (const z of [-2.9, -1.15, 1.15, 2.9]) for (const x of [-.8, .8]) { cyl(shrine, .17, .17, 2.3, RED, x, 2.25, z, 10); box(shrine, .42, .16, .42, 0x3b2618, x, 1.18, z) }
    for (const z of [-2.02, 2.02]) { box(shrine, 1.2, 2.1, 1.55, WHITE, .1, 2.15, z); for (let k = -3; k <= 3; k++) box(shrine, .06, 1.2, .07, RED, -.54, 2, z + k * .2); box(shrine, .1, .14, 1.55, RED, -.55, 2.65, z) }
    box(shrine, .2, 2.1, 2.1, 0x2a1a10, .7, 2.15, 0)
    for (const y of [3.35, 3.62]) box(shrine, 2, .14, 6.4, y > 3.5 ? DARK : RED, 0, y, 0)
    for (let i = -10; i <= 10; i++) box(shrine, .16, .2, .14, GOLD, -1.02, 3.48, i * .3)
    // 下の やね
    roofShape(shrine, 3.6, .7, 8, ROOF, 0, 4.05, 0)
    // 上の 段と てすり
    box(shrine, 1.3, 1.25, 4.6, WHITE, 0, 4.9, 0); for (let i = -4; i <= 4; i++) box(shrine, .12, 1.25, .12, RED, -.68, 4.9, i * .56)
    box(shrine, .08, .08, 5.4, RED, -1.05, 4.75, 0); for (let i = -9; i <= 9; i++) box(shrine, .06, .4, .06, RED, -1.05, 4.55, i * .3)
    box(shrine, 1.8, .16, 5.2, DARK, 0, 5.6, 0)
    // 上の 大きな やね と むね
    roofShape(shrine, 3.8, 1.5, 7.4, ROOF, 0, 6.4, 0); box(shrine, .3, .22, 3.6, 0x2b4a3a, 0, 7.2, 0); for (const z of [-1.85, 1.85]) ball(shrine, .24, GOLD, 0, 7.4, z)
    // ちょうちんと こま{犬}
    for (const z of [-.62, .62]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.34, 14, 12), new THREE.MeshBasicMaterial({ color: 0xfff1d0 })); l.scale.y = 1.4; l.position.set(-1.05, 2.55, z); shrine.add(l); cyl(shrine, .2, .2, .1, 0x2a1a10, -1.05, 3.05, z, 10); cyl(shrine, .2, .2, .1, 0x2a1a10, -1.05, 2.05, z, 10) }
    for (const z of [-4.1, 4.1]) { box(shrine, .9, 1, .9, STONE, -2.4, .5, z); ball(shrine, .38, 0x8d8a80, -2.4, 1.35, z); ball(shrine, .28, 0x8d8a80, -2.55, 1.85, z) }
  }
  const flags = []
  for (let z = -34; z < 70; z += 5) for (const x of [-4.6, 4.6]) { if (Math.abs(z - 30) < 5 || Math.abs(z + 24) < 5 || (z > 3 && z < 15)) continue; cyl(kyoto, .05, .05, 2.2, 0x3b2618, x, 1.1, z, 6); const l = new THREE.Mesh(new THREE.SphereGeometry(.28, 10, 8), new THREE.MeshBasicMaterial({ color: z % 10 ? 0xffd28a : 0xff9a5a })); l.scale.y = 1.3; l.position.set(x, 2.35, z); kyoto.add(l); flags.push(l) }

  // ── 沖縄の町 ──
  const oki = new THREE.Group(); scene.add(oki); oki.visible = false
  box(oki, 60, .1, 160, 0xe8d9ae, 0, -.06, 20); box(oki, 8, .02, 150, 0xd9c9a0, 0, .01, 20)
  const sea = box(oki, 60, .12, 160, 0x35b6c9, -42, .02, 20)
  for (let z = -30; z < 80; z += 5) {
    house(oki, -8, z, 0xf2e6c8, 0xc4502e, 1.7)
    for (let i = 0; i < 4; i++) box(oki, .8, .7 + rnd() * .2, 1.1, i % 2 ? 0xa59c8c : 0xbab2a0, -4.9, .4, z - 1.8 + i * 1.2)
    if (Math.floor(z / 5) % 2 === 0) { const s = new THREE.Group(); s.position.set(-4.9, 1.1, z); oki.add(s); ball(s, .34, 0xd8743a); ball(s, .28, 0xd8743a, .18, .34, 0); ball(s, .07, 0xfff4dd, .42, .42, .1); ball(s, .07, 0xfff4dd, .42, .42, -.1) }
  }
  const items = {}
  const G = id => { const g = new THREE.Group(); oki.add(g); items[id] = g; g.visible = false; return g }
  const fish = []
  { const g = G('umi'); for (let i = 0; i < 26; i++) { const f = new THREE.Group(); f.scale.setScalar(1.7); ball(f, .35, [0xffb13d, 0xff6f91, 0xffe45c][i % 3]).scale.set(1.5, .8, .5); const t = new THREE.Mesh(new THREE.ConeGeometry(.22, .35, 4), M(0xff8a3d)); t.rotation.z = -Math.PI / 2; t.position.x = -.6; f.add(t); f.position.set(-13 - rnd() * 8, .5, -12 + rnd() * 55); g.add(f); fish.push(f) } for (let i = 0; i < 24; i++) cyl(g, .08, .22, .5 + rnd(), 0xff7f6e, -12.5 - rnd() * 10, .3, -10 + rnd() * 50, 6) }
  const dancers = []
  { const g = G('matsuri'); for (let i = 0; i < 5; i++) { const x = i % 2 ? -4 : 5.2, z = -2 + i * 5; cyl(g, .07, .07, 5, 0x3b2618, x, 3, z, 6); cyl(g, .55, .4, 1, 0xfff4dd, x, 5.9, z, 8); cyl(g, .62, .62, .14, 0xb83a2b, x, 6.45, z, 8); ball(g, .35, 0xffd84a, x, 6.9, z); box(g, .9, 1.9, .06, i % 2 ? 0x2c3e6b : 0xb83a2b, x, 4.2, z + .1); const h = buildHuman({ robe: 0x2c3e6b, belt: 0xffd84a, hair: 0x2a1a14, scale: .8 }); h.g.position.set(x, 0, z); g.add(h.g); dancers.push(h) } }
  // しまくとぅばを 話す 人（吹き出しは App 側で この人の 頭の上に 出す）
  const talkers = []
  { const g = G('kotoba'); [[-2.7, -1.5], [3.5, 2.5], [-2.7, 5], [3.5, 9]].forEach(([x, z], i) => { for (const k of [-1, 1]) { const h = buildHuman({ robe: [0xe76f51, 0x2a9d8f, 0xe9c46a, 0x8a5aa8][i], hair: k > 0 ? 0x2a1a14 : 0xe8e4de, scale: .85 }); h.g.position.set(x, 0, z + k * .5); h.g.rotation.y = k > 0 ? Math.PI : 0; g.add(h.g); dancers.push(h); talkers.push([x, 2.1, z + k * .5]) } }) }
  { const g = G('mori'); for (let i = 0; i < 34; i++) { const x = i % 2 ? -10.4 - rnd() : 5.6 + rnd(), z = -20 + i * 2.4; cyl(g, .15, .22, 1.4, 0x7a5236, x, .7, z, 6); ball(g, .9 + rnd() * .5, i % 3 ? 0x3f9a55 : 0x2f7d4a, x, 2.1, z) } box(g, 1.4, .06, 90, 0x6fd0e8, -5.8, .06, 15) }
  { const g = G('yui'); for (let i = 0; i < 10; i++) { const h = buildHuman({ robe: [0xe76f51, 0x2a9d8f, 0xe9c46a, 0x8a5aa8, 0x4a78c2][i % 5], hair: i % 3 ? 0x2a1a14 : 0xe8e4de, scale: .75 + (i % 3) * .08 }); h.g.position.set(3.4 + (i % 2) * .5, 0, -4 + i * 2.2); h.g.rotation.y = -1.2; g.add(h.g); dancers.push(h) } }
  const doves = []
  { const g = G('heiwa'); for (let i = 0; i < 14; i++) { const d = new THREE.Group(); d.scale.setScalar(.55); ball(d, .28, 0xffffff).scale.set(.8, .7, 1.5); const w = [-1, 1].map(s => { const m = box(d, .9, .05, .4, 0xffffff, s * .5, .05, 0); return m }); d.userData = { w, p: rnd() * 6, x: -6 + rnd() * 12, y: 5 + rnd() * 7, z: -6 + rnd() * 36 }; g.add(d); doves.push(d) } }

  const hoko = makeHoko(); scene.add(hoko.g)

  // ── ひき手 ──
  const team = new THREE.Group(); scene.add(team)
  const saraba = makeCharacter('sarabanji'); saraba.g.scale.setScalar(1.55); team.add(saraba.g)
  const happi = new THREE.Mesh(new THREE.CylinderGeometry(.25, .28, .34, 10, 1, true), new THREE.MeshLambertMaterial({ color: 0x1f4e8c, side: THREE.DoubleSide })); happi.position.set(0, .62, .02); happi.scale.z = 1.2; saraba.body.add(happi)
  const pullers = []
  for (let i = 0; i < 8; i++) { const h = buildHuman({ robe: i % 2 ? 0x1f4e8c : 0xb83a2b, belt: 0xfff4dd, hair: 0x2a1a14, scale: .72 }); h.g.position.set(i % 2 ? 1.15 : -1.15, 0, 4.2 + Math.floor(i / 2) * 1.5); team.add(h.g); pullers.push(h) }
  const lines = [-.85, .85].map(x => { const r = cyl(team, .07, .07, 6.4, 0xe6d29a, x, .95, 5.2, 6); r.rotation.x = Math.PI / 2; return r })

  // 辻回し：竹と水
  const bamboo = [0, 1, 2].map(i => { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const c = cyl(g, .09, .09, 4.2, 0x8fbf4a, -.4 + k * .2, 0, 0, 6); c.rotation.x = Math.PI / 2 } g.position.set([-1.7, 1.7, 0][i], .1, 30 + [0, 0, 1.4][i]); if (i === 2) g.rotation.y = Math.PI / 2; g.visible = false; scene.add(g); return g })
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), new THREE.MeshBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0 })); puddle.rotation.x = -Math.PI / 2; puddle.position.set(0, .22, 30); scene.add(puddle)

  // 辻回し：桶と ひしゃく（指で うごかす）
  const tub = new THREE.Group(); tub.position.set(-3.5, 0, 32.6); scene.add(tub); tub.visible = false
  cyl(tub, .95, .78, 1.1, 0xb98552, 0, .55, 0, 18); for (const y of [.25, .9]) { const t = new THREE.Mesh(new THREE.TorusGeometry(y > .5 ? .93 : .83, .06, 6, 24), M(0x5a3a24)); t.rotation.x = Math.PI / 2; t.position.y = y; tub.add(t) }
  cyl(tub, .82, .82, .06, 0x4aaaff, 0, 1.12, 0, 18)
  const ladle = new THREE.Group(); scene.add(ladle); ladle.visible = false
  cyl(ladle, .5, .42, .62, 0xe2b473, 0, 0, 0, 16); cyl(ladle, .53, .53, .08, 0x5a3a24, 0, .32, 0, 16)
  const inWater = cyl(ladle, .45, .45, .04, 0x4aaaff, 0, .37, 0, 16); inWater.visible = false
  { const h = cyl(ladle, .09, .09, 2.2, 0xa8733f, 1.15, .55, 0, 8); h.rotation.z = -1.15 }
  const home = new THREE.Vector3(-2, 2.2, 32.6); ladle.position.copy(home)
  const drops = Array.from({ length: 22 }, () => { const m = ball(scene, .13, 0x8fd8ff); m.visible = false; return m }); let pourT = 0
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.7), hit = new THREE.Vector3(), pv = new THREE.Vector3()
  const toPx = (x, y, z) => { pv.set(x, y, z).project(camera); return [(pv.x + 1) / 2 * canvas.clientWidth, (1 - pv.y) / 2 * canvas.clientHeight] }
  const spots = () => ({ bucket: toPx(-3.5, 1.2, 32.6), bamboo: toPx(1.7, .2, 31.6) })
  // 音頭取り：せんすで 合図する
  const ondo = buildHuman({ robe: 0x1f4e8c, belt: 0xfff4dd, hair: 0x2a1a14, scale: 1 }); ondo.g.position.set(3.3, 0, 32.2); scene.add(ondo.g); ondo.g.visible = false
  const fan = new THREE.Mesh(new THREE.CircleGeometry(.75, 14, .35, 2.45), new THREE.MeshBasicMaterial({ color: 0xfff4dd, side: THREE.DoubleSide })); scene.add(fan); fan.visible = false
  const disc = new THREE.Mesh(new THREE.CircleGeometry(.2, 14), new THREE.MeshBasicMaterial({ color: 0xd63f2a, side: THREE.DoubleSide })); disc.position.set(0, .36, .02); fan.add(disc)

  // 紙ふぶき
  const N = 140, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .3), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N); scene.add(conf); conf.visible = false; conf.frustumCulled = false
  const cp = [], col = new THREE.Color(), dummy = new THREE.Object3D()
  for (let i = 0; i < N; i++) { cp.push({ x: rnd() * 14 - 7, y: rnd() * 14, z: rnd() * 10 - 3, s: 1 + rnd() * 2, r: rnd() * 6 }); conf.setColorAt(i, col.set([0xffd84a, 0xff5b7f, 0x5ad0e8, 0xffffff, 0x7ad06a][i % 5])) }

  const views = makeViews({ scene, M, box, cyl, ball, roofShape, house })

  // ── くむ・かざる の背景：町や山や空の ない 作業場 ──
  const shed = new THREE.Group(); scene.add(shed); shed.visible = false
  box(shed, 70, .1, 70, 0xb98a58, 0, -.06, 0)
  for (let i = -34; i <= 34; i += 2.4) box(shed, .08, .02, 70, 0x93683c, i, 0, 0)
  for (const side of [0, 1]) {
    const w = new THREE.Group(); shed.add(w)
    if (side) { w.rotation.y = Math.PI / 2; w.position.x = -9 } else w.position.z = -9
    box(w, 70, 40, .2, 0x6e4a34, 0, 20, -.2)
    for (let i = -12; i <= 12; i++) box(w, .3, 40, .2, 0x4a2e1c, i * 2.8, 20, 0)
    for (const y of [4.6, 11, 17]) box(w, 70, .35, .3, 0x4a2e1c, 0, y, .05)
    // 紅白の 幕
    for (let i = -20; i < 20; i++) box(w, 1.2, 3.4, .1, i % 2 ? 0xb83a2b : 0xf4eedc, i * 1.2 + .6, 2.4, .25)
    for (let i = -9; i <= 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.42, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd58a })); l.scale.y = 1.3; l.position.set(i * 1.9, 10.1, .6); w.add(l) }
  }
  // 木ざいと なわ
  for (let i = 0; i < 6; i++) { const c = cyl(shed, .16, .16, 4.4, 0xb98552, -5.4 + (i % 3) * .36, .18 + Math.floor(i / 3) * .32, -1, 8); c.rotation.x = Math.PI / 2 }
  for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.5, .13, 8, 18), M(0xe6d29a)); t.rotation.x = -Math.PI / 2; t.position.set(2 + (i % 2) * .25, .14 + i * .2, -4.6); shed.add(t) }

  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const S = { mode: 'title', z: 0, tz: 0, yaw: 0, tyaw: 0, spot: null, view: null, say: false, jolt: 0, party: 0, t: 0, parts: { pillars: 4, ropes: 4, roof: 1, cloth: 1, top: 1 }, deco: {}, mirai: [] }
  const texC = {}
  const camPos = new THREE.Vector3(14, 8, 18), camLook = new THREE.Vector3(0, 5, 2), wantP = new THREE.Vector3(), wantL = new THREE.Vector3()
  let aspect = 1

  // half = 画面に入れたい 高さの半分 / wide = 横はばの半分。せまい画面でも 切れない 距離にする
  function frame(look, dir, half, wide) {
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const d = Math.max(half / tan, wide / (tan * aspect))
    wantL.set(...look); wantP.set(...dir).normalize().multiplyScalar(d).add(wantL)
  }
  function camFor() {
    const z = S.z
    if (S.mode === 'title' || S.mode === 'party') frame([0, 5.4, z + 2], [Math.sin(S.t * .15) * .35 + .7, .22, 1], 12.5, 5.6)
    else if (S.mode === 'town') {
      const at = { yasaka: [[11.4, 3.9, 8], [-1, .16, .42], 4.3, 4.9], kamo: [[18, 1, 30], [-.6, .8, 1], 7, 8], machiya: [[-7, 1.4, 8.4], [1, .42, .3], 3.2, 3.2], kado: [[0, 3, 30], [.5, .7, 1], 9, 8] }[S.spot]
      if (at) frame(...at); else frame([2, 0, 24], [.35, 1.7, 1], 20, 15)
    } else if (S.mode === 'build') frame([0, 3.6, z], [.75, .35, 1], 4.6, 3.4)
    else if (S.mode === 'deco') frame([0, 7.1, z], [Math.sin(S.t * .4) * .5 + .5, .1, 1], 7.6, 3.4)
    else if (S.mode === 'pull') frame([0, 4.6, z + 3], [1, .3, .85], 6.4, 6.2)
    else if (S.mode === 'turn') frame([0, 3, 30], [.35, .95, 1], 6.6, 5.2)
    else if (S.mode === 'mirai') frame([-1.2, 4.6, z + 3], [.8, .5, 1], 8, 6.2)
  }

  function apply() {
    const p = S.parts
    hoko.pillars.forEach((m, i) => { m.visible = i < p.pillars })
    hoko.ropes.forEach((m, i) => { const v = i < p.ropes ? 1 : p.ropeNow && i === p.ropes ? p.ropeNow : 0; m.visible = v > 0; m.children.forEach((c, k) => { c.visible = k < Math.ceil(v * 4) }) })
    hoko.upper.visible = p.pillars === 4 && p.ropes === 4
    hoko.roofG.visible = hoko.clothG.visible = hoko.pole.visible = !!p.roof
    hoko.lanterns.forEach(l => { l.visible = !!p.roof })
    const d = S.deco, roof = d.roofColor ?? 0x2c3e6b
    hoko.roofMat.color.set(roof)
    const kind = d.cloth || 'nami'
    texC[kind] ||= clothTex(kind)
    hoko.clothMats.forEach(m => { if (m.map !== texC[kind]) { m.map = texC[kind]; m.needsUpdate = true } })
    Object.entries(hoko.tops).forEach(([k, v]) => { v.visible = k === (d.top || 'tsuki') })
    const isOki = S.mode === 'mirai'
    oki.visible = isOki; kyoto.visible = !isOki
    Object.entries(items).forEach(([k, g]) => { g.visible = S.mirai.includes(k) })
    team.visible = !['build', 'town', 'deco'].includes(S.mode)
    tub.visible = ladle.visible = S.mode === 'turn' && !!S.ladle
    ondo.g.visible = fan.visible = S.mode === 'turn' && !!S.ondo
    bamboo.forEach((b, i) => { b.visible = S.mode === 'turn' && i < (S.bamboo || 0) })
    puddle.material.opacity = S.mode === 'turn' ? (S.water || 0) * .6 : 0
    scene.background = new THREE.Color(isOki ? 0x8fd6ee : 0xf2a878)
    scene.fog = new THREE.Fog(scene.background, 55, 130)
    hoko.g.visible = team.visible || S.mode !== 'town'
    if (S.mode === 'town') { hoko.g.visible = S.spot === 'kado' }
    const changed = views.show(S.mode === 'town' ? S.view : null, S.say)
    const v = views.view()
    if (v) { kyoto.visible = oki.visible = hoko.g.visible = team.visible = false; scene.background = v.sky; scene.fog = new THREE.Fog(v.sky, 55, 130) }
    if (changed) S.cut = true
    const indoor = S.mode === 'build' || S.mode === 'deco'
    shed.visible = indoor
    if (indoor) { kyoto.visible = false; scene.background = new THREE.Color(0x5a3a2a); scene.fog = new THREE.Fog(scene.background, 60, 140) }
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false); aspect = w / h; camera.aspect = aspect; camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize()

  let raf = 0, last = performance.now()
  function loop(now) {
    raf = requestAnimationFrame(loop)
    if (document.hidden || !canvas.clientWidth) { last = now; return }
    const dt = Math.min(.05, (now - last) / 1000); last = now; S.t += dt
    const t = S.t, k = 1 - Math.exp(-dt * 3.2)
    const dz = (S.tz - S.z) * (1 - Math.exp(-dt * 2.4)); S.z += dz; S.yaw += (S.tyaw - S.yaw) * k
    const moving = Math.abs(dz) > .006
    hoko.g.position.z = S.mode === 'town' ? 30 : S.z; hoko.g.rotation.y = S.yaw
    hoko.wheels.forEach(w => { w.rotation.x += dz / .95 })
    S.jolt *= Math.exp(-dt * 2)
    hoko.sway.rotation.z = calm ? 0 : Math.sin(t * 6) * .025 * (S.jolt + (moving ? .35 : 0))
    hoko.clothMats.forEach((m, i) => { const c = hoko.clothG.children[i]; c.rotation.x = calm ? 0 : Math.sin(t * 1.8 + i) * .025 })
    hoko.lanterns.forEach((l, i) => { l.position.x = -1.2 + Math.floor(i / 2) * .6 + (calm ? 0 : Math.sin(t * 2 + i) * .03) })
    hoko.players.forEach((h, i) => { h.arms.forEach((a, j) => { a.rotation.x = -.9 + Math.sin(t * 8 + i * 2 + j) * .4 }) })
    team.position.z = S.mode === 'turn' ? 30 : S.z; team.rotation.y = S.yaw
    pullers.forEach((h, i) => { h.g.position.y = moving ? Math.abs(Math.sin(t * 9 + i)) * .18 : Math.sin(t * 2 + i) * .02; h.body.rotation.x = -S.jolt * .25; h.arms.forEach(a => { a.rotation.x = -1.1 }) })
    animateRig(saraba, t, moving)
    if (S.mode === 'title' || S.mode === 'party') { saraba.g.position.set(3.4, 0, 3.6); saraba.g.rotation.y = .5 } else { saraba.g.position.set(S.mode === 'mirai' ? 2.6 : 2.9, 0, 6); saraba.g.rotation.y = .3 }
    if (S.party > 0) saraba.g.position.y = Math.abs(Math.sin(t * 6)) * .5
    dancers.forEach((h, i) => { h.g.position.y = Math.abs(Math.sin(t * 4 + i)) * .15; h.arms.forEach((a, j) => { a.rotation.x = -2 + Math.sin(t * 4 + i + j) * .5 }) })
    fish.forEach((f, i) => { f.position.y = .4 + Math.max(0, Math.sin(t * 2 + i)) * 1.3; f.rotation.z = Math.cos(t * 2 + i) * .5 })
    doves.forEach(d => { const u = d.userData; d.position.set(u.x + Math.sin(t * .5 + u.p) * 2, u.y + Math.sin(t + u.p) * .5, u.z + Math.cos(t * .5 + u.p) * 2); u.w.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(t * 9 + u.p) * .6 }) })
    river.material = M(0x4f9bc4); sea.position.y = .02 + Math.sin(t) * .02
    conf.visible = S.party > 0
    if (S.party > 0) { S.party -= dt; cp.forEach((c, i) => { c.y -= dt * c.s * (calm ? .3 : 1); if (c.y < 0) c.y += 14; dummy.position.set(c.x + Math.sin(t + c.r) * .3, c.y, S.z + c.z + 2); dummy.rotation.set(t * c.s + c.r, c.r, t); dummy.updateMatrix(); conf.setMatrixAt(i, dummy.matrix) }); conf.instanceMatrix.needsUpdate = true }
    if (ondo.g.visible) { const up = S.cue ? 1 : 0; ondo.arms[1].rotation.z = 1.2 + up * 1.4 + (up && !calm ? Math.sin(t * 8) * .25 : 0); fan.position.set(3.95 - up * .2, 1.6 + up * 1.1, 32.3); fan.rotation.z = up && !calm ? Math.sin(t * 8) * .35 : -.9 }
    if (pourT > 0) { pourT -= dt; drops.forEach((d, i) => { const u = 1 - pourT / .9 - i * .025; d.visible = pourT > 0 && u > 0 && u < .7; d.position.set(ladle.position.x + Math.cos(i * 2.4) * u * 1.4, Math.max(.2, ladle.position.y - u * u * 5), ladle.position.z + Math.sin(i * 2.4) * u * 1.4) }) }
    ladle.rotation.z = pourT > 0 ? .9 : 0
    views.tick(t, calm)
    const v = views.view(); if (v) frame(v.look, [v.dir[0] + (calm ? 0 : Math.sin(t * .5) * .12), v.dir[1], v.dir[2]], v.half, v.wide); else camFor()
    if (S.cut) { S.cut = false; camPos.copy(wantP); camLook.copy(wantL); if (v && !calm) camPos.lerp(camLook, -.18) }
    camPos.lerp(wantP, k); camLook.lerp(wantL, k); camera.position.copy(camPos); camera.lookAt(camLook)
    renderer.render(scene, camera)
  }
  apply(); raf = requestAnimationFrame(loop)

  return {
    set(o) { const modeChange = o.mode && o.mode !== S.mode; Object.assign(S, o); if (o.tz !== undefined && (modeChange || o.snap)) S.z = o.tz; if (o.tyaw !== undefined && (modeChange || o.snap)) S.yaw = o.tyaw; apply() },
    // 話す人の 頭が 画面の どこに あるか（canvas の 左上から px）
    talkers() { const v = new THREE.Vector3(); return talkers.map(p => { v.set(...p).project(camera); return [(v.x + 1) / 2 * canvas.clientWidth, (1 - v.y) / 2 * canvas.clientHeight] }) },
    jolt() { S.jolt = 1 },
    spots,
    // 指の 位置（canvas の px）へ ひしゃくを うごかし、桶か 竹の 上なら 名前を 返す
    ladleMove(x, y) {
      if (x === null) { ladle.position.copy(home); return null }
      ndc.set(x / canvas.clientWidth * 2 - 1, 1 - y / canvas.clientHeight * 2); ray.setFromCamera(ndc, camera)
      if (ray.ray.intersectPlane(plane, hit)) ladle.position.copy(hit)
      const sp = spots(); return Object.keys(sp).find(k => Math.hypot(sp[k][0] - x, sp[k][1] - y) < 58) || null
    },
    ladleFull(v) { inWater.visible = v },
    pourFx() { pourT = .9 },
    party(sec = 5) { S.party = sec },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose() },
  }
}
