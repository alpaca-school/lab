import { useRef, useState } from 'react'
import * as THREE from 'three'
import { animateRig } from './chars/chars3d.js'
import { rig } from './hero.js'
import { M, aim, ball, box, glowM, rnd, rod, shade, sky, still, useScene } from './three.js'
import { FRUIT, bareTree, basket, bush, clouds, flakes, gajumaru, house, makeBoat, makeSea, makeTree, pine, stoneWall } from './props.js'
import { R } from './Ruby.jsx'
import { Hud, Sheet } from './ui.jsx'
import { NAMES, SCENES } from './story.js'
import { sfx } from './sound.js'

const at = (o, x, y, z, ry = 0, s) => { o.position.set(x, y, z); o.rotation.y = ry; if (s) o.scale.setScalar(s); return o }
// 登場人物を 立たせる
function cast(scene, list) {
  const c = {}
  list.forEach(([id, x, z, ry, s, y = 0]) => { const r = rig(id, s); at(r.g, x, y, z, ry); scene.add(r.g); if (y < .3) scene.add(shade((id === 'sarabanji' ? .44 : .5) * r.g.scale.x, x, z, y + .035)); c[id] = r })
  return c
}
const sprout = (scene, n, x, z) => [...Array(n)].map((_, i) => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.05), glowM(0xfff2a8)); s.userData = { a: i * .9, h: (i * .618) % 1, x, z }; scene.add(s); return s })
const swirl = (list, t, r = 1.3, h = 2.4) => list.forEach(s => { const u = s.userData, k = still() ? 0 : t; s.position.set(u.x + Math.cos(u.a + k * .5) * r, .4 + ((u.h + k * .08) % 1) * h, u.z + Math.sin(u.a + k * .5) * r * .6) })

function village(scene, { mode }) {
  sky(scene, '#8fd3f0', '#d8f1f5', '#fdf3dc')
  const cl = clouds(scene, [[-4, 6.2, -12, 1.2], [4.5, 7, -13, 1.5]])
  const sea = makeSea(0x2bb3a3); sea.position.set(0, -.5, -30); scene.add(sea)
  scene.add(at(rod(11, 11, .4, 0xb7dc98), 0, -.2, 0), at(rod(3, 3, .04, 0xf4e3c3), 0, .01, .6))
  scene.add(at(house(), -2, 0, -2.3, .18), at(gajumaru(), 3.3, 0, -3.4), at(stoneWall(12, 9), .6, 0, -4.4), at(bush(), -2.9, 0, .1), at(bush(0xff7a6b), 2.9, 0, -.6, .5, .8))
  // シークヮーサー：小さい 黄色い 実
  const tree = makeTree({ fruit: 8, size: .12, fc: 0xf2c230 }); at(tree.g, 1.25, 0, -1.5, 0, mode === 'after' ? .82 : 1); scene.add(tree.g, shade(1, 1.25, -1.5))
  let extra
  if (mode === 'after') { extra = makeTree({ fruit: 8 }); at(extra.g, -.35, 0, -1.2, 0, 1.12); scene.add(extra.g, shade(1.1, -.35, -1.2)); tree.g.position.set(2.2, 0, -2.2) }
  const c = cast(scene, mode === 'after' ? [['sarabanji', .55, 1.1, -.5, .8], ['kid0', -.75, 1, .6], ['kid1', -1.6, .7, .8], ['shizu', 1.7, .4, -.5, .8]] : [['sarabanji', -.4, 1.1, .5, .85], ['shizu', .95, .8, -.55, .85]])
  const seed = ball(.09, 0xd8a860, [.05, .09, 1.75], [1, .8, 1.3]); seed.visible = mode === 'back'; scene.add(seed)
  const sp = sprout(scene, 14, mode === 'back' ? .05 : mode === 'after' ? -.35 : 1.25, mode === 'back' ? 1.75 : -1.2)
  return {
    cast: c,
    shots: mode === 'before' ? [{ at: [-.2, 1.35, -.6], w: 2.7, h: 1.9 }, { at: [.2, 1.2, .2], w: 1.7, h: 1.6 }, { at: [.3, 1.1, .6], w: 1.6, h: 1.35 }, { at: [.2, 1, .9], w: 1.35, h: 1.15 }]
      : mode === 'back' ? [{ at: [.1, .95, 1.2], w: 1.6, h: 1.3, dir: [0, .4, 1] }, { at: [.3, 1.05, .7], w: 1.7, h: 1.5 }, { at: [0, 1.3, 0], w: 2.4, h: 1.75 }]
        : [{ at: [0, 1.6, -.3], w: 2.5, h: 1.95 }, { at: [-.3, 1.15, .6], w: 1.9, h: 1.45 }, { at: [0, 1.3, .1], w: 2.4, h: 1.65 }],
    frame(t, dt, line) {
      cl(t); sea.userData.move(t); if (!still()) { tree.crown.rotation.z = Math.sin(t * 1.1) * .025; if (extra) extra.crown.rotation.z = Math.sin(t + 1) * .02 }
      swirl(sp, t, mode === 'back' ? .35 : 1.2, mode === 'back' ? .8 : 2.6)
      if (mode === 'before' && line === 3) c.sarabanji.eyes.forEach(e => { e.scale.y = .12 })
    }
  }
}

