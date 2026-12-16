import * as THREE from 'three'
import { makeCharacter, buildHuman, animateRig, emojiTex } from '../../../shared/characters/3d/chars3d.js'

// 時代たんけん：3Dの町を 歩く・しらべる・はなす 土台（three.js 直接）
const M = c => new THREE.MeshLambertMaterial({ color: c })
const BOUND = 6.6

function box(w, h, d, c, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y + h / 2, z); return m }
function cyl(rt, rb, h, c, x = 0, y = 0, z = 0, seg = 10) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), M(c)); m.position.set(x, y + h / 2, z); return m }
function cone(r, h, c, x = 0, y = 0, z = 0, seg = 8) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), M(c)); m.position.set(x, y + h / 2, z); return m }
function sph(r, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), M(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m }

function textSprite(text, fg = '#2b2a4a', bg = 'rgba(255,255,255,.92)', fs = 54) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128
  const x = c.getContext('2d')
  x.fillStyle = bg; x.beginPath(); x.roundRect ? x.roundRect(6, 6, 244, 116, 30) : x.rect(6, 6, 244, 116); x.fill()
  fs = Math.min(fs, Math.floor(224 / Math.max(1, text.length)))
  x.fillStyle = fg; x.font = `900 ${fs}px "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'
  x.fillText(text, 128, 66)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false }))
  s.scale.set(1.5, .75, 1); s.renderOrder = 10
  return s
}

function emojiSprite(emoji, size = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex(emoji), transparent: true, depthTest: false }))
  s.scale.set(size, size, 1); s.renderOrder = 11
  return s
}

export class Engine {
  constructor(canvas, cb = {}) {
    this.canvas = canvas; this.cb = cb
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !!cb.preserve })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(46, 1, .1, 140)
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x8a7a6a, .95); this.scene.add(this.hemi)
    this.sun = new THREE.DirectionalLight(0xffffff, .85); this.sun.position.set(5, 10, 4); this.scene.add(this.sun)
    this.root = new THREE.Group(); this.scene.add(this.root)
    this.clock = new THREE.Clock(); this.t = 0
    this.yaw = 0; this.yawTarget = 0
    this.camTarget = new THREE.Vector3()
    this.raycaster = new THREE.Raycaster()
    this.ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
    this.items = new Map() // id -> {id, kind, pos, reach, group, ring, marker, hit, rig}
    this.hits = []
    this.obstacles = []
    this.anims = []
    this.player = null
    this.target = null; this.pending = null
    this.moving = false
    this.paused = false
    this.highlight = new Set()
    this.bright = 0
    this.idleT = 0
    this._bindPointer()
    this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas.parentElement || canvas)
    this.resize()
    this._raf = 0; this._lastDraw = 0; this._drawInterval = 1000 / 30; this._loop = this._loop.bind(this); this._raf = requestAnimationFrame(this._loop)
  }

  destroy() {
    cancelAnimationFrame(this._raf); this._ro.disconnect()
    this._clearRoot(); this.renderer.dispose()
  }

  resize() {
    const p = this.canvas.parentElement || this.canvas
    const w = Math.max(1, p.clientWidth), h = Math.max(1, p.clientHeight)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix()
    this.aspect = w / h
  }

  _clearRoot() {
    this.root.traverse(o => {
      if (o.geometry) o.geometry.dispose()
      if (o.material && !o.material.map) o.material.dispose && o.material.dispose()
    })
    this.root.clear()
    this.items.clear(); this.hits = []; this.obstacles = []; this.anims = []
    this.player = null; this.target = null; this.pending = null; this.highlight = new Set()
    this.fire = null; this.seedGroups = {}; this.slotGems = []
  }

  // ---------- 入力 ----------
  _bindPointer() {
    const c = this.canvas
    c.style.touchAction = 'none'
    let down = null
    c.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now(), yaw: this.yawTarget, moved: false }; try { c.setPointerCapture(e.pointerId) } catch (_) {} })
    c.addEventListener('pointermove', e => {
      if (!down) return
      const dx = e.clientX - down.x
      if (Math.abs(dx) > 14 || Math.abs(e.clientY - down.y) > 14) down.moved = true
      if (down.moved) this.yawTarget = Math.max(-.7, Math.min(.7, down.yaw - dx * .004))
    })
    const up = e => {
      if (!down) return
      const d = down; down = null
      if (!d.moved && performance.now() - d.t < 700) this._tap(e.clientX, e.clientY)
    }
    c.addEventListener('pointerup', up)
    c.addEventListener('pointercancel', () => { down = null })
  }

  _ndc(cx, cy) {
    const r = this.canvas.getBoundingClientRect()
    return new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -(((cy - r.top) / r.height) * 2 - 1))
  }

  _tap(cx, cy) {
    if (this.paused) return
    this.idleT = 0
    this.raycaster.setFromCamera(this._ndc(cx, cy), this.camera)
    const hit = this.raycaster.intersectObjects(this.hits, false)[0]
    if (hit) { this.goTo(hit.object.userData.id); return }
    const p = new THREE.Vector3()
    if (this.raycaster.ray.intersectPlane(this.ground, p)) { this.pending = null; this.setTarget(p.x, p.z); this.cb.onGround && this.cb.onGround(p.x, p.z) }
  }

  goTo(id) {
    const it = this.items.get(id); if (!it || !this.player) return
    this.cb.onTap && this.cb.onTap(id)
    const dx = this.player.g.position.x - it.pos.x, dz = this.player.g.position.z - it.pos.z
    const d = Math.hypot(dx, dz)
    if (d <= it.reach) { this.pending = null; this.target = null; this._face(it.pos.x, it.pos.z); this.cb.onInteract && this.cb.onInteract(id); return }
    this.pending = id
    const k = (it.reach - .35) / (d || 1)
    this.setTarget(it.pos.x + dx * k, it.pos.z + dz * k)
  }

  setTarget(x, z) {
    x = Math.max(-BOUND, Math.min(BOUND, x)); z = Math.max(-BOUND, Math.min(BOUND + 1, z))
    for (const o of this.obstacles) {
      const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz)
      if (d < o.r + .4) { const k = (o.r + .5) / (d || 1); x = o.x + dx * k; z = o.z + dz * k }
    }
    this.target = { x, z }
    if (!this.targetMark) {
      this.targetMark = new THREE.Mesh(new THREE.RingGeometry(.25, .36, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .8, side: THREE.DoubleSide }))
      this.targetMark.rotation.x = -Math.PI / 2; this.targetMark.position.y = .06; this.scene.add(this.targetMark)
    }
    this.targetMark.visible = true; this.targetMark.position.x = x; this.targetMark.position.z = z
  }

  _face(x, z) { if (!this.player) return; this.player.wantRot = Math.atan2(x - this.player.g.position.x, z - this.player.g.position.z) }

  // ---------- 町づくり ----------
  loadTown(town, state = {}) {
    this._clearRoot()
    const bg = new THREE.Color(town.bg)
    this.scene.background = bg; this.scene.fog = new THREE.Fog(bg, 22, 46)
    this.baseBg = bg.clone()
    this.ambient(town.id)
    this._ground(town)
    this._decor(town)
    this._clouds()
    // NPC
    for (const n of town.npcs) {
      const rig = buildHuman(n.look); rig.g.position.set(n.pos.x, 0, n.pos.z); rig.g.rotation.y = Math.atan2(-n.pos.x, 4 - n.pos.z) * .6
      this.root.add(rig.g); this._shadow(rig.g, .6)
      this._interactable(n.id, 'npc', n.pos, 1.9, rig.g, '💬', rig)
      this.obstacles.push({ x: n.pos.x, z: n.pos.z, r: .55 })
    }
    for (const s of town.spots) this._spot(s)
    // とびら
    this._door(town.door, '🚪', 'door')
    // カーギー
    this._player(town.start)
    this._snapCam()
  }

  ambient(id) {
    this.hemi.intensity = .95; this.sun.intensity = .85
    this.sun.color.set(id === 'sou' ? 0xdde8ff : 0xfff3dc)
  }

  _ground(town) {
    const g = new THREE.Group()
    const slab = box(15.4, .8, 15.4, town.ground, 0, -.8, 0); g.add(slab)
    const rim = box(15.8, .3, 15.8, 0x6b5a48, 0, -1.1, 0); g.add(rim)
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshLambertMaterial({ color: shade(town.bg, .9) })); sea.rotation.x = -Math.PI / 2; sea.position.y = -1.25; g.add(sea)
    // もよう（草・石）
    const rnd = mulberry(town.no * 77 + 5)
    for (let i = 0; i < 26; i++) {
      const x = (rnd() - .5) * 14, z = (rnd() - .5) * 14
      const p = box(.5 + rnd() * .9, .03, .5 + rnd() * .9, shade(town.ground, .94 + rnd() * .12), x, 0, z); p.rotation.y = rnd() * 3; g.add(p)
    }
    this.root.add(g)
  }

  _clouds() {
    for (let i = 0; i < 4; i++) {
      const c = new THREE.Group(); const w = 1 + Math.random() * .8
      ;[[0, 0, 0, 1.1], [.9, -.1, .2, .8], [-.9, -.1, -.1, .8]].forEach(([x, y, z, r]) => c.add(sph(r * w, 0xffffff, x * w, y, z, 1.2, .6, 1)))
      c.position.set(-12 + i * 8, 8 + (i % 2) * 2, -6 - i * 2); c.userData.speed = .15 + Math.random() * .15
      this.root.add(c); this.anims.push(dt => { c.position.x += c.userData.speed * dt; if (c.position.x > 16) c.position.x = -16 })
    }
  }

  _shadow(g, r) {
    const s = new THREE.Mesh(new THREE.CircleGeometry(r, 14), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .18 }))
    s.rotation.x = -Math.PI / 2; s.position.y = .03; g.add(s); s.userData.shadow = true
    return s
  }

  _player(pos) {
    const rig = makeCharacter('kagi')
    rig.g.position.set(pos.x, 0, pos.z); this.root.add(rig.g)
    this._shadow(rig.g, .5)
    this.player = { g: rig.g, rig, wantRot: Math.PI, hop: 0 }
    rig.g.rotation.y = Math.PI
  }

  _interactable(id, kind, pos, reach, group, markerEmoji, rig = null) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(.7, .95, 28), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: .8, side: THREE.DoubleSide }))
    ring.rotation.x = -Math.PI / 2; ring.position.set(pos.x, .05, pos.z); this.root.add(ring)
    const marker = markerEmoji ? emojiSprite(markerEmoji, .85) : null
    if (marker) { marker.position.set(pos.x, kind === 'npc' ? 2.8 : 2.2, pos.z); this.root.add(marker) }
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 3, 8), new THREE.MeshBasicMaterial({ visible: false }))
    hit.position.set(pos.x, 1.5, pos.z); hit.userData.id = id; this.root.add(hit); this.hits.push(hit)
    const it = { id, kind, pos, reach, group, ring, marker, hit, rig, base: marker ? marker.position.y : 0, done: false }
    this.items.set(id, it)
    return it
  }

  _spot(s) {
    const g = new THREE.Group(); g.position.set(s.pos.x, 0, s.pos.z); this.root.add(g)
    const pedestal = cyl(.5, .6, .35, 0xe8d8b8); g.add(pedestal)
    const em = emojiSprite(s.emoji, 1.1); em.position.y = 1.0; g.add(em); g.userData.em = em
    this.anims.push(() => { em.position.y = 1.0 + Math.sin(this.t * 2 + s.pos.x) * .08 })
    this._interactable(s.id, 'spot', s.pos, 1.7, g, '✨')
    this.obstacles.push({ x: s.pos.x, z: s.pos.z, r: .5 })
  }

  _door(pos, emoji, id, color = 0x8e6bd8, label = null) {
    const g = new THREE.Group(); g.position.set(pos.x, 0, pos.z); this.root.add(g)
    g.add(box(.35, 2.6, .35, 0xb08a58, -.95, 0, 0)); g.add(box(.35, 2.6, .35, 0xb08a58, .95, 0, 0)); g.add(box(2.25, .4, .4, 0xc9a06a, 0, 2.5, 0))
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .75, side: THREE.DoubleSide }))
    panel.position.set(0, 1.3, 0); g.add(panel); g.userData.panel = panel
    this.anims.push(() => { panel.material.opacity = .55 + Math.sin(this.t * 2.5 + pos.x) * .2 })
    if (label) { const l = textSprite(label, '#2b2a4a'); l.position.set(0, 3.5, 0); g.add(l) }
    this._interactable(id, 'door', { x: pos.x, z: pos.z + .9 }, 1.6, g, emoji)
    this.obstacles.push({ x: pos.x - .78, z: pos.z, r: .2 }, { x: pos.x + .78, z: pos.z, r: .2 })
    return g
  }

  // ---------- 飾り（町ごと）----------
  _decor(town) {
    const r = this.root
    const house = (x, z, w, d, h, wc, rc, smoke = false) => {
      const g = new THREE.Group(); g.position.set(x, 0, z)
      g.add(box(w, h, d, wc)); const roof = cone(Math.max(w, d) * .78, h * .6, rc, 0, h, 0, 4); roof.rotation.y = Math.PI / 4; g.add(roof)
      g.add(box(.5, .9, .08, 0x5a3f2a, 0, 0, d / 2 + .02))
      r.add(g); this.obstacles.push({ x, z, r: Math.max(w, d) * .62 })
      if (smoke) this._smoke(x + w * .25, h + h * .5, z)
    }
    const tree = (x, z, s = 1, c = 0x4f9a4f) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(cyl(.12 * s, .16 * s, .8 * s, 0x7a5a3a)); g.add(sph(.6 * s, c, 0, 1.1 * s, 0)); g.add(sph(.42 * s, shade(c, 1.1), .25 * s, 1.5 * s, .1)); r.add(g); this.obstacles.push({ x, z, r: .3 * s }) }
    const flag = (x, z, c, h = 2.6) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(cyl(.05, .06, h, 0x6b5238)); const cl = box(.9, .55, .04, c, .5, h - .6, 0); g.add(cl); r.add(g); this.anims.push(() => { cl.rotation.y = Math.sin(this.t * 3 + x) * .25 }); return g }
    const tower = (x, z, h = 3.2, wc = 0xb08a58, rc = 0x8a3a2e) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(box(1.5, h, 1.5, wc)); g.add(box(1.9, .3, 1.9, 0x6b5238, 0, h, 0)); const roof = cone(1.5, 1.1, rc, 0, h + .3, 0, 4); roof.rotation.y = Math.PI / 4; g.add(roof); r.add(g); this.obstacles.push({ x, z, r: 1 }) }
    const stall = (x, z, c) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(box(1.5, .6, .9, 0xc9a06a)); g.add(box(1.7, .12, 1.1, c, 0, 1.6, 0)); ;[-.7, .7].forEach(px => g.add(cyl(.05, .05, 1.6, 0x6b5238, px, 0, .4, 6))); r.add(g); this.obstacles.push({ x, z, r: .9 }) }
    const rockP = (x, z, s = 1) => { r.add(sph(.5 * s, 0x9a9a92, x, .25 * s, z, 1, .7, 1)); this.obstacles.push({ x, z, r: .45 * s }) }
    const water = (x, z, w, d, c = 0x4aa8d8) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ color: c, transparent: true, opacity: .9 })); m.rotation.x = -Math.PI / 2; m.position.set(x, .045, z); r.add(m); this.anims.push(() => { m.material.opacity = .82 + Math.sin(this.t * 1.5 + x) * .08 }); return m }

    // 琉球史をテーマにした、史実の復元ではない紙工作風のジオラマ。
    // 小物の配置は町のNPC・調べる場所を隠さない位置に限定する。
    switch (town.id) {
      case 'sengoku':
        // 三山：3つの勢力の違いを、丘の色と旗で抽象的に示す。
        ;[[-5.5, -5.7, 0x5089a0], [0, -5.8, 0xb67855], [5.3, -5.8, 0x79a46a]]
          .forEach(([x, z, c]) => { r.add(sph(1.25, c, x, .45, z, 1.3, .65, 1)); flag(x, z, c, 2.4) })
        house(-5.4, 6, 1.4, 1.2, 1.1, 0xe4d9bb, 0x8e6352)
        tree(5.6, 5.5, .9); rockP(2.5, 5, .8)
        break
      case 'qin':
        // 尚巴志：人々が行き交う広場を、道と門のある空間で表す。
        tower(-5.8, -5.8, 2.6, 0xb9a187, 0x9d6657)
        house(5.7, -5.9, 1.5, 1.4, 1.2, 0xeee1cb, 0xa96957)
        house(5.8, 5.8, 1.4, 1.2, 1.1, 0xe0c9a5, 0x8f5b48)
        flag(-5.8, 5.7, 0xc07b5b)
        tree(2.8, 5.9, .8)
        break
      case 'san':
        // 尚円：王統が変わることを、古い門と新しい案内板で表す。
        tower(-5.8, -5.8, 2.4, 0xc4b69a, 0x736a61)
        tower(5.8, -5.8, 2.4, 0xc6b29c, 0xa45e49)
        house(5.8, 5.8, 1.5, 1.3, 1.1, 0xebdac5, 0xa76b54)
        tree(-5.8, 6.1, .8, 0x6d9e75)
        r.add(box(2.2, .08, 5.6, 0xc7b49b, 0, .04, -3.5))
        break
      case 'sou':
        // 尚真：首里の城下をイメージした、整理された道と広場。
        tower(-5.8, -5.7, 2.8, 0xb5a99a, 0xb26049)
        house(5.8, -5.8, 1.7, 1.5, 1.1, 0xe7ddc8, 0xb7604d)
        house(-5.8, 5.7, 1.4, 1.2, 1.0, 0xe5d6bb, 0x996e57)
        ;[[-2, -5.6], [1.5, -5.7], [5.8, 5.8]]
          .forEach(([x, z]) => flag(x, z, 0xbd805a, 2.1))
        tree(5.7, 4.7, .7)
        break
      case 'ryu':
        // 尚寧から尚泰：別々の時代を表す2つの記録台。
        // 1609年と1879年の出来事を同時の出来事と見せない。
        r.add(box(2, .25, 1.4, 0xc8b18a, -4.8, 0, -5.9))
        r.add(box(2, .25, 1.4, 0xb7a0a0, 4.8, 0, -5.9))
        ;[[-4.8, -5.9, '1609'], [4.8, -5.9, '1879']].forEach(([x, z, label]) => {
          const tag = textSprite(label, '#443c44', 'rgba(255,255,255,.94)', 50)
          tag.position.set(x, 1.25, z); this.root.add(tag)
        })
        house(-5.8, 5.7, 1.5, 1.4, 1.1, 0xded6c6, 0x8b635a)
        tree(5.7, 5.8, .8, 0x61946d)
        break
      case 'okinawa': {
        water(0, 8.4, 17, 6, 0x34b8e0); water(-8.5, 0, 6, 17, 0x34b8e0)
        house(-1.2, -5.8, 2, 1.6, 1.2, 0xf0e6d0, 0xc8452b, true); house(2.8, -6.2, 1.8, 1.5, 1.2, 0xf0e6d0, 0xc8452b); house(6, -2.8, 1.8, 1.5, 1.1, 0xf0e6d0, 0xc8452b, true)
        // ごみ（うみの そば）
        ;[[-5.2, 1.6, 0xd04a4a], [-5.6, 0.2, 0x4a7ad0], [-4.8, -1.4, 0xd0b03a], [-5.7, 2.8, 0x8a8a8a]].forEach(([x, z, c], i) => { const t = box(.35, .3, .35, c, x, 0, z); t.rotation.y = i; t.userData.trash = true; r.add(t) })
        this.trash = r.children.filter(o => o.userData.trash)
        ;[[5, 4.6], [-3.4, 5.4]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.add(cyl(.1, .15, 2, 0x8a6a42)); for (let a = 0; a < 5; a++) { const lf = box(1.2, .06, .26, 0x4a9a4a, 0, 2, 0); lf.position.set(Math.cos(a * 1.26) * .5, 1.95, Math.sin(a * 1.26) * .5); lf.rotation.y = a * 1.26; lf.rotation.z = .35; g.add(lf) } r.add(g); this.obstacles.push({ x, z, r: .3 }) })
        r.add(box(1.4, .35, .5, 0x8a6a42, 3.2, 0, 2.6)) // ベンチ
        break
      }
    }
  }

  _smoke(x, y, z) {
    const puffs = []
    for (let i = 0; i < 3; i++) { const p = sph(.16, 0xffffff, x, y, z); p.material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .6 }); this.root.add(p); puffs.push(p) }
    this.anims.push(() => puffs.forEach((p, i) => { const k = ((this.t * .35 + i / 3) % 1); p.position.set(x + k * .5, y + k * 1.4, z); p.scale.setScalar(.6 + k * 1.2); p.material.opacity = .55 * (1 - k) }))
  }

  // ---------- ひろば（年表の間）----------
  loadHub(cfg) {
    this._clearRoot()
    const bg = new THREE.Color(0xe8ddf8)
    this.scene.background = bg; this.scene.fog = new THREE.Fog(bg, 24, 48); this.baseBg = bg.clone()
    this.ambient('hub')
    this._ground({ id: 'hub', no: 9, ground: 0xe4d8c0 }); this._clouds()
    const ring = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), new THREE.MeshLambertMaterial({ color: 0xf6efe0 })); ring.rotation.x = -Math.PI / 2; ring.position.set(0, .04, 3); this.root.add(ring)
    // とびら
    this.doorGroups = {}
    cfg.doors.forEach(d => { this.doorGroups[d.id] = this._door(d.pos, d.done ? '✅' : '🚪', d.id, d.color, d.label) })
    this.gate = this._door(cfg.gate.pos, cfg.gate.open ? '🌈' : '🔒', 'gate', cfg.gate.open ? 0xffd34e : 0x9a9aaa, 'いまの 沖縄《おきなわ》'.replace(/《[^》]*》/g, ''))
    this.gate.scale.setScalar(1.35)
    // 年表の台
    this.slotGems = []
    cfg.slots.forEach((s, i) => {
      const g = new THREE.Group(); g.position.set(s.pos.x, 0, s.pos.z); this.root.add(g)
      g.add(cyl(.62, .75, .5, 0xcfc2a4)); g.add(cyl(.5, .5, .08, 0xf8f0d8, 0, .5, 0))
      const num = textSprite(String(i + 1), '#6b4a8a'); num.scale.set(.9, .45, 1); num.position.set(0, 1.55, 0); g.add(num)
      this._interactable('slot' + i, 'slot', s.pos, 1.7, g, null)
      const gem = new THREE.Group(); gem.position.y = 1.1; gem.visible = false; g.add(gem); this.slotGems.push(gem)
      this.obstacles.push({ x: s.pos.x, z: s.pos.z, r: .55 })
    })
    const arrow = textSprite('むかし → いま', '#6b4a8a', 'rgba(255,255,255,.9)', 40); arrow.scale.set(3.4, 1.15, 1); arrow.position.set(0, .8, cfg.slots[0].pos.z + 1.6); this.root.add(arrow)
    this._player({ x: 0, z: 6.2 }); this._snapCam()
  }

  setGate(open) {
    const it = this.items.get('gate'); if (!it) return
    const panel = this.gate.userData.panel; panel.material.color.set(open ? 0xffd34e : 0x9a9aaa)
    this.setMarker('gate', open ? '🌈' : '🔒')
  }

  setSlotShard(i, shard) {
    const gem = this.slotGems[i]; if (!gem) return
    gem.clear()
    if (!shard) { gem.visible = false; return }
    gem.visible = true
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(.42, 0), new THREE.MeshLambertMaterial({ color: shard.color, emissive: shard.color, emissiveIntensity: .35 })); gem.add(m)
    const e = emojiSprite(shard.emoji, .8); e.position.y = .85; gem.add(e)
    gem.userData.spin = m
  }

  // ---------- 表示のしくみ ----------
  setMarker(id, emoji) {
    const it = this.items.get(id); if (!it) return
    if (it.marker) { this.root.remove(it.marker); it.marker = null }
    if (emoji) { it.marker = emojiSprite(emoji, .85); it.marker.position.set(it.pos.x, it.kind === 'npc' ? 2.8 : 2.2, it.pos.z); it.base = it.marker.position.y; this.root.add(it.marker) }
  }
  setDone(id, done) { const it = this.items.get(id); if (it) it.done = done }
  setHighlight(ids) { this.highlight = new Set(ids) }
  setBright(v) { this.bright = v }
  setPaused(p) { this.paused = p }

  setFire(on) { if (!this.fire) return; this.fire.on = on; this.fire.flame.visible = on; this.fire.light.intensity = on ? 1.4 : 0 }
  removeTrash() { if (this.trash) this.trash.forEach(t => { t.visible = false }) }

  growSeed(id, kind) {
    const it = this.items.get(id); if (!it) return
    const g = new THREE.Group(); g.position.set(it.pos.x + 1.4, 0, it.pos.z + .8)
    g.add(cyl(.05, .07, 1.0, 0x5a8a3a))
    const col = kind === 'うみ・もり' ? 0xff8ab0 : kind === 'ひと' ? 0xffd34e : 0x6ad0a0
    for (let a = 0; a < 6; a++) { const p = sph(.2, col, Math.cos(a * 1.047) * .3, 1.05, Math.sin(a * 1.047) * .3); g.add(p) }
    g.add(sph(.17, 0xfff2a0, 0, 1.05, 0))
    g.scale.setScalar(.01); this.root.add(g)
    let k = 0; this.anims.push(dt => { if (k < 1) { k = Math.min(1, k + dt * .8); g.scale.setScalar(.01 + (1 - Math.pow(1 - k, 3))) } g.rotation.y += dt * .5 })
    if (id === 'umi' && this.trash) this.removeTrash()
    const spark = emojiSprite('✨', 1.2); spark.position.set(g.position.x, 2, g.position.z); this.root.add(spark)
    let st = 0; this.anims.push(dt => { st += dt; spark.position.y = 2 + st * .5; spark.material.opacity = Math.max(0, 1 - st / 1.6) })
  }

  hop() { if (this.player) this.player.hop = 1 }

  worldToScreen(x, y, z) {
    const v = new THREE.Vector3(x, y, z).project(this.camera)
    const r = this.canvas.getBoundingClientRect()
    return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height }
  }

  playerPos() { return this.player ? { x: this.player.g.position.x, z: this.player.g.position.z } : { x: 0, z: 0 } }

  _snapCam() { this.yaw = this.yawTarget = 0; this._camUpdate(1) }

  _camUpdate(k) {
    const p = this.player ? this.player.g.position : new THREE.Vector3()
    const tx = Math.max(-3.2, Math.min(3.2, p.x)), tz = Math.max(-3.4, Math.min(3.8, p.z))
    this.camTarget.x += (tx - this.camTarget.x) * k; this.camTarget.z += (tz - this.camTarget.z) * k
    this.yaw += (this.yawTarget - this.yaw) * Math.min(1, k * 2)
    const widen = Math.max(1, .8 / this.aspect)
    const off = new THREE.Vector3(0, 14 * widen, 11.8 * widen).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw)
    this.camera.position.copy(this.camTarget).add(off)
    this.camera.lookAt(this.camTarget.x, 0, this.camTarget.z)
  }

  _loop() {
    this._raf = requestAnimationFrame(this._loop)
    const now = performance.now()
    if (now - this._lastDraw < this._drawInterval) return
    this._lastDraw = now
    const dt = Math.min(.05, this.clock.getDelta()); this.t += dt
    this.update(dt)
    this.renderer.render(this.scene, this.camera)
  }

  update(dt) {
    this.idleT += dt
    const P = this.player
    if (P) {
      let moving = false
      if (this.target && !this.paused) {
        const dx = this.target.x - P.g.position.x, dz = this.target.z - P.g.position.z, d = Math.hypot(dx, dz)
        // 近づいたら しらべる
        let reached = false
        if (this.pending) { const it = this.items.get(this.pending); if (it && Math.hypot(it.pos.x - P.g.position.x, it.pos.z - P.g.position.z) <= it.reach) reached = true }
        if (reached) { const id = this.pending; this.pending = null; this.target = null; this.targetMark.visible = false; this._face(this.items.get(id).pos.x, this.items.get(id).pos.z); this.cb.onInteract && this.cb.onInteract(id) }
        else if (d > .08) {
          const step = Math.min(3.6 * dt, d)
          // ものを よけながら すすむ
          let ux = dx / d, uz = dz / d
          for (const o of this.obstacles) {
            const ox = o.x - P.g.position.x, oz = o.z - P.g.position.z, od = Math.hypot(ox, oz), rr = o.r + .3 + .7
            if (od < rr && od < d + .5) {
              const front = (ux * ox + uz * oz) / (od || 1)
              if (front > 0.15) {
                const px = -uz, pz = ux
                const side = (px * ox + pz * oz) >= 0 ? 1 : -1 // 物が どちらがわに あるか
                const k = (1 - od / rr) * 1.8
                ux += -side * px * k; uz += -side * pz * k
              }
            }
          }
          const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul
          P.g.position.x += ux * step; P.g.position.z += uz * step
          P.wantRot = Math.atan2(ux, uz); moving = true
          for (const o of this.obstacles) { const ox = P.g.position.x - o.x, oz = P.g.position.z - o.z, od = Math.hypot(ox, oz), rr = o.r + .28; if (od < rr) { P.g.position.x = o.x + ox / (od || 1) * rr; P.g.position.z = o.z + oz / (od || 1) * rr } }
          P.g.position.x = Math.max(-BOUND, Math.min(BOUND, P.g.position.x)); P.g.position.z = Math.max(-BOUND, Math.min(BOUND + 1.4, P.g.position.z))
          if (Math.hypot(this.target.x - P.g.position.x, this.target.z - P.g.position.z) < .1) { this.target = null; this.targetMark.visible = false; if (this.pending) { const id = this.pending; this.pending = null; this.cb.onInteract && this.cb.onInteract(id) } }
        } else { this.target = null; this.targetMark.visible = false; if (this.pending) { const id = this.pending; this.pending = null; this.cb.onInteract && this.cb.onInteract(id) } }
      }
      this.moving = moving
      let dr = P.wantRot - P.g.rotation.y; while (dr > Math.PI) dr -= Math.PI * 2; while (dr < -Math.PI) dr += Math.PI * 2
      P.g.rotation.y += dr * Math.min(1, dt * 10)
      animateRig(P.rig, this.t, moving)
      if (P.hop > 0) { P.hop = Math.max(0, P.hop - dt * 2.2); P.g.position.y = Math.sin((1 - P.hop) * Math.PI) * .7 } else P.g.position.y = 0
    }
    // いろいろ 動かす
    for (const f of this.anims) f(dt)
    this.items.forEach(it => {
      const hl = this.highlight.has(it.id)
      const pulse = 1 + Math.sin(this.t * (hl ? 5 : 2.4)) * (hl ? .22 : .1)
      it.ring.visible = !it.done
      it.ring.scale.setScalar(pulse * (hl ? 1.25 : 1))
      it.ring.material.color.set(hl ? 0xff9a3c : 0xffe27a)
      it.ring.material.opacity = hl ? .95 : .55
      if (it.marker) it.marker.position.y = it.base + Math.sin(this.t * 3 + it.pos.x) * (hl ? .18 : .08)
      if (it.rig) animateRig(it.rig, this.t, false, it.pos.x)
    })
    if (this.slotGems) this.slotGems.forEach(g => { if (g.userData.spin) g.userData.spin.rotation.y += dt * 1.6 })
    // 明るさ
    if (this.bright) { this.hemi.intensity = .95 + this.bright * .35; this.scene.background.copy(this.baseBg).lerp(new THREE.Color(0xfff4c8), this.bright * .45) }
    if (this.targetMark && this.targetMark.visible) { this.targetMark.scale.setScalar(1 + Math.sin(this.t * 8) * .12) }
    this._camUpdate(Math.min(1, dt * 4))
  }
}

function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
function shade(hex, k) { const c = new THREE.Color(hex); c.multiplyScalar(k); return c.getHex() }
