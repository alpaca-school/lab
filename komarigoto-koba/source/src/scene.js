import * as THREE from 'three'
import { makeCharacter, buildHuman, animateRig } from '../../../shared/characters/3d/chars3d.js'

const M = c => new THREE.MeshLambertMaterial({ color: c })
const add = (p, geo, c, pos = [0, 0, 0], rot = [0, 0, 0]) => { const m = new THREE.Mesh(geo, M(c)); m.position.set(...pos); m.rotation.set(...rot); p.add(m); return m }
const box = (p, s, c, pos, rot) => add(p, new THREE.BoxGeometry(...s), c, pos, rot)
const cyl = (p, r1, r2, h, c, pos, rot) => add(p, new THREE.CylinderGeometry(r1, r2, h, 14), c, pos, rot)

// えらんだ部品から道具の形を作る
function makeTool(parts) {
  const g = new THREE.Group()
  const { body, mouth, grip } = parts
  let top = 0.9
  if (body === 'tube') { top = 2.1; cyl(g, .11, .11, 2.1, 0x7fc4d9, [0, 1.05, 0]) }
  else if (body === 'scoop') { top = .9; cyl(g, .05, .05, .7, 0x9a6b3f, [0, .55, 0]); box(g, [.3, .3, .06], 0x9aa3a8, [0, .12, 0]) }
  else if (body === 'iron') { top = 2.1; cyl(g, .09, .09, 2.1, 0x4b4f55, [0, 1.05, 0]) }
  if (mouth === 'funnel') cyl(g, .34, .09, .34, 0xf2c94c, [0, top + .16, 0])
  else if (mouth === 'plate') cyl(g, .34, .34, .05, 0xffffff, [0, top + .03, 0])
  else if (mouth === 'lid') { cyl(g, .16, .16, .14, 0xd9534f, [0, top + .07, 0]) }
  const gy = body === 'scoop' ? .9 : top * .68
  if (grip === 'wood') cyl(g, .065, .065, .6, 0xb9824a, [0, gy, .14], [0, 0, Math.PI / 2])
  else if (grip === 'string') add(g, new THREE.TorusGeometry(.24, .02, 8, 24), 0xe85d75, [0, gy, .2])
  else if (grip === 'metal') box(g, [.62, .22, .22], 0x4b4f55, [0, gy, .16])
  return g
}

export function createScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0xbfe6f5)
  const cam = new THREE.PerspectiveCamera(40, 1, .1, 100)
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a5a, 2.2))
  const sun = new THREE.DirectionalLight(0xffffff, 1.2); sun.position.set(3, 6, 4); scene.add(sun)

  // 畑
  cyl(scene, 5.4, 5.4, .2, 0x9fce6b, [0, -.12, 0])
  box(scene, [4.4, .1, 2.6], 0x9a6a43, [0, 0, .1])
  for (let i = -3; i <= 3; i++) box(scene, [4.4, .08, .14], 0x84552f, [0, .08, i * .34 + .1])
  // 石垣と赤瓦の小屋
  for (let i = -6; i <= 6; i++) add(scene, new THREE.IcosahedronGeometry(.3, 0), i % 2 ? 0xc9c0ad : 0xb5ab97, [i * .46, .2, -2.3], [i, i * 2, 0])
  box(scene, [1.6, 1.1, 1], 0xf3ead6, [-1.9, .55, -3.2]); add(scene, new THREE.ConeGeometry(1.35, .8, 4), 0xc8553d, [-1.9, 1.5, -3.2], [0, Math.PI / 4, 0])

  const oji = buildHuman({ robe: 0x3f7f5f, belt: 0x6b4a2b, hair: 0x6b5a4a, hat: 0xd9b56b, scale: 1 })
  oji.g.position.set(-.55, 0, .3); oji.g.rotation.y = .35; scene.add(oji.g)
  const gan = makeCharacter('ganjuu'); gan.g.scale.setScalar(.62); gan.g.position.set(1.35, 0, .9); gan.g.rotation.y = -.55; scene.add(gan.g)
  const shizu = makeCharacter('shizu'); shizu.g.scale.setScalar(.72); shizu.g.position.set(1.5, 0, -1); shizu.g.rotation.y = -.35; scene.add(shizu.g)
  const chinen = makeCharacter('chinen'); chinen.g.scale.setScalar(.85); chinen.g.position.set(-1.7, 0, -.9); chinen.g.rotation.y = .4; scene.add(chinen.g)

  const seeds = []
  for (let i = 0; i < 6; i++) { const s = add(scene, new THREE.SphereGeometry(.06, 8, 6), 0xffe08a); s.visible = false; seeds.push(s) }
  let tool = null, act = { type: 'idle', t0: 0, result: {} }
  const spots = { waist: new THREE.Vector3(-.55, 1.05, .6), hand: new THREE.Vector3(-.2, .25, 1.1), talk: new THREE.Vector3(-.55, 2.15, .3) }

  const clock = new THREE.Clock()
  let raf, onFrame = null
  function frame() {
    raf = requestAnimationFrame(frame)
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (!w || !h) return
    if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) renderer.setSize(w, h, false)
    cam.aspect = w / h
    const dist = Math.max(6.2, 3.9 / (Math.tan(THREE.MathUtils.degToRad(20)) * 2 * cam.aspect))
    cam.position.set(0, dist * .48, dist * .9); cam.lookAt(0, .9, -.2); cam.updateProjectionMatrix()
    const t = clock.getElapsedTime(), a = t - act.t0
    animateRig(oji, t, false, 1); animateRig(gan, t, false, 2); animateRig(shizu, t, false, 3); animateRig(chinen, t, false, 4)
    // おじさんの こしの まがり
    let bend = 0
    if (act.type === 'waist') bend = .9
    if (act.type === 'hand') bend = .65
    if (act.type === 'test') bend = act.result.stand ? 0 : .85
    oji.body.rotation.x += (bend - oji.body.rotation.x) * .12
    seeds.forEach((s, i) => {
      s.visible = act.type === 'hand' || act.type === 'test'
      if (!s.visible) return
      const k = (a * .8 + i / 6) % 1
      const spread = act.type === 'test' && act.result.straight ? 0 : (i - 2.5) * .22
      s.position.set(-.1 + spread * k, Math.max(.12, 1.3 * (1 - k)), 1 + Math.abs(spread) * .3 * k)
    })
    if (tool) {
      if (act.type === 'test') { tool.position.set(-.1, act.result.light ? .05 + Math.abs(Math.sin(a * 4)) * .08 : .0, 1); tool.rotation.set(0, 0, act.result.light ? 0 : .35 + Math.sin(a * 9) * .04) }
      else { tool.position.set(.35, .12, 1.25); tool.rotation.set(0, Math.sin(t) * .5, 0) }
    }
    renderer.render(scene, cam)
    if (onFrame) {
      const out = {}
      for (const k in spots) { const v = spots[k].clone().project(cam); out[k] = [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h] }
      onFrame(out)
    }
  }
  frame()
  return {
    setAct(type, result = {}) { act = { type, t0: clock.getElapsedTime(), result } },
    setTool(parts) {
      if (tool) { scene.remove(tool); tool.traverse(o => { o.geometry?.dispose(); o.material?.dispose() }); tool = null }
      if (parts && Object.keys(parts).length) { tool = makeTool(parts); scene.add(tool) }
    },
    watch(fn) { onFrame = fn },
    dispose() { cancelAnimationFrame(raf); renderer.dispose() }
  }
}