function garden(scene, { bloom = false }) {
  sky(scene, bloom ? '#a9d4ee' : '#aebfd4', '#e4ecf4', '#ffffff')
  scene.add(at(rod(14, 14, .4, 0xf6fafd), 0, -.2, 0))
  ;[[-5, 1.6], [0, 2.1], [5, 1.8]].forEach(([x, r]) => scene.add(ball(r * 1.6, 0xdfe8f0, [x, -.6, -10], [1.9, .8, 1])))
  // ごてんの えんがわ（天のうは すだれの おくの かげ）
  const p = new THREE.Group(); at(p, -1.5, 0, -2, .25); scene.add(p)
  p.add(box(3, .4, 1.8, 0xa9673f, [0, .2, 0]), box(3.5, .22, 2.3, 0x6b4a38, [0, 2.95, 0]), box(3.6, .1, 2.4, 0xffffff, [0, 3.1, 0]), box(2.8, 2.5, .08, 0xf7ecd8, [0, 1.6, -.8]))
  ;[[-1.35, .75], [1.35, .75], [-1.35, -.75], [1.35, -.75]].forEach(([x, z]) => p.add(rod(.09, .09, 2.6, 0xc8503a, [x, 1.65, z])))
  if (!bloom) { const s = new THREE.MeshBasicMaterial({ color: 0x5a4a62 }), b = new THREE.Mesh(new THREE.ConeGeometry(.5, 1, 16), s), h = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), s); b.position.set(0, .9, .1); h.position.set(0, 1.5, .1); p.add(b, h) }
  for (let k = 0; k < 10; k++) p.add(box(2.5, .035, .02, 0xd9b45a, [0, 1.35 + k * .15, .72]))
  scene.add(at(pine(), 3.1, 0, -4.2, 0, 1.2), at(pine(), -4.2, 0, -4.4, 0, 1.1), ball(.4, 0xb8bec6, [3, .1, -.3], [1.4, .8, 1]), ball(.36, 0xffffff, [3, .3, -.35], [1.35, .4, .9]))
  const trees = bloom ? [[1.15, -1.6, 1], [2.9, -2.4, .9], [-3.1, -.2, .8]].map(([x, z, s]) => { const k = makeTree({ fruit: 7 }); at(k.g, x, 0, z, 0, s); k.crown.add(ball(.5, 0xffffff, [0, .95, 0], [1, .35, .9]), ball(.4, 0xffffff, [-.55, .28, .1], [1, .3, .9])); scene.add(k.g, shade(1, x, z)); return k }) : []
  if (!bloom) scene.add(at(bareTree(true), 1.3, 0, -1.5, 0, 1.15), at(bareTree(true), 2.9, 0, -2.4, 1), at(bareTree(true), -3.4, 0, -.6, .5, .9))
  const c = cast(scene, bloom ? [['koharu2', -.75, .7, .4, .82], ['tajima', .35, .6, -.1, .85], ['sarabanji', 1.5, .9, -.6, .85], ['kid1', -1.7, 1, .5, .55]] : [['koharu', .35, .9, -.3, .68]])
  const seed = ball(.08, 0xd8a860, [.95, .1, 1.35], [1, .8, 1.3]); seed.visible = false; scene.add(seed)
  const snow = flakes(scene, bloom ? 26 : 50, 0xffffff, { w: 8, h: 5 }), sp = bloom ? sprout(scene, 16, 1.15, -1.4) : []
  return {
    cast: c,
    shots: bloom ? [{ at: [.2, 1.55, -.6], w: 2.6, h: 1.9 }, { at: [.25, 1.4, .1], w: 2.25, h: 1.65 }, { at: [.7, 1, .8], w: 1.4, h: 1.25 }] : [{ at: [0, 1.55, -.7], w: 2.6, h: 1.9 }, { at: [.2, 1, .5], w: 1.6, h: 1.25 }, { at: [-.6, 1.4, -.6], w: 2.2, h: 1.85 }],
    frame(t, dt, line) { snow(t); swirl(sp, t, 1.3, 2.8); seed.visible = bloom && line === 2; if (!bloom) c.koharu.g.rotation.y += ((line ? -.75 : -.3) - c.koharu.g.rotation.y) * .06; trees.forEach((k, i) => { if (!still()) k.crown.rotation.z = Math.sin(t + i) * .02 }) }
  }
}

