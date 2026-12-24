// 3Dの 舞台：カメラ・光・山鉾・人・紙ふぶき
import * as THREE from 'three'
import { makeCharacter, animateRig } from '../../shared/characters/3d/chars3d.js'
import { Batch, G, canvasTex, glow, person } from './kit.js'
import { makeHoko, CORNERS } from './hoko.js'
import { kyoto, okinawa, workshop } from './sets.js'
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const SKY = {
  dusk: { top: 0x3b4f94, mid: 0xf2a07a, low: 0xffd9a0, hemi: [0xffe6d8, 0xa08898, 2.5], sun: [0xffcf9a, 2.7], fog: [48, 135] },
  room: { top: 0xe9c79a, mid: 0xf3ddb6, low: 0xf3ddb6, hemi: [0xfff4e2, 0xc09a74, 2.4], sun: [0xffe6bc, 2.3], fog: [60, 160] },
  day: { top: 0x2f9be0, mid: 0xa9e2f2, low: 0xe9f8ee, hemi: [0xffffff, 0xb9cfa4, 2.3], sun: [0xfff3d0, 2.7], fog: [70, 170] },
}
export function createStage(canvas) {
  let R; try { R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false }) } catch { return null }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .5, 260); scene.fog = new THREE.Fog(0xffffff, 40, 120)
  const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1.7), sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0012; sun.shadow.normalBias = .05; Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 80 }); scene.add(hemi, sun, sun.target)
  const skyU = { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() } }
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,c;varying float h;void main(){vec3 k=mix(c,b,smoothstep(-.05,.16,h));gl_FragColor=vec4(mix(k,a,smoothstep(.12,.62,h)),1.);\n#include <colorspace_fragment>\n}' })); scene.add(sky)

  const H = makeHoko(); scene.add(H.g)
  const sets = {}, mk = { kyoto, workshop, okinawa }
  const st = { set: '', t: 0, yaw: Math.PI / 2, x: 0, tx: 0, tyaw: Math.PI / 2, tug: 0, sway: 0, moving: 0, paused: false }
  /* 案内役 サラバンジ（はっぴ と はちまき と おうぎ） */
  const S = makeCharacter('sarabanji'), sg = new THREE.Group(); sg.add(S.g); S.g.scale.setScalar(1.8); S.g.traverse(o => { o.castShadow = !!o.isMesh }); scene.add(sg)
  { const tr = S.torso.parent, hp = new Batch(); hp.add(new THREE.SphereGeometry(.43, 18, 12, 0, 6.29, 0, 1.75), 0x2b4478, 0, .01, -.03, { sx: .9, sy: .9, sz: .98 }).add(G.torus(.385, .03, 24), 0xc8402c, 0, -.055, -.03, { rx: Math.PI / 2, sy: 1.09 }); [-1, 1].forEach(s => hp.cyl(.15, .15, .03, 0xfff8e6, s * .37, .12, -.06, { rz: Math.PI / 2 + s * .28, n: 18 }).cyl(.08, .08, .035, 0xc8402c, s * .373, .12, -.06, { rz: Math.PI / 2 + s * .28, n: 14 })); tr.add(hp.mesh())
    const hb = new Batch().add(G.torus(.19, .028, 20), 0xffffff, 0, .1, 0, { rx: Math.PI / 2 - .1 }).ball(.05, 0xffffff, .2, .1, .02).box(.05, .16, .02, 0xffffff, .22, .02, .02, { rz: .3 }); S.head.add(hb.mesh()) }
  const fan = new THREE.Group(); { const f = new THREE.CircleGeometry(.62, 16, Math.PI * .1, Math.PI * .8), m = new THREE.Mesh(f, new THREE.MeshLambertMaterial({ side: 2, map: canvasTex(128, 128, (x) => { x.fillStyle = '#fff3dc'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c8402c'; x.beginPath(); x.arc(64, 34, 22, 0, 7); x.fill() }) })); fan.add(m); const h = new Batch().ball(.11, 0xefe4cd, 0, -.02, 0); fan.add(h.mesh()) } fan.position.set(.62, 1.45, .75); sg.add(fan); fan.visible = false
  /* 綱と 引く 人 */
  const team = new THREE.Group(), pullers = []; scene.add(team)
  const ropes = [-1, 1].map(s => { const c = new THREE.CatmullRomCurve3([V(s * .9, 1.45, 2.6), V(s * 1.15, 1.12, 4), V(s * 1.25, 1.05, 8), V(s * 1.3, 1.05, 12.6)]); const m = new THREE.Mesh(new THREE.TubeGeometry(c, 30, .075, 7), new THREE.MeshLambertMaterial({ color: 0xf0d08a })); m.castShadow = true; team.add(m); return m })
  for (let i = 0; i < 12; i++) { const s = i % 2 ? 1 : -1, m = person({ robe: [0x2b4478, 0xf5efe2, 0xb93a28][i % 3], sash: i % 3 ? 0x2b4478 : 0xffd35c, pull: true, band: i % 3 === 2 ? 0xffffff : 0xc8402c }).mesh(); m.userData = { home: V(s * (1.25 + .02), 0, 4.9 + (i >> 1) * 1.42), k: 0, p: i * 1.3 }; m.visible = false; team.add(m); pullers.push(m) }
  const pals = ['harly', 'kagi'].map((id, i) => { const r = makeCharacter(id); r.g.scale.setScalar(1.6); const w = new THREE.Group(); w.add(r.g); w.userData = { home: V(i ? 1.35 : -1.35, 0, 13.7), k: 0, p: i }; w.visible = false; team.add(w); return { r, w } })
  /* 手で うごかす もの */
  const log = new Batch().cyl(.17, .19, 3.7, 0xcf9a5e, 0, 0, 0).cyl(.2, .2, .12, 0xe5b33c, 0, 1.75, 0).mesh(); scene.add(log)
  const pile = new THREE.Group(); const piles = [0, 1, 2, 3].map(i => { const m = log.clone(); m.rotation.z = Math.PI / 2; m.position.set([-.0, .0, 0, 0][i], .22 + (i > 1 ? .36 : 0), 5.1 + (i % 2) * .42 + (i > 1 ? .05 : 0)); pile.add(m); return m }); scene.add(pile)
  const bam = () => { const b = new Batch(); for (let i = 0; i < 5; i++) { b.cyl(.13, .13, 3.8, i % 2 ? 0xa9c65a : 0x93b84c, 0, 0, i * .27 - .54, { rz: Math.PI / 2, sy: 1 });[-1.2, 0, 1.2].forEach(x => b.cyl(.14, .14, .05, 0xdfe9a8, x, .003, i * .27 - .54, { rz: Math.PI / 2 })) } return b.mesh() }
  const bamHold = bam(), bams = [0, 1, 2].map(i => { const m = bam(); m.position.set(1.75, .1, -1.75 + i * 1.75); m.visible = false; return m }); const bg = new THREE.Group(); bg.add(...bams, bamHold); scene.add(bg); bamHold.visible = false
  bams.forEach(m => { m.material = m.material.clone() })
  const bucket = new THREE.Group(); { const b = new Batch().cyl(.95, .78, 1.2, 0xc98f55, 0, .6, 0, { n: 20 }).add(G.torus(.92, .06, 24), 0xe5b33c, 0, .95, 0, { rx: Math.PI / 2 }).add(G.torus(.84, .06, 24), 0xe5b33c, 0, .3, 0, { rx: Math.PI / 2 }).cyl(.84, .84, .04, 0x4fc3e0, 0, 1.2, 0, { n: 20 }); bucket.add(b.mesh()); bucket.position.set(-2.6, .05, 5.2) } scene.add(bucket)
  const ladle = new THREE.Group(); const lw = new Batch().cyl(.32, .32, .05, 0x4fc3e0, 0, .32, 0).mesh(); { ladle.add(new Batch().cyl(.38, .32, .5, 0xdcae74, 0, .12, 0, { n: 16 }).cyl(.05, .05, 2.3, 0xb9834e, .95, .75, 0, { rz: -1.05 }).mesh(), lw) } scene.add(ladle)
  const spot = new THREE.Mesh(new THREE.RingGeometry(.5, .74, 32), new THREE.MeshBasicMaterial({ color: 0xffe36a, transparent: true, opacity: .9, depthTest: false })); spot.rotation.x = -Math.PI / 2; spot.renderOrder = 5; scene.add(spot)
  /* 紙ふぶき・水しぶき・花火 */
  const N = 420, pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3), pc = new Float32Array(N * 3), P = Array.from({ length: N }, () => ({ l: 0, v: V(0, 0, 0), g: 0 })); let pi = 0
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('color', new THREE.BufferAttribute(pc, 3)); pp.fill(-999)
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: .26, vertexColors: true, fog: false })); pts.frustumCulled = false; scene.add(pts)
  const col = new THREE.Color(), PAPER = [0xffd35c, 0xe2453c, 0xffffff, 0x2bb3a3, 0xff8fa8, 0x3a6fe0]
  const emit = (x, y, z, vx, vy, vz, c, l, g) => { const p = P[pi], i = pi * 3; pi = (pi + 1) % N; p.l = l; p.g = g; p.v.set(vx, vy, vz); pp[i] = x; pp[i + 1] = y; pp[i + 2] = z; col.set(c); pc[i] = col.r; pc[i + 1] = col.g; pc[i + 2] = col.b; pg.attributes.color.needsUpdate = true }
  const rr = a => (Math.random() - .5) * a

  /* カメラ：見たい はんい（w×h）が、ボタンの 板に かくれない 場所へ おさまる */
  const ins = { top: 60, bottom: 220 }, shot = { look: V(0, 5, 0), dir: V(0, .3, 1), w: 8, h: 13, follow: null, k: 3 }, cl = V(0, 5, 0), cd = V(0, .3, 1); let cs = 40, W = 1, HH = 1
  /* fit: 鉾を もとにした 点が、下の板と 見出しの あいだに ぜんぶ 入る 距離と 中心 */
  const solve = () => {
    const d = shot.dir.clone().normalize(), rt = V(-d.z, 0, d.x).normalize().negate(), up = new THREE.Vector3().crossVectors(d, rt)
    if (up.y < 0) { up.negate(); rt.negate() }
    const t = Math.tan(cam.fov * Math.PI / 360) * .94, ty = t * Math.max(120, HH - ins.top - ins.bottom) / HH, tx = t * W / HH
    const q = shot.fit.map(p => { const v = V(...p); return [v.dot(rt), v.dot(up), v.dot(d)] })
    let dist = 0; const mid = (k, half) => { let lo = -1e9, hi = 1e9; for (const p of q) { lo = Math.max(lo, p[k] - half * (dist - p[2])); hi = Math.min(hi, p[k] + half * (dist - p[2])) } return (lo + hi) / 2 }
    for (const a of q) for (const b of q) dist = Math.max(dist, (a[0] - b[0]) / (2 * tx) + (a[2] + b[2]) / 2, (a[1] - b[1]) / (2 * ty) + (a[2] + b[2]) / 2)
    return [dist, V(st.x, 0, 0).addScaledVector(rt, mid(0, tx)).addScaledVector(up, mid(1, ty))]
  }
  const goal = () => { if (shot.fit) return solve()[0]; const fh = Math.max(120, HH - ins.top - ins.bottom), t = Math.tan(cam.fov * Math.PI / 360), full = shot.h * HH / fh; return Math.max(full / (2 * t), shot.w / (2 * t * W / HH)) }
  const look = () => shot.fit ? solve()[1] : shot.follow === 'hoko' ? V(st.x + shot.look.x, shot.look.y, shot.look.z) : shot.follow === 'saraba' ? V(sg.position.x + shot.look.x, shot.look.y, shot.look.z) : shot.look
  const snap = () => { cl.copy(look()); cd.copy(shot.dir).normalize(); cs = goal() }
  let off = 0
  function place() { cam.position.copy(cl).addScaledVector(cd, cs); cam.lookAt(cl); const want = (ins.bottom - ins.top) / 2; off += (want - off) * (Math.abs(want - off) < .5 ? 1 : .15); cam.setViewOffset(W, HH, 0, off, W, HH); cam.updateMatrixWorld() }
  const size = () => { W = canvas.clientWidth || 1; HH = canvas.clientHeight || 1; R.setSize(W, HH, false); cam.aspect = W / HH; cam.updateProjectionMatrix(); cs = goal() }
  new ResizeObserver(size).observe(canvas); size()
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), hit = V(0, 0, 0)
  const cast = (x, y, plane) => { const r = canvas.getBoundingClientRect(); v2.set((x - r.left) / W * 2 - 1, 1 - (y - r.top) / HH * 2); ray.setFromCamera(v2, cam); return ray.ray.intersectPlane(plane, hit) ? hit.clone() : null }
  const subs = new Set(); let walk = null, last = 0, partyT = 0, fireT = 0, held = null
  const light = n => { const s = SKY[n]; skyU.a.value.set(s.top); skyU.b.value.set(s.mid); skyU.c.value.set(s.low); hemi.color.set(s.hemi[0]); hemi.groundColor.set(s.hemi[1]); hemi.intensity = s.hemi[2]; sun.color.set(s.sun[0]); sun.intensity = s.sun[1]; scene.fog.color.set(s.mid); scene.fog.near = s.fog[0]; scene.fog.far = s.fog[1]; st.light = n }
  const hokoLocal = (x, y, z) => { H.g.updateMatrixWorld(); return H.g.localToWorld(V(x, y, z)) }
  function frame(now) {
    requestAnimationFrame(frame)
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (st.paused || document.hidden || !st.set) return
    const t = st.t += dt
    if (walk) { const d = walk.x - sg.position.x, s = Math.sign(d) * Math.min(Math.abs(d), dt * Math.max(11, Math.abs(d) * 1.6)); sg.position.x += s; sg.rotation.y = d > 0 ? Math.PI / 2 : -Math.PI / 2; sg.position.y = sg.position.x > 14 && sg.position.x < 26 ? .5 : .05; if (Math.abs(d) < .05) { const f = walk.done; walk = null; sg.rotation.y = -Math.PI / 2; f && f() } }
    const px = st.x; st.x += (st.tx - st.x) * Math.min(1, dt * 2.6); st.yaw += (st.tyaw - st.yaw) * Math.min(1, dt * 7); const dx = st.x - px; H.wheels.forEach(w => { w.rotation.z -= dx / 1.06 })
    st.moving += ((Math.abs(dx) > .004 ? 1 : 0) - st.moving) * .1; st.tug = Math.max(0, st.tug - dt * 1.5)
    H.g.position.set(st.x, .05, 0); H.g.rotation.y = st.yaw; H.anim(t, calm ? 0 : st.moving + st.tug * .8)
    team.position.set(st.x, .05, 0); team.rotation.y = st.yaw
    ropes.forEach((r, i) => { r.position.y = st.tug * .1 + Math.sin(t * 2 + i) * .02 })
    pullers.concat(pals.map(p => p.w)).forEach((m, i) => { const u = m.userData; if (!m.visible) return; u.k = Math.min(1, u.k + dt * (.55 + (i % 4) * .1)); const e = 1 - (1 - u.k) ** 3; m.position.set(u.home.x + Math.sign(u.home.x) * (1 - e) * 9, u.k < 1 ? Math.abs(Math.sin(t * 11 + i)) * .25 : 0, u.home.z); if (i < pullers.length) { m.rotation.y = 0; m.rotation.x = .12 + st.tug * .42; m.rotation.z = Math.sin(t * 9 + u.p) * .07 * st.moving } })
    pals.forEach((p, i) => { if (p.w.visible) animateRig(p.r, t, st.moving > .3 || p.w.userData.k < 1, i + 2) })
    if (st.ride) { const p = hokoLocal(0, 1.8, 2.15); sg.position.copy(p); sg.rotation.y = st.yaw }
    if (sg.visible) { animateRig(S, t, !!walk || st.alone > 0, 0); if (st.hop) sg.children[0].position.y = Math.abs(Math.sin(t * 5)) * .28; else sg.children[0].position.y = 0; fan.rotation.z = Math.sin(t * (st.cue ? 9 : 3.4)) * (st.cue ? .8 : .35); fan.position.y = 1.5 + Math.sin(t * 3) * .06 + (st.cue ? .45 : 0) }
    if (st.alone > 0) st.alone -= dt
    if (spot.visible) { spot.scale.setScalar(1 + Math.sin(t * 5) * .1) }
    const cur = sets[st.set]; if (cur?.userData.anim) { cur.userData.focus = st.x; cur.userData.anim(t) } if (cur?.userData.crowd) cur.userData.crowd.forEach((m, i) => { m.position.y = .05 + Math.max(0, Math.sin(t * 3 + i * 1.7)) * .12 })
    if (partyT > 0) { partyT -= dt; for (let i = 0; i < 3; i++) { const c = look(); emit(c.x + rr(12), c.y + 7 + rr(3), c.z + rr(9), rr(1.5), -1, rr(1.5), PAPER[Math.random() * 6 | 0], 4.5, .6) } }
    if (fireT > 0) { const b4 = Math.floor(fireT / .75); fireT -= dt; if (Math.floor(fireT / .75) !== b4) { const c = look(), dir = V(-cd.x, 0, -cd.z).normalize(), side = rr(9), q = c.clone().addScaledVector(dir, 14); q.x += -dir.z * side; q.z += dir.x * side; q.y += 5 + rr(4); const cc = PAPER[Math.random() * 6 | 0]; for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, u = Math.acos(2 * Math.random() - 1), s = 5.2; emit(q.x, q.y, q.z, Math.sin(u) * Math.cos(a) * s, Math.cos(u) * s, Math.sin(u) * Math.sin(a) * s, i % 4 ? cc : 0xfff3c4, 1.7, 2.2) } } }
    let any = false; for (let i = 0; i < N; i++) { const p = P[i]; if (p.l <= 0) continue; any = true; p.l -= dt; p.v.y -= p.g * dt; const k = i * 3; pp[k] += (p.v.x + (p.g < 1 ? Math.sin(t * 3 + i) * .8 : 0)) * dt; pp[k + 1] += p.v.y * dt; pp[k + 2] += p.v.z * dt; if (p.l <= 0) pp[k + 1] = -999 } if (any) pg.attributes.position.needsUpdate = true
    const e = 1 - Math.exp(-dt * shot.k); cl.lerp(look(), e); cd.lerp(shot.dir, e).normalize(); cs += (goal() - cs) * e
    place(); sky.position.copy(cam.position); sun.target.position.set(cl.x, 0, cl.z); { const a = Math.atan2(cd.x, cd.z) - .75; sun.position.set(cl.x + Math.sin(a) * 20, st.light === 'dusk' ? 19 : 25, cl.z + Math.cos(a) * 20) } { const f = SKY[st.light].fog; scene.fog.near = cs + f[0] * .55; scene.fog.far = cs + f[1] }
    R.render(scene, cam); subs.forEach(f => f(t))
  }
  const hideAll = () => { [log, pile, bucket, ladle, bamHold, spot].forEach(o => { o.visible = false }); bams.forEach(b => { b.visible = false }); pullers.forEach(p => { p.visible = false }); pals.forEach(p => { p.w.visible = false }); ropes.forEach(r => { r.visible = false }); st.ride = st.hop = st.cue = false; st.alone = 0; walk = null; fan.visible = false; sg.visible = false; H.setMirai([]); H.g.visible = true }
  const api = {
    H, st, canvas,
    set(name, l) { sets[name] ||= mk[name](); if (!sets[name].parent) scene.add(sets[name]); Object.entries(sets).forEach(([k, s]) => { s.visible = k === name }); st.set = name; light(l); hideAll() },
    shot(o, now) { Object.assign(shot, { follow: null, fit: null, k: 3 }, o); if (o.look) shot.look = V(...o.look); if (o.dir) shot.dir = V(...o.dir).normalize(); if (now) snap() },
    insets(t, b) { ins.top = t; ins.bottom = b }, pause(p) { st.paused = p },
    hoko(x, yaw, now) { st.tx = x; st.tyaw = yaw; if (now) { st.x = x; st.yaw = yaw } },
    onFrame(f) { subs.add(f); return () => subs.delete(f) },
    project(p) { const q = p.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * HH, q.z < 1] },
    local: hokoLocal, vec: V,
    party(s = 2.5) { if (!calm) partyT = s }, fire(s = 8) { if (!calm) fireT = s },
    /* サラバンジ */
    saraba(x, y, z, ry = 0, o = {}) { sg.visible = true; sg.position.set(x, y, z); sg.rotation.y = ry; fan.visible = !!o.fan; st.hop = !!o.hop }, sg,
    walkTo(x, done) { walk = { x, done } },
    ride(on = true) { sg.visible = true; st.ride = on; fan.visible = on; st.hop = false },
    /* くむ */
    log(on, x, y) { log.visible = on; if (on) { const p = cast(x, y, new THREE.Plane(V(0, 0, 1), -2.2)); if (p) log.position.set(clamp(p.x, -5, 5), clamp(p.y, 1.9, 9), 2.2) } },
    piles(n) { pile.visible = n > 0; piles.forEach((m, i) => { m.visible = i < n }) },
    socket(i) { return hokoLocal(CORNERS[i][0], 1.85, CORNERS[i][1]) },
    spot(p, s = 1) { spot.visible = !!p; if (p) { spot.position.copy(p) } },
    joint(i) { return hokoLocal(...H.joints[i].toArray()) },
    /* 綱 */
    team(n, now) { pullers.forEach((p, i) => { const on = i < n; if (on && !p.visible) p.userData.k = now ? 1 : 0; p.visible = on }); pals.forEach(p => { const on = n >= 12; if (on && !p.w.visible) p.w.userData.k = now ? 1 : 0; p.w.visible = on }); ropes.forEach(r => { r.visible = true }) },
    ropes(on) { ropes.forEach(r => { r.visible = on }) }, tug(v = 1) { st.tug = v },
    /* 辻回し */
    bamboo(n) { bams.forEach((b, i) => { b.visible = i < n }); bg.position.set(st.x, .06, 0) },
    bamPos(i) { return V(st.x + 1.75, .2, -1.75 + i * 1.75) },
    bamHold(on, x, y) { bamHold.visible = on; if (on) { const p = cast(x, y, new THREE.Plane(V(0, 1, 0), -1)); if (p) bamHold.position.set(p.x - bg.position.x, 1, p.z) } },
    wet(k) { bams.forEach(b => b.material.color.setRGB(1 - k * .45, 1 - k * .22, 1 + k * .15)) },
    bucket(on, x = 3.7, z = 5.9) { bucket.visible = ladle.visible = on; bucket.position.set(st.x + x, .05, z); if (on) ladle.position.set(bucket.position.x, 1.9, bucket.position.z) }, bucketPos: () => bucket.position.clone().add(V(0, 1, 0)),
    ladle(x, y, full) { const p = cast(x, y, new THREE.Plane(V(0, 1, 0), -1.5)); if (p) ladle.position.set(clamp(p.x, st.x - 9, st.x + 9), 1.5, clamp(p.z, -7, 9)); lw.visible = full }, ladleHome(full) { ladle.position.copy(bucket.position).add(V(0, 1.75, 0)); lw.visible = full },
    splash(p, n = 10) { for (let i = 0; i < n; i++) emit(p.x + rr(1.2), p.y + .5, p.z + rr(1.2), rr(3), 1 + Math.random() * 2, rr(3), i % 3 ? 0x7fdcf0 : 0xffffff, .7, 9) },
    ladlePos: () => ladle.position.clone(),
    effects(ids) { const e = sets.okinawa?.userData.eff; if (e) Object.entries(e).forEach(([k, g]) => { g.visible = ids.includes(k) }) }, talkers() { return sets.okinawa.userData.eff.kotoba.userData.talk },
    photo() { try { cam.updateMatrixWorld(); R.render(scene, cam); const a = canvas, s = Math.min(a.width, (a.height - (ins.top + ins.bottom) * R.getPixelRatio()) * .78), c = document.createElement('canvas'); c.width = 480; c.height = 600; const fh = a.height - (ins.top + ins.bottom) * R.getPixelRatio(), h = Math.min(fh, a.width * 1.25), w = h * .8; c.getContext('2d').drawImage(a, (a.width - w) / 2, ins.top * R.getPixelRatio() + (fh - h) / 2, w, h, 0, 0, 480, 600); return c.toDataURL('image/jpeg', .86) } catch { return null } },
  }
  requestAnimationFrame(frame)
  return api
}
