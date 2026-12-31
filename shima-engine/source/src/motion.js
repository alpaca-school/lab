// 「動いている」感じを作る部品：流れる波・船のあと・しぶき・雲
import * as THREE from 'three'

export const wrap = (x, span) => ((x % span) + span) % span - span / 2
const B = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })
const make = (scene, n, geo, mat) => Array.from({ length: n }, () => { const m = new THREE.Mesh(geo, mat); scene.add(m); return m })

// 水面の 白い線が うしろ（左）へ 流れる
export function flowSea(scene, { y, z0, z1, n = 44, span = 36, color = 0xbfe6f2, opacity = .5 }) {
  const lines = make(scene, n, new THREE.BoxGeometry(1.3, .03, .09), B(color, opacity))
  lines.forEach((m, i) => m.position.set(0, y, z0 + (i * 7.3) % (z1 - z0)))
  return (off, go = 0) => lines.forEach((m, i) => { m.position.x = wrap(i * 5.7 - off, span); m.scale.x = .6 + go })
}

// 船の うしろの あわと、へさきの しぶき
export function wake(scene) {
  const mat = B(0xffffff, 0), foam = make(scene, 26, new THREE.SphereGeometry(.2, 10, 6), mat)
  const drop = make(scene, 8, new THREE.SphereGeometry(.09, 6, 4), mat)
  return (off, go, { back, front, y, z, size = 1, len = 3 }) => {
    mat.opacity = Math.min(.85, go)
    foam.forEach((m, i) => {
      const q = (off * .3 + i / foam.length) % 1, n = Math.sin(i * 12.9) * .5
      m.position.set(back - q * len * size + n * .3 * size, y, z + (i % 2 ? 1 : -1) * (.12 + q * .7) * size)
      const k = (1 - q * .65) * (.7 + Math.abs(n)) * size
      m.scale.set(k * 1.5, k * .4, k * .8)
    })
    drop.forEach((m, i) => {
      const q = (off * .8 + i / drop.length) % 1
      m.visible = go > .05
      m.position.set(front - q * .9 * size, y + Math.sin(q * Math.PI) * .55 * size, z + (i % 2 ? .4 : -.4) * size)
      m.scale.setScalar(size)
    })
  }
}

// ゆっくり 流れる 雲
export function clouds(scene, { y, z, color = 0xffffff, opacity = .85, n = 4, span = 40, size = 1 }) {
  const geo = new THREE.SphereGeometry(1, 12, 8), mat = B(color, opacity)
  const list = Array.from({ length: n }, (_, i) => {
    const g = new THREE.Group(); scene.add(g)
    for (const [x, dy, s] of [[-.9, 0, .7], [0, .25, 1], [1, 0, .65]]) { const m = new THREE.Mesh(geo, mat); m.position.set(x * size, dy * size, 0); m.scale.set(s * size, s * size * .55, s * size * .5); g.add(m) }
    return g
  })
  return t => list.forEach((g, i) => g.position.set(wrap(i * span / n + 3 - t * (.5 + i * .12), span), y + (i % 2) * 1.6 * size, z))
}