function palace(scene) {
  sky(scene, '#9fcbe8', '#dfeaf2', '#fff6e6')
  const add = (...a) => scene.add(box(...a))
  add(14, .3, 12, 0xd9b98a, [0, -.15, 0]); for (let i = -4; i <= 4; i++) add(.03, .01, 12, 0xb8925f, [i * 1.1, .01, 0])
  add(3.6, .4, 1.8, 0xb5563c, [0, .2, -1.7]); add(4, .12, 2.1, 0xe9c46a, [0, .05, -1.7])
  add(6, 3.3, .1, 0xf7ecd8, [0, 1.7, -3]); [-1.1, 1.1].forEach(x => { const m = pine(); at(m.g || m, x * 1.55, 0, -2.9, 0, .8); m.scale.z = .1; scene.add(m) })
  ;[-2, 2].forEach(x => add(.25, 3.4, .25, 0xc8503a, [x, 1.7, -1.6])); [-3.2, 3.2].forEach(x => add(.3, 3.4, .3, 0xc8503a, [x, 1.7, -.4])); add(4.8, .32, .5, 0x6b3d22, [0, 3.4, -1.6]); add(7, .3, .4, 0x6b3d22, [0, 3.65, -.4])
  const s = new THREE.MeshBasicMaterial({ color: 0x4a3a50 }), b = new THREE.Mesh(new THREE.ConeGeometry(.6, 1.1, 16), s), h = new THREE.Mesh(new THREE.SphereGeometry(.28, 16, 12), s); b.position.set(0, .95, -2); h.position.set(0, 1.65, -2); scene.add(b, h)
  for (let k = 0; k < 12; k++) add(3.2, .035, .02, 0xe9c46a, [0, 1.3 + k * .17, -1.45])
  // 明かり
  const lamps = [-1.5, 1.5].map(x => { add(.08, 1, .08, 0x6b3d22, [x, .5, -.3]); const f = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), glowM(0xffd27a)); f.position.set(x, 1.12, -.3); scene.add(f); return f })
  const c = cast(scene, [['tajima', -.55, .5, Math.PI - .7, .95], ['sarabanji', .95, .6, Math.PI + .7, .95]])
  return {
    cast: c, shots: [{ at: [0, 1.55, -.8], w: 2.35, h: 2.25 }, { at: [.1, 1.45, -.9], w: 2.3, h: 2.1 }, { at: [.25, 1.15, .3], w: 1.9, h: 1.5 }],
    frame(t, dt, line) { lamps.forEach((l, i) => l.scale.setScalar(still() ? 1 : 1 + Math.sin(t * 5 + i) * .06)); c.tajima.g.rotation.y += ((line === 2 ? Math.PI - 1.9 : Math.PI - .7) - c.tajima.g.rotation.y) * Math.min(1, dt * 4); c.tajima.body.rotation.x = line === 2 ? Math.min(.3, c.tajima.body.rotation.x + dt) : 0 }
  }
}

