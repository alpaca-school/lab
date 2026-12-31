import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { flowSea, wake, clouds } from './motion.js'

// ②の舞台：ピストン → クランク → 車輪 → ふね
export const CRANK = { y: 2.35, r: .8, l: 2.0 }
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene2(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x16294a)
  const camera = new THREE.PerspectiveCamera(32, 1, .5, 120)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 24, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x41602f, 2.1))
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.3); sun.position.set(3, 8, 6); scene.add(sun)
  const stars = []
  for (let i = 0; i < 90; i++) stars.push(Math.sin(i * 91.7) * 30, 4 + Math.abs(Math.sin(i * 37.3)) * 20, -30)
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(stars, 3))
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: .2 })))
  add(new THREE.PlaneGeometry(160, 80), L(0x1f5f8b), [0, -.45, -30]).rotation.x = -Math.PI / 2
  add(Box(7.4, 1, 3), L(0xd9bd84), [0, .1, -1])     // エンジンをのせる さんばし
  add(Box(7.4, .2, 3), L(0x3f8a5a), [0, .7, -1])

  // シリンダー
  const glass = add(Cyl(.82, .82, 3.3, 32, true), new THREE.MeshPhongMaterial({ color: 0xdff1ff, transparent: true, opacity: .2, shininess: 90, side: THREE.DoubleSide, depthWrite: false }), [0, 4.8, 0]); glass.renderOrder = 3
  add(new THREE.TorusGeometry(.84, .07, 10, 40), L(0xf4fbff), [0, 3.15, 0]).rotation.x = Math.PI / 2
  add(Cyl(.98, .98, .35), L(0x8a93a0), [0, 6.6, 0])
  add(Cyl(.14, .14, .45, 10), L(0xf4f4f4), [0, 6.95, 0])   // 点火する ところ
  const gasMat = B(0x78c3f5, .3), gas = add(Cyl(.77, .77, 1, 28), gasMat, [0, 6, 0]); gas.renderOrder = 1
  // ピストン・ぼう・クランク・車輪
  const piston = add(Cyl(.77, .77, .45), L(0xa86a3c))
  const rod = add(Box(.2, CRANK.l, .14), L(0xd6ae77), [0, 0, .2])
  const wheel = new THREE.Group(); wheel.position.set(0, CRANK.y, -.5); scene.add(wheel)
  add(new THREE.TorusGeometry(1.45, .16, 10, 48), L(0xe8953f), null, wheel)
  for (let i = 0; i < 3; i++) add(Box(2.8, .14, .1), L(0xc9772c), null, wheel).rotation.z = i * Math.PI / 3
  add(Box(.3, CRANK.r + .25, .18), L(0x8a93a0), [0, CRANK.r / 2, .42], wheel)
  add(Cyl(.14, .14, .8, 14), L(0x555d68), [0, CRANK.r, .7], wheel).rotation.x = Math.PI / 2
  add(Cyl(.24, .24, .5, 16), L(0x555d68), [0, 0, .35], wheel).rotation.x = Math.PI / 2
  for (const x of [-1.75, 1.75]) add(Box(.25, 2.0, .25), L(0x7a5536), [x, 1.7, -.7])
  add(Box(3.7, .18, .2), L(0x7a5536), [0, CRANK.y, -.75])

  // ふね（共有キャラの ガンジューが のる）と ゴールの灯台
  const boat = new THREE.Group(); scene.add(boat)
  const hull = add(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), L(0xc8502e), [0, .42, 0], boat); hull.scale.set(1, .55, .5)
  add(Cyl(1, 1, .08, 28), L(0xf0d9a8), [0, .43, 0], boat).scale.set(1, 1, .5)
  const prop = new THREE.Group(); prop.position.set(-1.05, .2, 0); boat.add(prop)
  for (let i = 0; i < 3; i++) add(Box(.06, .5, .14), L(0xf4f4f4), null, prop).rotation.x = i * Math.PI / 3 * 2
  const gan = buildGanjuu(); gan.g.position.set(.1, .4, 0); gan.g.rotation.y = .9; gan.g.scale.setScalar(.45); boat.add(gan.g)
  add(Cyl(.18, .3, 1.3, 12), L(0xf4f4f4), [3.15, .5, 1.4]); add(new THREE.ConeGeometry(.3, .35, 12), L(0xc8502e), [3.15, 1.6, 1.4])
  const lamp = add(Sph(.2), B(0x6d6a55), [3.15, 1.28, 1.4])
  const sea = flowSea(scene, { y: -.42, z0: -22, z1: 7, color: 0x8fc4e8 }), trail = wake(scene)
  const sky = clouds(scene, { y: 9, z: -26, color: 0x6d86b8, opacity: .55, span: 44, size: 1.4 })
  let speed = 0, off = 0, before = 0

  const fire = new THREE.Group(); scene.add(fire)
  add(Sph(.5), B(0xff7a22, .85), null, fire); add(Sph(.28), B(0xffd84a), null, fire)
  const fireLight = new THREE.PointLight(0xffa030, 0, 12, 1); fireLight.position.set(0, 5.8, 1.5); scene.add(fireLight)
  const smoke = [0, 1, 2].map(i => add(Sph(.26 - i * .04, 10), B(0xd5dce3, 0)))

  let w = 1, h = 1, dist = 24
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(4.55 / t, 3.7 / (t * camera.aspect))
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize()
  const color = new THREE.Color(), cool = new THREE.Color(0x78c3f5), hot = new THREE.Color(0xff5a22)
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches

  return {
    // 1コマ描く。s は Engine.jsx が持つ いまの状態
    draw(now) {
      const t = now / 1000, s = state.current, a = s.angle
      const age = (now - s.at) / 1000, burn = s.kind === 'good' && age < .55, miss = s.kind && s.kind !== 'good' && age < .8
      const px = CRANK.r * Math.sin(a), py = CRANK.y + CRANK.r * Math.cos(a)
      const pin = py + Math.sqrt(CRANK.l ** 2 - px ** 2)
      wheel.rotation.z = -a
      piston.position.set(0, pin, 0)
      rod.position.set(px / 2, (py + pin) / 2, .25); rod.rotation.z = Math.atan2(px, pin - py)
      const top = 6.42, gh = Math.max(.06, top - pin - .22); gas.scale.y = gh; gas.position.y = top - gh / 2
      const heat = burn ? 1 : Math.max(0, (Math.cos(a) + 1) / 2) * .35
      color.copy(cool).lerp(hot, heat); gasMat.color.copy(color); gasMat.opacity = .18 + .5 * heat
      fire.visible = burn; fire.position.set(0, top - gh / 2, 0); fire.scale.set(1.2, Math.min(1.4, gh * 1.1), 1.2)
      fireLight.intensity = burn ? 8 * (1 - age) : 0
      smoke.forEach((m, i) => { m.material.opacity = miss ? Math.max(0, .8 - age - i * .1) : 0; m.position.set(1.1 + i * .25, 6.3 + age * 1.6 + i * .2, .4) })
      // ふね
      s.shown += (s.boat - s.shown) * .06
      const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now
      const kick = !still && s.kind === 'good' && age < .6 ? Math.sin(age / .6 * Math.PI) : 0
      speed += ((s.count && !s.done ? 1.6 + s.count * .5 : 0) - speed) * Math.min(1, dt * 1.6)
      off += dt * (speed + kick * 4) * (still ? .3 : 1)
      const go = Math.min(1, speed / 2.5)
      sea(off * 1.2 + (still ? 0 : t * .4), go); sky(still ? 0 : t + off * .3)
      const x = -2.2 + s.shown * 4.3 + kick * .35
      boat.position.set(x, -.28 + (still ? 0 : Math.sin(t * 2.4) * .05), 1.9)
      boat.rotation.z = (burn && !still ? Math.sin(age * 12) * .05 : 0) + kick * .09
      prop.rotation.x = s.spin
      trail(off, go, { back: x - 1.1, front: x + 1.15, y: -.38, z: 1.9 })
      animateRig(gan, still ? 0 : t, false)
      lamp.material.color.set(s.boat >= 1 ? 0xffe066 : 0x6d6a55)
      camera.position.set(0, 3.1 + dist * .17, dist); camera.lookAt(0, 3.1, 0)
      renderer.render(scene, camera)
    },
    dispose: () => {
      ro.disconnect()
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() })
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
