import * as THREE from 'three'
import { makeCharacter, animateRig } from './chars/chars3d.js'

// 庭の もけい図。カメラは 北から 南を 見る（左が東、右が西、手前が北）。
// お日さまの 高さは ちがいが 分かるように した 絵で、正しい 角度では ない。
export const SEASONS = {
  summer: { alt: 80, half: 1.12, color: 0xff8a3d },
  spring: { alt: 60, half: 0.92, color: 0x5bbf5a },
  winter: { alt: 36, half: 0.72, color: 0x4a7fd6 }
}
// 秋は 春と ほぼ 同じ 道（じっけんの 画面だけで 使う）
export const AUTUMN = { ...SEASONS.spring, color: 0xd9412f }
export const YELLOW = [0, 1, 2, 3, 4]   // とれる 実。5・6 は まだ みどり
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const lerp = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp, rad = THREE.MathUtils.degToRad
const M = (c, o) => new THREE.MeshLambertMaterial({ color: c, ...o })
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, ...o })
const add = (p, geo, c, pos = [0, 0, 0], rot, sc) => {
  const m = new THREE.Mesh(geo, typeof c === 'number' ? M(c) : c)
  m.position.set(...pos); if (rot) m.rotation.set(...rot); if (sc) m.scale.set(...sc)
  p.add(m); return m
}
const sph = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b)
const cyl = (a, b, h, n = 16) => new THREE.CylinderGeometry(a, b, h, n)
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z)
const ease = p => p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2
const pop = p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
}
// お日さまの 道は 海の ずっと むこう。水平線の 下から 出て、水平線の 下へ しずむ。
// k: 0=東の日の出 .5=昼 1=西の日の入り。高さは 季節の ちがいが 分かるように かいた 図
const FAR_Z = -68, SEA_UNDER = -2.5
function sunPos(alt, half, k) {
  const a = (k - .5) * 2 * half            // 東西の 広がり（大きいほど 昼が 長い）
  const h = Math.cos((k - .5) * Math.PI)
  const top = 19 + (alt - 36) * .47        // 冬至 19・春 30・夏 40
  return V(Math.sin(a) * 32, SEA_UNDER + h * (top - SEA_UNDER), FAR_Z)
}

// 画面ごとの カメラ：at=見る点 dir=カメラの向き hw/hh=かならず 入れたい 半分の はば・高さ
const TALL = 1.6
// かげ くらべの まひるの お日さま（地面の かげと 同じ 画面に 入る 高さで かく）
const noonPos = alt => V(0, 7 + (alt - 30) * .29, FAR_Z)
const VIEWS = {
  noon: { at: [0, 2.2, 0], dir: [0, .2, 1], hw: 2.4, hh: 4.2, fov: 54 },
  title: { at: [-.1, 1.45, -.6], dir: [0, .2, 1], hw: 2.95, hh: 1.9 },
  open: { at: [0, 1.2, .3], dir: [0, .2, 1], hw: 1.95, hh: 1.65 },
  grow: { at: [-1.9, 1.3, -.4], dir: [.04, .2, 1], hw: 1.85, hh: 1.5 },
  pick: { at: [-1.9, 1.2, -.3], dir: [.02, .16, 1], hw: 1.72, hh: 1.55 },
  bath: { at: [0, 1.22, 1.2], dir: [0, .33, 1], hw: 2.2, hh: 1.6 },
  sun: { at: [0, 3.55, -2], dir: [0, -.01, 1], hw: 3.4, hh: 5.6, fov: 54 },
  pot: { at: [0, 1.05, 1.35], dir: [0, .36, 1], hw: 2.15, hh: 1.45 }
}
const SKY = {   // 上・下・地面の明るさ・ひかりの色
  title: [0x5fb4e6, 0xe4f4f2, 1, 0xfff0cf], open: [0x7d9fc4, 0xf3dfc9, .86, 0xffe2b8], grow: [0x69b7e6, 0xe2f4f4, 1, 0xfff0cf],
  pick: [0x58b0e8, 0xeaf6ea, 1.02, 0xfff0cf], bath: [0x7f9cc0, 0xd6dfe6, .86, 0xf2ecff], bathDone: [0x6cc0ea, 0xfff0cc, 1.04, 0xffeec0],
  sun: [0x5fb4e6, 0xe4f4f2, 1, 0xfff0cf], dusk: [0x6f86bd, 0xffc48a, .8, 0xffb070], pot: [0x4a5c98, 0xffb27a, .78, 0xffc48a], night: [0x2b3c6e, 0x7a86b4, .55, 0x9fb4ff]
}
const PLACE = {   // ハーリー／シズおばぁの 立つ ところ [x, z, 向き]
  title: [[-.55, .9, .3], [.75, .8, -.25]], open: [[-.75, .9, .35], [.85, .8, -.45]], grow: [[-.75, .55, -.45], [-3.05, .35, .55]],
  pick: [[-.85, .7, -.5], [-3.0, .3, .6]], bath: [[-1.72, 1.1, .75], [1.75, 1, -.65]], sun: [[-1.45, -.1, .3], [1.3, -.1, -.35]], pot: [[-1.6, 1.3, .7], [1.65, 1.2, -.65]]
}