function harbor(scene, { back = false }) {
  back ? sky(scene, '#7fa8d8', '#f6c9a8', '#ffe9c8') : sky(scene, '#8ccdf0', '#fbe3c0', '#fff3d8')
  const cl = clouds(scene, [[-5, 6.4, -14, 1.3], [4, 5.6, -13, 1]], back ? 0xffe0cc : 0xffffff), sea = makeSea(back ? 0x3f9db0 : 0x2bb3a3); scene.add(sea)
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), glowM(back ? 0xffa860 : 0xffe08a)); sun.position.set(back ? -4 : 3.6, back ? 2.4 : 4.4, -18); scene.add(sun)
  ;[[-7, 2.4], [7.5, 2.8]].forEach(([x, r]) => scene.add(ball(r, back ? 0x6f8f86 : 0x6fae86, [x, -.4, -15], [2, .9, 1])))
  scene.add(at(box(9, .5, 3.4, 0xd9c39a, [0, 0, 0]), 0, .05, 2.1)); for (let i = 0; i < 9; i++) scene.add(box(.32, .07, 2.6, i % 2 ? 0xb88455 : 0xa97547, [-2.6 + i * .34, .34, -.3])); [-2.7, .15].forEach(x => [-1.4, .6].forEach(z => scene.add(rod(.08, .08, 1.1, 0x6b3d22, [x, 0, z]))))
  scene.add(at(pine(), -3, .3, 1.6, 0, .9), at(pine(), 3.4, .3, 2, 0, .8))
  const boat = makeBoat(); if (back) boat.state('patched'); at(boat.g, 1.7, .05, -1.3, -.95, 1.15); scene.add(boat.g)
  const c = cast(scene, [[back ? 'koharu2' : 'koharu', -1, 1.1, .75, back ? .82 : .62, .3], ['tajima', .3, .95, -.6, .88, .3], ['sarabanji', 1.55, 1.1, -.6, .88, .3]])
  // ふえ：はじめは コハル、そのあと たじまもり
  const flute = rod(.035, .035, .55, 0xe8b84a, [0, 0, 0]); flute.add(box(.02, .04, .02, 0x5a3a20, [0, .1, .035]), box(.02, .04, .02, 0x5a3a20, [0, 0, .035])); flute.rotation.z = 1.35; scene.add(flute)
  const notes = [0, 1, 2, 3].map(() => { const n = new THREE.Group(); n.add(ball(.07, 0xffffff, [0, 0, 0], [1.3, 1, 1]), box(.02, .26, .02, 0xffffff, [.08, .13, 0]), box(.1, .04, .02, 0xffffff, [.12, .25, 0])); n.traverse(m => { if (m.material) m.material.emissive?.setHex(0xffc860) }); scene.add(n); return n })
  const bas = basket(8); at(bas.g, .95, .3, 1.75, 0, .75); bas.g.visible = back; scene.add(bas.g)
  return {
    cast: c,
    shots: back ? [{ at: [.2, 1.5, .4], w: 2.4, h: 1.75 }, { at: [-.4, 1.35, .9], w: 1.6, h: 1.35 }, { at: [-.4, 1.35, .9], w: 1.5, h: 1.3 }, { at: [.45, 1.4, .8], w: 2, h: 1.55 }, { at: [.3, 1.4, .7], w: 2.25, h: 1.65 }]
      : [{ at: [.3, 1.5, .4], w: 2.5, h: 1.85 }, { at: [-.5, 1.1, .9], w: 1.45, h: 1.2 }, { at: [.35, 1.4, .7], w: 2.1, h: 1.6 }, { at: [.55, 1.45, .5], w: 2, h: 1.6 }],
    frame(t, dt, line) {
      cl(t); sea.userData.move(t); if (!still()) { boat.g.position.y = .05 + Math.sin(t * 1.6) * .05; boat.g.rotation.z = Math.sin(t * 1.2) * .03 }
      const mine = back || line >= 2; flute.position.set(mine ? .16 : -.72, mine ? (back && line === 0 ? 1.68 : 1.12) : .98, mine ? 1.45 : 1.42)
      notes.forEach((n, i) => { n.visible = back && line === 0; const k = still() ? i / 4 : (t * .35 + i / 4) % 1; n.position.set(.05 - k * 1.6, 1.85 + k * .9 + Math.sin(k * 9) * .08, 1.4) })
      if (!back && line === 3) c.sarabanji.g.position.y = .3 + (still() ? 0 : Math.abs(Math.sin(t * 5)) * .16)
      c.tajima.head.rotation.x = back && line === 3 ? .35 : 0
    }
  }
}

