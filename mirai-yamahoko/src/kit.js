// 小さい部品を 1つの メッシュに まとめる 道具（スマホで 軽く うごかすため）
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3(), C = new THREE.Color()
export const lambert = new THREE.MeshLambertMaterial({ vertexColors: true })
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true })
export const G = {
  box: (w, h, d) => new THREE.BoxGeometry(w, h, d),
  cyl: (a, b, h, n = 12, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open),
  ball: (r, n = 12) => new THREE.SphereGeometry(r, n, Math.max(6, n * .7 | 0)),
  blob: (r, d = 1) => new THREE.IcosahedronGeometry(r, d),
  torus: (r, t, n = 20, a = Math.PI * 2) => new THREE.TorusGeometry(r, t, 8, n, a),
  // 切妻屋根（棟は x 方向）
  gable: (w, h, d) => { const s = new THREE.Shape(); s.moveTo(-d / 2, 0); s.quadraticCurveTo(-d / 5, h * .42, 0, h); s.quadraticCurveTo(d / 5, h * .42, d / 2, 0); s.lineTo(d / 2, -.14); s.lineTo(-d / 2, -.14); const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 5 }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return g },
}
export class Batch {
  constructor() { this.a = [] }
  add(geo, color, x = 0, y = 0, z = 0, o = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1')
    g.applyMatrix4(M.compose(P.set(x, y, z), Q.setFromEuler(E.set(o.rx || 0, o.ry || 0, o.rz || 0)), S.set(o.sx || 1, o.sy || 1, o.sz || 1)))
    C.set(color); const n = g.attributes.position.count, c = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { c[i * 3] = C.r; c[i * 3 + 1] = C.g; c[i * 3 + 2] = C.b }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); this.a.push(g); return this
  }
  box(w, h, d, c, x, y, z, o) { return this.add(G.box(w, h, d), c, x, y, z, o) }
  cyl(a, b, h, c, x, y, z, o = {}) { return this.add(G.cyl(a, b, h, o.n || 12), c, x, y, z, o) }
  ball(r, c, x, y, z, o = {}) { return this.add(G.ball(r, o.n || 12), c, x, y, z, o) }
  // 別の Batch を 場所を かえて 入れる
  put(b, x, y, z, ry = 0, s = 1) { const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)); b.a.forEach(g => this.a.push(g.clone().applyMatrix4(m))); return this }
  mesh(mat = lambert, cast = true, recv = true) { const m = new THREE.Mesh(mergeGeometries(this.a), mat); m.castShadow = cast; m.receiveShadow = recv; return m }
}
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
let halo
export function glow(color, size, op = .55) {
  halo ||= canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64) })
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.scale.setScalar(size); return s
}
// 町の人（高さ やく2.1）。pull=true は 綱を にぎる 形。前は +z
export function person({ robe = 0x2f4f8a, sash = 0xe9c46a, hair = 0x3a2a24, skin = 0xf1c9a5, band = 0xffffff, pull = false, up = false, bun = false } = {}) {
  const b = new Batch()
  ;[-.17, .17].forEach(x => { b.cyl(.12, .11, .6, 0xf5efe2, x, .32, 0); b.ball(.14, 0x5a4636, x, .07, .05, { sz: 1.4, sy: .6 }) })
  b.cyl(.3, .46, .95, robe, 0, .98, 0); b.cyl(.38, .4, .15, sash, 0, .84, 0)
  b.box(.1, .55, .04, 0xffffff, -.1, 1.2, .33, { rz: .16, rx: -.16 }).box(.1, .55, .04, 0xffffff, .1, 1.2, .33, { rz: -.16, rx: -.16 })
  b.ball(.4, skin, 0, 1.76, 0, { n: 16 })
  b.add(new THREE.SphereGeometry(.42, 16, 10, 0, 6.29, 0, 1.45), hair, 0, 1.8, -.03, { rx: -.28 })
  if (bun) b.ball(.17, hair, 0, 2.17, -.18)
  if (band) b.add(G.torus(.4, .045), band, 0, 1.92, 0, { rx: Math.PI / 2 - .12 })
  ;[-.14, .14].forEach(x => { b.ball(.05, 0x1e1410, x, 1.78, .37, { sy: 1.35, n: 8 }); b.ball(.07, 0xf3a0a0, x * 1.75, 1.67, .32, { sy: .6, sz: .5, n: 8 }) })
  b.add(G.torus(.06, .013, 8, Math.PI), 0x7a4a3a, 0, 1.66, .385, { rz: Math.PI })
  ;[-1, 1].forEach(s => {
    if (up) { b.cyl(.1, .12, .62, robe, s * .45, 1.58, .05, { rz: -s * .5 }); b.ball(.12, skin, s * .62, 1.92, .05) }
    else if (pull) { b.cyl(.1, .13, .6, robe, s * .3, 1.2, .3, { rx: Math.PI / 2 - .25, rz: s * -.25 }); b.ball(.12, skin, s * .2, 1.08, .62) }
    else { b.cyl(.1, .13, .6, robe, s * .42, 1.12, .04, { rz: s * .3 }); b.ball(.12, skin, s * .52, .8, .06) }
  })
  return b
}