export function createScene(el, onFail) {
  let renderer
  try { renderer = new THREE.WebGLRenderer({ antialias: true }) } catch (e) { onFail(); return null }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
  el.appendChild(renderer.domElement)
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 200)

  /* ---------- 光と 空 ---------- */
  const hemi = new THREE.HemisphereLight(0xffffff, 0xa8966a, 1.75); scene.add(hemi)
  const fill = new THREE.DirectionalLight(0xffffff, .75); fill.position.set(2, 5, 9); scene.add(fill)
  const light = new THREE.DirectionalLight(0xfff0cf, 1.7); light.castShadow = true
  light.shadow.mapSize.set(1024, 1024); light.shadow.radius = 3; light.shadow.bias = -.0008; light.shadow.normalBias = .03
  Object.assign(light.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 34 }); scene.add(light, light.target)
  const skyU = { a: { value: new THREE.Color() }, b: { value: new THREE.Color() } }
  const dome = new THREE.Mesh(sph(90, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyU,
    vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 a; uniform vec3 b; varying float h; void main(){ gl_FragColor = vec4(mix(b, a, smoothstep(-.02,.42,h)), 1.);\n#include <colorspace_fragment>\n}'
  })); scene.add(dome)
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(
    Array.from({ length: 90 }, (_, i) => { const a = i * 2.4, y = .16 + (i * .37 % 1) * .6; return [Math.sin(a) * 70 * (1 - y * .4), y * 70, -Math.abs(Math.cos(a)) * 60 - 10] }).flat(), 3)),
    new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0 })); scene.add(stars)

  /* ---------- 海・庭 ---------- */
  const seaTex = canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#49b7c9'; x.fillRect(0, 0, w, h)
    for (let i = 0; i < 130; i++) { x.fillStyle = i % 3 ? '#74cfd8' : '#d9f6f4'; x.fillRect((i * 97) % w, (i * 53) % h, 10 + i % 22, 2) }
  }); seaTex.wrapS = seaTex.wrapT = THREE.RepeatWrapping; seaTex.repeat.set(9, 9)
  const sea = add(scene, new THREE.PlaneGeometry(170, 84), B(0xffffff, { map: seaTex }), [0, -.4, -47], [-Math.PI / 2, 0, 0])
  const isles = []
  for (const [x, z, sx, sy] of [[-17, -46, 9, 1.7], [-9, -50, 7, 2.6], [16, -48, 10, 2]]) isles.push(add(scene, sph(1, 18, 10), 0x7fb08e, [x, -.5, z], null, [sx, sy, 2]))
  const lawnTex = canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#c3dc8c'; x.fillRect(0, 0, w, h)
    for (let i = 0; i < 420; i++) { x.fillStyle = i % 2 ? '#b5d27c' : '#d0e59b'; x.beginPath(); x.arc((i * 71) % w, (i * 113) % h, 2 + i % 5, 0, 7); x.fill() }
  }); lawnTex.wrapS = lawnTex.wrapT = THREE.RepeatWrapping; lawnTex.repeat.set(7, 6)
  const lawn = add(scene, new THREE.PlaneGeometry(34, 24), M(0xffffff, { map: lawnTex }), [0, 0, 6.8], [-Math.PI / 2, 0, 0]); lawn.receiveShadow = true
  // さんごの 石がき
  const stones = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.3, 0), M(0xffffff), 150)
  { const o = new THREE.Object3D(), c = new THREE.Color(); let n = 0
    for (let row = 0; row < 3; row++) for (let i = 0; i < 50; i++) {
      const r = ((i * 37 + row * 17) % 10) / 10
      o.position.set(-12 + i * .49 + row * .22, .16 + row * .26, -4.7 + r * .1); o.rotation.set(r * 3, i, r * 2); o.scale.set(1.05 + r * .2, .72 + r * .2, .9); o.updateMatrix()
      stones.setMatrixAt(n, o.matrix); stones.setColorAt(n++, c.set([0xe6dfcd, 0xd8d0bb, 0xefe9da, 0xcfc8b4][(i + row * 3) % 4]))
    } stones.receiveShadow = true; scene.add(stones) }
  // しき石
  for (const [x, z, r] of [[2.2, -1.7, .3], [1.9, -1.05, .27], [2.3, -.45, .3]]) add(scene, cyl(r, r, .05, 9), 0xe4dcc6, [x, .02, z]).receiveShadow = true
  // 草
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(.03, .22, 4), M(0x8fbf58), 210)
  { const o = new THREE.Object3D(); let n = 0
    for (let i = 0; i < 70; i++) { const a = i * 2.399, r = 2.7 + (i % 9) * .55, x = Math.cos(a) * r * 1.2, z = clamp(Math.sin(a) * r, -4.2, 7)
      for (let j = -1; j < 2; j++) { o.position.set(x + j * .05, .1, z); o.rotation.set(0, 0, -j * .35); o.updateMatrix(); grass.setMatrixAt(n++, o.matrix) } } scene.add(grass) }
  // ハイビスカスの 生けがき と フクギ
  const sway = [], tall = []
  for (const [x, z, s] of [[-4.5, -3.9, 1], [-3.2, -4.1, .8], [4.6, -3.7, .95], [.35, -4, .7]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.scale.setScalar(s); scene.add(b); sway.push(b)
    for (const [bx, by, r] of [[0, .5, .6], [-.5, .35, .42], [.5, .38, .45]]) { const m = add(b, new THREE.IcosahedronGeometry(r, 1), 0x4f9a55, [bx, by, 0]); m.castShadow = true }
    for (const [fx, fy, fz] of [[-.35, .65, .45], [.25, .8, .45], [.6, .4, .4], [-.7, .3, .32], [.05, .35, .6]]) {
      add(b, new THREE.CircleGeometry(.13, 5), B(0xe8364f, { side: 2 }), [fx, fy, fz]); add(b, sph(.035, 6, 5), 0xffd84a, [fx, fy, fz + .04])
    }
  }
  for (const [x, s] of [[-6, 1.1], [5.9, 1.25], [-5.1, .85]]) { const f = new THREE.Group(); f.position.set(x, 0, -5); f.scale.setScalar(s); scene.add(f); sway.push(f); tall.push(f); add(f, cyl(.1, .14, .8, 7), 0x8a6a4a, [0, .4, 0]); add(f, new THREE.IcosahedronGeometry(.8, 2), 0x35784a, [0, 2, 0], null, [.8, 1.9, .8]) }
  const drift = [[-7, 8.4, -30, 1.9], [6, 9.6, -32, 1.5], [14, 7, -34, 2]].map(([x, y, z, s]) => {
    const c = new THREE.Group(); c.position.set(x, y, z); c.scale.setScalar(s); scene.add(c)
    for (const [a, b, r] of [[0, 0, 1], [1.1, -.15, .75], [-1.1, -.2, .7], [.45, .5, .7]]) add(c, sph(r, 12, 9), B(0xffffff, { transparent: true, opacity: .85 }), [a, b, 0], null, [1.2, .7, .6]); return c
  })

  /* ---------- 赤がわらの 家 ---------- */
  const tile = canvasTex(256, 128, (x, w, h) => {
    x.fillStyle = '#c8553d'; x.fillRect(0, 0, w, h)
    for (let i = 0; i < 16; i++) { x.fillStyle = '#a94330'; x.fillRect(i * 16, 0, 5, h); x.fillStyle = '#dc7258'; x.fillRect(i * 16 + 9, 0, 3, h) }
    for (let j = 0; j < 6; j++) for (let i = 0; i < 16; i++) { x.fillStyle = '#f7ead9'; x.beginPath(); x.arc(i * 16 + 2.5, j * 22 + 10, 3.2, 0, 7); x.fill() }
  }); tile.wrapS = THREE.RepeatWrapping
  const house = new THREE.Group(); house.position.set(2.55, 0, -3); house.scale.setScalar(.92); scene.add(house)
  add(house, box(2.5, .16, 1.9), 0xcfc4a8, [0, .08, 0]); add(house, box(2.1, 1, 1.3), 0xf6ead0, [0, .62, -.1])
  const paper = B(0xfff3cf)
  for (const x of [-.62, .02, .66]) { add(house, box(.56, .72, .04), 0x6b4a32, [x, .55, .57]); add(house, box(.48, .62, .05), paper, [x, .55, .58]); add(house, box(.02, .62, .06), 0x6b4a32, [x, .55, .585]); add(house, box(.48, .02, .06), 0x6b4a32, [x, .6, .585]) }
  for (const x of [-1.1, -.35, .4, 1.1]) add(house, cyl(.04, .04, 1, 8), 0x7a5234, [x, .6, .85])
  add(house, box(2.4, .07, .45), 0xa87848, [0, .22, .72])
  { const w = 1.5, d = 1.22, r = .62, y0 = 1.06, y1 = 1.86, P = [], UV = []
    const quad = (a, b, c, e, ua, ub) => { P.push(...a, ...b, ...c, ...a, ...c, ...e); UV.push(0, 0, ub, 0, ub - ua, 1, 0, 0, ub - ua, 1, ua, 1) }
    const A = [-w, y0, d], Bb = [w, y0, d], C = [w, y0, -d], D = [-w, y0, -d], E = [-r, y1, 0], F = [r, y1, 0]
    quad(A, Bb, F, E, .5, 2); quad(C, D, E, F, .5, 2); P.push(...Bb, ...C, ...F, ...D, ...A, ...E); UV.push(0, 0, 1.6, 0, .8, 1, 0, 0, 1.6, 0, .8, 1)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.computeVertexNormals()
    add(house, g, M(0xffffff, { map: tile, side: 2 })); add(house, cyl(.075, .075, r * 2 + .1, 8), 0xf3e6d2, [0, y1, 0], [0, 0, Math.PI / 2]) }
  const shisa = new THREE.Group(); shisa.position.set(-.15, 1.62, .52); house.add(shisa)   // やねの シーサー
  add(shisa, sph(.15), 0xd9824a, [0, .05, 0]); add(shisa, sph(.17), 0xb8602e, [0, .27, .02]); add(shisa, sph(.13), 0xe8975c, [0, .27, .09])
  for (const x of [-.05, .05]) { add(shisa, sph(.032, 8, 6), 0xffffff, [x, .31, .2]); add(shisa, sph(.017, 6, 5), 0x222222, [x, .31, .23]) } add(shisa, box(.11, .03, .03), 0xffffff, [0, .22, .21])
  house.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })

  /* ---------- ゆずの 実と 木 ---------- */
  const yuzuGeo = sph(.19, 18, 14); { const p = yuzuGeo.attributes.position; for (let i = 0; i < p.count; i++) { const n = 1 + .02 * Math.sin(p.getX(i) * 71) * Math.sin(p.getY(i) * 67 + p.getZ(i) * 53); p.setXYZ(i, p.getX(i) * n, p.getY(i) * n * .88, p.getZ(i) * n) } yuzuGeo.computeVertexNormals() }
  const yuzu = (parent, c = 0xffc21a) => {
    const g = new THREE.Group(), m = add(g, yuzuGeo, new THREE.MeshPhongMaterial({ color: c, shininess: 26, specular: 0x6b5a20 })); m.castShadow = true
    add(g, cyl(.02, .025, .08, 6), 0x5f7a35, [0, .19, 0]); add(g, sph(.07, 8, 6), 0x4f9a45, [.06, .19, .01], [0, 0, -.4], [1.3, .25, .7])
    g.userData.skin = m.material; parent.add(g); return g
  }
  const treeG = new THREE.Group(); treeG.position.set(-1.9, 0, -.9); scene.add(treeG)
  add(treeG, new THREE.CircleGeometry(.75, 24), 0xa9804f, [0, .012, 0], [-Math.PI / 2, 0, 0]).receiveShadow = true
  const sapling = new THREE.Group(); treeG.add(sapling)
  add(sapling, cyl(.03, .045, .75, 8), 0x7fa04a, [0, .37, 0])
  for (const [y, a, s] of [[.4, 0, .8], [.52, 2.1, .9], [.64, 4.2, 1], [.76, 1, 1.05], [.78, 3.6, 1]]) { const l = add(sapling, sph(.2, 10, 8), 0x5fae57, [Math.cos(a) * .17, y, Math.sin(a) * .17], [0, -a, .45], [s, .16, s * .5]); l.castShadow = true }
  const tree = new THREE.Group(); treeG.add(tree)
  add(tree, cyl(.11, .21, 1.25, 10), 0x8a5a3b, [0, .6, 0]).castShadow = true
  for (const s of [-1, 1]) add(tree, cyl(.05, .09, .8, 7), 0x8a5a3b, [s * .27, 1.12, .05], [0, 0, -s * .75]).castShadow = true
  const crown = new THREE.Group(); tree.add(crown)
  const LOBE = [[0, 1.75, 0, .78], [-.55, 1.5, .1, .52], [.55, 1.52, .1, .54], [0, 2.28, 0, .5], [.05, 1.45, .42, .42]]
  LOBE.forEach(([x, y, z, r], i) => {
    const g = new THREE.IcosahedronGeometry(r, 3), p = g.attributes.position
    for (let k = 0; k < p.count; k++) { const n = 1 + .07 * Math.sin(p.getX(k) * 13 + i) * Math.sin(p.getY(k) * 11) * Math.cos(p.getZ(k) * 12); p.setXYZ(k, p.getX(k) * n, p.getY(k) * n, p.getZ(k) * n) } g.computeVertexNormals()
    add(crown, g, i % 2 ? 0x469a56 : 0x3f8f4f, [x, y, z]).castShadow = true
  })
  { const lv = new THREE.InstancedMesh(sph(.12, 7, 5), M(0xffffff), 130), o = new THREE.Object3D(), c = new THREE.Color()
    for (let i = 0; i < 130; i++) { const [x, y, z, r] = LOBE[i % 5], a = i * 2.4, u = 1 - 2 * ((i * .618) % 1), s = Math.sqrt(1 - u * u); o.position.set(x + Math.cos(a) * s * r, y + u * r, z + Math.sin(a) * s * r); o.rotation.set(a, i, u * 2); o.scale.set(1, .25, .55); o.updateMatrix(); lv.setMatrixAt(i, o.matrix); lv.setColorAt(i, c.set([0x57ab5e, 0x74bf62, 0x3a8348][i % 3])) } crown.add(lv) }
  const thorns = new THREE.Group(); tree.add(thorns)
  for (const [x, y, z, r] of [[-.2, .38, .1, 1.15], [.2, .55, .1, -1.15], [-.19, .76, .12, 1.1], [.18, .92, .12, -1.1], [-.34, 1.02, .16, 1.9], [.36, 1.08, .16, -1.9]]) add(thorns, new THREE.ConeGeometry(.045, .27, 7), 0xfff3cf, [x, y, z], [0, 0, r])
  const FP = [[-.62, 1.5, .62], [.02, 1.72, .82], [.66, 1.52, .62], [-.3, 2.2, .52], [.36, 2.12, .56], [.38, 1.28, .82], [-.3, 1.26, .82]]
  const flowers = new THREE.Group(); tree.add(flowers)
  for (const p of FP) { const f = new THREE.Group(); f.position.set(p[0], p[1], p[2] + .05); flowers.add(f)
    for (let a = 0; a < 5; a++) add(f, sph(.09, 8, 6), 0xffffff, [Math.cos(a * 1.257) * .1, Math.sin(a * 1.257) * .1, 0], [0, 0, a * 1.257], [1.15, .7, .4]); add(f, sph(.055, 8, 6), 0xffd84a, [0, 0, .05]) }
  const fruits = FP.map((p, i) => { const f = yuzu(tree); f.position.set(...p); f.userData.i = i; return f })
  // せわの どうぐ
  const can = new THREE.Group(); scene.add(can); can.visible = false
  add(can, cyl(.24, .27, .42, 16), 0x4a9fd8); add(can, cyl(.04, .06, .55, 8), 0x4a9fd8, [-.4, .08, 0], [0, 0, 1.0]); add(can, cyl(.12, .05, .1, 10), 0x3b86ba, [-.64, .24, 0], [0, 0, 1.0]); add(can, new THREE.TorusGeometry(.2, .03, 8, 16, Math.PI), 0x3b86ba, [.18, .06, 0], [0, 0, -Math.PI / 2])
  const basket = new THREE.Group(); basket.position.set(-1.88, 0, .72); scene.add(basket)
  { const wv = canvasTex(64, 32, x => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#c99a5b' : '#b58244'; x.fillRect(i * 8, j * 8, 8, 8) } }); wv.wrapS = THREE.RepeatWrapping; wv.repeat.set(3, 1)
    add(basket, new THREE.CylinderGeometry(.5, .38, .32, 20, 1, true), M(0xffffff, { map: wv, side: 2 }), [0, .17, 0]).castShadow = true; add(basket, new THREE.CircleGeometry(.4, 20), 0x9c6c38, [0, .06, 0], [-Math.PI / 2, 0, 0]); add(basket, new THREE.TorusGeometry(.5, .035, 8, 26), 0xd9ac6b, [0, .33, 0], [Math.PI / 2, 0, 0]) }
  const SLOT = [[-.2, .26, .08], [.2, .26, .1], [0, .27, -.17], [0, .3, .2], [.02, .47, .03]]

  /* ---------- ゆず湯 ---------- */
  const bath = new THREE.Group(); bath.position.set(0, 0, 1.2); scene.add(bath)
  { const wood = canvasTex(256, 32, (x, w, h) => { for (let i = 0; i < 32; i++) { x.fillStyle = ['#c58d55', '#b67d47', '#cf9b63'][i % 3]; x.fillRect(i * 8, 0, 7, h); x.fillStyle = '#8d5c30'; x.fillRect(i * 8 + 7, 0, 1, h) } })
    add(bath, new THREE.CylinderGeometry(1.25, 1.12, .72, 40, 1, true), M(0xffffff, { map: wood, side: 2 }), [0, .36, 0]).castShadow = true
    for (const [y, r] of [[.18, 1.17], [.56, 1.24]]) add(bath, new THREE.TorusGeometry(r, .035, 8, 44), 0xd9a441, [0, y, 0], [Math.PI / 2, 0, 0])
    add(bath, new THREE.TorusGeometry(1.24, .045, 8, 44), 0xdcae78, [0, .72, 0], [Math.PI / 2, 0, 0]) }
  const water = add(bath, new THREE.CircleGeometry(1.21, 40), new THREE.MeshPhongMaterial({ color: 0x9fdde4, transparent: true, opacity: .88, shininess: 90 }), [0, .56, 0], [-Math.PI / 2, 0, 0]); water.receiveShadow = true
  const ripples = [0, 1, 2].map(() => add(bath, new THREE.RingGeometry(.95, 1, 40), B(0xffffff, { transparent: true, opacity: .5, depthWrite: false }), [0, .575, 0], [-Math.PI / 2, 0, 0]))
  const floats = [0, 1, 2, 3, 4].map(() => yuzu(bath))
  const paddle = new THREE.Group(); bath.add(paddle); add(paddle, cyl(.035, .035, 1.5, 8), 0x9a6a3c, [0, .75, 0]); add(paddle, box(.26, .34, .05), 0x9a6a3c, [0, .05, 0])
  const gloom = [[-1.02, 2.0, .1], [1.08, 2.1, 0], [0, 2.42, -.4]].map((p, i) => {
    const c = new THREE.Group(); c.position.set(...p); c.userData = { p, live: 1 }; bath.add(c)
    const m = M(0x8d8aa3, { transparent: true })
    for (const [x, y, r] of [[0, .05, .34], [.32, -.05, .25], [-.32, -.05, .25], [.12, .2, .24]]) add(c, sph(r, 14, 10), m, [x, y, 0])
    const k = B(0x35324a, { transparent: true }); for (const s of [-1, 1]) add(c, box(.1, .03, .02), k, [s * .12, .04, .34], [0, 0, s * .25]); add(c, new THREE.TorusGeometry(.055, .013, 6, 12, Math.PI), k, [0, -.1, .34])
    c.userData.mats = [m, k]; return c
  })
  const rings = Array.from({ length: 6 }, () => { const m = add(bath, new THREE.TorusGeometry(1, .035, 8, 48), B(0xffdf6b, { transparent: true, opacity: 0, depthWrite: false }), [0, .8, 0], [Math.PI / 2, 0, 0]); m.visible = false; return m })

  /* ---------- ジューシー ---------- */
  const pot = new THREE.Group(); pot.position.set(0, 0, 1.2); scene.add(pot)
  add(pot, cyl(.98, 1.08, .5, 24), 0xb9ab93, [0, .25, 0]).castShadow = true
  for (let i = 0; i < 12; i++) if (i !== 3) add(pot, new THREE.DodecahedronGeometry(.17), [0xcfc3ab, 0xa89a82, 0xc2b59c][i % 3], [Math.cos(i * .5236) * 1.02, .2, Math.sin(i * .5236) * 1.02])
  add(pot, box(.62, .36, .2), 0x33241c, [0, .22, 1.0])
  const fire = [[-.15, .8], [.14, .85], [0, 1.15]].map(([x, s], i) => add(pot, new THREE.ConeGeometry(.11, .3, 8), B([0xff7a2c, 0xff9a2c, 0xffd23f][i]), [x, .2, 1.13], null, [s, s, .5]))
  const glow = new THREE.PointLight(0xff8a3c, 0, 5); glow.position.set(0, .4, 2.1); pot.add(glow)
  add(pot, cyl(.95, .66, .5, 32), 0x3f4148, [0, .72, 0]).castShadow = true
  add(pot, new THREE.TorusGeometry(.95, .06, 8, 40), 0x2c2e35, [0, .97, 0], [Math.PI / 2, 0, 0])
  for (const s of [-1, 1]) add(pot, new THREE.TorusGeometry(.13, .035, 8, 16), 0x2c2e35, [s * 1.05, .93, 0], [Math.PI / 2, 0, 0])
  const soup = add(pot, new THREE.CircleGeometry(.9, 36), new THREE.MeshPhongMaterial({ color: 0xe0bd86, shininess: 60 }), [0, .985, 0], [-Math.PI / 2, 0, 0])
  const riceTex = canvasTex(256, 256, (x, w, h) => {
    x.fillStyle = '#d9b071'; x.fillRect(0, 0, w, h)
    for (let i = 0; i < 1500; i++) { x.save(); x.translate((i * 89.3) % w, (i * 57.7) % h); x.rotate(i); x.fillStyle = ['#ecca90', '#f3dcae', '#cda161'][i % 3]; x.fillRect(-4, -1.7, 8, 3.4); x.restore() }
  })
  const rice = add(pot, new THREE.SphereGeometry(.89, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M(0xffffff, { map: riceTex }), [0, .94, 0], null, [1, .24, 1])
  { const p = rice.geometry.attributes.position, u = rice.geometry.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) * .55 + .5, p.getZ(i) * .55 + .5) }   // 上から はる（うずまき もように しない）
  const lid = new THREE.Group(); pot.add(lid); add(lid, cyl(.93, .93, .08, 32), 0xb98650); for (const x of [-.3, .3]) add(lid, box(.14, .09, 1.3), 0x8f6236, [x, .08, 0]); lid.traverse(o => { o.castShadow = true })
  const FOODS = [
    g => { for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * .24; add(g, sph(.045, 6, 5), 0xfffaf0, [Math.cos(a) * r, .09 - r * .25, Math.sin(a) * r], [0, a, 0], [1.4, .8, .8]) } },
    g => { for (const [x, z, r] of [[-.14, 0, .3], [.12, .1, 1], [.06, -.14, .7]]) { add(g, box(.2, .07, .16), 0xe79a86, [x, .02, z], [0, r, 0]); add(g, box(.2, .07, .16), 0xfbe6da, [x, .08, z], [0, r, 0], [1, .8, 1]) } },
    g => { for (const [x, z] of [[-.13, .03], [.13, .08], [.02, -.14], [.02, .17]]) add(g, cyl(.1, .1, .06, 12), 0xf5822a, [x, .05, z], [.25, 0, .2]) },
    g => { for (const [x, r] of [[-.12, .4], [.04, -.3], [.16, .9]]) add(g, box(.4, .035, .1), 0x2f5b3a, [x * .6, .06, x], [.1, r, .15]) },
    g => { for (const [x, z] of [[-.14, 0], [.14, .06], [0, -.16]]) { add(g, new THREE.SphereGeometry(.14, 14, 8, 0, 7, 0, 1.6), 0x8a5a38, [x, .05, z], null, [1, .7, 1]); add(g, box(.12, .012, .025), 0xf3e2c8, [x, .15, z]); add(g, box(.025, .012, .12), 0xf3e2c8, [x, .151, z]) } },
    g => { for (const [x, z, r] of [[-.13, 0, .4], [.13, .06, 1.2], [.02, -.15, .8]]) add(g, new THREE.DodecahedronGeometry(.13), 0xb79ccc, [x, .06, z], [r, r, 0]) }
  ]
  const foods = FOODS.map((f, i) => { const g = new THREE.Group(); f(g); pot.add(g); const a = i * 1.047 + .3; g.userData.p = V(Math.cos(a) * .52, .97, Math.sin(a) * .5); g.traverse(o => { o.castShadow = true }); return g })
  const table = new THREE.Group(); table.position.set(0, 0, 2.75); scene.add(table)
  add(table, box(2.1, .09, .72), 0xa8703e, [0, .33, 0]).castShadow = true; for (const x of [-.9, .9]) add(table, box(.1, .3, .5), 0x85552c, [x, .15, 0])
  const BOWL = [-.68, 0, .68]
  const bowls = BOWL.map((x, i) => { const b = new THREE.Group(); b.position.set(x, .38, 0); table.add(b)
    add(b, new THREE.SphereGeometry(.25, 20, 10, 0, 7, Math.PI / 2, Math.PI / 2), M([0x3f78b5, 0xf4f1e6, 0xc8553d][i], { side: 2 }), [0, .24, 0]).castShadow = true; add(b, cyl(.11, .13, .05, 14), 0xf4f1e6, [0, .02, 0])
    add(b, new THREE.SphereGeometry(.235, 20, 8, 0, 7, 0, Math.PI / 2), M(0xffffff, { map: riceTex }), [0, .23, 0], null, [1, .62, 1])
    ;[0xf5822a, 0x4f9a45, 0xe79a86, 0xb79ccc].forEach((c, k) => add(b, box(.055, .05, .055), c, [Math.cos(k * 1.6 + i) * .11, .345, Math.sin(k * 1.6 + i) * .11], [k, k, 0])); return b })

  /* ---------- お日さまと かげ ---------- */
  const pole = new THREE.Group(); pole.position.set(0, 0, -.3); scene.add(pole)
  add(pole, cyl(.06, .06, 1.3, 10), 0x7a5234, [0, .65, 0]); const ball = add(pole, sph(.15, 14, 12), B(0xe3242b), [0, 1.38, 0])
  const dark = o => B(0x24402c, { transparent: true, opacity: o, depthWrite: false })
  const shade = add(scene, new THREE.PlaneGeometry(.26, 1), dark(.62), [0, .03, 0], [-Math.PI / 2, 0, 0])
  const tip = add(scene, new THREE.CircleGeometry(.19, 22), dark(.62), [0, .032, 0], [-Math.PI / 2, 0, 0])
  const marks = new THREE.Group(); scene.add(marks)
  const paths = new THREE.Group(); scene.add(paths); const made = {}
  const sun = new THREE.Group(); scene.add(sun)
  add(sun, sph(.36, 22, 16), B(0xffd23f)); const face = new THREE.Group(); sun.add(face)
  for (const s of [-1, 1]) { add(face, sph(.035, 8, 6), B(0x7a4a10), [s * .11, .05, .34]); add(face, sph(.05, 8, 6), B(0xff9a5c), [s * .19, -.04, .3], null, [1, .7, .4]) } add(face, new THREE.TorusGeometry(.06, .013, 6, 12, Math.PI), B(0x7a4a10), [0, -.03, .35], [0, 0, Math.PI])
  const rays = new THREE.Group(); sun.add(rays); for (let i = 0; i < 10; i++) { const a = i * .6283; add(rays, new THREE.ConeGeometry(.06, .2, 5), B(0xffb52e), [Math.cos(a) * .53, Math.sin(a) * .53, -.05], [0, 0, a - Math.PI / 2]) }
  const word = (t, x) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, map: canvasTex(192, 72, (c, w, h) => { c.fillStyle = '#fffdf4e6'; c.beginPath(); c.roundRect ? c.roundRect(4, 4, w - 8, h - 8, 32) : c.rect(4, 4, w - 8, h - 8); c.fill(); c.fillStyle = '#33507a'; c.font = '700 38px "Hiragino Maru Gothic ProN","Zen Maru Gothic",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, w / 2, h / 2 + 2) }) })); s.scale.set(.8, .3, 1); s.position.set(x, -.02, -.6); s.renderOrder = 5; scene.add(s); return s }
  const signs = [word('東 ひがし', -2.85), word('西 にし', 2.85)]

  /* ---------- キャラ ---------- */
  const mk = (id, s) => { const r = makeCharacter(id), hold = new THREE.Group(); r.g.scale.setScalar(s); hold.add(r.g); scene.add(hold); r.g.traverse(o => { if (o.isMesh && !o.material.transparent) o.castShadow = true })
    const cheeks = []; r.head.traverse(o => { if (o.isMesh && o.material.transparent) cheeks.push(o.material) }); return { r, hold, cheeks, col: cheeks[0].color.clone(), y: 0, tilt: 0, jump: 0, walk: false, base: [0, 0, 0] } }
  const sara = mk('harly', 1.12), shizu = mk('shizu', .74)
  const put = (a, [x, z, r]) => { a.base = [x, z, r]; a.hold.position.set(x, 0, z); a.hold.rotation.set(0, r, 0); a.y = 0; a.tilt = 0; a.jump = 0; a.walk = false }

  /* ---------- つぶ（しぶき・香り・けむり） ---------- */
  const dot = canvasTex(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#ffffffcc'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64) })
  const heartT = canvasTex(64, 64, x => { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(32, 56); x.bezierCurveTo(-8, 28, 12, 2, 32, 18); x.bezierCurveTo(52, 2, 72, 28, 32, 56); x.fill() })
  const pool = Array.from({ length: 90 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, transparent: true, depthWrite: false })); s.visible = false; s.userData = { life: 0 }; scene.add(s); return s })
  let pi = 0
  const emit = (n, p, o) => { if (still) return; for (let i = 0; i < n; i++) { const s = pool[pi++ % pool.length], u = s.userData, r = () => Math.random() * 2 - 1
    s.position.set(p.x + r() * (o.at ?? .1), p.y + r() * (o.at ?? .1), p.z + r() * (o.at ?? .1)); u.v = V(r() * o.sp + (o.vx || 0), (o.up ?? 1) + r() * o.sp * .5, r() * o.sp); u.g = o.g ?? 0; u.life = u.max = (o.life ?? .9) * (.7 + Math.random() * .6); u.size = o.size ?? .12; u.grow = o.grow ?? 0
    s.material.map = o.heart ? heartT : dot; s.material.color.set(Array.isArray(o.c) ? o.c[i % o.c.length] : o.c); u.op = o.op ?? .95; s.visible = true } }
  const GOLD = [0xffe27a, 0xffc21a, 0xfff6cf]
  const party = p => emit(26, p, { c: [0xffc21a, 0xff8a3d, 0x5bbf5a, 0x4a7fd6, 0xff6f91], sp: 1.6, up: 2.2, g: 3, life: 1.3, size: .13 })

  /* ---------- うごきの しくみ ---------- */
  let tweens = []
  // reset すると とちゅうの うごきは すてられ、そのあとの 続きも 走らない
  const tw = (dur, fn, delay = 0) => new Promise(ok => tweens.push({ t0: performance.now() + (still ? 0 : delay), dur: still ? 0 : dur, fn, ok }))
  const wait = ms => new Promise(ok => tweens.push({ t0: performance.now(), dur: still ? 120 : ms, fn: () => {}, ok }))
  const wp = o => o.getWorldPosition(V())
  const hop = (a, h = .4, n = 1) => tw(420 * n, p => { a.jump = p >= 1 ? 0 : Math.abs(Math.sin(p * Math.PI * n)) * h })
  async function flop(rest = 900) {   // ハーリーが ズコーッと すっ転んで、起きる
    await tw(260, p => { sara.tilt = p * p * 1.45; sara.y = p * .16 }); emit(12, wp(sara.hold).add(V(-.5, .1, .1)), { c: 0xe6d9b4, sp: 1, up: .5, life: .7, size: .24, grow: .4, op: .7 })
    fx.thud?.(); await tw(220, p => { sara.tilt = (1.45 - Math.sin(p * Math.PI) * .16) }); await wait(rest)
    await tw(420, p => { const q = still ? 1 : pop(p); sara.tilt = 1.45 * (1 - q); sara.y = .16 * (1 - p) })
    sara.tilt = 0; sara.y = 0
  }
  const go = async (a, [x, z, r], dur = 850) => {
    const p0 = a.hold.position.clone(), far = Math.hypot(x - p0.x, z - p0.z); a.base = [x, z, r]
    if (far < .05 || still) return put(a, [x, z, r])
    const face0 = Math.atan2(x - p0.x, z - p0.z), r0 = a.hold.rotation.y; a.walk = true
    await tw(dur, p => { a.hold.position.set(lerp(p0.x, x, ease(p)), 0, lerp(p0.z, z, ease(p))); a.hold.rotation.y = p < .15 ? lerp(r0, face0, p / .15) : p > .8 ? lerp(face0, r, (p - .8) / .2) : face0 })
    a.walk = false; a.hold.rotation.y = r
  }
  const arc = (o, from, to, dur, h = .8, delay = 0) => tw(dur, p => { o.position.lerpVectors(from, to, p); o.position.y += Math.sin(p * Math.PI) * h; o.rotation.z = (1 - p) * 4 }, delay)

  const G = { mode: 'title', grow: 0, stir: 0, spin: 0, warm: 0, cooking: 0, cooked: false, food: [], bathDone: false, soak: false }
  const S = { alt: 36, half: .72, k: .5, show: 1, warmth: 0 }
  const fx = {}
  const view = { at: V(...VIEWS.title.at), dir: V(...VIEWS.title.dir), hw: 3, hh: 2, fov: 36, top: 60, bottom: 200 }
  const inset = { top: 60, bottom: 200 }
  let sky = SKY.title; const skyNow = { a: new THREE.Color(SKY.title[0]), b: new THREE.Color(SKY.title[1]), l: 1, c: new THREE.Color(SKY.title[3]) }
  let snap = true, W = 0, H = 0

  function treeLook(g) {
    sapling.visible = g === 0; tree.visible = g > 0; tree.scale.setScalar([.5, .55, .82, 1][g]); treeG.userData.s = 1
    thorns.visible = g > 0; flowers.visible = false; flowers.scale.setScalar(1); fruits.forEach((f, i) => { f.visible = g === 3; f.scale.setScalar(1); f.userData.skin.color.set(i < 5 ? 0xffc21a : 0x8fc04a) })
  }
  function enter(m) {
    G.mode = m
    bath.visible = m === 'bath'; pot.visible = m === 'pot'; basket.visible = m === 'pick'; can.visible = false; table.visible = false; table.scale.setScalar(1)
    G.noon = false; pole.scale.y = 1; ball.scale.y = 1; const s = m === 'sun'; for (const o of [paths, marks, shade, tip, pole, ...signs]) o.visible = s
    sun.visible = s || m === 'title' || m === 'open'
    for (const o of [...isles, ...tall]) o.visible = !s   // お日さまが 海から 出るのを かくさない
    treeG.visible = m !== 'bath' && m !== 'pot'
    sky = m === 'bath' && G.bathDone ? SKY.bathDone : SKY[m]
    S.k = .5; S.show = 1; if (!s) { S.alt = 36; S.half = .72 }
    if (m === 'title') { treeLook(3); put(sara, PLACE.title[0]); put(shizu, PLACE.title[1]) } else { sara.tilt = 0; sara.y = 0; sara.jump = 0; go(sara, PLACE[m][0]); go(shizu, PLACE[m][1], 1000) }
    if (m === 'open') treeLook(0)
    if (m === 'grow') treeLook(G.grow)
    if (m === 'pick') { basketed.forEach(b => basket.remove(b)); basketed.length = 0; treeLook(3) }
    treeG.position.set(m === 'sun' ? -2.75 : -1.9, 0, m === 'sun' ? -2.7 : -.9)   // お日さまの 出る ところを かくさない
    if (m === 'sun') { treeLook(3); fruits.forEach((f, i) => { f.visible = i > 4 }) }
    if (m === 'bath') { G.stir = 0; G.bathDone = false; G.soak = false; paddle.visible = false; floats.forEach(f => { f.visible = false }); gloom.forEach(c => { c.visible = true; c.userData.live = 1; c.scale.setScalar(1); c.userData.mats.forEach(x => { x.opacity = 1 }) }); sky = SKY.bath }
    if (m === 'pot') { G.food = []; G.cooked = false; G.cooking = 0; foods.forEach(f => { f.visible = false }); lid.visible = false; rice.visible = false; soup.visible = true; bowls.forEach((b, i) => { b.visible = true; b.position.set(BOWL[i], .38, 0); b.scale.setScalar(1) }) }
  }
  const basketed = []

  const api = {
    fx, still, info: renderer.info,
    inset(b) { inset.bottom = b },
    warm(n) { G.warm = n },
    enter(m) { if (G.mode !== m) enter(m) },
    // はじめの お話
    async run() { await tw(650, p => { sara.walk = p < 1; sara.hold.position.x = -.75 - Math.sin(p * Math.PI) * .75; sara.hold.position.z = .9 + Math.sin(p * Math.PI * 2) * .45; sara.hold.rotation.y = .35 + p * Math.PI * 2 }); sara.hold.rotation.y = .35; await flop(700) },
    // ① 育てる
    async care(kind, year) {
      const root = V(-1.9, .1, -.9)
      if (kind === 'water') {
        can.visible = true; can.position.set(-.95, 1.35, -.2); hop(sara, .25)
        await tw(1000, p => { can.rotation.z = Math.min(1, p * 3) * .55; can.position.y = 1.35 + Math.sin(p * 6) * .04; if (p > .25 && p < .95) emit(1, wp(can).add(V(-.66, -.05, 0)), { c: 0x6cc6f0, sp: .25, up: -.3, vx: -.5, g: 4, life: .5, size: .13, at: .05 }) })
        can.visible = false
      } else if (kind === 'food') { hop(shizu, .15, 2); for (let i = 0; i < 4; i++) { emit(7, V(-2.6, 1, .1), { c: [0x8a5a3b, 0xa9804f, 0xc7a060], sp: .4, up: .9, vx: 1.1, g: 4, life: .8, size: .13 }); await wait(230) } }
      else { go(sara, [-1.35, .3, 0], 260); await tw(1150, p => { G.wind = Math.sin(p * Math.PI); if (Math.random() < .5) emit(1, V(-4, .6 + Math.random() * 1.8, .1), { c: [0xbfdc8a, 0xffffff], sp: .2, up: .1, vx: 4.2, life: 1, size: .14, at: .2 }) }); G.wind = 0; go(sara, PLACE.grow[0], 400) }
      emit(10, root.clone().add(V(0, .4, .4)), { c: GOLD, sp: .8, up: 1.2, life: .9 })
      // 3年が すぎる（空の 色が ゆっくり めぐる）
      await tw(2300, p => { const y = p * 3, f = y % 1; fx.year?.(year * 3 + Math.min(3, Math.floor(y) + 1)); sky = p >= 1 ? SKY.grow : f < .45 ? SKY.grow : f < .7 ? SKY.dusk : SKY.night
        const s = 1 + p * .12; treeG.userData.s = s })
      G.grow = year + 1; treeLook(G.grow); emit(16, root.clone().add(V(0, 1, .6)), { c: [0x8fd06a, ...GOLD], sp: 1.3, up: 1.4, life: 1, at: .4 }); fx.grow?.()
      if (G.grow === 3) { fruits.forEach(f => { f.visible = false }); flowers.visible = true }
      await tw(620, p => { treeG.userData.s = still ? 1 : lerp(.8, 1, pop(p)) })
      if (G.grow === 2) flop(500)
      if (G.grow === 3) {
        await wait(900)
        await tw(500, p => { flowers.scale.setScalar(1) ; flowers.children.forEach(f => f.scale.setScalar(Math.max(.001, 1 - p))) }); flowers.visible = false; flowers.children.forEach(f => f.scale.setScalar(1))
        const green = new THREE.Color(0x8fc04a), yel = new THREE.Color(0xffc21a)
        await tw(1000, p => fruits.forEach((f, i) => { f.visible = true; f.scale.setScalar(Math.max(.01, still ? 1 : pop(clamp(p * 2 - i * .08, 0, 1)))); if (i < 5) f.userData.skin.color.lerpColors(green, yel, clamp(p * 2 - 1, 0, 1)) }))
        party(root.clone().add(V(0, 2, .8))); hop(sara, .5, 2)
      }
    },
    // ② とる
    async pick(i, n) {
      const f = fruits[i]; if (!f.visible) return
      const from = basket.worldToLocal(wp(f)); emit(9, wp(f), { c: GOLD, sp: .9, up: .7, life: .9 }); f.visible = false
      const y = yuzu(basket); basketed.push(y); hop(sara, .3)
      await arc(y, from, V(...SLOT[n]), 620, .5); y.rotation.z = n; emit(5, wp(basket).add(V(0, .5, 0)), { c: GOLD, sp: .5, up: .9 })
      if (n === 4) { party(wp(basket).add(V(0, .8, .3))); hop(sara, .45, 2); hop(shizu, .15, 2) }
    },
    green(i) { const f = fruits[i]; tw(500, p => { f.rotation.z = Math.sin(p * 18) * .4 * (1 - p) }) },
    // ③ ゆず湯
    async float() {
      await Promise.all(floats.map(async (f, i) => { const a = i * 1.257, to = V(Math.cos(a) * .72, .6, Math.sin(a) * .72); f.position.set(1.4, 1.6, .2)
        await tw(1, () => {}, i * 170); f.visible = true; await arc(f, V(1.4, 1.5, .2), to, 520, .7); fx.plop?.(); emit(7, wp(f), { c: [0xffffff, 0xbfe6ea], sp: .7, up: 1.4, g: 4.5, life: .6, size: .12 }) }))
    },
    async stir() {
      const n = G.stir++; paddle.visible = true
      const c = gloom[n], s0 = G.spin
      for (let i = 0; i < 2; i++) { const r = rings[(n * 2 + i) % 6]; r.visible = true; tw(1500, p => { r.scale.setScalar(.5 + p * 1.6); r.position.y = .75 + p * 1.5; r.material.opacity = .9 * (1 - p); r.visible = p < 1 }, i * 330) }
      emit(16, V(0, .8, 1.2), { c: GOLD, sp: .9, up: 1.2, life: 1.3, at: .6 })
      await tw(1150, p => { G.spin = s0 + ease(p) * Math.PI * 1.6 })
      emit(18, wp(c), { c: [0xffffff, ...GOLD], sp: 1, up: .5, life: 1, size: .17, at: .3 })
      await tw(480, p => { c.scale.setScalar(1 + p * .5); c.userData.mats.forEach(m => { m.opacity = 1 - p }) }); c.visible = false
      if (n === 2) {
        paddle.visible = false; G.bathDone = true; sky = SKY.bathDone
        const x0 = sara.hold.position.clone(); sara.r.legs.forEach(l => { l.rotation.x = 0 })
        await tw(700, p => { sara.hold.position.set(lerp(x0.x, 0, p), Math.sin(p * Math.PI) * 1.2 - p * .18, lerp(x0.z, 1.02, p)); sara.hold.rotation.y = .75 * (1 - p) + .5 * p })
        G.soak = true; fx.splash?.(); emit(30, V(0, .7, 1.4), { c: [0xffffff, 0xbfe6ea, 0x9fdde4], sp: 1.7, up: 2.6, g: 6, life: .9, size: .16, at: .5 })
      }
    },
    // ④ お日さま
    async look(key) {
      const to = SEASONS[key] || AUTUMN
      await tw(260, p => { S.show = 1 - p }); S.k = 0; S.alt = to.alt; S.half = to.half
      drawPath(key, to, to.color, key === 'autumn' ? .34 : .28, key === 'autumn')
      const tube = made[key], count = tube.geometry.index.count; tube.geometry.setDrawRange(0, 0)
      await tw(2300 * to.half / .92 + 200, p => { S.show = Math.min(1, p * 8); S.k = p; tube.geometry.setDrawRange(0, Math.floor(count * p / 18) * 18) })   // 同じ 速さ＝冬は はやく しずむ
      tube.geometry.setDrawRange(0, count)
      await tw(200, p => { S.show = 1 - p }); S.k = .5; await tw(300, p => { S.show = p })
      if (!marks.userData[key]) { const len = 1.3 / Math.tan(rad(to.alt)), x = { summer: -.36, spring: -.64, winter: .38, autumn: .66 }[key]; const m = marks.userData[key] = new THREE.Group(); marks.add(m); m.position.set(x, .035, -.3)
        add(m, new THREE.PlaneGeometry(.17, 1), B(to.color), [0, 0, len / 2], [-Math.PI / 2, 0, 0], [1, len, 1]); add(m, new THREE.CircleGeometry(.13, 18), B(to.color), [0, .002, len], [-Math.PI / 2, 0, 0]); await tw(350, p => { m.scale.z = Math.max(.01, p) }) }
    },
    async forward(n) {
      const w = SEASONS.winter, s = SEASONS.spring, f = n / 3, a0 = S.alt, h0 = S.half, a1 = lerp(w.alt, s.alt, f), h1 = lerp(w.half, s.half, f)
      await tw(1300, p => { S.alt = lerp(a0, a1, ease(p)); S.half = lerp(h0, h1, ease(p)); S.warmth = (n - 1 + p) / 3 })
      if (n < 3) drawPath('d' + n, { alt: a1, half: h1 }, 0xffc21a, .18)
      emit(10, sun.position, { c: GOLD, sp: 1.1, up: .2, life: .9 }); if (n === 3) { party(V(0, 2.6, 0)); hop(sara, .5, 3); hop(shizu, .15, 3) }
    },
    right() { party(V(0, 2.4, 0)); hop(sara, .5, 2) },
    miss() { return flop(500) },
    // ⑤ ジューシー
    async drop(i) {
      const f = foods[i]; if (G.food.includes(i)) return; G.food.push(i); f.visible = true; f.scale.setScalar(1.25)
      await arc(f, V(i % 2 ? 1.5 : -1.5, 1.7, .5), f.userData.p, 560, .7); f.rotation.set(0, i, 0); fx.plop?.(); emit(8, wp(f), { c: [0xffe9c0, 0xffffff], sp: .7, up: 1.4, g: 4.5, life: .6, size: .12 })
    },
    async cook() {
      lid.visible = true; lid.scale.setScalar(1); await tw(420, p => { lid.position.set(0, lerp(2.4, 1.03, p * p), 0) }); fx.thud?.()
      soup.visible = false; foods.forEach(f => { f.visible = false }); rice.visible = true
      await tw(2600, p => { G.cooking = Math.sin(Math.min(1, p * 3) * Math.PI / 2); lid.rotation.z = Math.sin(p * 60) * .035 * p; lid.position.y = 1.03 + Math.abs(Math.sin(p * 42)) * .05 * p; if (Math.random() < .35) emit(1, V(Math.random() < .5 ? -.95 : .95, 1.1, 1.3), { c: 0xffffff, sp: .3, up: 1, life: .9, size: .24, grow: .5, op: .7 }) })
      emit(26, V(0, 1.2, 1.2), { c: 0xffffff, sp: .8, up: 1.7, life: 1.5, size: .36, grow: .7, op: .7, at: .5 }); fx.open?.()
      foods.forEach((f, i) => { f.visible = G.food.includes(i) && i > 0; f.scale.setScalar(1); f.position.copy(f.userData.p).setY(1.08) })
      await tw(500, p => { lid.position.set(p * 1.6, 1.05 + Math.sin(p * Math.PI) * .9 - p * .4, -.5 * p); lid.rotation.z = -p * 1.2 }); lid.visible = false; lid.rotation.z = 0
      G.cooked = true; G.cooking = .35; table.visible = true; hop(sara, .4, 2)
      await tw(420, p => table.scale.setScalar(Math.max(.01, still ? 1 : pop(p))))
    },
    async offer() {
      const b = bowls[1]; await tw(700, p => { b.position.y = .38 + ease(p) * 1.05 }); emit(20, wp(b), { c: GOLD, sp: .9, up: .5, life: 1.4, at: .25 }); fx.bell?.()
      await wait(700); await tw(600, p => { b.position.y = 1.43 - ease(p) * 1.05 })
    },
    async eat() {
      const t = [sara, null, shizu].map(a => a && table.worldToLocal(wp(a.r.head).add(V(0, -.42, .38))))
      await Promise.all([0, 2].map(i => { const p0 = bowls[i].position.clone(); return tw(620, p => { bowls[i].position.lerpVectors(p0, t[i], ease(p)) }) }))
      for (let i = 0; i < 3; i++) { fx.munch?.(); hop(sara, .1); hop(shizu, .06); await wait(340) }
      for (const a of [sara, shizu]) emit(9, wp(a.r.head).add(V(0, .3, .2)), { c: [0xff6f91, 0xff9fb4], heart: true, sp: .5, up: .9, life: 1.5, size: .22 })
      await Promise.all([0, 2].map(i => { const p0 = bowls[i].position.clone(), e = V(BOWL[i], .38, 0); return tw(500, p => { bowls[i].position.lerpVectors(p0, e, ease(p)) }) })); hop(sara, .45, 3)
    },
    // 指で ぐるぐる：おけの まわりの 角度
    angle(e) { const r = renderer.domElement.getBoundingClientRect(), c = V(0, .6, 1.2).project(cam); return Math.atan2(e.clientY - r.top - (1 - c.y) / 2 * r.height, e.clientX - r.left - (c.x + 1) / 2 * r.width) },
    nudge(a) { if (G.mode === 'bath' && !G.bathDone) { G.spin += a * .5; if (Math.random() < .3) emit(1, V(0, .7, 1.2), { c: GOLD, sp: .5, up: .9, at: .8 }) } },
    // いちばん 近い 実（指の はばに 合わせて 広めに ひろう）
    fruitAt(e) {
      const r = renderer.domElement.getBoundingClientRect(); let best = -1, bd = 46
      fruits.forEach((f, i) => { if (!f.visible) return; const p = wp(f).project(cam), d = Math.hypot((p.x + 1) / 2 * r.width - (e.clientX - r.left), (1 - p.y) / 2 * r.height - (e.clientY - r.top)); if (d < bd) { bd = d; best = i } }); return best
    },
    fruitXY(i) { const r = renderer.domElement.getBoundingClientRect(), p = wp(fruits[i]).project(cam); return [r.left + (p.x + 1) / 2 * r.width, r.top + (1 - p.y) / 2 * r.height] },
    canvas: renderer.domElement,
    // じっけんの 出入りで、道と かげだけ 消す（とちゅうの 動きも すてる）
    sunClear() { tweens = []; clearSun() },
    // かげ くらべ：ぼうを 高くして、4つの 季節の かげの めやすを 地面に ならべ、お日さまは まひるに
    noon(on) {
      tweens = []; clearSun(); G.noon = on; pole.scale.y = on ? TALL : 1; ball.scale.y = on ? 1 / TALL : 1
      if (!on) return
      for (const [key, x] of [['summer', -.36], ['spring', -.64], ['winter', .38], ['autumn', .66]]) {
        const to = SEASONS[key] || AUTUMN, len = 1.3 * TALL / Math.tan(rad(to.alt)), m = new THREE.Group(); marks.add(m); m.position.set(x, .035, -.3)
        add(m, new THREE.PlaneGeometry(.17, 1), B(to.color), [0, 0, len / 2], [-Math.PI / 2, 0, 0], [1, len, 1]); add(m, new THREE.CircleGeometry(.13, 18), B(to.color), [0, .002, len], [-Math.PI / 2, 0, 0])
      }
      S.alt = SEASONS.spring.alt
    },
    setSun(alt) { S.alt = alt },
    // 指の 高さを お日さまの 高さに する
    dragSun(e, lo, hi) {
      const r = renderer.domElement.getBoundingClientRect(), yOf = a => (1 - noonPos(a).project(cam).y) / 2 * r.height
      const y0 = yOf(lo), y1 = yOf(hi), a = Math.round(clamp(lo + (e.clientY - r.top - y0) / (y1 - y0) * (hi - lo), lo, hi))
      S.alt = a; return a
    },
    reset() {
      tweens = []; rings.forEach(r => { r.visible = false }); Object.assign(G, { grow: 0, stir: 0, cooking: 0, cooked: false, soak: false, bathDone: false, food: [], wind: 0 }); treeG.userData.s = 1
      clearSun()
    },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.innerHTML = '' }
  }
  function clearSun() {
    G.noon = false; pole.scale.y = 1; ball.scale.y = 1   // かげ くらべの 見え方を のこさない
    paths.children.slice().forEach(m => { paths.remove(m); m.geometry.dispose(); m.material.dispose() }); for (const k in made) delete made[k]; marks.clear(); marks.userData = {}; Object.assign(S, { alt: 36, half: .72, k: .5, show: 1, warmth: 0 })
  }
  function drawPath(key, { alt, half }, color, r, dashed) {
    if (made[key]) return
    const pts = Array.from({ length: 41 }, (_, i) => sunPos(alt, half, i / 40))
    made[key] = add(paths, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 70, r, 6), B(color))
    // 秋は 点線：下の 春の 線が すき間から 見えて、同じ 道と 分かる
    if (dashed) { const g = made[key].geometry; g.setIndex(Array.from(g.index.array).filter((_, i) => Math.floor(i / 36 / 3) % 2 === 0)) }
  }

  const size = () => { W = el.clientWidth; H = el.clientHeight; if (W && H) renderer.setSize(W, H) }
  const ro = new ResizeObserver(size); ro.observe(el); size()

  let raf, last = performance.now(); const tmp = new THREE.Color(), bub = V()
  const loop = now => {
    raf = requestAnimationFrame(loop)
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = now / 1000, w = still ? 0 : t
    // うごき
    const run = tweens; tweens = []
    const keep = run.filter(x => { if (now < x.t0) return true; const p = x.dur ? Math.min(1, (now - x.t0) / x.dur) : 1; x.fn(p); if (p < 1) return true; x.ok(); return false }); tweens = keep.concat(tweens)
    // カメラ
    const v = G.noon ? VIEWS.noon : VIEWS[G.mode], f = snap || still ? 1 : 1 - Math.exp(-dt * 4.2); snap = false
    view.at.lerp(bub.set(...v.at), f); view.dir.lerp(bub.set(...v.dir), f); view.hw = lerp(view.hw, v.hw, f); view.hh = lerp(view.hh, v.hh, f); view.fov = lerp(view.fov, v.fov || 36, f); cam.fov = view.fov; view.top = lerp(view.top, inset.top, f); view.bottom = lerp(view.bottom, inset.bottom, f)
    if (W && H) {
      const rh = Math.max(120, H - view.top - view.bottom), tan = Math.tan(rad(cam.fov / 2)), d = Math.max(view.hw / (tan * W / rh), view.hh / tan)
      bub.copy(view.dir).normalize(); if (G.mode === 'title') bub.x += Math.sin(w * .25) * .06
      cam.position.copy(view.at).addScaledVector(bub, d); cam.lookAt(view.at); cam.setViewOffset(W, rh, 0, -view.top, W, H); cam.updateMatrixWorld()
    }
    // 空
    const low = G.mode === 'sun' ? 1 - clamp(Math.cos((S.k - .5) * Math.PI) * 3, 0, 1) : 0, sf = still ? 1 : 1 - Math.exp(-dt * 5)
    skyNow.a.lerp(tmp.set(sky[0]), sf); skyNow.b.lerp(tmp.set(low > .3 ? SKY.dusk[1] : sky[1]), sf); skyNow.c.lerp(tmp.set(low > .3 ? 0xffb070 : sky[3]), sf); skyNow.l = lerp(skyNow.l, sky[2] * (1 - low * .15), sf)
    skyU.a.value.copy(skyNow.a); skyU.b.value.copy(skyNow.b); light.color.copy(skyNow.c); hemi.intensity = 1.75 * skyNow.l; fill.intensity = .75 * skyNow.l; stars.material.opacity = clamp((.95 - skyNow.l) * 2.2, 0, .8)
    paper.color.setHex(G.mode === 'pot' ? 0xffd98a : 0xfff3cf)
    // お日さまと かげ（かげの 長さ＝ぼうの 高さ ÷ tan(お日さまの 高さ)）
    const pos = G.noon ? noonPos(S.alt) : sunPos(S.alt, S.half, S.k); sun.position.copy(pos)
    // お日さまの 道と 東西の ふだを、画面の 横はば いっぱいに あわせる
    if (G.mode === 'sun' && W && H) {
      const halfW = (cam.position.z - FAR_Z) * Math.tan(rad(cam.fov / 2)) * W / Math.max(120, H - view.top - view.bottom)
      const spread = halfW * .9 / (Math.sin(SEASONS.summer.half) * 32)
      paths.scale.x = spread; sun.position.x *= spread
      signs.forEach((g, i) => { const sw = halfW * .28; g.position.set((i ? 1 : -1) * (halfW - sw * .55), -6, FAR_Z); g.scale.set(sw, sw * .375, 1) })
    } if (G.mode === 'title' || G.mode === 'open') sun.position.set(G.mode === 'open' ? .05 : .15, G.mode === 'open' ? 2.35 : 2.5, -3.2)
    sun.scale.setScalar(Math.max(.001, S.show * (1 + Math.sin(w * 2) * .03)) * (G.mode === 'sun' ? 7.5 : 1)); rays.rotation.z = w * .35; sun.lookAt(cam.position)
    const hh = Math.cos((S.k - .5) * Math.PI), alt = Math.max(.24, rad(S.alt * hh)), len = G.noon ? 1.3 * TALL / Math.tan(alt) : Math.min(3.4, 1.3 / Math.tan(alt)), side = -(S.k - .5) * 2.4, dx = Math.sin(side), dz = Math.cos(side)   // 朝は 西へ、夕方は 東へ のびる
    shade.scale.y = len; shade.rotation.z = side; shade.position.set(dx * len / 2, .03, -.3 + dz * len / 2); tip.position.set(dx * len, .032, -.3 + dz * len)
    shade.material.opacity = tip.material.opacity = .62 * S.show * (1 - low * .4)
    const L = G.mode === 'sun' ? bub.set(-dx * Math.cos(alt), Math.sin(alt), -dz * Math.cos(alt)) : G.mode === 'title' || G.mode === 'open' ? bub.set(-.12, .58, -.82) : G.mode === 'pot' ? bub.set(-.55, .8, .25) : bub.set(-.5, .85, .35)
    light.target.position.set(view.at.x, 0, .2); light.position.copy(light.target.position).addScaledVector(L.normalize(), 16); light.intensity = 1.7 * skyNow.l * (G.mode === 'sun' ? S.show * (1 - low * .5) : 1)
    // けしき
    seaTex.offset.set(w * .008, w * .012); drift.forEach((c, i) => { c.position.x = ((c.position.x + (still ? 0 : dt * (.18 + i * .05)) + 24) % 48) - 24 }); sway.forEach((s, i) => { s.rotation.z = Math.sin(w * 1.1 + i) * .025 })
    const wind = G.wind || 0; treeG.scale.setScalar(treeG.userData.s || 1); crown.rotation.z = Math.sin(w * 1.4) * .015 + wind * .1; sapling.rotation.z = Math.sin(w * 1.7) * .04 - wind * .25 + Math.sin(w * 20) * .03 * wind
    if (G.mode === 'pick') fruits.forEach((f, i) => { if (f.visible && i < 5) { f.scale.setScalar(1.12 + Math.sin(w * 3 + i * 1.3) * .07); f.rotation.z = Math.sin(w * 2 + i) * .12 } })
    // おけ
    floats.forEach((f, i) => { if (f.position.y < .7 && G.mode === 'bath') { const a = i * 1.257 + G.spin * .8 + w * .12, r = G.soak ? .98 : .72; f.position.set(Math.cos(a) * r, .6 + Math.sin(w * 2 + i) * .03, Math.sin(a) * r); f.rotation.set(Math.sin(w + i) * .2, a, 0) } })
    paddle.position.set(Math.cos(G.spin) * .45, .35, Math.sin(G.spin) * .45); paddle.rotation.set(-.25 * Math.sin(G.spin), 0, .3 * Math.cos(G.spin))
    ripples.forEach((r, i) => { const k = (w * .28 + i / 3) % 1; r.scale.setScalar(.2 + k * 1.0); r.material.opacity = .5 * (1 - k) })
    gloom.forEach((c, i) => { c.position.x = c.userData.p[0] + Math.sin(w * .8 + i * 2) * .1; c.position.y = c.userData.p[1] + Math.sin(w * 1.3 + i) * .05 })
    if (!still) { if (G.mode === 'bath' && Math.random() < dt * 7) emit(1, V(0, .7, 1.2), { c: 0xffffff, sp: .12, up: .55, life: 1.9, size: .3, grow: .3, op: .4, at: .7 })
      if (G.mode === 'pot' && Math.random() < dt * (G.cooked ? 9 : 3)) emit(1, V(0, 1.15, 1.2), { c: 0xffffff, sp: .12, up: .6, life: 1.8, size: .28, grow: .35, op: .42, at: .45 })
      if (G.mode === 'pot' && G.cooked && Math.random() < dt * 5) emit(1, V(BOWL[Math.floor(Math.random() * 3)], .85, 2.75), { c: 0xffffff, sp: .05, up: .45, life: 1.1, size: .18, op: .5, at: .05 })
      if (G.mode === 'grow' && G.grow === 3 && Math.random() < dt * 3) emit(1, V(-1.9 + Math.random() * 1.4 - .7, 1.6, 0), { c: GOLD, sp: .15, up: .4, life: 1.4, size: .1 })
      if (G.warm < 2 && !G.soak && (G.mode === 'open' || G.mode === 'bath') && Math.random() < dt * 1.4) emit(2, wp(sara.r.head).add(V(.08, -.05, .3)), { c: 0xffffff, sp: .12, up: .15, vx: .3, life: 1, size: .14, grow: .3, op: .7, at: .02 }) }
    // なべ
    fire.forEach((c, i) => { c.scale.y = (1 + Math.sin(w * 11 + i * 2) * .18) * (.8 + G.cooking * .7) }); glow.intensity = G.mode === 'pot' ? 1.6 + G.cooking * 2.4 + Math.sin(w * 13) * .3 : 0
    foods.forEach((g, i) => { if (g.visible && !G.cooked && Math.abs(g.position.y - .97) < .06) g.position.y = .97 + Math.sin(w * 2.2 + i) * .02 })
    // キャラ
    const cold = G.mode === 'title' ? .3 : clamp(1 - G.warm / 3, 0, 1)
    for (const [a, i] of [[sara, 0], [shizu, 1]]) {
      animateRig(a.r, still ? 1 : t, a.walk && !still, i * 2); a.r.g.rotation.z = a.tilt
      a.r.g.position.set(i || still || G.soak || a.tilt ? 0 : Math.sin(t * 34) * .014 * cold, a.y + a.jump, 0)
      const red = G.soak || (G.mode === 'pot' && G.cooked) || G.warm > 2 ? 1 : G.warm / 4
      a.cheeks.forEach(m => { m.color.copy(a.col).lerp(tmp.set(0xff5f5f), red * .85); m.opacity = .7 + red * .3 })
    }
    if (G.soak) { sara.hold.position.y = -.18 + Math.sin(w * 1.8) * .025; sara.r.neck.rotation.x = -.05 } else sara.r.neck.rotation.x = 0
    // つぶ
    for (const s of pool) { const u = s.userData; if (u.life <= 0) continue; u.life -= dt; if (u.life <= 0) { s.visible = false; continue } u.v.y -= u.g * dt; s.position.addScaledVector(u.v, dt); const k = u.life / u.max; s.material.opacity = u.op * Math.min(1, k * 2); s.scale.setScalar(u.size + u.grow * (1 - k)) }
    renderer.render(scene, cam)
    // ふきだしの 場所
    if (fx.bubble) { bub.copy(wp(sara.r.head)); bub.y += .38; bub.project(cam); fx.bubble((bub.x + 1) / 2 * W, (1 - bub.y) / 2 * H, W) }
  }
  enter('title'); raf = requestAnimationFrame(loop)
  return api
}
