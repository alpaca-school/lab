import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'

// ③の舞台：夕方の海・木のふね・焼玉エンジン
export const CR = { y: 2.2, r: .6, l: 1.5 }
const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

export function createScene3(host, state) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
  const cv = renderer.domElement; cv.setAttribute('aria-hidden', 'true'); host.prepend(cv)
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf6a56b)
  const camera = new THREE.PerspectiveCamera(32, 1, .5, 140)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 24, open = false) => new THREE.CylinderGeometry(a, b, h, s, 1, open)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(0xffe4c4, 0x35506a, 2))
  const sun = new THREE.DirectionalLight(0xffd9a0, 1.5); sun.position.set(-4, 7, 6); scene.add(sun)
  add(Sph(2.2, 24), B(0xffe29a), [-9, 6, -45])
  add(new THREE.PlaneGeometry(180, 90), L(0x2b6f93), [0, -.6, -30]).rotation.x = -Math.PI / 2
  // とおくの島（ながれていく）と 港
  const isles = [0, 1, 2].map(i => { const g = new THREE.Group(); scene.add(g); add(Sph(1.6 + i * .4), L(0x3d6b52), [0, -.8, 0], g).scale.y = .6; return g })
  const port = new THREE.Group(); scene.add(port)
  add(Sph(3), L(0x4a7a52), [0, -1.2, 0], port).scale.y = .55
  add(Cyl(.2, .35, 1.8, 12), L(0xf4f4f4), [-.6, 1.2, 1], port); add(new THREE.ConeGeometry(.35, .4, 12), L(0xc8502e), [-.6, 2.3, 1], port); add(Sph(.22), B(0xffe066), [-.6, 1.9, 1.3], port)

  // 木のふね
  const boat = new THREE.Group(); scene.add(boat)
  add(Box(6.2, .95, 2.4), L(0x8a5a36), [0, .15, -.3], boat); add(Box(6.3, .14, 2.5), L(0xd9b07a), [0, .68, -.3], boat)
  add(Box(6.25, .16, 2.45), L(0xc8502e), [0, .15, -.3], boat)
  const bow = add(new THREE.ConeGeometry(1.2, 1.5, 4), L(0x8a5a36), [3.8, .2, -.3], boat); bow.rotation.z = -Math.PI / 2; bow.scale.z = 1.4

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
  const rings = [0, 1, 2, 3].map(() => { const m = add(new THREE.TorusGeometry(.24, .09, 8, 20), B(0xf2eee8, 0)); m.rotation.x = Math.PI / 2.4; return { m, at: -1e9 } })

  // バーナー（あたためる）と 燃料の きり
  const torch = new THREE.Group(); torch.position.set(1.75, 5.9, .2); scene.add(torch)
  add(Cyl(.22, .22, .7, 12), L(0xd9a441), [.35, -.3, 0], torch); add(Cyl(.09, .09, .6, 8), L(0xd9a441), [0, 0, 0], torch).rotation.z = Math.PI / 2
  const jet = add(new THREE.ConeGeometry(.22, .8, 12), B(0x6fc3ff), [-.7, 0, 0], torch); jet.rotation.z = Math.PI / 2
  const mist = Array.from({ length: 16 }, () => add(Sph(.11, 6), B(0xfffbe0)))
  const burst = add(Sph(.6), B(0xffe27a, 0), [0, 6, 0]); burst.renderOrder = 4
  const flame = add(Sph(.55), B(0xff8a2a, .9), [0, 4.5, 0])
  const gan = buildGanjuu(); gan.g.position.set(2.35, .75, .3); gan.g.rotation.y = -.6; gan.g.scale.setScalar(.62); scene.add(gan.g)

  // すすんでいる 感じ：流れる 波・へさきの しぶき・横の あわ・通りすぎる うき
  const streakMat = B(0xbfe6f2, .55), foamMat = B(0xffffff, 0), streakGeo = Box(1.3, .03, .09), foamGeo = Sph(.2, 10)
  const streaks = Array.from({ length: 46 }, (_, i) => add(streakGeo, streakMat, [0, -.57, -17 + (i * 7.3) % 25]))
  const foam = Array.from({ length: 64 }, () => add(foamGeo, foamMat))
  const spray = Array.from({ length: 10 }, () => add(Sph(.09, 6), foamMat))
  const buoys = [-4.5, -9, -6, -11].map((z, i) => { const g = new THREE.Group(); scene.add(g); add(Cyl(.3, .42, .7, 10), L(0xe8452e), [0, -.25, 0], g); add(Cyl(.2, .3, .35, 10), L(0xf4f4f4), [0, .27, 0], g); add(new THREE.ConeGeometry(.2, .35, 10), L(0xe8452e), [0, .62, 0], g); return { g, z, x0: i * 6.5 + 4 } })
  const wrap = (x, span) => ((x % span) + span) % span - span / 2
  let speed = 0, off = 0, before = 0

  let w = 1, h = 1, dist = 24
  const resize = () => {
    w = host.clientWidth || 1; h = host.clientHeight || 1
    renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix()
    const t = Math.tan(THREE.MathUtils.degToRad(16))
    dist = Math.max(4.1 / t, 3.55 / (t * camera.aspect))
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize()
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const dark = new THREE.Color(0x555b63), red = new THREE.Color(0xff4a1a)
  let lastPon = 0

  const top = new THREE.Vector3()
  return {
    // 焼玉の てっぺんが 画面の 上から 何%か（ふきだしを 置く 場所）
    ballTop: () => (1 - top.set(0, 6.7, 0).project(camera).y) * 50,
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
      if (s.ponAt !== lastPon && age < .2) { lastPon = s.ponAt; rings[s.count % rings.length].at = now }
      rings.forEach(r => { const q = (now - r.at) / 1000; r.m.material.opacity = q < 2 ? .9 * (1 - q / 2) : 0; r.m.position.set(-2.3 - q * .8, 4.3 + q * 1.5, -.8); r.m.scale.setScalar(1 + q) })
      // ふねが すすむと 島が うしろへ
      const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now
      speed += ((s.count && !s.done ? 2.6 + s.count * .7 : 0) - speed) * Math.min(1, dt * (s.done ? .7 : 1.6))
      off += dt * (speed + (age < .5 ? 5 : 0)) * (still ? .3 : 1)
      const go = Math.min(1, speed / 3)
      isles.forEach((g, i) => g.position.set(wrap(i * 13 + 6 - off * .35, 36), -.2, -20 - i * 4))
      buoys.forEach(b => b.g.position.set(wrap(b.x0 - off, 24), still ? 0 : Math.sin(t * 3 + b.x0) * .08, b.z))
      streaks.forEach((m, i) => { m.position.x = wrap(i * 5.7 - off * 1.3, 36); m.scale.x = .5 + go * 1.2 })
      foamMat.opacity = go * .85
      foam.forEach((m, i) => {
        const q = (off * .22 + i / foam.length) % 1
        const n = Math.sin(i * 12.9) * .5   // ばらつき
        m.position.set(3.7 - q * 8.5 + n * .5, -.5, 1 + n * .25 + q * (i % 2 ? 1.5 : .5))
        const k = (1 - q * .65) * (.7 + Math.abs(n))
        m.scale.set(k * 1.5, k * .4, k * .8)
      })
      spray.forEach((m, i) => {
        const q = (off * .6 + i / spray.length) % 1
        m.position.set(3.75 - q * 1.3 + (i % 3) * .12, -.4 + Math.sin(q * Math.PI) * (.4 + go * .8), .95 + (i % 2) * .25)
        m.visible = !still && go > .05
      })
      s.shown += (s.count / s.need - s.shown) * .05
      port.position.set(16 - s.shown * 11.5, 0, -14)
      const bob = still ? 0 : Math.sin(t * 2) * .04 + (age < .2 ? .05 : 0)
      boat.position.y = bob
      animateRig(gan, still ? 0 : t, false); gan.g.position.y = .75 + bob + (age < .3 && !still ? .18 : 0)
      // ポン！で ぐっと 前へ、波で ゆらゆら
      const kick = !still && age < .55 ? Math.sin(age / .55 * Math.PI) * .32 : 0
      camera.position.set(-kick, 3.45 + dist * .17, dist); camera.lookAt(-kick, 3.45, 0)
      if (!still) camera.rotateZ(Math.sin(t * 2.2) * .012 * go - kick * .03)
      renderer.render(scene, camera)
    },
    dispose: () => {
      ro.disconnect()
      scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose?.() })
      renderer.dispose(); renderer.forceContextLoss(); cv.remove()
    },
  }
}
