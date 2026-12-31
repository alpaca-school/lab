import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { createSea, renderBack } from './sea.js'

// ④の舞台：上は 朝の 海と 大きな船、下は 船の 中の ディーゼルエンジン（弁2つ・ふんしゃの くち・クランク）
const CR = { y: 1.9, r: .75, l: 1.9 }
const HEAD = CR.y + CR.r + CR.l + .75
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene4(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene(); scene.background = null
  const camera = new THREE.PerspectiveCamera(32, 1, .5, 140)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 24, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(0xffffff, 0x55705a, 2))
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.3); sun.position.set(3, 8, 6); scene.add(sun)
  // 甲板（へさきは 奥）と 左右の てすり
  const DY = .3
  add(Box(5.8, .9, 5), L(0xc8502e), [0, DY - .6, -1.3]); add(Box(5.9, .14, 5.1), L(0xb9b2a4), [0, DY - .07, -1.3])
  add(Box(5.85, .16, 5.05), L(0xf4f4f4), [0, DY - .6, -1.3])
  const bow = add(new THREE.ConeGeometry(2.9, 3, 4), L(0xc8502e), [0, DY - .55, -5.3]); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.z = .2
  for (const x of [-2.75, 2.75]) { add(Box(.1, .1, 4.6), L(0x2f4f6a), [x, DY + .7, -1.4]); for (let i = 0; i < 4; i++) add(Box(.12, .7, .12), L(0x2f4f6a), [x, DY + .35, .7 - i * 1.4]) }

  const sea = createSea({ time: 'morning', ship: 'big', reach: .5, deck: true })
  renderer.autoClear = false
  let speed = 0, off = 0, before = 0, seen = 0, hit = -1e9

  // シリンダー・ヘッド・弁・ふんしゃの くち
  const glass = add(Cyl(.95, .95, HEAD - 3.0, 32, true), new THREE.MeshPhongMaterial({ color: 0xdff1ff, transparent: true, opacity: .22, shininess: 90, side: THREE.DoubleSide, depthWrite: false }), [0, (HEAD + 3.0) / 2, 0]); glass.renderOrder = 3
  add(new THREE.TorusGeometry(.97, .08, 10, 40), L(0x8a93a0), [0, 3.0, 0]).rotation.x = Math.PI / 2
  add(Box(2.5, .32, 1.6), L(0x59636f), [0, HEAD + .16, 0])
  const pipe = (x, c) => { add(Cyl(.26, .26, 1.3, 14), L(c), [x * 1.55, HEAD + .62, 0]).rotation.z = x * -1.1; add(Cyl(.2, .2, .3, 14), L(c), [x * .9, HEAD + .42, 0]) }
  pipe(-1, 0x4aa8e8); pipe(1, 0x7a7f87)
  const valve = x => { const g = new THREE.Group(); g.position.set(x, HEAD - .04, .2); scene.add(g); add(Cyl(.05, .05, .5, 8), L(0xd9dde2), [0, .25, 0], g); add(Cyl(.27, .2, .12, 16), L(0xd9dde2), null, g); return g }
  const vIn = valve(-.55), vEx = valve(.55)
  add(Cyl(.12, .06, .65, 10), L(0xe8953f), [0, HEAD + .25, .2])
  // 空気の つぶ
  const airMat = L(0x78c3f5), ink = B(0x1d2733)
  const dots = [[-.55, .12], [.2, .22], [.55, .38], [-.15, .45], [-.55, .6], [.35, .62], [-.25, .8], [.55, .82], [.05, .95], [-.5, .9]].map(([x, fy], i) => {
    const g = new THREE.Group(); scene.add(g); add(Sph(.15), airMat, null, g)
    for (const ex of [-.055, .055]) add(Sph(.025, 8), ink, [ex, .025, .142], g)
    return { g, x, fy, z: (i % 3 - 1) * .35 }
  })
  const gasMat = B(0x78c3f5, .2), gas = add(Cyl(.9, .9, 1, 28), gasMat); gas.renderOrder = 1
  const spray = Array.from({ length: 14 }, () => add(Sph(.055, 6), B(0xffe066)))
  const flame = new THREE.Group(); scene.add(flame); add(Sph(.6), B(0xff7a22, .9), null, flame); add(Sph(.34), B(0xffd84a), [0, 0, .45], flame)
  const fireLight = new THREE.PointLight(0xffa030, 0, 12, 1); fireLight.position.set(0, HEAD - .5, 1.6); scene.add(fireLight)

  // ピストン・クランク・車輪
  const piston = add(Cyl(.9, .9, .45), L(0xa86a3c))
  const rod = add(Box(.22, CR.l, .14), L(0xd6ae77), [0, 0, .2])
  const wheel = new THREE.Group(); wheel.position.set(0, CR.y, -.5); scene.add(wheel)
  add(new THREE.TorusGeometry(1.35, .18, 10, 48), L(0x3f4a57), null, wheel)
  for (let i = 0; i < 3; i++) add(Box(2.6, .14, .1), L(0x59636f), null, wheel).rotation.z = i * Math.PI / 3
  add(Box(.3, CR.r + .25, .18), L(0x8a93a0), [0, CR.r / 2, .42], wheel)
  add(Cyl(.14, .14, .7, 14), L(0x3f4a57), [0, CR.r, .65], wheel).rotation.x = Math.PI / 2
  const gan = buildGanjuu(); gan.g.position.set(2.25, .3, .5); gan.g.rotation.y = -.65; gan.g.scale.setScalar(.65); scene.add(gan.g)

  let w = 1, h = 1, dist = 24, mid = 4
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    sea.camera.aspect = w / h; sea.camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(4.7 / t, 2.95 / (t * camera.aspect))
    mid = 6.4 - dist * t * .34   // 上の 3分の1を 空と 島に あける
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const color = new THREE.Color(), cool = new THREE.Color(0x78c3f5), hot = new THREE.Color(0xff5a22), used = new THREE.Color(0x8a8f96)
  const v = new THREE.Vector3()
  const screenY = y => { v.set(0, y, 0).project(camera); return (1 - v.y) / 2 * h }

  return {
    travel: () => Math.max(90, screenY(CR.l) - screenY(CR.l + CR.r * 2)),
    // s.turn：クランクの角度（0 で上）。s.stroke：0 すう / 1 ぎゅー / 2 ドン / 3 はく
    draw(now) {
      const t = now / 1000, s = state.current, a = s.turn, stroke = s.stroke
      const px = CR.r * Math.sin(a), py = CR.y + CR.r * Math.cos(a), pin = py + Math.sqrt(CR.l ** 2 - px ** 2)
      wheel.rotation.z = -a; piston.position.set(0, pin, 0)
      rod.position.set(px / 2, (py + pin) / 2, .25); rod.rotation.z = Math.atan2(px, pin - py)
      const top = pin + .22, gh = Math.max(.12, HEAD - top)
      gas.scale.y = gh; gas.position.y = top + gh / 2
      const burn = s.burn, p = s.p
      const heat = burn ? 1 : stroke === 1 ? (1 - p) ** 1.6 : stroke === 2 ? (1 - p) ** 1.6 : 0
      color.copy(cool).lerp(hot, heat); if (stroke === 3 || (stroke === 2 && s.spent)) color.copy(used)
      airMat.color.copy(color); gasMat.color.copy(color); gasMat.opacity = .14 + .45 * heat
      // つぶ：すうときは 左の 管から 入り、はくときは 右の 管へ 出る
      const amount = stroke === 0 ? p : stroke === 3 ? p : 1
      dots.forEach((d, i) => {
        d.g.visible = !burn && i < Math.round(amount * dots.length)
        const k = still ? 0 : Math.sin(t * (heat > .3 ? 50 : 2) + i * 2) * (heat > .3 ? .05 * heat : .04)
        d.g.position.set(d.x + k, top + .08 + d.fy * Math.max(0, gh - .2), d.z)
      })
      vIn.position.y = HEAD - .04 - (stroke === 0 ? .26 : 0); vEx.position.y = HEAD - .04 - (stroke === 3 ? .26 : 0)
      const age = (now - s.sprayAt) / 1000
      spray.forEach((m, i) => { m.visible = age < .3; const q = Math.min(1, age / .3); m.position.set(Math.sin(i * 2.1) * q * .7, HEAD - .1 - q * (.2 + (i % 4) * .12), .3 + Math.cos(i * 1.7) * q * .3) })
      flame.visible = burn; flame.position.set(0, top + gh / 2, 0); flame.scale.set(1.3, Math.min(1.4, gh * .9), 1.2)
      fireLight.intensity = burn ? 8 : 0
      const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now
      if (s.count !== seen) { seen = s.count; hit = now }
      const since = (now - hit) / 1000, kick = !still && since < .7 ? Math.sin(since / .7 * Math.PI) : 0
      speed += ((s.count && !s.done ? 2 + s.count * .8 : s.done ? 3 : 0) - speed) * Math.min(1, dt * 1.6)
      off += dt * (speed + kick * 4) * (still ? .3 : 1)
      animateRig(gan, still ? 0 : t, false); gan.g.position.y = .3 + (burn && !still ? .25 : 0)
      const shake = burn && !still ? Math.sin(t * 90) * .04 : 0
      camera.position.set(shake, mid + dist * .17, dist); camera.lookAt(shake, mid, 0)
      sea.update(now, { p: s.count / s.need, done: s.done, hit }, { off, go: Math.min(1, speed / 3), age: since, still })
      renderBack(renderer, sea, scene, camera)
    },
    dispose: () => {
      ro.disconnect()
      ;[scene, sea.scene].forEach(x => x.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() }))
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