function storm(scene, _, { hemi, sun }) {
  const DAY = ['#59697f', '#8a99a8', '#a9b7bf'], NIGHT = ['#0f1c40', '#24386a', '#4a5f8f']
  sky(scene, ...DAY); let night = false
  const cl = clouds(scene, [[-3.4, 5, -7, 1.3], [.8, 5.7, -8, 1.6], [4.2, 4.8, -7, 1.2], [-1.2, 6.4, -9, 1.5]], 0x5a6678), sea = makeSea(0x2c7f92, 1, 60); scene.add(sea)
  const boat = makeBoat(); boat.g.scale.setScalar(1.25); boat.g.rotation.y = -1.05; boat.g.position.y = .2; scene.add(boat.g)
  const c = { tajima: rig('tajima', .62), sarabanji: rig('sarabanji', .62) }
  at(c.tajima.g, 0, .2, .95, 1.6); at(c.sarabanji.g, 0, .2, .05, 1.2); boat.rigging.position.z = -.85; boat.g.add(c.tajima.g, c.sarabanji.g)
  const rain = flakes(scene, 70, 0xd8ecf8, { r: .02, w: 8, h: 6, speed: 7, sway: .05, long: 8, z0: -2, d: 5 })
  const foam = [...Array(12)].map((_, i) => { const m = ball(.16, 0xffffff, [0, 0, 0], [1.8, .5, 1]); m.userData.a = i / 12 * 6.283; scene.add(m); return m })
  const stars = [...Array(26)].map((_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.07), glowM(0xfff6d0)); m.position.set((rnd(i) - .5) * 16, 2.4 + rnd(i + 50) * 6.5, -11); m.visible = false; scene.add(m); return m })
  let amp = 4
  return {
    cast: c, shots: [{ at: [0, 1.4, 0], w: 2.6, h: 1.9, dir: [0, .3, 1] }, { at: [.2, 1.5, 0], w: 1.8, h: 1.5, dir: [0, .22, 1] }, { at: [0, 1.4, 0], w: 1.9, h: 1.55, dir: [0, .22, 1] }, { at: [0, 1.9, 0], w: 2.6, h: 2.2, dir: [0, .12, 1] }],
    frame(t, dt, line) {
      if ((line === 3) !== night) { night = line === 3; sky(scene, ...(night ? NIGHT : DAY)); hemi.intensity = night ? 1.3 : 2; sun.intensity = night ? .6 : 1; sea.material.color.setHex(night ? 0x27557f : 0x2c7f92) }
      amp += ((line === 3 ? .6 : line === 2 ? 2.4 : 4) - amp) * Math.min(1, dt * 2); sea.userData.move(t, amp); cl(t); rain(t); rain.show(line < 3)
      boat.state(line === 0 ? 'ok' : line === 1 ? 'torn' : 'patched'); stars.forEach(s => { s.visible = line === 3 })
      if (!still()) { boat.g.position.y = .2 + Math.sin(t * 1.9) * .05 * amp; boat.g.rotation.z = Math.sin(t * 1.7) * .035 * amp; boat.g.rotation.x = Math.sin(t * 1.3) * .02 * amp }
      foam.forEach((f, i) => { const k = still() ? .5 : (t * .6 + i * .37) % 1; f.visible = line < 3; f.position.set(Math.cos(f.userData.a) * (1.6 + k), .1 + Math.sin(k * 3.1) * .1 * amp, Math.sin(f.userData.a) * (1.2 + k)); f.scale.set(1.8 * (1 - k), .5, 1 - k) })
    }
  }
}

