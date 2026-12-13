// 3Dの場面：印判屋の店先・つくえ・辞令書（3まいの紙）・図鑑カード
// 3Dは「見て楽しむ」場面だけ。指でさわる操作はすべて2D（game.js）
import * as THREE from './vendor/three.module.min.js'
import { buildAlpaca, buildHuman, animateRig, SARABANJI } from './chars.js'

const FONT = '"Zen Maru Gothic","Hiragino Maru Gothic ProN","Yu Gothic",sans-serif'
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function textTex(draw, w = 512, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}

const CAM = {
  title: { pos: [0, 3.3, 9.2], look: [0, 1.7, -0.6] },
  room: { pos: [0, 2.7, 5.4], look: [0, 1.25, 0] },
  desk: { pos: [0, 3.4, 1.15], look: [0, .9, -.05] },
  papers: { pos: [1.6, 2.6, 2.4], look: [0, .95, 0] }
}

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xbfe6ea)
  scene.fog = new THREE.Fog(0xbfe6ea, 14, 30)
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 60)
  scene.add(camera)

  scene.add(new THREE.HemisphereLight(0xfff7e8, 0xa58a6a, 1.15))
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.4); sun.position.set(4, 8, 6); scene.add(sun)

  const M = c => new THREE.MeshLambertMaterial({ color: c })
  const box = (w, h, d, c, x, y, z, parent = scene) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); parent.add(m); return m }

  // 地面と石だたみ
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M(0xe8d9b8)); ground.rotation.x = -Math.PI / 2; scene.add(ground)
  for (let i = 0; i < 6; i++) box(1.1, .04, .7, 0xcfc2a6, (i % 2 ? .35 : -.35), .02, 1.6 + i * .8)

  // お店（木の壁・赤がわら・看板）
  const shop = new THREE.Group(); shop.position.z = -2.2; scene.add(shop)
  box(7, 3.2, 3, 0x9a6b47, 0, 1.6, -.4, shop)
  box(5.2, 2.3, .1, 0x5d3c27, 0, 1.25, 1.12, shop) // 店の入り口（暗い奥）
  box(.25, 2.6, .25, 0x6e4a31, -2.7, 1.3, 1.2, shop); box(.25, 2.6, .25, 0x6e4a31, 2.7, 1.3, 1.2, shop)
  const roofShape = new THREE.Shape(); roofShape.moveTo(-4.1, 0); roofShape.lineTo(0, 1.5); roofShape.lineTo(4.1, 0); roofShape.lineTo(-4.1, 0)
  const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(roofShape, { depth: 3.8, bevelEnabled: false }), M(0xc8473c))
  roof.position.set(0, 3.15, -2.3); shop.add(roof)
  for (let i = -3; i <= 3; i++) box(.08, .06, 3.85, 0xf2ece0, i * 1.15, 3.2, -.4, shop) // しっくいの線
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .7), new THREE.MeshBasicMaterial({
    map: textTex((x, w, h) => {
      x.fillStyle = '#f8f1e2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#5d3c27'; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12)
      x.fillStyle = '#2e3a6b'; x.textAlign = 'center'; x.textBaseline = 'middle'
      let fs = 150; x.font = `900 ${fs}px ${FONT}`
      const maxW = w * 0.82, mw = x.measureText('印判屋').width
      if (mw > maxW) { fs = Math.floor(fs * maxW / mw); x.font = `900 ${fs}px ${FONT}` }
      x.fillText('印判屋', w / 2, h / 2 + 4)
    }, 1024, 276)
  }))
  sign.position.set(0, 2.75, 1.22); shop.add(sign)
  // のれん
  ;[-1.6, -.53, .53, 1.6].forEach(x => box(.98, .7, .02, 0x2e3a6b, x, 2.05, 1.24, shop))

  // つくえ
  const desk = new THREE.Group(); scene.add(desk)
  box(2.6, .12, 1.3, 0xb07a4f, 0, .86, 0, desk)
  ;[[-1.15, -.5], [1.15, -.5], [-1.15, .5], [1.15, .5]].forEach(([x, z]) => box(.1, .8, .1, 0x7d5536, x, .4, z, desk))
  // すずり・はんこ
  box(.3, .05, .4, 0x2a2a2a, -.95, .945, .3, desk)
  const hanko = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .3, 12), M(0xe7d3a8)); hanko.position.set(.95, 1.07, .32); desk.add(hanko)
  const inkpad = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .05, 16), M(0xb8322a)); inkpad.position.set(.95, .945, .05); desk.add(inkpad)

  // 3まいの紙（4章でつながる）
  const paperMat = M(0xfffdf6)
  const papers = [-1, 0, 1].map(i => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(.58, .012, .82), paperMat)
    p.position.set(i * .75, .93, i * .08); p.rotation.y = i * .25; desk.add(p); return p
  })
  // はじめの文字（右はしの紙）
  const head = new THREE.Mesh(new THREE.PlaneGeometry(.18, .7), new THREE.MeshBasicMaterial({
    transparent: true,
    map: textTex((x, w, h) => {
      x.fillStyle = '#1f2333'; x.font = `700 64px ${FONT}`; x.textAlign = 'center'
      ;'しよりの御ミ事'.split('').forEach((ch, i) => x.fillText(ch, w / 2, 70 + i * 70))
    }, 128, 520)
  }))
  head.rotation.x = -Math.PI / 2; head.position.set(.18, .008, 0); papers[2].add(head)

  // キャラクター
  const sara = buildAlpaca(SARABANJI)
  sara.g.position.set(-2.05, 0, .55); sara.g.rotation.y = .75; sara.g.scale.multiplyScalar(.95); scene.add(sara.g)
  const shizu = buildHuman({ robe: 0x6b4c8a, belt: 0x2e3a6b, hair: 0xc9c9c9, bun: true, skin: 0xf1cfb0, scale: 1.05 })
  shizu.g.position.set(1.9, 0, .05); shizu.g.rotation.y = -.6; scene.add(shizu.g)
  // シズおばぁのめがね
  ;[-.12, .12].forEach(x => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(.075, .012, 6, 18), new THREE.MeshBasicMaterial({ color: 0x3b3b3b }))
    r.position.set(x, .05, .335); shizu.head.add(r)
  })

  // 図鑑カード（カメラの前にあらわれて回る）
  const card = new THREE.Group(); card.visible = false; camera.add(card)
  const cardFront = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.4), new THREE.MeshBasicMaterial({ color: 0xffffff }))
  const cardBack = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.4), new THREE.MeshBasicMaterial({ color: 0xffffff }))
  cardBack.rotation.y = Math.PI; card.add(cardFront, cardBack)
  const sparkles = new THREE.Group(); card.add(sparkles)
  for (let i = 0; i < 14; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(.035), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xe9b949 : 0xffffff }))
    const a = i / 14 * Math.PI * 2; s.position.set(Math.cos(a) * .85, Math.sin(a) * 1.05, .05); sparkles.add(s)
  }

  // 状態
  let visible = true, last = performance.now(), t = 0, rafId = 0
  const tweens = []
  const camPos = new THREE.Vector3(...CAM.title.pos), camLook = new THREE.Vector3(...CAM.title.look)
  camera.position.copy(camPos); camera.lookAt(camLook)

  function tween(dur, fn) {
    return new Promise(res => {
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) dur = Math.min(dur, 120)
      tweens.push({ start: performance.now(), dur, fn, res })
    })
  }

  function resize() {
    const r = canvas.getBoundingClientRect()
    const w = Math.max(1, r.width), h = Math.max(1, r.height)
    renderer.setSize(w, h, false); camera.aspect = w / h
    // 縦長のスマホでも お店とキャラが はいるように画角を広げる
    applyFov(true)
  }
  // 画面が縦長・細いほど 横が せまくなり、左右のキャラ（アルパカ・シズおばぁ）が はみ出す。
  // 店の中（タイトル以外）は 横幅が一定に入るよう、縦の画角を広げる。
  function applyFov(force) {
    let fov
    if (camPos.z > 7) fov = camera.aspect < .7 ? 52 : 42
    else fov = camera.aspect < 1.3 ? Math.min(84, 2 * Math.atan(.56 / camera.aspect) * 180 / Math.PI) : 42
    if (force || Math.abs(camera.fov - fov) > .05) { camera.fov = fov; camera.updateProjectionMatrix() }
  }
  window.addEventListener('resize', resize); window.addEventListener('orientationchange', resize)
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas)
  resize()

  function requestFrame() {
    if (!rafId) rafId = requestAnimationFrame(frame)
  }

  function frame(now) {
    rafId = 0
    const dt = Math.min(.05, (now - last) / 1000); last = now
    if (!visible) return
    t += dt
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i], k = Math.min(1, (now - tw.start) / tw.dur)
      tw.fn(ease(k), k)
      if (k >= 1) { tweens.splice(i, 1); tw.res() }
    }
    animateRig(sara, t, false, 0); animateRig(shizu, t, false, 1.3)
    sparkles.rotation.z += dt * .8
    applyFov(false)
    camera.position.copy(camPos); camera.position.x += Math.sin(t * .4) * .04
    camera.lookAt(camLook)
    renderer.render(scene, camera)
    requestFrame()
  }
  requestFrame()

  return {
    setVisible(v) {
      visible = v
      canvas.classList.toggle('is-hidden', !v)
      if (v) {
        last = performance.now()
        resize()
        requestFrame()
      } else if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    },
    moveCamera(name, dur = 1000) {
      const p0 = camPos.clone(), l0 = camLook.clone()
      const p1 = new THREE.Vector3(...CAM[name].pos), l1 = new THREE.Vector3(...CAM[name].look)
      return tween(dur, k => { camPos.lerpVectors(p0, p1, k); camLook.lerpVectors(l0, l1, k) })
    },
    jumpCamera(name) { camPos.set(...CAM[name].pos); camLook.set(...CAM[name].look) },
    resetPapers() {
      papers.forEach((p, i) => { const j = i - 1; p.position.set(j * .75, .93, j * .08); p.rotation.y = j * .25 })
    },
    // 3まいの紙が すーっと ならんで つながる
    joinPapers(dur = 1800) {
      const from = papers.map(p => ({ x: p.position.x, z: p.position.z, r: p.rotation.y }))
      const p0 = camPos.clone(), p1 = new THREE.Vector3(-1.2, 2.7, 2.3)
      return tween(dur, k => {
        papers.forEach((p, i) => {
          const j = i - 1
          p.position.x = THREE.MathUtils.lerp(from[i].x, j * .58, k)
          p.position.z = THREE.MathUtils.lerp(from[i].z, 0, k)
          p.position.y = .93 + Math.sin(k * Math.PI) * .25
          p.rotation.y = THREE.MathUtils.lerp(from[i].r, 0, k)
        })
        camPos.lerpVectors(p0, p1, k)
      })
    },
    // 図鑑カードが くるっと回って とどく
    spinCard(frontCanvas, dur = 1500) {
      const tex = new THREE.CanvasTexture(frontCanvas); tex.colorSpace = THREE.SRGBColorSpace
      cardFront.material.map = tex; cardFront.material.needsUpdate = true
      cardBack.material.map = tex; cardBack.material.needsUpdate = true
      card.visible = true
      return tween(dur, (k, raw) => {
        card.position.set(0, -1.4 + k * 1.4, -3.2)
        card.rotation.y = (1 - k) * Math.PI * 4
        card.scale.setScalar(.3 + k * .7)
        sparkles.visible = raw > .5
      })
    },
    hideCard() { card.visible = false }
  }
}
