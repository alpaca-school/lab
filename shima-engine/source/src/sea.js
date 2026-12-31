// 海の 画面（②③④）：船が 奥の 島へ まっすぐ すすむ（うしろから 見る）
import * as THREE from 'three'
import { buildGanjuu, animateRig } from '../../../shared/characters/3d/chars3d.js'
import { wrap, clouds } from './motion.js'

const L = c => new THREE.MeshLambertMaterial({ color: c })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...(o != null ? { transparent: true, opacity: o, depthWrite: false } : {}) })

const LOOK = {
  night: { sky: 0x16294a, sea: 0x1f5f8b, line: 0x8fc4e8, sun: 0xfdf3c4, hemi: 0xcfe0ff, stars: true },
  evening: { sky: 0xf6a56b, sea: 0x2b6f93, line: 0xbfe6f2, sun: 0xffe29a, hemi: 0xffe4c4 },
  morning: { sky: 0x9ad3ee, sea: 0x2f86ad, line: 0xd4f0fa, sun: 0xfff6c8, hemi: 0xffffff, cloud: true },
}

// 甲板の 上の エンジンの うしろに 海を かく
export function renderBack(renderer, sea, scene, camera) {
  renderer.clear(); renderer.render(sea.scene, sea.camera)
  renderer.clearDepth(); renderer.render(scene, camera)
}