function island(scene, { leave }) {
  leave ? sky(scene, '#79c4ee', '#cfeef5', '#fff3d6') : sky(scene, '#9fb8ea', '#fcd9c4', '#fff0c8')
  const cl = clouds(scene, [[-4.6, 6.6, -13, 1.2], [4.6, 6, -13, 1.4]]), sea = makeSea(); sea.position.y = -.3; scene.add(sea)
  if (!leave) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), glowM(0xffd98a)); s.position.set(0, 2.6, -20); scene.add(s) }
  scene.add(at(rod(5.4, 6.2, .5, 0xf4e3c3), 0, -.25, -1), at(rod(3.9, 4, .1, 0xbfe3a6), 0, .02, -1.8))
  const trees = [[-1.35, -2.2], [1.35, -2.2]].map(([x, z]) => { const k = makeTree({ fruit: 8 }); at(k.g, x, 0, z, 0, .95); scene.add(k.g, shade(1, x, z, .09)); return k })
  scene.add(at(bush(0xff9ab0), -3, .05, -1.5), at(bush(0xffffff), 3.1, .05, -1.7), ball(.35, 0xc8c0b0, [2.6, .1, .8], [1.4, .8, 1]))
  const boat = makeBoat(); boat.state('patched'); at(boat.g, -3.4, .05, .6, .5, .95); scene.add(boat.g)
  const c = cast(scene, [['honoka', .75, .5, -.35, .88, .05], ['tajima', -.45, .8, .75, .85, .03], ['sarabanji', -1.65, 1, .9, .85, .03]])
  const bas = basket(8); at(bas.g, .12, .05, 1.35, 0, .8); bas.g.visible = !!leave; scene.add(bas.g)
  const half = new THREE.Group(); half.add(ball(.3, FRUIT, [0, 0, 0], [1, 1, .5]), ball(.24, 0xfff0b8, [0, 0, .1], [1, 1, .35])); for (let i = 0; i < 6; i++) half.add(ball(.05, 0xd8a860, [Math.cos(i * 1.047) * .11, Math.sin(i * 1.047) * .11, .19], [.7, 1.1, .6])); half.position.set(.12, 1.55, 1.3); half.visible = false; scene.add(half)
  const sp = sprout(scene, 22, 0, -1.8)
  return {
    cast: c, shots: [{ at: [-.1, 1.7, -.6], w: 3, h: 2 }, { at: [.3, 1.35, .4], w: 1.7, h: 1.45 }, { at: [-.5, 1.35, .5], w: 2.15, h: 1.6 }, leave ? { at: [-.35, 1.4, 0], w: 2.3, h: 1.7 } : { at: [-.35, 1.6, -.8], w: 2.85, h: 1.95 }],
    frame(t, dt, line) { cl(t); sea.userData.move(t); swirl(sp, t, 2.8, 3); half.visible = !!leave && line === 1; if (!still()) { half.rotation.y = Math.sin(t * 1.4) * .35; trees.forEach((k, i) => { k.crown.rotation.z = Math.sin(t + i * 2) * .02 }) } }
  }
}

function hill(scene, _, { hemi }) {
  sky(scene, '#5f7fc0', '#f0b8a8', '#ffe0b0'); hemi.intensity = 2
  const cl = clouds(scene, [[-4.4, 6.4, -14, 1.2], [4.8, 7, -15, 1.4]], 0xffd8c8)
  scene.add(at(rod(14, 14, .4, 0x9cc487), 0, -.2, 0), at(box(1.7, .03, 9, 0xe8d8b8, [0, 0, 0]), 0, .01, 1.5))
  // お墓の おか と、まわりの 水（ほり）
  const moat = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.6, 40), M(0x6fb4c8)); moat.rotation.x = -Math.PI / 2; moat.position.set(0, .02, -6); scene.add(moat)
  scene.add(ball(3.5, 0x6fa468, [0, -.3, -6], [1, .78, .9])); [[-1.6, 1.7, -5], [1.7, 1.7, -5.2], [0, 2.3, -6], [-.8, 2.1, -6.4], [.9, 2.2, -6.2]].forEach(([x, y, z], i) => scene.add(at(pine(), x, y, z, i, .62)))
  ;[-3.6, 3.6].forEach(x => scene.add(at(pine(), x, 0, -2.4, 0, 1.15)))
  scene.add(box(1.7, .42, .7, 0xc8c4bc, [0, .21, -1]), box(1.95, .1, .85, 0xdcd8d0, [0, .47, -1]))
  const fr = [...Array(4)].map((_, i) => { const f = ball(.15, FRUIT, [-.42 + i * .28, .67, -.95]); f.add(ball(.05, 0x2f7a3a, [0, .14, 0], [1.6, .5, 1])); scene.add(f); return f }); scene.add(at(bush(0xffffff), -1.35, 0, -1.1, 0, .6), at(bush(0xffffff), 1.35, 0, -1.1, .4, .6))
  const c = cast(scene, [['tajima', -.35, .75, Math.PI - .35, .88], ['sarabanji', 1.15, .8, Math.PI + .9, .88], ['koharu2', -1.45, 1, Math.PI - .9, .82]])
  const sp = sprout(scene, 12, 0, -.95), tears = [0, 1].map(() => { const m = ball(.032, 0x8fd0f0, [0, 0, 0], [1, 1.4, 1]); scene.add(m); return m })
  return {
    cast: c, shots: [{ at: [0, 1.6, -1], w: 2.6, h: 2.05 }, { at: [.05, 1.15, .5], w: 1.7, h: 1.45 }, { at: [.1, 1.05, .7], w: 1.5, h: 1.25 }, { at: [-.1, 1.3, .4], w: 2.2, h: 1.65 }, { at: [-.2, 1.4, -.2], w: 2.1, h: 1.65 }],
    frame(t, dt, line) {
      cl(t); swirl(sp, t, .9, 1.4)
      const turn = (r, a) => { r.g.rotation.y += (a - r.g.rotation.y) * Math.min(1, dt * 3) }
      const sad = line === 1 || line === 2
      turn(c.tajima, line === 0 ? Math.PI - .35 : sad ? 1 : line === 3 ? -.9 : -.1); turn(c.sarabanji, line === 0 ? Math.PI + .9 : line < 4 ? 5.2 : 6); turn(c.koharu2, line === 0 ? Math.PI - .9 : line >= 3 ? .8 : 1.6)
      c.tajima.head.rotation.x = sad ? .32 : 0; c.tajima.body.rotation.x = line === 0 ? .22 : 0
      if (sad) c.tajima.eyes.forEach(e => { e.scale.y = .2 })
      c.sarabanji.g.position.x += ((sad ? .9 : 1.15) - c.sarabanji.g.position.x) * Math.min(1, dt * 2)
      tears.forEach((m, i) => { m.visible = line === 1; const k = still() ? .4 : (t * .7 + i * .5) % 1; m.position.set(-.35 + (i ? .28 : .02), 1.5 - k * .32, 1.08 + (i ? -.1 : .05)) })
    }
  }
}

