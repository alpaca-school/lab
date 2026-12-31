import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { flowSea, clouds } from './motion.js'

// 3Dの舞台：夜の島・ファイヤーピストン・3つのあかり・ガンジュー
// うごく けしき
const TOP = 3.9, BOTTOM = 1.4   // ピストンが動く高さ
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })   // 失敗したら呼び出し側で2D版にする
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene()
  const night = new THREE.Color(0x16294a), dawn = new THREE.Color(0x33558c)
  scene.background = night.clone()
  const camera = new THREE.PerspectiveCamera(32, 1, 0.5, 120)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 20, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)

  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x41602f, 2.1))
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.3); sun.position.set(3, 8, 6); scene.add(sun)

  // 星・海・島
  const stars = []
  for (let i = 0; i < 90; i++) stars.push((Math.sin(i * 91.7) * 34), 5 + Math.abs(Math.sin(i * 37.3)) * 22, -34)
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(stars, 3))
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.22 })))
  add(new THREE.PlaneGeometry(160, 80), L(0x1f5f8b), [0, -.7, -30]).rotation.x = -Math.PI / 2
  add(Cyl(6.2, 7, .8, 36), L(0xd9bd84), [0, -.62, -1])
  add(Cyl(5.6, 5.9, .4, 36), L(0x3f8a5a), [0, -.2, -1])
  const leaves = []
  const sea = flowSea(scene, { y: -.66, z0: -30, z1: -8.5, color: 0x8fc4e8, opacity: .55, span: 44 })
  const sky = clouds(scene, { y: 9.5, z: -30, color: 0x6d86b8, opacity: .55, span: 50, size: 1.6 })
  const flies = Array.from({ length: 14 }, () => add(Sph(.055, 6), B(0xeaff8a, .9)))
  for (const [x, z, s] of [[-3.6, -3.4, 1], [3.7, -2.6, .85], [3.1, .6, .45]]) {   // 木
    add(Cyl(.1, .16, 1.2 * s, 8), L(0x7a5536), [x, .6 * s, z]); leaves.push(add(Sph(.65 * s), L(0x2f7048), [x, 1.5 * s, z]))
  }

  // 3つのあかり（かまど・ランタン・かがり火）
  const flame = (parent, pos, s) => {
    const g = new THREE.Group(); g.position.set(...pos); g.scale.setScalar(s); parent.add(g)
    add(new THREE.ConeGeometry(.34, .95, 12), B(0xff7a22), [0, .48, 0], g); add(Sph(.34), B(0xff7a22), [0, .08, 0], g)
    add(new THREE.ConeGeometry(.18, .55, 10), B(0xffd84a), [0, .28, .2], g); add(Sph(.18), B(0xffd84a), [0, .06, .2], g)
    g.visible = false; return g
  }
  const goal = (pos, make, flameY) => {
    const g = new THREE.Group(); g.position.set(...pos); scene.add(g); make(g)
    const f = flame(g, [0, flameY, .15], .85)
    const halo = add(Sph(.95), B(0xffc94d, .2), [0, flameY + .2, 0], g); halo.visible = false
    const light = new THREE.PointLight(0xffa040, 0, 9, 1); light.position.set(0, flameY + .5, .8); g.add(light)
    return { g, f, halo, light, at: new THREE.Vector3(pos[0], pos[1] + flameY, pos[2]) }
  }
  const goals = [
    goal([-2.55, 0, -2.2], g => {   // かまど
      add(Cyl(.45, .9, 1.6), L(0x6f8a63), [0, .8, 0], g)
      add(Cyl(.6, .7, .7, 10), L(0xc9a27a), [0, 1.95, 0], g); add(Sph(.22), B(0x2a1a10), [0, 1.9, .55], g)
    }, 2.3),
    goal([2.45, 0, -2.2], g => {    // ランタン
      add(Cyl(.08, .1, 3.2, 8), L(0x7a5536), [0, 1.6, 0], g)
      add(Cyl(.45, .45, .14), L(0xc9d2da), [0, 3.25, 0], g); add(Cyl(.3, .3, .8), B(0xbfe6ff, .3), [0, 3.72, 0], g)
      add(new THREE.ConeGeometry(.5, .35, 16), L(0xc9d2da), [0, 4.55, 0], g)
      for (const x of [-.34, .34]) add(Cyl(.03, .03, 1.1, 6), L(0xc9d2da), [x, 3.85, 0], g)
    }, 3.35),
    goal([-2.2, 0, -7.5], g => {    // 港のかがり火
      add(Cyl(1, 1.4, 2.2, 8), L(0x7d8590), [0, .5, 0], g)
      for (const r of [-.5, .5]) add(Cyl(.07, .07, 2, 6), L(0x8a6a4a), [0, 2.3, 0], g).rotation.z = r
      add(Cyl(.6, .3, .4, 10), L(0x4a3a30), [0, 3.3, 0], g)
    }, 3.45),
  ]

  // ファイヤーピストン
  add(Cyl(1.05, 1.2, .35, 28), L(0x8a5a36), [0, .18, 0])
  const glass = add(Cyl(.82, .82, 4.1, 32, true), new THREE.MeshPhongMaterial({ color: 0xdff1ff, transparent: true, opacity: .2, shininess: 90, side: THREE.DoubleSide, depthWrite: false }), [0, 2.4, 0]); glass.renderOrder = 3
  for (const y of [.38, 4.45]) add(new THREE.TorusGeometry(.84, .07, 10, 40), L(0xf4fbff), [0, y, 0]).rotation.x = Math.PI / 2
  add(Cyl(.07, .07, 4.1, 8), B(0xffffff, .45), [-.6, 2.4, .57]).renderOrder = 4
  const airMat = B(0x78c3f5, .3), air = add(Cyl(.77, .77, 1, 28), airMat, [0, 2, 0]); air.renderOrder = 1
  const tinder = add(Sph(.22), L(0x5b4a3a), [0, .48, 0]); tinder.scale.set(1.4, .5, 1)
  const piston = new THREE.Group(); scene.add(piston)
  add(Cyl(.77, .77, .36, 28), L(0xa86a3c), [0, .18, 0], piston)
  add(Cyl(.15, .15, 3.5, 12), L(0xd6ae77), [0, 2.05, 0], piston)
  add(Cyl(.85, .85, .5, 28), L(0xe8953f), [0, 3.9, 0], piston)
  add(new THREE.TorusGeometry(.62, .1, 10, 32), L(0xf4b267), [0, 4.16, 0], piston).rotation.x = Math.PI / 2

  // 空気のつぶ（顔つき）
  const dotMat = L(0x78c3f5), ink = B(0x1d2733)
  const dots = [[-.45, .1], [.15, .2], [.45, .3], [-.1, .42], [-.5, .53], [.35, .6], [-.2, .72], [.5, .82], [0, .9], [-.42, .95]].map(([x, fy], i) => {
    const g = new THREE.Group(); scene.add(g); add(Sph(.17), dotMat, null, g)
    for (const ex of [-.06, .06]) add(Sph(.028, 8), ink, [ex, .03, .162], g)
    const smile = add(new THREE.TorusGeometry(.055, .014, 6, 10, Math.PI), ink, [0, -.04, .165], g); smile.rotation.z = Math.PI
    const oh = add(Sph(.045, 8), ink, [0, -.065, .15], g)
    return { g, x, fy, z: (i % 3 - 1) * .3, smile, oh }
  })

  // ピストンの火・けむり・火の粉・とんでいく火
  const fire = flame(scene, [0, .5, 0], .85)
  const fireLight = new THREE.PointLight(0xffa030, 0, 12, 1); fireLight.position.set(0, 1.2, 1.6); scene.add(fireLight)
  const smoke = [0, 1, 2, 3].map(i => add(Sph(.24 - i * .03, 10), B(0xd5dce3, 0), [0, 0, 0]))
  const sparkMat = B(0xffd84a)
  const sparks = Array.from({ length: 26 }, (_, i) => { const m = add(Sph(.06, 6), sparkMat); m.visible = false; const a = i * 2.4; return { m, vx: Math.cos(a) * (1.2 + (i % 5) * .5), vy: 2 + (i % 7) * .6, vz: Math.sin(a) * 1.4 } })
  const fly = add(Sph(.26), B(0xffb02e)); fly.visible = false

  // ガンジュー（共有キャラ）
  const gan = buildGanjuu(); gan.g.position.set(2.05, 0, 1.4); gan.g.rotation.y = -.65; gan.g.scale.setScalar(.8); scene.add(gan.g)

  let w = 1, h = 1, dist = 24
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h)
    camera.aspect = w / h; camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(4.9 / t, 3.45 / (t * camera.aspect))
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize()
  const look = new THREE.Vector3(0, 3.75, 0)
  const v = new THREE.Vector3()
  const screen = (x, y, z) => { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h] }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const color = new THREE.Color(), cool = new THREE.Color(0x78c3f5), hot = new THREE.Color(0xff5a22)
  let id, since = 0, prevPhase = '', prevLit = 0
  // あかりから 立ちのぼる 火の粉
  const embers = goals.map(g => Array.from({ length: 6 }, () => add(Sph(.07, 6), B(0xffc04d, .9))))
  const loop = now => {
    const t = now / 1000, s = state.current
    const tt = still ? 0 : t
    sea(tt * 1.4, .2); sky(tt)
    leaves.forEach((m, i) => { m.position.x += Math.cos(tt * 1.7 + i * 2) * (still ? 0 : .0022) })
    flies.forEach((m, i) => { m.position.set(Math.sin(tt * .4 + i * 2.3) * 3.4, .8 + (i % 5) * .45 + Math.sin(tt * 1.3 + i) * .3, Math.cos(tt * .33 + i * 1.7) * 2.2 - .5); m.scale.setScalar(.6 + Math.abs(Math.sin(tt * 3 + i * 1.9))) })
    embers.forEach((list, i) => list.forEach((m, k) => {
      const q = (tt * .55 + k / list.length) % 1, at = goals[i].at
      m.visible = s.lit > i && !still
      m.position.set(at.x + Math.sin(q * 9 + k) * .3, at.y + .4 + q * 2.6, at.z + .3); m.scale.setScalar(1 - q)
    }))
    if (s.phase !== prevPhase) { prevPhase = s.phase; since = t }
    const age = t - since, burning = s.phase === 'fire', heat = s.heat / 100
    const py = TOP - s.p * (TOP - BOTTOM)
    piston.position.y = py
    color.copy(cool).lerp(hot, heat); dotMat.color.copy(color); airMat.color.copy(color); airMat.opacity = .18 + .42 * heat
    const airH = Math.max(.05, py - .38); air.scale.y = airH; air.position.y = .38 + airH / 2
    dots.forEach((d, i) => {
      const k = still ? 0 : (heat > .3 ? Math.sin(t * 60 + i * 2) * .06 * heat : Math.sin(t * 2 + i) * .04)
      d.g.position.set(d.x + k, .62 + d.fy * Math.max(.1, py - .9), d.z)
      d.oh.visible = heat > .5; d.smile.visible = heat <= .5
    })
    fire.visible = burning; fire.scale.set(.85, .85 * (1 + (still ? 0 : Math.sin(t * 40) * .1)), 1.15)
    fireLight.intensity = burning ? 7 : heat * 2
    sparks.forEach(p => {
      p.m.visible = burning && age < .9 && !still
      p.m.position.set(p.vx * age, .7 + p.vy * age - 3 * age * age, .6 + p.vz * age)
    })
    smoke.forEach((m, i) => {
      const a = age - i * .08
      m.material.opacity = s.phase === 'puff' && a > 0 ? Math.max(0, .8 - a) : 0
      m.position.set((i - 1.5) * .28, .7 + a * 2.2, .9)
    })
    // 火が つぎの あかりへ とんでいく
    const target = goals[s.lit]
    fly.visible = burning && s.lit === prevLit && !!target && age > .25
    if (fly.visible) {
      const k = Math.min(1, (age - .25) / .65)
      fly.position.lerpVectors(new THREE.Vector3(0, 1, 1), target.at, k); fly.position.y += Math.sin(k * Math.PI) * 2.2
    }
    if (!burning) prevLit = s.lit
    goals.forEach((g, i) => {
      const on = s.lit > i
      g.f.visible = on; g.halo.visible = on; g.light.intensity = on ? 4 : 0
      if (on && !still) g.f.scale.y = .85 * (1 + Math.sin(t * 14 + i * 2) * .1)
    })
    scene.background.copy(night).lerp(dawn, s.lit / 3)
    // ガンジュー：ねむる → 火で とびおきる
    animateRig(gan, still ? 0 : t, false)
    const asleep = !burning && s.phase !== 'puff'
    gan.eyes.forEach((e, i) => { e.scale.y = asleep || (s.phase === 'puff' && i === 0) ? .14 : 1 })
    gan.neck.rotation.x = asleep ? .5 + (still ? 0 : Math.sin(t * 1.6) * .05) : 0
    gan.g.position.y = burning && !still ? Math.abs(Math.sin(Math.min(age, .6) / .6 * Math.PI)) * .7 : 0
    // カメラ：ゆっくり ゆれる。火がつくと ぐっと寄る
    const zoom = burning && !still ? Math.sin(Math.min(1, age / .5) * Math.PI) * .06 : 0
    const sway = still ? 0 : Math.sin(t * .5) * .035
    const d = dist * (1 - zoom)
    camera.position.set(Math.sin(sway) * d, look.y + d * .2, Math.cos(sway) * d)
    camera.lookAt(look); camera.updateMatrixWorld()
    renderer.render(scene, camera)
    // 文字の目印を 3D に合わせる
    const say = host.querySelector('.say3d')
    if (say) { const [x, y] = screen(2.3, 2.75, 1.4); say.style.transform = `translate(${x}px,${y}px) translateX(-50%)` }
    const guide = host.querySelector('.guide3d')
    if (guide) { const [x, y] = screen(1.55, py + 4.3, 0); guide.style.left = x + 'px'; guide.style.top = y + 'px' }
    id = requestAnimationFrame(loop)
  }
  id = requestAnimationFrame(loop)

  return {
    travel: () => Math.max(90, screen(0, BOTTOM + 2, 0)[1] - screen(0, TOP + 2, 0)[1]),   // 指で引く長さ（画面の点）
    dispose: () => {
      cancelAnimationFrame(id); ro.disconnect()
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() })
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
