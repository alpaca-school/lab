import * as THREE from 'three'
import { makeCharacter, animateRig } from './vendor/chars3d.js'

const M = (c, o) => new THREE.MeshLambertMaterial({ color: c, ...o })
const mesh = (geo, c, p = [0, 0, 0], parent, o) => { const m = new THREE.Mesh(geo, M(c, o)); m.position.set(...p); parent?.add(m); return m }
const ball = (r, c, p, parent, s, o) => { const m = mesh(new THREE.SphereGeometry(r, 16, 12), c, p, parent, o); if (s) m.scale.set(...s); return m }
const cyl = (a, b, h, c, p, parent, o, open) => mesh(new THREE.CylinderGeometry(a, b, h, 24, 1, !!open), c, p, parent, o)
const box = (w, h, d, c, p, parent) => mesh(new THREE.BoxGeometry(w, h, d), c, p, parent)
const GANEBU = 0x5b2a7a, AO = 0x2f4f8a, SANGO = 0xff7a6b, SUNA = 0xf4e3c3, AOMIDORI = 0x2bb3a3, LEAF = 0x5f9e4a

function cluster(ripe = true, size = 1) {
  const g = new THREE.Group(), c = ripe ? GANEBU : 0x9ccc65
  ;[[0, 0, 0], [.2, .02, .05], [-.2, .02, 0], [.1, -.19, .08], [-.11, -.18, .06], [0, -.36, .05], [0, -.14, -.12], [.02, .12, .1]].forEach(p => {
    ball(.14, c, p, g); if (ripe) ball(.035, 0xd9c6ee, [p[0] - .05, p[1] + .06, p[2] + .11], g)
  })
  cyl(.025, .025, .28, 0x7a5a3a, [0, .26, 0], g)
  ball(.17, LEAF, [.17, .28, -.05], g, [1.2, .5, 1])
  g.scale.setScalar(size); return g
}
// メジロ：黄緑の体、白い目の輪（葉にまぎれないよう、明るめの色と大きめの形）
function bird() {
  const g = new THREE.Group()
  ball(.23, 0xc6d62f, [0, 0, 0], g, [1.2, 1, 1]); ball(.17, 0xc6d62f, [.23, .17, 0], g)
  ball(.17, 0xf7f1d8, [.04, -.07, 0], g, [1.15, .8, .92])
  ;[-1, 1].forEach(k => { ball(.075, 0xffffff, [.3, .2, k * .125], g); ball(.038, 0x1e1410, [.33, .2, k * .175], g) })
  ball(.05, 0x3f332a, [.42, .14, 0], g, [1.9, .7, .7])
  ball(.11, 0x8a9a24, [-.32, .04, 0], g, [1.8, .45, .7])
  ;[-.09, .09].forEach(z => cyl(.018, .018, .16, 0x6b4a32, [.02, -.27, z], g))
  g.userData.wing = [-1, 1].map(k => ball(.14, 0x7f9220, [-.05, .03, k * .22], g, [1.4, .4, .8]))
  return g
}
// ぷくちゃん：酵母の泡の小物
function puku(s = 1) {
  const g = new THREE.Group()
  ball(.3, 0xfff6df, [0, 0, 0], g)
  ;[-.1, .1].forEach(x => { ball(.04, 0x1e1410, [x, .04, .28], g, [1, 1.4, .6]); ball(.013, 0xffffff, [x + .012, .065, .31], g) })
  ;[-.18, .18].forEach(x => ball(.05, 0xf7a9a8, [x, -.05, .24], g, [1.2, .7, .4]))
  ball(.05, SANGO, [0, -.07, .29], g, [1.2, .6, .4])
  ball(.11, 0xffffff, [.22, .24, 0], g)
  g.scale.setScalar(s); return g
}
function tree(x, z, s, parent) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g)
  cyl(.15, .22, 1.3, 0x8a6a48, [0, .65, 0], g)
  ;[[0, 1.7, 0, .75], [-.55, 1.45, .1, .5], [.55, 1.45, 0, .52]].forEach(([a, b, c, r]) => ball(r, 0x6fae55, [a, b, c], g))
  return g
}
function house(x, z, parent) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g)
  box(1.5, .9, 1.1, SUNA, [0, .45, 0], g)
  cyl(.35, 1.15, .65, 0xd9623f, [0, 1.22, 0], g).rotation.y = Math.PI / 4
  box(.4, .6, .05, AO, [0, .3, .57], g)
  return g
}
function oven(parent, p) {
  const g = new THREE.Group(); g.position.set(...p); parent.add(g)
  box(2.5, .8, 1.7, 0xa8a29a, [0, .4, 0], g)
  const dome = mesh(new THREE.SphereGeometry(1.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), 0xc3bcb0, [0, .8, 0], g); dome.scale.set(1.05, 1.05, .75)
  for (let i = 0; i < 9; i++) ball(.17, i % 2 ? 0xaba498 : 0xd2ccc0, [Math.cos(i * Math.PI / 8) * .72, .85 + Math.sin(i * Math.PI / 8) * .72, .76], g, [1, 1, .6])
  const mouth = mesh(new THREE.CircleGeometry(.6, 24, 0, Math.PI), 0x2a1a14, [0, .82, .88], g)
  cyl(.18, .22, .6, 0xa8a29a, [.5, 2, -.1], g)
  g.userData.mouth = mouth
  return g
}