const SETS = {
  village: s => village(s, { mode: 'before' }), back: s => village(s, { mode: 'back' }), after: s => village(s, { mode: 'after' }),
  winter: s => garden(s, {}), garden: s => garden(s, { bloom: true }), order: palace,
  farewell: s => harbor(s, {}), return: s => harbor(s, { back: true }), storm, arrive: s => island(s, {}), promise: s => island(s, { leave: true }), hill
}

export default function Scene({ id, chapter, done, home, tools }) {
  const s = SCENES[id]
  const [i, setI] = useState(0)
  const live = useRef(0); live.current = i
  const host = useScene((scene, cam, lights) => {
    const set = SETS[id](scene, {}, lights), rigs = Object.entries(set.cast)
    let now = null
    return {
      fit() { now = null },
      frame(t, dt) {
        const n = live.current, want = aim(cam, set.shots[Math.min(n, set.shots.length - 1)]), who = s.lines[n][0]
        if (!now || still()) now = want; else { const k = Math.min(1, dt * 2.6); now.pos.lerp(want.pos, k); now.at.lerp(want.at, k) }
        cam.position.copy(now.pos); cam.lookAt(now.at)
        rigs.forEach(([name, r], j) => { animateRig(r, still() ? 1 : t, false, j * 1.3); if (name === who && !still()) { r.body.position.y += Math.abs(Math.sin(t * 5)) * .05; if (r.arms) r.arms[1].rotation.x = -.7 + Math.sin(t * 5) * .25 } })
        set.frame(t, dt, n)
      }
    }
  })
  const [who, text] = s.lines[i], last = i === s.lines.length - 1
  const next = () => { if (last) { sfx.get(); return done() } setI(i + 1); sfx.turn() }
  const first = useRef(true); if (first.current) { first.current = false; if (id === 'return') sfx.flute() }
  return <section className="screen play">
    <Hud title={s.title} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="お話の 場面" />
    <Sheet>
      <div className="msg talk" aria-live="polite"><div>{who && <span className={'who w-' + who.replace(/\d/, '')}><R t={NAMES[who]} /></span>}<R t={text} /></div></div>
      <div className="row">
        <button type="button" className="icon prev" aria-label="まえの 文へ" disabled={i === 0} onClick={() => { setI(i - 1); sfx.turn() }}>◀</button>
        <button type="button" className={'btn primary' + (last ? ' glow' : '')} onClick={next}><R t={last ? s.next : '{次|つぎ}へ ▶'} /></button>
      </div>
    </Sheet>
  </section>
}