// ship: 'small'（②）/ 'wood'（③）/ 'big'（④）。reach は 成功が そろったとき 島に どれだけ 近づくか
export function createSea({ time = 'evening', ship = 'wood', reach = 1, deck: onDeck = false } = {}) {
  const look = LOOK[time]
  const scene = new THREE.Scene(); scene.background = new THREE.Color(look.sky)
  const camera = new THREE.PerspectiveCamera(36, 1.6, .5, 200)
  const add = (geo, mat, pos, parent = scene) => { const m = new THREE.Mesh(geo, mat); if (pos) m.position.set(...pos); parent.add(m); return m }
  const Cyl = (a, b, h, s = 16) => new THREE.CylinderGeometry(a, b, h, s)
  const Sph = (r, s = 14) => new THREE.SphereGeometry(r, s, s - 4)
  const Box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
  scene.add(new THREE.HemisphereLight(look.hemi, 0x35506a, 2.1))
  const sun = new THREE.DirectionalLight(0xffd9a0, 1.3); sun.position.set(-4, 7, 6); scene.add(sun)
  add(Sph(4, 24), B(look.sun), [-20, 7, -90])
  if (look.stars) {
    const st = []
    for (let i = 0; i < 90; i++) st.push(Math.sin(i * 91.7) * 60, 2 + Math.abs(Math.sin(i * 37.3)) * 22, -95)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(st, 3))
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .6 })))
  }
  const sky = look.cloud ? clouds(scene, { y: 8, z: -80, span: 70, size: 2.6 }) : null
  add(new THREE.PlaneGeometry(400, 240), L(look.sea), [0, 0, -100]).rotation.x = -Math.PI / 2

  // 港の 島：灯台と おばあの 家
  const port = new THREE.Group(); scene.add(port)
  add(Sph(5, 24), L(0x4a7a52), [0, -.6, -2], port).scale.set(1.3, .55, .8)
  add(Box(7, .5, 1.2), L(0x9a8a78), [0, .25, 2], port)
  add(Cyl(.35, .55, 3.4), L(0xf4f4f4), [-3, 2.2, 1.4], port); add(Cyl(.5, .5, .3), L(0xc8502e), [-3, 3.2, 1.4], port)
  add(Sph(.42), B(0xffe066), [-3, 4.1, 1.4], port); add(new THREE.ConeGeometry(.55, .6, 16), L(0xc8502e), [-3, 4.7, 1.4], port)
  add(Box(1.6, 1, 1), L(0xf0e2c8), [1.8, 2.3, 1.2], port); add(new THREE.ConeGeometry(1.4, .8, 4), L(0xc8502e), [1.8, 3.2, 1.2], port).rotation.y = Math.PI / 4
  const windowMat = B(0x5a4630); add(Box(.45, .45, .05), windowMat, [1.8, 2.3, 1.72], port)

  // 船（うしろ姿）：へさきは 奥
  const boat = new THREE.Group(); scene.add(boat)
  const big = ship === 'big', wide = big ? 3.3 : ship === 'small' ? 2 : 2.4, deck = big ? 1.1 : .76
  const hullC = ship === 'wood' ? 0x8a5a36 : 0xc8502e
  add(Box(wide, deck - .06, big ? 4 : 3.2), L(hullC), [0, (deck - .06) / 2, 0], boat)
  add(Box(wide + .15, .12, big ? 4.1 : 3.3), L(ship === 'small' ? 0xf0d9a8 : big ? 0x2f4f6a : 0xd9b07a), [0, deck, 0], boat)
  add(Box(wide + .05, .16, big ? 4.05 : 3.25), L(big ? 0xf4f4f4 : ship === 'small' ? 0xf4f4f4 : 0xc8502e), [0, deck * .46, 0], boat)
  const bow = add(new THREE.ConeGeometry(wide / 2, 1.6, 4), L(hullC), [0, deck / 2, big ? -2.8 : -2.4], boat); bow.rotation.set(-Math.PI / 2, Math.PI / 4, 0); bow.scale.z = deck / wide
  const stack = big ? [-.95, 2.1, .5] : [-.6, 1.5, -.3]
  if (big) {
    add(Box(1.7, 1, 1.2), L(0xf4f4f4), [-.55, 1.65, .5], boat)
    add(Box(1.4, .28, .05), B(0x2b4a66), [-.55, 1.8, 1.12], boat)
    add(Cyl(.3, .34, 1), L(0xe8953f), [-.95, 2.55, .2], boat)
    stack[1] = 3; stack[2] = .2
  } else {
    add(Cyl(.17, .22, 1.4), L(0x3f4a57), stack, boat); add(Cyl(.21, .21, .16), L(0xc8502e), [-.6, 2.15, -.3], boat)
  }
  const gan = buildGanjuu(); gan.g.position.set(big ? .9 : .45, deck + .04, .5); gan.g.rotation.y = Math.PI; gan.g.scale.setScalar(.6); boat.add(gan.g)
  const puffs = [0, 1, 2, 3].map(() => ({ m: add(Sph(.22, 10), B(0xf6f2ea, 0), null, boat), at: -1e9 }))

  // 流れる 波・白い あと・通りすぎる うき
  const lines = Array.from({ length: 50 }, (_, i) => add(Box(.09, .03, 1.2), B(0xbfe6f2, .55), [wrap(i * 4.3, 22) + (i % 2 ? .6 : -.6), .03, 0]))
  const foamMat = B(0xffffff, 0), foam = Array.from({ length: 60 }, () => add(Sph(.17, 8), foamMat))
  const buoys = [-3.6, 3.8, -4.4, 4.6].map((x, i) => { const g = new THREE.Group(); scene.add(g); add(Cyl(.25, .36, .6), L(0xe8452e), [0, .3, 0], g); add(Cyl(.18, .26, .3), L(0xf4f4f4), [0, .75, 0], g); add(new THREE.ConeGeometry(.18, .3, 10), L(0xe8452e), [0, 1.05, 0], g); return { g, x, z0: i * 9 } })

  // 甲板から 見るときは 自分の 船は かかず、灯台と 家を エンジンの 左右に はなす
  if (onDeck) { boat.visible = false; port.children.forEach(m => { if (m.position.x < -2) m.position.x -= 1.8; else if (m.position.x > 1) m.position.x += 2.2 }); port.children[0].scale.x = 2.1; port.children[1].scale.x = 1.9 }
  let shown = 0, lastHit = 0
  return {
    scene, camera,
    // p：すすんだ わりあい(0〜1)、hit：成功した 時刻、age：成功からの 秒
    update(now, { p, done, hit }, { off, go, age, still }) {
      const t = now / 1000
      shown += (p - shown) * .05
      port.position.z = -62 + shown * 52 * reach
      windowMat.color.set(done ? 0xfff08a : 0x5a4630)
      const kick = !still && age < .6 ? Math.sin(age / .6 * Math.PI) : 0
      boat.position.set(0, still ? 0 : Math.sin(t * 2.2) * .06, -kick * .9)
      boat.rotation.set(kick * .05, 0, still ? 0 : Math.sin(t * 1.7) * .025)
      animateRig(gan, still ? 0 : t, false); gan.g.position.y = deck + .04 + (age < .3 && !still ? .2 : 0)
      if (hit !== lastHit && age < .2) { lastHit = hit; puffs.next = ((puffs.next || 0) + 1) % puffs.length; puffs[puffs.next].at = now }
      sky?.(still ? 0 : t)
      puffs.forEach(f => { const q = (now - f.at) / 1000; f.m.material.opacity = q < 1.8 ? .9 * (1 - q / 1.8) : 0; f.m.position.set(stack[0], stack[1] + .85 + q * .8, stack[2] + q * 1.6); f.m.scale.setScalar(1 + q * 1.4) })
      lines.forEach((m, i) => { m.position.z = wrap(i * 3.1 + off * 1.6, 50) - 16; m.scale.z = .6 + go * 1.4 })
      foamMat.opacity = Math.min(.9, go + kick * .3)
      foam.forEach((m, i) => {
        const q = (off * .28 + i / foam.length) % 1, n = Math.sin(i * 12.9) * .5
        m.position.set((i % 2 ? 1 : -1) * ((wide * .3) + q * 2 + n * .35), .08, 1.2 + q * 6 + n * .5)
        const k = (1 - q * .6) * (.7 + Math.abs(n)) * (1 + kick * .6)
        m.scale.set(k, k * .35, k * 1.5)
      })
      buoys.forEach(b => { b.g.position.set(b.x, still ? 0 : Math.sin(t * 3 + b.z0) * .08, wrap(b.z0 + off * 1.6, 36) - 12) })
      if (onDeck) { camera.position.set(0, 6, 11); camera.lookAt(0, 1.8, -7) }
      else { camera.position.set(0, 5, 11); camera.lookAt(0, .5, -7) }
    },
  }
}
