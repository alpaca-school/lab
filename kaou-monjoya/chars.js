// サラバンジ・シズおばぁの3Dモデル
// 出典：deigo-sarabanji/source/src/chars.js（ラボ共通のアルパカ形状）をそのまま移植。ガンジュー・絵文字テクスチャは不使用のため省略
import * as THREE from './vendor/three.module.min.js'

export const SARABANJI = { fur: 0xefe4cd, fluff: 0xf8f1e0, leg: 0xd9cdb3, hoof: 0xcbbfa4, ear: 0xdfd2b7, muzzle: 0xcdbb9b, nose: 0x4a3a30, eye: 0x1e1410 }

const SM = c => new THREE.MeshLambertMaterial({ color: c })
function fi(parent, p, r, s, c, detail = 1) {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), SM(c)); m.position.set(...p)
  if (s) m.scale.set(...s); parent.add(m); return m
}

export function buildAlpaca(L) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const alp = new THREE.Group(); alp.scale.setScalar(.68); alp.position.y = .1; body.add(alp)
  const legs = []
  ;[[-.18, .29], [.18, .29], [-.18, -.29], [.18, -.29]].forEach(([x, z]) => {
    const lg = new THREE.Group(); lg.position.set(x, .44, z); alp.add(lg)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.065, .055, .44, 6), SM(L.leg)); m.position.y = -.22; lg.add(m)
    fi(lg, [0, -.44, .03], .068, [1, .6, 1.3], L.hoof); legs.push(lg)
  })
  const trunk = new THREE.Group(); trunk.position.y = .7; alp.add(trunk)
  const torso = fi(trunk, [0, 0, 0], .4, [.8, .76, 1.27], L.fur, 2)
  fi(trunk, [0, .13, -.05], .36, [.72, .58, 1.16], L.fluff, 2)
  fi(trunk, [.14, .05, .27], .19, null, L.fluff); fi(trunk, [-.14, .05, -.29], .19, null, L.fluff)
  const tail = fi(trunk, [0, .12, -.56], .1, null, L.fluff)
  const neck = new THREE.Group(); neck.position.set(0, .15, .41); trunk.add(neck)
  const nm = new THREE.Mesh(new THREE.CylinderGeometry(.105, .135, .66, 8), SM(L.fur)); nm.position.y = .32; neck.add(nm)
  fi(neck, [0, .16, 0], .165, null, L.fluff); fi(neck, [0, .43, 0], .14, null, L.fluff)
  const head = new THREE.Group(); head.position.set(0, .71, -.1); head.rotation.x = -.12; head.scale.setScalar(1.2); neck.add(head)
  ;[-.14, .14].forEach(x => { const c = new THREE.Mesh(new THREE.SphereGeometry(.038, 10, 8), new THREE.MeshBasicMaterial({ color: 0xf7a9a8, transparent: true, opacity: .75 })); c.position.set(x, -.03, .14); c.scale.set(1, .6, .4); head.add(c) })
  fi(head, [0, 0, 0], .2, [.85, 1, 1.05], L.fur)
  fi(head, [0, .165, 0], .18, [1.1, .9, 1.1], L.fluff)
  fi(head, [0, .11, .12], .1, null, L.fluff)
  if (L.bangs) { fi(head, [0, .13, .13], .095, null, L.fluff); fi(head, [-.075, .1, .14], .065, null, L.fluff); fi(head, [.075, .1, .14], .065, null, L.fluff) }
  const mz = new THREE.Group(); mz.position.set(0, -.07, .16); head.add(mz)
  fi(mz, [0, 0, 0], .1, [.9, .8, 1.1], L.muzzle); fi(mz, [0, .02, .1], .03, null, L.nose)
  const eyes = [-.12, .12].map(x => { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(.045, 0), new THREE.MeshBasicMaterial({ color: L.eye })); e.position.set(x, .04, .13); head.add(e); return e })
  if (L.lashes) [[-1, .6], [1, -.6]].forEach(([sx, rz]) => {
    [[.158, .095, rz], [.17, .062, rz / 4]].forEach(([x, y, r]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.06, .014, .014), new THREE.MeshBasicMaterial({ color: L.eye })); l.position.set(sx * x, y, .13); l.rotation.z = r; head.add(l) })
  })
  ;[[-.1, .35], [.1, -.35]].forEach(([x, rz]) => { const eg = new THREE.Group(); eg.position.set(x, L.flower ? .25 : .24, -.04); eg.rotation.z = rz; head.add(eg); fi(eg, [0, 0, 0], .055, L.flower ? [.6, 2.4, .6] : [.7, 2, .7], L.ear) })
  if (L.flower) {
    const fl = new THREE.Group(); fl.position.set(.15, .2, .1); fl.rotation.set(.15, -.45, -.3); fl.scale.setScalar(1.25); head.add(fl)
    for (let a = 0; a < 5; a++) fi(fl, [Math.cos(a * Math.PI * 2 / 5) * .075, Math.sin(a * Math.PI * 2 / 5) * .075, 0], .07, [1, 1, .5], 0xff5b7f)
    fi(fl, [0, 0, .035], .04, null, 0xffd84a)
  }
  g.scale.setScalar(2.3)
  return { g, body, neck, head, eyes, legs, tail, torso, baseY: 0 }
}

