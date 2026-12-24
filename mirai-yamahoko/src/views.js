// 町の場面で「ことば」「にてる？ちがう？」ごとに 切りかわる 景色（どれも かんたんな形の 絵）
import * as THREE from 'three'
import { buildHuman, makeCharacter } from '../../shared/characters/3d/chars3d.js'

export function makeViews({ scene, M, box, cyl, ball, roofShape, house }) {
  const root = new THREE.Group(); root.position.set(300, 0, 0); scene.add(root); root.visible = false
  const views = {}, bubbles = {}, movers = []
  const V = (id, sky, ground, cam) => { const g = new THREE.Group(); root.add(g); g.visible = false; box(g, 90, .2, 90, ground, 0, -.11, 0); views[id] = { g, sky: new THREE.Color(sky), cam }; return g }
  const person = (g, x, z, robe, act, ry = 0, scale = 1.1, hair = 0x2a1a14) => { const h = buildHuman({ robe, belt: 0xfff4dd, hair, scale }); h.g.position.set(x, 0, z); h.g.rotation.y = ry; g.add(h.g); movers.push({ h, act, i: movers.length }); return h }
  const sign = (text, w, h, bg, fg) => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); x.fillStyle = bg; x.beginPath(); x.roundRect ? x.roundRect(6, 6, 500, c.height - 12, 60) : x.rect(6, 6, 500, c.height - 12); x.fill(); x.fillStyle = fg; let f = c.height * .5; x.font = `900 ${f}px sans-serif`; while (x.measureText(text).width > 440) x.font = `900 ${f -= 4}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, c.height / 2 + 4); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t }
  const bubble = (id, g, text, x, y, z) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sign(text, 4.4, 1.3, '#ffffff', '#3a2a00'), depthTest: false })); s.scale.set(4, 1.18, 1); s.position.set(x, y, z); s.renderOrder = 9; g.add(s); bubbles[id] = s }
  const noren = (g, x, y, z, w, c) => { for (let i = 0; i < 4; i++) box(g, w / 4 - .08, 1, .06, c, x - w / 2 + w / 8 + i * w / 4, y, z) }
  const lamp = (g, x, y, z, c = 0xffd28a) => { const l = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), new THREE.MeshBasicMaterial({ color: c })); l.scale.y = 1.35; l.position.set(x, y, z); g.add(l) }
  const flower = (g, x, y, z) => { for (let i = 0; i < 5; i++) ball(g, .17, 0xe8384f, x + Math.cos(i * 1.256) * .2, y + Math.sin(i * 1.256) * .2, z); ball(g, .11, 0xffd84a, x, y, z + .14) }
  const shisa = (g, x, y, z) => { const s = new THREE.Group(); s.position.set(x, y, z); g.add(s); ball(s, .42, 0xd8743a, 0, .3, 0); ball(s, .36, 0xd8743a, 0, .85, .1); for (const k of [-.14, .14]) ball(s, .07, 0xfff4dd, k, .94, .42); box(s, .34, .08, .06, 0x6b2a14, 0, .72, .43); for (let i = 0; i < 7; i++) ball(s, .13, 0x8a3d1f, Math.cos(i * .52) * .38, .85 + Math.sin(i * .52) * .38, -.04) }
  const redRoofShop = g => { box(g, 7, 3, 2.6, 0xf2e6c8, 0, 1.5, -2.6); roofShape(g, 9.2, 1.6, 4.6, 0xc4502e, 0, 3.75, -2.6); box(g, 4.4, 2, .08, 0x5a3a24, 0, 1.1, -1.28); for (let i = 0; i < 12; i++) box(g, .9, .5 + (i % 3) * .08, .8, i % 2 ? 0xa59c8c : 0xbab2a0, (i < 6 ? -8 : 3.6) + (i % 6) * .9, .3, -1.6) }
  const machiyaShop = g => { box(g, 7.4, 3.2, 2.4, 0x8a5a38, 0, 1.6, -2.6); roofShape(g, 9.4, 1.3, 4.2, 0x3d4352, 0, 3.75, -2.6); box(g, 4.6, 2.1, .08, 0x3b2618, 0, 1.15, -1.38); for (const x of [-3.2, -2.9, -2.6, 2.6, 2.9, 3.2]) box(g, .09, 2.2, .08, 0xd9b88a, x, 1.2, -1.34) }

  { const g = V('kyo-thanks', 0xf2b98a, 0x9c8d7a, [[0, 2, 0], [.1, .28, 1], 3.5, 4.2]); machiyaShop(g); noren(g, 0, 2.3, -1.2, 4.4, 0x27406e); box(g, 3.4, .8, 1, 0x6b4226, .6, .4, 0)
    for (let i = 0; i < 9; i++) ball(g, .17, [0xf6a5c0, 0x9fd07a, 0xfff4dd][i % 3], -.7 + (i % 5) * .6, .96, i < 5 ? .2 : -.2)
    person(g, .8, -.8, 0x6a4c93, 'bow'); person(g, -2.2, .9, 0x2a9d8f, 'idle', .9, .95); lamp(g, -3.1, 2.4, -.9); lamp(g, 3.1, 2.4, -.9); bubble('kyo-thanks', g, 'おおきに', .5, 3.45, .6) }
  { const g = V('oki-thanks', 0x8fd6ee, 0xe8d9ae, [[0, 2, 0], [-.1, .28, 1], 3.5, 4.2]); redRoofShop(g); box(g, 3.4, .8, 1, 0xc08a4a, .6, .4, 0)
    for (let i = 0; i < 10; i++) ball(g, .2, 0xc9822f, -.7 + (i % 5) * .6, .98, i < 5 ? .2 : -.22)
    for (let i = 0; i < 6; i++) ball(g, .26, 0xf29b2e, -2.6 + (i % 3) * .34, .24 + Math.floor(i / 3) * .36, .3)
    person(g, .8, -.8, 0x24365e, 'bow', 0, 1.1, 0xf2efe9); person(g, -2, .9, 0xe76f51, 'idle', .9, .95); flower(g, -3, 2.1, -1.2); flower(g, 3, 1.6, -1.2); bubble('oki-thanks', g, 'にふぇーでーびる', .5, 3.45, .6) }
  { const g = V('kyo-welcome', 0xd9a0b0, 0x9c8d7a, [[0, 2.1, 0], [-.35, .3, 1], 3.6, 4.2]); machiyaShop(g); noren(g, 0, 2.3, -1.2, 3, 0xa83a2b)
    for (const x of [-2.2, 2.2]) lamp(g, x, 2.2, -.9, 0xffb45a)
    cyl(g, .18, .24, 2.4, 0x5a3a24, 4, 1.2, 0, 7); for (let i = 0; i < 14; i++) ball(g, .55, i % 2 ? 0xd9432f : 0xf08a2e, 4 + Math.cos(i * 2.4) * 1.1, 2.6 + (i % 4) * .34, Math.sin(i * 2.4) * .8)
    person(g, .2, -.5, 0xb83a6b, 'wave'); for (let i = 0; i < 6; i++) box(g, 1.1, .05, .7, 0xb9ad98, (i % 2 ? .2 : -.2), .03, .6 + i * .8); bubble('kyo-welcome', g, 'おいでやす', .2, 3.45, .6) }
  { const g = V('oki-welcome', 0x7fcbe8, 0xe8d9ae, [[0, 2.1, 0], [.35, .3, 1], 3.6, 4.2]); redRoofShop(g)
    for (const x of [-2.4, 2.4]) { box(g, 1, 1.3, 1, 0xbab2a0, x, .65, .2); shisa(g, x, 1.3, .2) }
    for (let i = 0; i < 9; i++) { const x = (i < 5 ? -4.6 : 3.6) + (i % 4) * .4; ball(g, .5, 0x2f7d4a, x, .6 + (i % 3) * .4, -.6); flower(g, x, .8 + (i % 3) * .5, 0) }
    person(g, 0, -.3, 0xe9a23b, 'wave'); bubble('oki-welcome', g, 'めんそーれ', 0, 3.45, .6) }

  // 1) 昔の都：京都御所 → 首里城
  { const g = V('c0q', 0xbfe0f0, 0xd9d2c0, [[0, 2.2, -1], [.3, .34, 1], 3.6, 6])
    box(g, 14, 1.3, .5, 0xf4eedc, 0, .65, 1.6); box(g, 14.2, .25, .9, 0x3d4352, 0, 1.4, 1.6)
    for (const x of [-1.5, 1.5]) cyl(g, .22, .22, 2.4, 0x5a3a24, x, 1.2, 2, 8); roofShape(g, 5, 1.1, 2.4, 0x3d4352, 0, 2.95, 2)
    box(g, 9, 2.4, 3, 0xf4eedc, 0, 1.2, -4); for (let i = -4; i <= 4; i++) cyl(g, .13, .13, 2.4, 0x5a3a24, i * 1.05, 1.2, -2.4, 8); roofShape(g, 13, 2.8, 6.4, 0x4a4038, 0, 3.8, -4)
    for (const x of [-7, -5.6, 5.6, 7]) { cyl(g, .16, .22, 2, 0x5a3a24, x, 1, -.6, 6); for (let i = 0; i < 3; i++) ball(g, .8 - i * .18, 0x2f6b46, x + (i % 2 ? .4 : -.2), 2 + i * .6, -.6) } }
  { const g = V('c0a', 0x8fd6ee, 0xe8d9ae, [[0, 2.4, -1], [-.3, .34, 1], 3.6, 5.6])
    for (let i = -7; i <= 7; i++) box(g, 1, .7 + (i % 2) * .1, 1, i % 2 ? 0xa59c8c : 0xbab2a0, i, .36, 1.8)
    for (let i = 0; i < 4; i++) box(g, 3 - i * .2, .2, .6, 0xd9c9a0, 0, .1 + i * .2, .6 - i * .5)
    box(g, 9, 2.6, 3, 0xc0392b, 0, 2, -3.4); box(g, 9.4, .7, 3.4, 0xbab2a0, 0, .35, -3.4)
    for (let i = -4; i <= 4; i++) cyl(g, .14, .14, 2.6, 0x8e1f16, i * 1.05, 2, -1.8, 8)
    roofShape(g, 12.4, 1.2, 6, 0xd0482c, 0, 3.9, -3.4); box(g, 6.4, 1, 2.4, 0xc0392b, 0, 4.6, -3.4); roofShape(g, 9, 1.8, 4.6, 0xd0482c, 0, 5.9, -3.4)
    box(g, 2.6, .16, 1.2, 0xd9a520, 0, 3.4, -1.3); for (const x of [-2.4, 2.4]) { cyl(g, .16, .16, 2.6, 0xd9a520, x, 1.9, -.9, 8); ball(g, .3, 0x3f9a55, x, 3.3, -.9) } }

  // 2) まわりは 海？：山に かこまれた 町 → 海に かこまれた 島（上から）
  { const g = V('c1q', 0xbfe0f0, 0x6f8f62, [[0, .5, -1], [0, 1.15, 1], 8, 8.6])
    box(g, 10, .1, 13, 0xb9ad98, 0, .04, 0)
    for (let i = -4; i <= 4; i += 1.6) for (let k = -5; k <= 5; k += 1.7) { box(g, 1, .55, 1.1, (i + k) % 2 > 0 ? 0xd8c3a0 : 0xe8ddc4, i, .35, k); roofShape(g, 1.3, .4, 1.4, 0x3d4352, i, .82, k) }
    box(g, .8, .12, 13, 0x4f9bc4, 4.9, .08, 0)
    const hill = (x, z, r, h) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), M((x + z) % 2 > 0 ? 0x3f6b4a : 0x4f7d55)); m.position.set(x, h / 2, z); g.add(m) }
    for (let i = -3; i <= 3; i++) hill(i * 2.4, -8.6 - (i % 2) * .6, 2.3, 3.6 + (i % 2 ? .8 : 0))
    for (let k = -3; k <= 2; k++) { hill(-7.6, k * 2.4, 2, 3); hill(7.6, k * 2.4, 2, 3) } }
  { const g = V('c1a', 0x9fdcf0, 0x2a9fc4, [[0, .4, 0], [0, 1.15, 1], 8, 8])
    const blob = (x, z, r, c, y) => cyl(g, r, r, .3, c, x, y, z, 14)
    ;[[0, 0, 3], [1.6, -2.6, 2.4], [2.6, -4.6, 1.6], [-.8, 2.6, 2.2], [-1.6, 4.6, 1.3]].forEach(([x, z, r]) => { blob(x, z, r + .4, 0xf2dfa8, .05); blob(x, z, r - .2, 0x5da55a, .2) })
    for (let i = 0; i < 9; i++) { const x = -1.6 + (i % 3) * 1.4, z = -2 + Math.floor(i / 3) * 1.8; box(g, .7, .4, .7, 0xf2e6c8, x, .55, z); roofShape(g, 1, .4, 1, 0xc4502e, x, .95, z) }
    const waves = []; for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 5.2 + (i % 5); waves.push(box(g, .8, .06, .14, 0xdff6ff, Math.cos(a) * r, .1, Math.sin(a) * r)) }
    for (const [x, z] of [[-5, -2], [5.2, 2], [4.4, -1]]) { box(g, 1.2, .35, .5, 0x8a5a33, x, .25, z); const s = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.2, 3), M(0xffffff)); s.position.set(x, 1, z); g.add(s) }
    views.c1a.tick = t => waves.forEach((w, i) => { w.scale.x = .6 + .5 * Math.abs(Math.sin(t * 1.5 + i)) }) }

  // 3) みんなで ささえる 祭り：夜の 山鉾 → 那覇の 大つな引き
  { const g = V('c2q', 0x26275a, 0x6a5a58, [[0, 3.6, 0], [.35, .18, 1], 4.8, 4.4])
    box(g, 2.6, .35, 2.6, 0x6b4226, 0, 1.4, 0); for (const x of [-1.6, 1.6]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.75, .13, 8, 20), M(0x3b2618)); w.rotation.y = Math.PI / 2; w.position.set(x, .88, 0); g.add(w) }
    box(g, 2.6, 2.4, 2.4, 0x8e1f2f, 0, 2.8, 0); box(g, 2.7, .2, 2.5, 0xd9a520, 0, 4.05, 0); roofShape(g, 4, 1.2, 3.8, 0x2c3e6b, 0, 5.3, 0); cyl(g, .07, .09, 3, 0x8a5a33, 0, 7.2, 0, 6); ball(g, .24, 0xffd84a, 0, 8.7, 0)
    for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) lamp(g, (i - r / 2) * .55, 4.5 - r * .68, 1.45)
    for (const x of [-4.4, 4.4]) { house(g, x * 1.25, -2, 0x9a6b45, 0x3d4352); for (let i = 0; i < 3; i++) lamp(g, x, 2.2, -1 + i * 1.3, 0xff9a5a) }
    for (let i = 0; i < 10; i++) person(g, -3.6 + i * .8, 2.4 + (i % 3) * .5, [0x27406e, 0xb83a6b, 0x2a9d8f, 0x6a4c93, 0xe9a23b][i % 5], 'idle', Math.PI, .8) }
  { const g = V('c2a', 0x8fd6ee, 0xd9c9a0, [[0, 2.8, 0], [.15, .42, 1], 4.4, 5.6])
    const rope = cyl(g, .55, .55, 18, 0xd8b96a, 0, .75, 0, 12); rope.rotation.z = Math.PI / 2
    for (let i = -8; i <= 8; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.57, .07, 6, 16), M(0xb8934a)); t.rotation.y = Math.PI / 2 + .35; t.position.set(i, .75, 0); g.add(t) }
    for (let i = 0; i < 14; i++) person(g, -5.2 + i * .8, i % 2 ? 1.1 : -1.1, [0x24365e, 0xb83a2b, 0xfff4dd, 0x2a9d8f][i % 4], 'pull', i % 2 ? Math.PI : 0, .8)
    for (const [x, c] of [[-3.8, '#b83a2b'], [0, '#24365e'], [3.8, '#2f6b4f']]) { cyl(g, .09, .09, 5.4, 0x3b2618, x, 2.7, -2.4, 6); cyl(g, .7, .45, .8, 0xfff4dd, x, 5.6, -2.4, 10); cyl(g, .8, .8, .16, 0xd9a520, x, 6.1, -2.4, 10); ball(g, .32, 0xe8384f, x, 6.5, -2.4); const f = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.2), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); f.position.set(x, 3.8, -2.3); g.add(f); person(g, x, -2.1, 0x24365e, 'idle', 0, .85) } }

  const guide = makeCharacter('sarabanji'); guide.g.scale.setScalar(1.3); root.add(guide.g)
  const spot = { 'kyo-thanks': [2.8, 1, -.5], 'oki-thanks': [2.8, 1, -.5], 'kyo-welcome': [-2.6, 1.4, .5], 'oki-welcome': [-1.4, 1.6, .3], c0q: [-3.6, 3, .4], c0a: [3.6, 3, -.4] }

  let cur = null
  return {
    root,
    show(name, say) {
      const changed = name !== cur; cur = name && views[name] ? name : null
      root.visible = !!cur
      Object.entries(views).forEach(([k, v]) => { v.g.visible = k === cur })
      Object.entries(bubbles).forEach(([k, b]) => { b.visible = k === cur && !!say })
      guide.g.visible = !!spot[cur]; if (spot[cur]) { guide.g.position.set(spot[cur][0], 0, spot[cur][1]); guide.g.rotation.y = spot[cur][2] }
      return changed
    },
    view() { const v = views[cur]; if (!v) return null; const [look, dir, half, wide] = v.cam; return { sky: v.sky, look: [look[0] + 300, look[1], look[2]], dir, half, wide } },
    tick(t, calm) {
      if (!cur) return
      if (calm) t = 0
      movers.forEach(({ h, act, i }) => {
        if (act === 'bow') { const k = Math.max(0, Math.sin(t * 2.2)); if (h.body) h.body.rotation.x = k * .45 }
        else if (act === 'wave') { h.arms[1].rotation.z = 2.4 + Math.sin(t * 7) * .35 }
        else if (act === 'pull') { h.arms.forEach(a => { a.rotation.x = -1.2 }); h.g.position.y = Math.abs(Math.sin(t * 4 + (i % 2))) * .16 }
        else h.g.position.y = Math.abs(Math.sin(t * 2 + i)) * .06
      })
      views[cur].tick?.(t)
    },
  }
}
