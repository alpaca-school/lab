import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { createSea, renderBack } from './sea.js'

// ②の舞台：上は 海、下は 船の 中の ピストン → クランク → 車輪
export const CRANK = { y: 2.35, r: .8, l: 2.0 }
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene2(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene(); scene.background = null
  const camera = new THREE.PerspectiveCamera(32, 1, .5, 120)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 24, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x41602f, 2.1))
  const sun = new THREE.DirectionalLight(0xfff0d8, 1.3); sun.position.set(3, 8, 6); scene.add(sun)
  // 甲板（へさきは 奥）と 左右の てすり
  const DY = .8
  add(Box(5.8, .9, 5), L(0xc8502e), [0, DY - .6, -1.3]); add(Box(5.9, .14, 5.1), L(0xf0d9a8), [0, DY - .07, -1.3])
  add(Box(5.85, .16, 5.05), L(0xf4f4f4), [0, DY - .6, -1.3])
  const bow = add(new THREE.ConeGeometry(2.9, 3, 4), L(0xc8502e), [0, DY - .55, -5.3]); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.z = .2
  for (const x of [-2.75, 2.75]) { add(Box(.1, .1, 4.6), L(0x7a5536), [x, DY + .7, -1.4]); for (let i = 0; i < 4; i++) add(Box(.12, .7, .12), L(0x7a5536), [x, DY + .35, .7 - i * 1.4]) }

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

  const sea = createSea({ time: 'night', ship: 'small', reach: .55, deck: true })
  renderer.autoClear = false
  const gan = buildGanjuu(); gan.g.position.set(2.5, .8, .4); gan.g.rotation.y = -.6; gan.g.scale.setScalar(.6); scene.add(gan.g)
  let speed = 0, off = 0, before = 0

  const fire = new THREE.Group(); scene.add(fire)
  add(Sph(.5), B(0xff7a22, .85), null, fire); add(Sph(.28), B(0xffd84a), null, fire)
  const fireLight = new THREE.PointLight(0xffa030, 0, 12, 1); fireLight.position.set(0, 5.8, 1.5); scene.add(fireLight)
  const smoke = [0, 1, 2].map(i => add(Sph(.26 - i * .04, 10), B(0xd5dce3, 0)))

  let w = 1, h = 1, dist = 24, mid = 4
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    sea.camera.aspect = w / h; sea.camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(5.1 / t, 3.1 / (t * camera.aspect))
    mid = 7.2 - dist * t * .34   // 上の 3分の1を 空と 島に あける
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
      const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now
      const kick = !still && s.kind === 'good' && age < .6 ? Math.sin(age / .6 * Math.PI) : 0
      speed += ((s.count && !s.done ? 2.6 + s.count * .7 : 0) - speed) * Math.min(1, dt * 1.6)
      off += dt * (speed + kick * 5) * (still ? .3 : 1)
      animateRig(gan, still ? 0 : t, false); gan.g.position.y = .8 + (burn && !still ? .18 : 0)
      camera.position.set(0, mid + dist * .17, dist); camera.lookAt(0, mid, 0)
      sea.update(now, { p: s.boat, done: s.boat >= 1, hit: s.kind === 'good' ? s.at : 0 }, { off, go: Math.min(1, speed / 3), age: s.kind === 'good' ? age : 9, still })
      renderBack(renderer, sea, scene, camera)
    },
    dispose: () => {
      ro.disconnect()
      ;[scene, sea.scene].forEach(x => x.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() }))
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