// 人（ヨシおばぁ・花さかじいさんの登場人物）：シンプルな丸い形
export function buildHuman(o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(.38, .62, 1.35, 12), SM(o.robe)); robe.position.y = .68; body.add(robe)
  if (o.belt) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.47, .49, .16, 12), SM(o.belt)); b.position.y = .85; body.add(b) }
  const head = new THREE.Group(); head.position.y = 1.62; body.add(head)
  head.add(new THREE.Mesh(new THREE.SphereGeometry(.36, 16, 12), SM(o.skin || 0xf1c9a5)))
  const eyes = [-.12, .12].map(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2a1a14 })); e.position.set(x, .05, .32); head.add(e); return e })
  ;[-.2, .2].forEach(x => { const c = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf3a0a0, transparent: true, opacity: .7 })); c.scale.set(1.2, .6, .3); c.position.set(x, -.06, .3); head.add(c) })
  if (o.angry) [-1, 1].forEach(s => { const br = new THREE.Mesh(new THREE.BoxGeometry(.14, .03, .03), new THREE.MeshBasicMaterial({ color: 0x2a1a14 })); br.position.set(s * .12, .16, .33); br.rotation.z = s * .4; head.add(br) })
  if (o.hair) { const h = new THREE.Mesh(new THREE.SphereGeometry(.37, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), SM(o.hair)); h.position.y = .03; h.rotation.x = -.25; head.add(h) }
  if (o.bun) { const b = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), SM(o.hair)); b.position.set(0, .3, -.18); head.add(b) }
  if (o.beard) { const b = new THREE.Mesh(new THREE.ConeGeometry(.2, .42, 10), SM(0xf4f4f4)); b.position.set(0, -.36, .22); b.rotation.x = Math.PI; head.add(b) }
  if (o.hat) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, .5, 10), SM(o.hat)); h.position.set(0, .44, -.04); head.add(h) }
  if (o.flower) {
    const fl = new THREE.Group(); fl.position.set(.25, .22, .14); head.add(fl)
    for (let a = 0; a < 5; a++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 5), SM(o.flower)); p.position.set(Math.cos(a * 1.257) * .07, Math.sin(a * 1.257) * .07, 0); fl.add(p) }
  }
  const arms = [-1, 1].map(s => {
    const a = new THREE.Group(); a.position.set(s * .42, 1.2, 0); body.add(a)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.09, .11, .6, 8), SM(o.robe)); m.position.y = -.28; a.add(m)
    const h = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), SM(o.skin || 0xf1c9a5)); h.position.y = -.6; a.add(h)
    a.rotation.z = s * .25; return a
  })
  g.scale.setScalar(o.scale || 1.15)
  return { g, body, head, eyes, arms, legs: [], baseY: 0 }
}

// 歩き・まばたき・呼吸のアニメ
export function animateRig(r, t, moving, seed = 0) {
  const sp = moving ? 11 : 0
  r.legs.forEach((lg, i) => { lg.rotation.x = moving ? Math.sin(t * sp + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * .6 : lg.rotation.x * .8 })
  r.body.position.y = moving ? Math.abs(Math.sin(t * sp)) * .06 : Math.sin(t * 2 + seed) * .015
  if (r.tail) r.tail.rotation.z = Math.sin(t * 3 + seed) * .4
  if (r.neck) r.neck.rotation.z = Math.sin(t * 1.3 + seed) * .04
  const blink = ((t + seed * 1.7) % 3.6) < .12
  r.eyes.forEach(e => { e.scale.y = blink ? .15 : 1 })
  if (r.arms) r.arms.forEach((a, i) => { a.rotation.x = Math.sin(t * 1.5 + i + seed) * .08 })
}