export class World {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(38, 1, .1, 100)
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xc9a98a, 2.1))
    const d = new THREE.DirectionalLight(0xfff2d8, 1.4); d.position.set(3, 8, 5); this.scene.add(d)
    this.hot = new Map(); this.anchors = {}; this.p = {}; this.t = 0; this.clock = new THREE.Clock()
    this.reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas.parentElement)
    this.loop = this.loop.bind(this); this.raf = requestAnimationFrame(this.loop)
  }
  dispose() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.clear(); this.renderer.dispose() }
  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas.parentElement
    if (!w || !h) return
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.frame()
  }
  // 画面の縦横がどうでも、見せたい範囲が入る距離にカメラを置く
  frame() {
    const v = this.view; if (!v) return
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    const dist = Math.max(v.hw / (tan * this.camera.aspect), v.hh / tan)
    const dir = new THREE.Vector3(0, v.tilt, 1).normalize()
    this.camera.position.set(0, v.y, 0).addScaledVector(dir, dist)
    this.camera.lookAt(0, v.y, 0); this.camera.updateProjectionMatrix()
  }
  clear() {
    if (!this.root) return
    this.root.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()) })
    this.scene.remove(this.root); this.root = null
  }
  show(name, params = {}) {
    this.clear(); this.root = new THREE.Group(); this.scene.add(this.root)
    this.p = { ...params }; this.anchors = {}; this.anim = []; this.rigs = []
    this.name = name; this.since = this.t
    this['s_' + name]()
    this.frame(); this.set({})
  }
  set(params) { Object.assign(this.p, params); this.apply?.(this.p) }
  cheer() { this.rigs.forEach((r, i) => { if (this.age('hop' + i) > (this.reduced ? .35 : .8)) this.bump('hop' + i) }) }
  bump(key) { this.p['_' + key] = this.t }
  age(key) { return this.p['_' + key] == null ? 99 : this.t - this.p['_' + key] }
  sky(c, ground, r = 14) {
    this.scene.background = new THREE.Color(c)
    cyl(r, r, .4, ground, [0, -.2, 0], this.root)
  }
  char(id, x, z, s = 1, ry = 0) {
    const r = makeCharacter(id); const w = new THREE.Group(); w.position.set(x, 0, z); w.rotation.y = ry; w.scale.setScalar(s)
    w.add(r.g); this.root.add(w); r.wrap = w; this.rigs.push(r); return r
  }
  loop() {
    this.raf = requestAnimationFrame(this.loop)
    const dt = Math.min(this.clock.getDelta(), .05); this.t += dt
    if (!this.root) return
    this.rigs.forEach((r, i) => {
      animateRig(r, this.t, false, i)
      const ha = this.age('hop' + i), hd = this.reduced ? .35 : .8
      r.g.position.y = ha < hd ? Math.abs(Math.sin(ha * (this.reduced ? 9 : 12))) * (this.reduced ? .45 : .9) : 0
    })
    this.anim.forEach(f => f(this.t, dt))
    this.renderer.render(this.scene, this.camera)
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight, v = new THREE.Vector3()
    this.hot.forEach((el, id) => {
      const a = this.anchors[id]; if (!a) return
      v.copy(a).project(this.camera)
      const half = el.offsetWidth / 2
      el.style.left = Math.max(half + 4, Math.min(w - half - 4, (v.x + 1) / 2 * w)) + 'px'
      el.style.top = Math.max(half + 4, Math.min(h - half - 4, (1 - v.y) / 2 * h)) + 'px'
      el.style.visibility = 'visible'
    })
  }
  anchor(id, x, y, z) { this.anchors[id] = new THREE.Vector3(x, y, z) }

  // ---------- 場面 ----------
  s_title() {
    this.sky(0xbfe6f5, 0x9fcf7f); this.view = { y: 1.7, hw: 3, hh: 3, tilt: .22 }
    tree(-3, -3, 1.3, this.root); tree(3, -3.5, 1.5, this.root); house(.2, -4, this.root)
    this.char('sarabanji', -1.3, .2, 1, .35)
    const c = cluster(true, 1.6); c.position.set(.2, 2.9, -.5); this.root.add(c)
    const k = puku(1.3); k.position.set(1.3, .5, .8); this.root.add(k)
    this.anim.push(t => { if (this.reduced) return; k.position.y = .5 + Math.abs(Math.sin(t * 3)) * .35; c.rotation.z = Math.sin(t * 1.5) * .08 })
  }
  s_yama() {
    this.sky(0xbfe6f5, 0x8fc36f); this.view = { y: 2.2, hw: 2.45, hh: 2.7, tilt: .08 }
    tree(-3.2, -2.5, 1.6, this.root); tree(3.3, -3, 1.8, this.root); tree(0, -4.5, 2, this.root)
    this.char('kagi', 1.8, 1.3, .5, -.5)
    // つる棚
    ;[-2.2, 2.2].forEach(x => cyl(.12, .14, 4, 0x8a6a48, [x, 2, -.6], this.root))
    ;[3.95, 2.5].forEach(y => cyl(.08, .08, 4.6, 0x8a6a48, [0, y, -.6], this.root).rotation.z = Math.PI / 2)
    for (let i = 0; i < 22; i++) ball(.3, i % 2 ? LEAF : 0x74b35c, [-2.2 + (i % 11) * .44, 4 + (i > 10 ? -1.4 : .15), -.75], this.root, [1.2, .8, .4])
    const spots = [[-1.5, 3.45, 1], [0, 3.5, 0], [1.5, 3.45, 1], [-1.55, 1.95, 1], [0, 2, 1], [1.55, 1.95, 1], [-.8, .85, 0], [.8, .85, 1]]
    const gs = spots.map(([x, y, ripe], i) => {
      const c = cluster(!!ripe, 1.05); c.position.set(x, y, -.2); this.root.add(c); this.anchor('g' + i, x, y - .08, 0); return c
    })
    const b = bird(); b.scale.setScalar(1.6); b.visible = false; this.root.add(b)
    cyl(.05, .07, 1.5, 0x8a6a48, [1.35, 2.32, .1], this.root).rotation.z = Math.PI / 2 - .08
    const from = new THREE.Vector3(3.8, 4.8, .5), perch = new THREE.Vector3(.85, 2.79, .35), food = new THREE.Vector3()
    this.apply = p => gs.forEach((c, i) => { c.visible = !p.taken?.includes(i) })
    this.anim.push(t => {
      if (!this.reduced) gs.forEach((c, i) => { c.rotation.z = Math.sin(t * 1.8 + i) * .07 + (this.age('g' + i) < .7 ? Math.sin(t * 30) * .25 : 0) })
      // 1つ目で飛んできて枝にとまり、4つ取ったら残りの実へ移ってついばむ
      const n = this.p.taken?.length || 0
      if (n >= 1 && this.p._fly == null) this.bump('fly')
      if (n >= 4 && this.p._eat == null) this.bump('eat')
      b.visible = n >= 1; if (!b.visible) return
      const fly = this.reduced ? 1 : Math.min(1, this.age('fly') / .9), eat = n >= 4 ? (this.reduced ? 1 : Math.min(1, this.age('eat') / .7)) : 0
      b.position.lerpVectors(from, perch, fly * fly * (3 - 2 * fly))
      let side = 1
      if (eat) {
        const i = spots.findIndex((s, k) => s[2] && !this.p.taken.includes(k)), [x, y] = spots[i]
        side = x > 0 ? -1 : 1; food.set(x + side * .42, y + .3, .55); b.position.lerp(food, eat)
      }
      const age = this.age('eat'), hop = eat === 1 && (this.reduced ? age < .35 : (t % 1.6) < .4)
      if (hop) b.position.y += Math.abs(Math.sin((this.reduced ? age : t % 1.6) * Math.PI / (this.reduced ? .35 : .4))) * (this.reduced ? .12 : .28)
      b.rotation.set(0, side > 0 ? Math.PI + .55 : -.55, eat === 1 && !hop && !this.reduced ? -Math.max(0, Math.sin(t * 9)) * .5 : 0)
      const flap = fly < 1 || (eat > 0 && eat < 1) || hop
      b.userData.wing.forEach((m, k) => { m.rotation.x = flap && !this.reduced ? Math.sin(t * 24) * .8 * (k ? -1 : 1) : 0 })
    })
  }
  kitchen() {
    this.sky(0xfdf1d8, 0xc98f5a, 8)
    box(14, 7, .3, 0xf4e3c3, [0, 3, -3.4], this.root)
    box(3, 1.9, .1, 0xbfe6f5, [0, 3.7, -3.2], this.root)
    ;[[-1.55, 3.7], [0, 3.7], [1.55, 3.7]].forEach(([x, y]) => box(.12, 2, .12, 0xa9764a, [x, y, -3.1], this.root))
    box(3.2, .14, .14, 0xa9764a, [0, 4.7, -3.1], this.root); box(3.2, .14, .14, 0xa9764a, [0, 2.7, -3.1], this.root)
  }
  s_arau() {
    this.kitchen(); this.view = { y: 1.4, hw: 2.1, hh: 2.1, tilt: .75 }
    this.char('sarabanji', -1.15, 1.35, .55, .5)
    cyl(1.7, 1.15, .7, AOMIDORI, [0, .35, 0], this.root, { side: THREE.DoubleSide }, true); cyl(1.15, 1.15, .06, AOMIDORI, [0, .05, 0], this.root)
    const gs = [[-.7, -.4], [.65, -.45], [-.55, .55], [.6, .5]].map(([x, z]) => { const c = cluster(true, 1.25); c.position.set(x, .6, z); c.rotation.x = -1.1; this.root.add(c); return c })
    cyl(1.6, 1.5, .06, 0x8fd6f0, [0, .55, 0], this.root, { transparent: true, opacity: .45 })
    cyl(.14, .14, 1.2, 0xbfc4c8, [0, 2.9, -1.1], this.root); cyl(.13, .13, .9, 0xbfc4c8, [0, 2.4, -.7], this.root).rotation.x = Math.PI / 2
    const drops = Array.from({ length: 14 }, (_, i) => ball(.07, 0x8fd6f0, [0, 0, 0], this.root, [1, 1.7, 1]))
    const bubbles = Array.from({ length: 14 }, (_, i) => ball(.09 + (i % 3) * .03, 0xffffff, [Math.cos(i * 2.4) * (.3 + i * .08), .65, Math.sin(i * 2.4) * (.3 + i * .08)], this.root))
    this.anchor('rub', 0, .7, .1)
    this.apply = p => bubbles.forEach((b, i) => { b.visible = i < (p.progress || 0) * 14 })
    this.anim.push(t => {
      drops.forEach((d, i) => { const k = (t * 1.6 + i / 14) % 1; d.position.set(Math.sin(i * 7) * .06, 2.3 - k * 1.7, -.28) })
      const w = this.age('rub') < .35
      gs.forEach((c, i) => { c.rotation.z = w ? Math.sin(t * 9 + i) * .2 : Math.sin(t + i) * .04 })
    })
  }
  jar(y = 0) {
    const j = new THREE.Group(); j.position.y = y; this.root.add(j)
    cyl(1.15, 1.15, 2.7, 0xdff6ff, [0, 1.35, 0], j, { transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }, true)
    cyl(1.15, 1.15, .1, 0xbfe3ee, [0, .05, 0], j)
    const rim = mesh(new THREE.TorusGeometry(1.15, .06, 8, 32), 0xbfe3ee, [0, 2.7, 0], j); rim.rotation.x = Math.PI / 2
    const water = cyl(1.09, 1.09, 1, 0xc77bb0, [0, .6, 0], j, { transparent: true, opacity: .42, depthWrite: false })
    const fruit = [[-.5, .3], [.45, .2], [-.15, -.45], [.15, .55]].map(([x, z]) => { const c = cluster(true, .85); c.position.set(x, .45, z); j.add(c); return c })
    const lid = new THREE.Group(); j.add(lid)
    cyl(1.22, 1.22, .28, SANGO, [0, 0, 0], lid); cyl(.9, .9, .12, 0xff968a, [0, .18, 0], lid)
    const sugar = Array.from({ length: 26 }, (_, i) => box(.1, .1, .1, 0xffffff, [Math.cos(i * 2.4) * (i % 7) * .13, .2 + (i % 4) * .07, Math.sin(i * 2.4) * (i % 7) * .13], j))
    return { j, water, fruit, lid, sugar }
  }
  s_bin() {
    this.kitchen(); this.view = { y: 1.9, hw: 2, hh: 2.5, tilt: .22 }
    this.char('sarabanji', -1.45, .9, .7, .45)
    const J = this.jar()
    this.apply = p => {
      J.fruit.forEach(c => { c.visible = p.n >= 1 }); J.sugar.forEach(s => { s.visible = p.n === 2 })
      J.water.visible = p.n >= 3; J.water.scale.y = 2.05; J.water.position.y = 1.12
      J.lid.position.set(p.n >= 4 ? 0 : 1.5, p.n >= 4 ? 2.82 : .2, p.n >= 4 ? 0 : .9); J.lid.scale.setScalar(p.n >= 4 ? 1 : .6)
    }
  }
  s_sodate() {
    this.kitchen(); this.view = { y: 2.1, hw: 2.15, hh: 2.6, tilt: .2 }
    this.char('kagi', -1.5, .9, .7, .45)
    const J = this.jar(.1)
    J.sugar.forEach(s => { s.visible = false }); J.water.scale.y = 2.05; J.water.position.y = 1.12
    const bubbles = Array.from({ length: 70 }, (_, i) => ball(.04 + (i % 4) * .018, 0xffffff, [0, 0, 0], J.j))
    const foam = Array.from({ length: 60 }, (_, i) => ball(.1 + (i % 3) * .035, 0xffffff, [Math.cos(i * 2.4) * Math.sqrt(i / 60), 2.17 + (i % 3) * .04, Math.sin(i * 2.4) * Math.sqrt(i / 60)], J.j))
    const mold = Array.from({ length: 90 }, (_, i) => { const c = i % 6, a = i * 2.4, r = (i % 5) * .06; return ball(.05 + (i % 3) * .025, [0xe8ece2, 0x9db59a, 0x5f7a66][i % 3], [Math.cos(c * 1.7) * .68 + Math.cos(a) * r, 2.22 + (i % 4) * .035, Math.sin(c * 1.7) * .68 + Math.sin(a) * r], J.j) })
    const kids = [[-1.65, 3.5], [1.65, 3.3], [-1.75, 1]].map(([x, y]) => { const k = puku(.8); k.position.set(x, y, .3); this.root.add(k); return k })
    this.anchor('lid', 0, 3.3, 0)
    this.apply = p => {
      const g = p.growth || 0
      foam.forEach((f, i) => { f.visible = g >= 3 && !p.mold || (g === 2 && i % 6 === 0) })
      mold.forEach(m => { m.visible = !!p.mold })
      kids.forEach((k, i) => { k.visible = !p.mold && g > i })
    }
    this.anim.push(t => {
      const g = this.p.growth || 0, sh = this.age('shake'), op = this.age('open')
      J.j.rotation.z = sh < .7 && !this.reduced ? Math.sin(sh * 22) * .16 * (1 - sh / .7) : 0
      const puff = this.p.pressure ? 1 + .02 * this.p.pressure + Math.sin(t * 8) * .008 : 1
      J.j.scale.set(puff, 1, puff)
      J.lid.position.set(op < 1.2 ? .5 : 0, op < 1.2 ? 3.35 : 2.82, 0); J.lid.rotation.z = op < 1.2 ? -.35 : 0
      const n = [6, 18, 36, 70][g] + (sh < 1 ? 20 : 0) + (op < 1.2 ? 30 : 0)
      bubbles.forEach((b, i) => {
        b.visible = i < n && !this.p.mold
        const k = (t * (.18 + (i % 5) * .05 + g * .04) + i * .137) % 1
        b.position.set(Math.cos(i * 2.4) * (.2 + (i % 9) * .1), .2 + k * 1.95, Math.sin(i * 2.4) * (.2 + (i % 9) * .1))
      })
      const up = [0, 1, 2, 4][g]
      J.fruit.forEach((c, i) => { const ty = i < up ? 1.9 + Math.sin(t * 2 + i) * .06 : .45; c.position.y += (ty - c.position.y) * .06 })
      kids.forEach((k, i) => { k.position.y = [3.5, 3.3, 1][i] + (this.reduced ? 0 : Math.sin(t * 2.5 + i * 2) * .18) })
    })
  }
  s_kiji() {
    this.kitchen(); this.view = { y: 1.4, hw: 2.1, hh: 2.1, tilt: .7 }
    this.char('sarabanji', -1.15, 1.35, .55, .5)
    cyl(1.75, 1.2, .8, 0xc08a55, [0, .4, 0], this.root, { side: THREE.DoubleSide }, true); cyl(1.2, 1.2, .08, 0xc08a55, [0, .05, 0], this.root)
    const parts = [[0xc77bb0, -.5, 0], [0xfffaf0, .5, -.1], [0xffffff, 0, .5], [0xdfeaf5, -.2, -.5], [0xffd84a, .35, .45]].map(([c, x, z], i) => ball(i < 2 ? .6 : .32, c, [x, .3, z], this.root, [1, .5, 1]))
    const dough = ball(.75, 0xf3dcae, [0, .55, 0], this.root)
    const lumps = Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, y = .15 + (i % 5) * .2; return ball(.14, 0xead09a, [Math.cos(a) * Math.cos(y) * .7, Math.sin(y) * .7, Math.sin(a) * Math.cos(y) * .7], dough) })
    this.anchor('rub', 0, 1, .3)
    let cur = 1
    this.apply = p => {
      const mixed = p.stage > 0
      parts.forEach((m, i) => { m.visible = !mixed && p.added?.includes(i) })
      dough.visible = mixed; lumps.forEach((l, i) => { l.visible = i >= (p.knead || 0) * 16 })
    }
    this.anim.push(t => {
      cur += ((1 + (this.p.rise || 0) * .2) - cur) * .05
      const sq = this.age('rub') < .35 ? Math.sin(t * 14) * .12 : 0
      dough.scale.set(cur * (1 + sq), cur * (.75 - sq), cur * (1 + sq)); dough.position.y = .15 + .5 * cur
    })
  }
  s_kama() {
    this.sky(0xffd9b0, 0xcfa878); this.view = { y: 1.55, hw: 2.45, hh: 2.6, tilt: .25 }
    tree(-3.5, -3, 1.5, this.root); house(2.8, -4, this.root)
    const ov = oven(this.root, [.45, 0, -.6])
    const obaa = this.char('shizu', -1.55, .7, .9, .45)
    this.char('kagi', 1.65, 1.2, .7, -.4)
    const woods = Array.from({ length: 3 }, (_, i) => { const w = cyl(.1, .1, .9, 0x8a5a38, [.45 + (i - 1) * .22, .9 + (i === 1 ? .12 : 0), .42], this.root); w.rotation.set(Math.PI / 2, 0, (i - 1) * .3); return w })
    const flames = Array.from({ length: 5 }, (_, i) => mesh(new THREE.ConeGeometry(.15, .55, 8), i % 2 ? 0xffd84a : 0xff7a3d, [.45 + (i - 2) * .19, 1.1, .36], this.root, { emissive: i % 2 ? 0x886600 : 0x882200 }))
    const embers = Array.from({ length: 9 }, (_, i) => ball(.07, 0xff5a2a, [.45 + (i - 4) * .11, .86 + (i % 2) * .04, .36], this.root, null, { emissive: 0x991a00 }))
    const bread = ball(.34, 0xf3dcae, [.45, 1.04, .62], this.root, [1.25, .75, 1])
    const steam = Array.from({ length: 6 }, (_, i) => ball(.1, 0xffffff, [0, 0, 0], this.root, null, { transparent: true, opacity: .6 }))
    this.anchor('oven', .45, 1.05, .9)
    this.apply = p => {
      woods.forEach((w, i) => { w.visible = i < p.wood && p.phase === 'fire' })
      flames.forEach((f, i) => { f.visible = p.phase === 'fire' && i < p.wood * 2 - (p.wood < 3 ? 0 : 1) })
      embers.forEach(e => { e.visible = p.phase !== 'fire' })
      bread.visible = p.phase === 'bake' || p.phase === 'out'
      bread.position.set(p.phase === 'out' ? 1.2 : .45, p.phase === 'out' ? .45 : 1.04, p.phase === 'out' ? 1.5 : .62)
    }
    const c0 = new THREE.Color(0xf3dcae), c1 = new THREE.Color(0xe8b45f), c2 = new THREE.Color(0xa9621f), c3 = new THREE.Color(0x35221a)
    this.anim.push(t => {
      const b = this.p.bake || 0
      if (b < .5) bread.material.color.lerpColors(c0, c1, b * 2); else if (b < .75) bread.material.color.lerpColors(c1, c2, (b - .5) * 4); else bread.material.color.lerpColors(c2, c3, Math.min(1, (b - .75) * 4))
      const s = 1 + Math.min(b, .5) * .4; bread.scale.set(1.25 * s, .75 * s, s)
      flames.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * 9 + i * 2) * .25 })
      embers.forEach((e, i) => e.scale.setScalar(1 + Math.sin(t * 4 + i) * .2))
      steam.forEach((m, i) => { const k = (t * .6 + i / 6) % 1; m.visible = bread.visible; m.position.set(bread.position.x + Math.sin(i * 3 + t) * .2, bread.position.y + .35 + k * 1.1, bread.position.z); m.scale.setScalar(1 - k * .7) })
      obaa.wrap.position.y = 0
    })
  }
  s_wake() {
    this.sky(0xbfe6f5, 0xe9d6b0); this.view = { y: 1.5, hw: 2.6, hh: 2.6, tilt: .28 }
    tree(-3.4, -3, 1.5, this.root); tree(3.4, -3, 1.5, this.root); house(0, -4, this.root)
    const who = [['sarabanji', -1.55, .1, 1, .35], ['shizu', 0, -.8, 1, 0], ['kagi', 1.55, .1, 1, -.35]].map(a => this.char(...a))
    const breads = who.map((r, i) => {
      const x = [-1.3, 0, 1.3][i]; const b = ball(.3, 0xc98a3c, [x, .3, 1.3], this.root, [1.2, .75, 1]); return b
    })
    ;[[-1.5, 1.2], [0, .9], [1.5, 1.2]].forEach(([x, y], i) => this.anchor('p' + i, x, y, .7))
    this.apply = p => breads.forEach((b, i) => { b.visible = !!p.given?.includes(i) })
  }
}
