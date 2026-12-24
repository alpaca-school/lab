// あわっち：水のあわの子（2026-12-24 追加／「みたらし あわだんご」）
// STYLE_GUIDE.md に合わせ、まるい形・白いハイライトの目・ピンクのほっぺ。
import * as THREE from 'three'

export function buildAwacchi() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const S = r => new THREE.SphereGeometry(r, 24, 18)
  const skin = new THREE.Mesh(S(.55), new THREE.MeshLambertMaterial({ color: 0xbfefff, transparent: true, opacity: .72, emissive: 0x2a7f96, emissiveIntensity: .25 }))
  skin.position.y = .6; body.add(skin)
  const basic = (color, extra) => new THREE.MeshBasicMaterial({ color, ...extra })
  const shine = new THREE.Mesh(S(.1), basic(0xffffff)); shine.position.set(-.24, .9, .42); shine.scale.set(1, 1.4, .4); body.add(shine)
  const eyes = [-.17, .17].map(x => {
    const e = new THREE.Mesh(S(.07), basic(0x1e1410)); e.position.set(x, .66, .53); e.scale.set(1, 1.3, .6); body.add(e)
    const h = new THREE.Mesh(S(.024), basic(0xffffff)); h.position.set(.02, .03, .06); e.add(h); return e
  })
  ;[-.32, .32].forEach(x => { const c = new THREE.Mesh(S(.08), basic(0xf7a9a8, { transparent: true, opacity: .8 })); c.position.set(x, .52, .47); c.scale.set(1.2, .65, .35); body.add(c) })
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(.07, .018, 8, 16, Math.PI), basic(0x5a4636)); mouth.position.set(0, .52, .55); mouth.rotation.z = Math.PI; body.add(mouth)
  return { g, body, eyes, legs: [], baseY: 0 }
}
