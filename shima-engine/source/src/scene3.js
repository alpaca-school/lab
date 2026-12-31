import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { createSea, renderBack } from './sea.js'

// ③の舞台：船の 甲板の 焼玉エンジン。うしろに 海と 島が 見える（奥へ すすむ）
export const CR = { y: 2.2, r: .6, l: 1.5 }
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene3(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene(); scene.background = null
  const camera = new THREE.PerspectiveCamera(32, 1, .5, 140)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 24, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(0xffe4c4, 0x35506a, 2))
  const sun = new THREE.DirectionalLight(0xffd9a0, 1.5); sun.position.set(-4, 7, 6); scene.add(sun)
  // 甲板（へさきは 奥）と 左右の てすり
  const boat = new THREE.Group(); scene.add(boat)
  add(Box(5.8, .9, 5), L(0x8a5a36), [0, .15, -1.3], boat); add(Box(5.9, .14, 5.1), L(0xd9b07a), [0, .68, -1.3], boat)
  add(Box(5.85, .16, 5.05), L(0xc8502e), [0, .15, -1.3], boat)
  for (let i = -2; i <= 2; i++) add(Box(.05, .02, 5), L(0xb8905e), [i * 1.1, .76, -1.3], boat)
  const bow = add(new THREE.ConeGeometry(2.9, 3, 4), L(0x8a5a36), [0, .2, -5.3], boat); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.z = .2
  for (const x of [-2.75, 2.75]) { add(Box(.1, .1, 4.6), L(0x6b4428), [x, 1.45, -1.4], boat); for (let i = 0; i < 4; i++) add(Box(.12, .7, .12), L(0x6b4428), [x, 1.1, .7 - i * 1.4], boat) }

  // 焼玉エンジン：シリンダー・焼玉・はずみ車・えんとつ
  const glass = add(Cyl(.66, .66, 2.2, 28, true), new THREE.MeshPhongMaterial({ color: 0xdff1ff, transparent: true, opacity: .22, shininess: 90, side: THREE.DoubleSide, depthWrite: false }), [0, 3.85, 0]); glass.renderOrder = 3
  add(Cyl(.95, 1.1, .9), L(0x59636f), [0, 1.2, 0]); add(new THREE.TorusGeometry(.68, .07, 10, 36), L(0x8a93a0), [0, 2.75, 0]).rotation.x = Math.PI / 2
  add(Cyl(.74, .74, .24), L(0x59636f), [0, 5.05, 0]); add(Cyl(.2, .2, .4, 12), L(0x59636f), [0, 5.35, 0])
  // 中の きりが 見えるように、焼玉は すきとおらせる
  const ballMat = new THREE.MeshLambertMaterial({ color: 0x555b63, emissive: 0x000000, transparent: true, opacity: .5, depthWrite: false })
  add(Sph(.62, 24), ballMat, [0, 6, 0]).renderOrder = 2
  // 燃料の くだ（左から 焼玉の 中へ）
  add(Cyl(.11, .11, .8, 10), L(0xd9a441), [-1.05, 6, 0]).rotation.z = Math.PI / 2
  add(new THREE.ConeGeometry(.17, .3, 10), L(0xf0c25a), [-.62, 6, 0]).rotation.z = -Math.PI / 2
  const glow = add(Sph(.95), B(0xff5a22, 0), [0, 6, 0])
  const piston = add(Cyl(.62, .62, .36), L(0xa86a3c))
  const rod = add(Box(.16, CR.l, .12), L(0xd6ae77), [0, 0, .15])
  const wheel = new THREE.Group(); wheel.position.set(0, CR.y, -.35); scene.add(wheel)
  add(new THREE.TorusGeometry(1.5, .18, 10, 48), L(0x3f4a57), null, wheel)
  for (let i = 0; i < 3; i++) add(Box(2.9, .15, .1), L(0x59636f), null, wheel).rotation.z = i * Math.PI / 3
  add(Box(.24, CR.r + .2, .14), L(0x8a93a0), [0, CR.r / 2, .35], wheel)
  add(Cyl(.12, .12, .5, 12), L(0x3f4a57), [0, CR.r, .5], wheel).rotation.x = Math.PI / 2
  add(Cyl(.32, .32, .1, 16), L(0xe8953f), [1.5, 0, .15], wheel).rotation.x = Math.PI / 2   // 回っているのが わかる しるし
  add(Cyl(.2, .26, 3.4, 14), L(0x3f4a57), [-2.3, 2.4, -.8]); add(new THREE.TorusGeometry(.22, .06, 8, 20), L(0xc8502e), [-2.3, 4.1, -.8]).rotation.x = Math.PI / 2

  // バーナー（あたためる）と 燃料の きり
  const torch = new THREE.Group(); torch.position.set(1.75, 5.9, .2); scene.add(torch)
  add(Cyl(.22, .22, .7, 12), L(0xd9a441), [.35, -.3, 0], torch); add(Cyl(.09, .09, .6, 8), L(0xd9a441), [0, 0, 0], torch).rotation.z = Math.PI / 2
  const jet = add(new THREE.ConeGeometry(.22, .8, 12), B(0x6fc3ff), [-.7, 0, 0], torch); jet.rotation.z = Math.PI / 2
  const mist = Array.from({ length: 16 }, () => add(Sph(.11, 6), B(0xfffbe0)))
  const burst = add(Sph(.6), B(0xffe27a, 0), [0, 6, 0]); burst.renderOrder = 4
  const flame = add(Sph(.55), B(0xff8a2a, .9), [0, 4.5, 0])
  const gan = buildGanjuu(); gan.g.position.set(2.35, .75, .3); gan.g.rotation.y = -.6; gan.g.scale.setScalar(.62); scene.add(gan.g)

  const sea = createSea({ time: 'evening', ship: 'wood', reach: .55, deck: true })
  renderer.autoClear = false
  const puffs = [0, 1, 2, 3].map(() => ({ m: add(Sph(.24, 10), B(0xf6f2ea, 0)), at: -1e9 }))
  let lastHit = 0
  let speed = 0, off = 0, before = 0

  let w = 1, h = 1, dist = 24, mid = 4
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    sea.camera.aspect = w / h; sea.camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(4.7 / t, 2.85 / (t * camera.aspect))
    mid = 6.9 - dist * t * .34   // 上の 3分の1を 空と 島に あける
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const dark = new THREE.Color(0x555b63), red = new THREE.Color(0xff4a1a)

  return {
    draw(now) {
      const t = now / 1000, s = state.current, a = s.angle
      const px = CR.r * Math.sin(a), py = CR.y + CR.r * Math.cos(a), pin = py + Math.sqrt(CR.l ** 2 - px ** 2)
      wheel.rotation.z = -a; piston.position.set(0, pin, 0)
      rod.position.set(px / 2, (py + pin) / 2, .2); rod.rotation.z = Math.atan2(px, pin - py)
      const k = s.heat / 100
      ballMat.color.copy(dark).lerp(red, k); ballMat.emissive.copy(red).multiplyScalar(k * k * .6)
      glow.material.opacity = k > .6 ? (k - .6) * .8 : 0
      torch.visible = s.phase === 'heat'
      jet.visible = s.hold; jet.scale.set(1, 1 + (still ? 0 : Math.sin(t * 40) * .15), 1)
      // 燃料の きり：くだから 出て、焼玉の 中に ひろがる
      mist.forEach((m, i) => {
        m.visible = s.fuel
        const q = (t * 1.6 + i * .19) % 1
        if (i < 6) m.position.set(-.62 + q * .6, 6 + Math.sin(i * 2.4) * .16 * q, .5)
        else m.position.set(Math.cos(i * 2.4 + t * 3) * .42, 6 + Math.sin(i * 1.7 + t * 4) * .36, Math.sin(i * 2.4 + t * 3) * .3)
      })
      const age = (now - s.ponAt) / 1000
      // まず 焼玉で 光って、つぎに シリンダーの 中へ ひろがる
      burst.visible = age < .5; burst.material.opacity = Math.max(0, .95 - age * 1.9); burst.scale.setScalar(.8 + age * 2)
      flame.visible = age > .08 && age < .45; flame.scale.setScalar(Math.max(.1, 1.1 - age))
      // ふねが すすむと 島が うしろへ
      const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now
      speed += ((s.count && !s.done ? 2.6 + s.count * .7 : 0) - speed) * Math.min(1, dt * (s.done ? .7 : 1.6))
      off += dt * (speed + (age < .5 ? 5 : 0)) * (still ? .3 : 1)
      const go = Math.min(1, speed / 3)
      const bob = still ? 0 : Math.sin(t * 2) * .04 + (age < .2 ? .05 : 0)
      boat.position.y = bob
      animateRig(gan, still ? 0 : t, false); gan.g.position.y = .75 + bob + (age < .3 && !still ? .18 : 0)
      camera.position.set(0, mid + dist * .17, dist); camera.lookAt(0, mid, 0)
      sea.update(now, { p: s.count / s.need, done: s.done, hit: s.ponAt }, { off, go, age, still })
      // ポン！で えんとつから けむり
      if (s.ponAt !== lastHit && age < .2) { lastHit = s.ponAt; puffs[s.count % puffs.length].at = now }
      puffs.forEach(f => { const q = (now - f.at) / 1000; f.m.material.opacity = q < 1.6 ? .85 * (1 - q / 1.6) : 0; f.m.position.set(-2.3 - q * .5, 4.4 + q * 1.4, -.8); f.m.scale.setScalar(1 + q * 1.2) })
      renderBack(renderer, sea, scene, camera)
    },
    dispose: () => {
      ro.disconnect()
      ;[scene, sea.scene].forEach(x => x.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() }))
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
