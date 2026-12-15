// ガンジュー（3D）。ラボ共有部品 shared/characters/3d/chars3d.js の buildGanjuu / animateRig を、
// 形・色を変えずに そのまま写したもの（1枚HTMLにまとめるため。ゲーム側では大きさだけ変える）。
import * as THREE from 'three'

const SM = c => new THREE.MeshLambertMaterial({ color: c })

// ガンジュー：ラボ「ガンジューの地下水たんけん」と同じ形（グレーの毛・ピンクのほっぺ・丸い頭）
export function buildGanjuu() {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body)
  const fur = SM(0xd8dcde), leg = SM(0xbfc4c8), dk = SM(0x3b3538), mzM = SM(0x8c7f82), pk = SM(0xe4b8b4)
  const S_ = r => new THREE.SphereGeometry(r, 16, 12)
  const torso = new THREE.Mesh(S_(.6), fur); torso.scale.set(1, .85, 1.25); torso.position.y = 1.15; body.add(torso)
  ;[[-.35, 1.6, -.2, .32], [.38, 1.55, .1, .3], [0, 1.72, -.5, .34], [-.45, 1.15, .35, .3], [.45, 1.1, -.35, .3], [0, 1.65, .3, .3]].forEach(([x, y, z, r]) => { const m = new THREE.Mesh(S_(r), fur); m.position.set(x, y, z); body.add(m) })
  const legs = []
  ;[[-.3, .5], [.3, .5], [-.3, -.5], [.3, -.5]].forEach(([x, z]) => {
    const lg = new THREE.Group(); lg.position.set(x, .78, z); body.add(lg)
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.1, .12, .75, 10), leg); m.position.y = -.38; lg.add(m)
    const h = new THREE.Mesh(S_(.12), dk); h.scale.set(1, .6, 1.2); h.position.set(0, -.74, .02); lg.add(h); legs.push(lg)
  })
  const tail = new THREE.Mesh(S_(.16), fur); tail.position.set(0, 1.35, -.85); body.add(tail)
  const neck = new THREE.Group(); neck.position.set(0, 1.4, .62); body.add(neck)
  const nm = new THREE.Mesh(new THREE.CylinderGeometry(.26, .36, .78, 14), fur); nm.position.y = .38; neck.add(nm)
  const head = new THREE.Group(); head.position.y = .82; neck.add(head)
  const hm = new THREE.Mesh(S_(.36), fur); hm.scale.set(1, 1, 1.05); head.add(hm)
  const top = new THREE.Mesh(S_(.3), fur); top.position.set(0, .26, -.02); head.add(top)
  const mz = new THREE.Mesh(S_(.17), mzM); mz.scale.set(1, .85, 1); mz.position.set(0, -.1, .33); head.add(mz)
  ;[-.06, .06].forEach(x => { const n = new THREE.Mesh(S_(.025), dk); n.position.set(x, -.06, .49); head.add(n) })
  ;[-.19, .19].forEach(x => {
    const e = new THREE.Mesh(new THREE.ConeGeometry(.1, .42, 10), fur); e.position.set(x, .5, -.02); e.rotation.z = x < 0 ? .35 : -.35; head.add(e)
    const i = new THREE.Mesh(new THREE.ConeGeometry(.055, .28, 8), pk); i.position.set(x * 1.02, .48, .03); i.rotation.z = x < 0 ? .35 : -.35; head.add(i)
  })
  const eyes = [-.15, .15].map(x => {
    const e = new THREE.Mesh(S_(.05), dk); e.position.set(x, .08, .3); head.add(e)
    const hl = new THREE.Mesh(S_(.016), new THREE.MeshBasicMaterial({ color: 0xffffff })); hl.position.set(.015, .02, .045); e.add(hl); return e
  })
  ;[-.2, .2].forEach(x => { const c = new THREE.Mesh(S_(.06), pk); c.scale.set(1.2, .7, .4); c.position.set(x, -.04, .3); head.add(c) })
  g.scale.setScalar(1.02)
  return { g, body, neck, head, eyes, legs, tail, torso, baseY: 0 }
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

