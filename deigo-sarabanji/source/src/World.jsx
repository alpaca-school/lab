import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { get, set, rt, useSel } from './store'
import { buildAlpaca, buildGanjuu, buildHuman, animateRig, emojiTex, LOOKS } from './chars'
import { P, FRUITS, actBed, actFood, actWindow, actBask, outsideSun, sunDone, addG, toast, talkNPC, finishMini, finishRun } from './flow'
import { sfx } from './audio'

const CS = .72 // キャラの大きさ
const M = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true })
const V = new THREE.Vector3()
const lerpAng = (a, b, k) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * k }

// ===== 空と光 =====
const PRE = {
  hanasaka: { bg: '#56b6f4', sky: '#ffffff', gr: '#88aa77', hi: .9, sun: '#fff6e4', si: .95 },
  summer: { bg: '#4fb2f2', sky: '#ffffff', gr: '#88aa77', hi: .9, sun: '#fff6e4', si: .95 },
  night: { bg: '#1b2350', sky: '#8a98ff', gr: '#203040', hi: .55, sun: '#a8b4ff', si: .35 },
  morning: { bg: '#bfe6ff', sky: '#ffffff', gr: '#88aa77', hi: .75, sun: '#fff2d8', si: .85 },
  noon: { bg: '#8fd3ff', sky: '#ffffff', gr: '#88aa77', hi: .8, sun: '#ffffff', si: .9 },
  evening: { bg: '#ffb48a', sky: '#ffe0c8', gr: '#806070', hi: .65, sun: '#ffc890', si: .75 },
  sunset: { bg: '#ff9e8a', sky: '#ffe8d0', gr: '#806070', hi: .75, sun: '#ffd0a0', si: .85 },
  future: { bg: '#9fdcff', sky: '#ffffff', gr: '#88aa77', hi: .85, sun: '#fff4e0', si: .9 },
  cyber: { bg: '#1a0838', sky: '#c080ff', gr: '#200040', hi: .7, sun: '#ff80e0', si: .6 }
}
function timeOf(s) {
  if (s.scene === 'sns') return 'cyber'
  if (s.scene === 'morning') return s.night ? 'night' : 'morning'
  if (s.scene === 'domino') return 'morning'
  if (s.scene === 'town') return 'noon'
  if (s.scene === 'hanasaka') return 'hanasaka'
  if (s.scene === 'ending') return s.sub === 'future' ? 'future' : 'summer'
  if (s.scene === 'result') return 'summer'
  return 'evening'
}
function Atmosphere() {
  const { scene } = useThree()
  const hemi = useRef(), sun = useRef()
  const col = useMemo(() => ({ bg: new THREE.Color('#ffb48a'), t: new THREE.Color() }), [])
  useMemo(() => { scene.background = col.bg; scene.fog = new THREE.Fog(col.bg, 40, 95) }, [scene, col])
  useFrame((_, dt) => {
    const p = PRE[timeOf(get())], k = 1 - Math.exp(-dt * 2.5)
    col.bg.lerp(col.t.set(p.bg), k); scene.fog.color.copy(col.bg)
    hemi.current.color.lerp(col.t.set(p.sky), k); hemi.current.groundColor.lerp(col.t.set(p.gr), k)
    hemi.current.intensity += (p.hi - hemi.current.intensity) * k
    sun.current.color.lerp(col.t.set(p.sun), k); sun.current.intensity += (p.si - sun.current.intensity) * k
  })
  return <>
    <hemisphereLight ref={hemi} args={['#fff', '#88aa77', .7]} />
    <directionalLight ref={sun} position={[8, 14, 10]} intensity={.8} />
  </>
}

// ===== 海 =====
function Sea() {
  const geo = useMemo(() => { const g = new THREE.PlaneGeometry(400, 400, 80, 80); g.rotateX(-Math.PI / 2); return g }, [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array), [geo])
  const fr = useRef(0)
  useFrame(({ clock }) => {
    if ((fr.current++ & 1)) return
    const t = clock.elapsedTime, a = geo.attributes.position.array
    for (let i = 0; i < a.length; i += 3) a[i + 1] = Math.sin(base[i] * .18 + t * 1.2) * .18 + Math.cos(base[i + 2] * .22 + t) * .15
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals()
  })
  return <mesh geometry={geo} position={[0, -.55, 0]}><meshLambertMaterial color="#2bb3c9" flatShading transparent opacity={.93} /></mesh>
}

// ===== 島と家 =====
function House({ p, r = 0, wall = '#f3ead8', scale = 1 }) {
  const g = useMemo(() => {
    const h = new THREE.Group()
    const w = new THREE.Mesh(new THREE.BoxGeometry(4, 2.3, 3.4), M(wall)); w.position.y = 1.15; h.add(w)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.5, 4), M('#c9503a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1.05, 1, .85); roof.position.y = 3.05; h.add(roof)
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, .1), M('#6b4a32')); door.position.set(0, .8, 1.72); h.add(door)
    ;[-1.3, 1.3].forEach(x => { const win = new THREE.Mesh(new THREE.BoxGeometry(.7, .6, .1), M('#7fc4d8')); win.position.set(x, 1.4, 1.72); h.add(win) })
    // シーサー
    const sh = new THREE.Group(); sh.position.set(0, 3.7, .2); h.add(sh)
    const sb = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), M('#d9813a')); sb.scale.set(1, .8, 1.2); sh.add(sb)
    const shh = new THREE.Mesh(new THREE.SphereGeometry(.24, 8, 6), M('#e08a3c')); shh.position.set(0, .28, .18); sh.add(shh)
    ;[-.09, .09].forEach(x => { const e = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), M('#222')); e.position.set(x, .32, .38); sh.add(e) })
    // 石垣
    ;[[-2.6, 3.2, 1.6, 0], [2.6, 3.2, 1.6, 0]].forEach(([x, z, len]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(len, .8, .5), M('#b8b0a0')); s.position.set(x, .4, z); h.add(s) })
    h.position.set(...p); h.rotation.y = r; h.scale.setScalar(scale); return h
  }, [])
  return <primitive object={g} />
}
function Gajumaru({ p, s = 1 }) {
  const ref = useRef()
  const g = useMemo(() => {
    const t = new THREE.Group()
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.45, .7, 2.6, 7), M('#7a5a40')); tr.position.y = 1.3; t.add(tr)
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const r = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 2.4, 4), M('#8a6a50')); r.position.set(Math.cos(a) * 1.3, 1.2, Math.sin(a) * 1.3); t.add(r) }
    const can = new THREE.Group(); can.position.y = 3; t.add(can)
    ;[[0, .6, 0, 1.8], [1.3, .2, .3, 1.3], [-1.2, .3, -.4, 1.4], [.2, .3, 1.2, 1.2], [-.3, .4, -1.3, 1.2]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M('#3f8f4a')); b.position.set(x, y, z); can.add(b) })
    t.userData.can = can; t.position.set(...p); t.scale.setScalar(s); return t
  }, [])
  useFrame(({ clock }) => { g.userData.can.rotation.z = Math.sin(clock.elapsedTime * .8 + p[0]) * .04 })
  return <primitive ref={ref} object={g} />
}
function Fukugi({ p }) {
  const g = useMemo(() => {
    const t = new THREE.Group()
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.12, .16, 1.6, 5), M('#7a5a40')); tr.position.y = .8; t.add(tr)
    const l = new THREE.Mesh(new THREE.ConeGeometry(.8, 2.8, 6), M('#4f9e48')); l.position.y = 2.6; t.add(l)
    t.position.set(...p); return t
  }, [])
  return <primitive object={g} />
}
function Shop({ p }) {
  const g = useMemo(() => {
    const h = new THREE.Group()
    const c = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 1.4), M('#c69c6d')); c.position.y = .55; h.add(c)
    ;[-1.7, 1.7].forEach(x => { const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.6, 5), M('#8a6a50')); pole.position.set(x, 1.3, -.5); h.add(pole) })
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.66, .08, 1.8), M(i % 2 ? '#ffffff' : '#2b8fd0')); s.position.set(-1.65 + i * .66, 2.6, .1); s.rotation.x = .25; h.add(s) }
    const cols = ['#f2c230', '#4caf50', '#ff8a3d', '#9acd32']
    for (let i = 0; i < 10; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.2, 6, 5), M(cols[i % 4])); f.position.set(-1.4 + (i % 5) * .7, 1.25 + Math.floor(i / 5) * .1, -.2 + Math.floor(i / 5) * .4); h.add(f) }
    h.position.set(...p); h.rotation.y = -.6; return h
  }, [])
  return <primitive object={g} />
}
function Island() {
  return <group>
    <mesh position={[0, -.65, 0]}><cylinderGeometry args={[25.5, 27, 1.2, 48]} /><meshLambertMaterial color="#f2dfa7" flatShading /></mesh>
    <mesh position={[0, -.5, 0]}><cylinderGeometry args={[21, 22.5, 1.2, 48]} /><meshLambertMaterial color="#8fcf6e" flatShading /></mesh>
    {/* 道 */}
    <mesh position={[0, .11, 2]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[6.5, 32]} /><meshLambertMaterial color="#e8d9b0" /></mesh>
    <House p={[-10, 0, 3.4]} r={.5} />
    <House p={[11.5, 0, 1]} r={-.7} wall="#efe3cc" />
    <House p={[-1.5, 0, -14]} r={0} scale={.9} />
    <House p={[14, 0, -9]} r={-1.1} scale={.85} wall="#f6efe0" />
    <Shop p={[10.5, 0, -10.5]} />
    <Gajumaru p={[-8, 0, -11.5]} s={1.1} />
    <Gajumaru p={[-15, 0, -2]} s={.9} />
    <Gajumaru p={[15.5, 0, 6.5]} s={.8} />
    {[[-17, -8], [-16, -10], [-14, -13], [-11, -16], [6, -17], [9, -16], [17, 0], [17.5, -3], [-18, 4], [-17, 7]].map(([x, z], i) => <Fukugi key={i} p={[x, 0, z]} />)}
    <Room /><Bench />
  </group>
}
// ===== じぶんの 家（かべを きりとった おうち） =====
function Room() {
  const win = useSel(s => s.win), night = useSel(s => s.night), scene = useSel(s => s.scene)
  const sh = useRef([]), beam = useRef(), patch = useRef()
  const g = useMemo(() => {
    const h = new THREE.Group()
    const box = (w, hh, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), M(c)); m.position.set(x, y, z); h.add(m); return m }
    box(10.3, .06, 8, -8, .1, 10.4, '#c9955c')                       // ゆか
    const WC = '#f3ead8'
    // うしろの かべ（まどの あな つき）
    box(3.95, 2.6, .3, -11.175, 1.3, 6.6, WC); box(3.95, 2.6, .3, -4.925, 1.3, 6.6, WC)
    box(2.2, 1, .3, -8, .5, 6.6, WC); box(2.2, .6, .3, -8, 2.3, 6.6, WC)
    box(2.5, .12, .5, -8, 1.02, 6.45, '#a0703f')                      // まどわく
    // ひだり・みぎの かべ（みぎに とびら）
    box(.3, 2.6, 7.9, -13, 1.3, 10.4, WC)
    box(.3, 2.6, 3.55, -3, 1.3, 8.225, WC); box(.3, 2.6, 2.35, -3, 1.3, 13.175, WC); box(.3, .6, 2, -3, 2.3, 11, WC)
    box(.3, .55, 7.9, -13, 2.9, 10.4, '#c9503a')                      // かわらの はし
    box(10.3, .5, .3, -8, .25, 14.2, WC)                                // てまえの ひくい かべ
    // しき物・玄関
    const rug = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, .03, 24), M('#4aa8a0')); rug.position.set(-8, .16, 10.8); h.add(rug)
    box(1.7, .03, 1, -2.2, .13, 11, '#7a5a40')
    box(1.2, .08, 2.2, -1.7, .12, 11, '#b8b0a0')
    // まどの よろいど
    ;[[-9.1, 1], [-6.9, -1]].forEach(([x, dir], i) => {
      const gr = new THREE.Group(); gr.position.set(x, 1.5, 6.62)
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, .08), M('#8a5a32')); p.position.x = dir * .55; gr.add(p)
      gr.userData.dir = dir; h.add(gr); sh.current[i] = gr
    })
    return h
  }, [])
  const beamGeo = useMemo(() => new THREE.PlaneGeometry(2.1, 3.6), [])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 5), target = get().win ? 1.55 : 0
    sh.current.forEach(gr => { if (gr) gr.rotation.y += (gr.userData.dir * target - gr.rotation.y) * k })
    const on = get().win && !get().night
    if (beam.current) { const t = rt.clock; beam.current.material.opacity += ((on ? .3 + Math.sin(t * 2) * .05 : 0) - beam.current.material.opacity) * k; patch.current.material.opacity = beam.current.material.opacity * 1.3 }
  })
  const vis = scene !== 'sns'
  if (!vis) return null
  return <group>
    <primitive object={g} />
    <Bed /><Table />
    <mesh ref={beam} position={[-8, 1.07, 8.1]} rotation={[2.12, 0, 0]} geometry={beamGeo}><meshBasicMaterial color="#fff2a0" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <mesh ref={patch} position={[-8, .17, 9.7]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.1, 2.2]} /><meshBasicMaterial color="#fff6b8" transparent opacity={0} depthWrite={false} /></mesh>
    <pointLight position={[-8, 2.3, 10.4]} color="#ffd9a0" intensity={night ? 1.6 : 0} distance={13} />
    {night && <sprite position={[-8, 2.4, 10.4]} scale={[.8, .8, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex('💡')} /></sprite>}
  </group>
}
function Bed() {
  return <group position={P.bed}>
    <mesh position={[0, .22, 0]}><boxGeometry args={[1.6, .3, 2.2]} /><meshLambertMaterial color="#f4f4f4" /></mesh>
    <mesh position={[0, .4, .35]}><boxGeometry args={[1.5, .14, 1.4]} /><meshLambertMaterial color="#e86a6a" /></mesh>
    <mesh position={[0, .44, -.75]}><boxGeometry args={[.9, .2, .45]} /><meshLambertMaterial color="#ffffff" /></mesh>
  </group>
}
function Table() {
  return <group position={P.table}>
    <mesh position={[0, .45, 0]}><boxGeometry args={[1.8, .14, 1.1]} /><meshLambertMaterial color="#a0703f" /></mesh>
    {[[-.7, -.4], [.7, -.4], [-.7, .4], [.7, .4]].map(([x, z], i) => <mesh key={i} position={[x, .25, z]}><boxGeometry args={[.12, .3, .12]} /><meshLambertMaterial color="#7a5030" /></mesh>)}
    <mesh position={[-.3, .65, 0]}><sphereGeometry args={[.25, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshLambertMaterial color="#ffffff" /></mesh>
    <mesh position={[.35, .6, 0]}><cylinderGeometry args={[.22, .16, .2, 10]} /><meshLambertMaterial color="#c0392b" /></mesh>
  </group>
}

// ===== ベンチ（ひなたぼっこ） =====
function Bench() {
  const scene = useSel(s => s.scene)
  const g = useMemo(() => {
    const h = new THREE.Group()
    const b = (w, hh, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), M(c)); m.position.set(x, y, z); h.add(m) }
    b(2, .12, .7, 0, .55, 0, '#b07a45'); b(2, .6, .1, 0, .95, -.3, '#b07a45'); b(.1, .5, .6, -.85, .27, 0, '#7a5030'); b(.1, .5, .6, .85, .27, 0, '#7a5030')
    h.position.set(...P.sun); return h
  }, [])
  const sp = useRef()
  useFrame(({ clock }) => { if (sp.current) sp.current.position.y = 2.6 + Math.sin(clock.elapsedTime * 2) * .15 })
  if (scene !== 'town') return null
  return <group><primitive object={g} /><sprite ref={sp} position={[P.sun[0], 2.6, P.sun[2]]} scale={[1.5, 1.5, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex('☀️')} /></sprite></group>
}

// ===== 本物らしい デイゴの 木 =====
function makeDeigoTree() {
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z)
  const t = new THREE.Group(), tips = []
  const BARK = ['#85715f', '#76634f', '#8f7b68', '#6d5a48']
  const limb = (a, b, r0, r1) => {
    const d = b.clone().sub(a), len = d.length()
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, len, 7), M(BARK[Math.floor(rnd() * 4)]))
    m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); t.add(m)
  }
  // みき：ねもとが ひろがり、ごつごつ
  const tp = [V3(0, 0, 0), V3(.18, 1.3, .1), V3(-.12, 2.7, .18), V3(.05, 4.1, 0)], tr = [1.05, .85, .7, .56]
  for (let i = 0; i < 3; i++) limb(tp[i], tp[i + 1], tr[i], tr[i + 1])
  for (let i = 0; i < 6; i++) { // 板根（ねもとの ひれ）
    const a = i / 6 * Math.PI * 2 + rnd() * .5, r = 1.0 + rnd() * .5
    const m = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.5, 4), M('#7a6753')); m.position.set(Math.cos(a) * r * .75, .55, Math.sin(a) * r * .75)
    m.rotation.set(Math.sin(a) * .6, 0, -Math.cos(a) * .6); m.scale.set(1, 1, .45); m.rotation.y = -a; t.add(m)
  }
  for (let i = 0; i < 16; i++) { // トゲ
    const a = rnd() * Math.PI * 2, y = 1 + rnd() * 2.8, r = .78 - y * .05
    const m = new THREE.Mesh(new THREE.ConeGeometry(.07, .24, 4), M('#4f4034')); m.position.set(Math.cos(a) * r, y, Math.sin(a) * r)
    m.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); t.add(m)
  }
  const grow = (a, az, el, len, r, depth) => {
    const dir = V3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el))
    const b = a.clone().addScaledVector(dir, len * (.85 + rnd() * .3))
    limb(a, b, r, r * .66)
    if (depth === 0) { tips.push(b.clone()); return }
    const n = depth === 2 ? 2 + (rnd() > .6 ? 1 : 0) : 2
    for (let k = 0; k < n; k++) grow(b, az + (k - (n - 1) / 2) * (.7 + rnd() * .5), Math.max(.12, el + (rnd() - .35) * .35), len * .76, r * .62, depth - 1)
  }
  for (let i = 0; i < 5; i++) grow(tp[3], i / 5 * Math.PI * 2 + rnd() * .6, .45 + rnd() * .3, 1.75, .34, 2)
  for (let i = 0; i < 2; i++) grow(tp[2], i * Math.PI + .8 + rnd(), .25 + rnd() * .15, 1.65, .28, 2)
  return { group: t, tips }
}
// ===== デイゴ =====
const FLOWERS = 190
function Deigo() {
  const bloom = useSel(s => s.bloom)
  const leaves = useRef(), petals = useRef(), ash = useRef(), vis = useRef({ b: 0 })
  const tree = useMemo(makeDeigoTree, [])
  const data = useMemo(() => {
    const tips = tree.tips, centers = [0, 1, 2, 3, 4, 5, 6].map(i => { const q = tips[Math.floor(i * tips.length / 7)]; return [q.x * .8, q.y, q.z * .8, 1.5] })
    const pts = []
    for (let i = 0; i < FLOWERS; i++) {
      const q = tips[i % tips.length], u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = .35 + Math.random() * .5, s = Math.sqrt(1 - u * u)
      pts.push([q.x + s * Math.cos(th) * r, q.y + Math.abs(u) * r * 1.1 + .1, q.z + s * Math.sin(th) * r, Math.random()])
    }
    return { centers, pts, tips }
  }, [tree])
  const flowers = useMemo(() => {
    const m = new THREE.InstancedMesh(new THREE.ConeGeometry(.15, .55, 5), new THREE.MeshLambertMaterial({ color: '#f02a1c', emissive: '#a01008', emissiveIntensity: .35, flatShading: true }), FLOWERS)
    m.count = 0; return m
  }, [])
  const pGeo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(80 * 3), 3)); return g }, [])
  const aGeo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(240 * 3), 3)); return g }, [])
  const tmp = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, v = vis.current
    v.b += (bloom - v.b) * (1 - Math.exp(-dt * 1.6))
    const n = Math.floor(v.b * FLOWERS); flowers.count = n
    for (let i = 0; i < n; i++) {
      const [x, y, z, ph] = data.pts[i]; const grow = Math.min(1, (v.b * FLOWERS - i) / 8)
      tmp.position.set(x, y + Math.sin(t * 1.5 + ph * 6) * .04, z); tmp.rotation.set((ph - .5) * 1.3, ph * 6, (ph * 7 % 1 - .5) * 1.3); tmp.scale.setScalar(.3 + grow * .7)
      tmp.updateMatrix(); flowers.setMatrixAt(i, tmp.matrix)
    }
    flowers.instanceMatrix.needsUpdate = true
    leaves.current.scale.setScalar(.25 + Math.min(1, v.b * 1.5) * .75)
    // はなびら
    const pa = pGeo.attributes.position.array, on = v.b > .85
    petals.current.visible = on
    if (on) for (let i = 0; i < 80; i++) {
      const ph = (t * .12 + i / 80) % 1, a = i * 2.4
      pa[i * 3] = Math.cos(a) * (2 + (i % 7)) + Math.sin(t + i) * .5; pa[i * 3 + 1] = 7 - ph * 7.5; pa[i * 3 + 2] = Math.sin(a) * (2 + (i % 7))
    }
    pGeo.attributes.position.needsUpdate = true
    // 灰（第4章の さいご）
    const A = rt.hAnim, aa = aGeo.attributes.position.array
    const act = A && (A.type === 'mine' || A.type === 'poof') && get().scene === 'hanasaka'
    ash.current.visible = !!act
    if (act) {
      const k = (rt.clock - A.t0)
      const N = A.type === 'mine' ? 240 : 90, sx = 0, sy = 2, sz = 5.2
      for (let i = 0; i < 240; i++) {
        if (i >= N) { aa[i * 3 + 1] = -50; continue }
        if (A.type === 'mine') {
          // パラパラ：ひとつぶずつ ばらばらの 時間に、ばらばらの 方向へ 舞って おちる
          const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1, r3 = Math.abs(Math.sin(i * 39.346) * 9876.543) % 1
          const t0 = r1 * 1.2, dur = 1.3 + r2 * .9
          const u = Math.max(0, Math.min(1, (k - t0) / dur))
          if (u <= 0) { aa[i * 3 + 1] = -50; continue }
          const c = data.centers[i % 7], tx = c[0] * 1.1 + (r2 - .5) * 2.6, ty = c[1] + (r3 - .5) * 1.8, tz = c[2] + (r1 - .5) * 2.6
          const hx = sx + (r3 - .5) * .8, hy = sy + 1.2
          // 手元 → ふわっと 上へ（前半）→ 木の まわりへ ひらひら 落ちる（後半）
          const up = Math.min(1, u * 2), dn = Math.max(0, u * 2 - 1)
          const px = hx + (tx - hx) * up, pz = sz + (tz - sz) * up
          const py = up < 1 ? hy + (ty + 1.5 - hy) * up + Math.sin(up * Math.PI) * 1.2 : ty + 1.5 - dn * 1.5
          aa[i * 3] = px + Math.sin(k * 5 + i) * .22 * (dn + .3); aa[i * 3 + 1] = py; aa[i * 3 + 2] = pz + Math.cos(k * 4 + i * 1.3) * .22 * (dn + .3)
        } else {
          const u = Math.max(0, Math.min(1, (k - i * .012) / 1.6))
          aa[i * 3] = sx + Math.sin(i * 3.1) * u * 2; aa[i * 3 + 1] = sy + Math.sin(u * Math.PI) * 1.5 - u * 2; aa[i * 3 + 2] = sz - u * 1.5 + Math.cos(i * 1.7) * u
        }
      }
      aGeo.attributes.position.needsUpdate = true
      ash.current.material.color.set(A.type === 'mine' ? '#ffb0d0' : '#9a9a9a')
    }
  })
  const g = tree.group
  return <group position={P.deigo}>
    <primitive object={g} />
    <group ref={leaves} position={[0, 4.2, 0]}>
      {data.tips.flatMap((q, i) => [0, 1].map(j => <mesh key={i + '-' + j} position={[q.x + (j ? .45 : -.3), q.y - 4.2 - .15 + j * .2, q.z + (j ? -.3 : .35)]} scale={[1, .5, 1]}><icosahedronGeometry args={[.62 + (i % 3) * .1, 0]} /><meshLambertMaterial color={(i + j) % 2 ? '#5fa84a' : '#7bbd57'} flatShading /></mesh>))}
    </group>
    <primitive object={flowers} />
    <points ref={petals} geometry={pGeo}><pointsMaterial color="#ff4a52" size={.28} /></points>
    <points ref={ash} geometry={aGeo} frustumCulled={false} position={[0, 0, 0]}><pointsMaterial color="#ffb0d0" size={.2} sizeAttenuation /></points>
  </group>
}

// ===== こまった雲 =====
function Cloud({ show, mark }) {
  const g = useRef(), k = useRef(show ? 1 : 0)
  useFrame(({ clock }, dt) => {
    k.current += ((show ? 1 : 0) - k.current) * (1 - Math.exp(-dt * 3))
    g.current.scale.setScalar(Math.max(.001, k.current)); g.current.visible = k.current > .02
    g.current.position.y = 4.4 + Math.sin(clock.elapsedTime * 1.5) * .15
    g.current.rotation.y = clock.elapsedTime * .3
  })
  return <group ref={g} position={[0, 4.4, 0]}>
    {[[0, 0, 0, .8], [.7, -.1, .2, .6], [-.7, -.1, -.1, .65], [.2, .3, -.4, .55], [-.2, -.2, .5, .5]].map(([x, y, z, r], i) => <mesh key={i} position={[x, y, z]}><icosahedronGeometry args={[r, 1]} /><meshLambertMaterial color="#8d93a3" flatShading /></mesh>)}
    {[-.5, 0, .5].map((x, i) => <mesh key={'d' + i} position={[x, -.9 - i * .15, 0]}><coneGeometry args={[.06, .25, 4]} /><meshBasicMaterial color="#6fb4ff" /></mesh>)}
    <sprite position={[0, 1.1, 0]} scale={[.9, .9, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex(mark)} /></sprite>
  </group>
}

// ===== なかま =====
const END_POS = { harly: [-3.2, 0, 1.2], ganjuu: [3.4, 0, 1.4], kagi: [-1.6, 0, 3.4] }
function NPC({ id }) {
  const solved = useSel(s => s.solved[id]), scene = useSel(s => s.scene)
  const rig = useMemo(() => id === 'ganjuu' ? buildGanjuu() : buildAlpaca(LOOKS[id]), [id])
  const wrap = useMemo(() => { const w = new THREE.Group(); rig.g.scale.multiplyScalar(CS); w.add(rig.g); w.position.set(...P[id]); return w }, [rig])
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime, s = get()
    const ending = s.scene === 'ending' || s.scene === 'result'
    const target = ending ? END_POS[id] : P[id]
    const dx = target[0] - wrap.position.x, dz = target[2] - wrap.position.z, d = Math.hypot(dx, dz)
    let moving = false
    if (d > .1) { const k = ending ? Math.min(1, dt * 1.5) : 1; wrap.position.x += dx * k; wrap.position.z += dz * k; moving = ending }
    // 向き：近くの サラバンジ か デイゴを 見る
    let lx = rt.pos[0], lz = rt.pos[2]
    if (ending) { lx = 0; lz = 8 }
    const want = Math.atan2(lx - wrap.position.x, lz - wrap.position.z)
    const near = Math.hypot(rt.pos[0] - wrap.position.x, rt.pos[2] - wrap.position.z) < 7 || ending
    wrap.rotation.y = lerpAng(wrap.rotation.y, near ? want : wrap.rotation.y, 1 - Math.exp(-dt * 4))
    animateRig(rig, t, moving, id.length)
    // うなずき・よろこび
    const nod = rt.nod[id] ? rt.clock - rt.nod[id] : 9
    if (rig.neck) rig.neck.rotation.x = nod < .5 ? Math.sin(nod * Math.PI * 4) * .25 : (solved || ending ? 0 : .35)
    const ch = rt.clock - rt.cheer
    const hop = (solved && ch < 2.2 && rt.focus === id) || (ending && ch < 4) ? Math.abs(Math.sin(ch * 7)) * .5 : 0
    wrap.position.y = hop
    if (!solved && !ending && id === 'harly') wrap.position.x = P.harly[0] + Math.sin(t * 20) * (Math.sin(t * .7) > .85 ? .04 : 0)
  })
  if (scene === 'sns' || scene === 'title') return null
  if (scene === 'hanasaka') return null
  return <group>
    <primitive object={wrap} />
    <group position={[P[id][0], 0, P[id][2]]}><Cloud show={!solved && scene !== 'ending' && scene !== 'result'} mark={({ harly: '💢', ganjuu: '😶', kagi: '💦' })[id]} /></group>
  </group>
}
function Yoshi() {
  const scene = useSel(s => s.scene)
  const rig = useMemo(() => buildHuman({ robe: 0x3f6fae, belt: 0xe9c46a, hair: 0xdedede, bun: true, flower: 0xe3242b, scale: 1.05 }), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    animateRig(rig, t, false, 3)
    rig.arms[1].rotation.z = -.25 - (Math.sin(t * 2) > .6 ? .9 : 0)
    rig.g.rotation.y = Math.atan2(rt.pos[0] - P.yoshi[0], rt.pos[2] - P.yoshi[2])
  })
  if (scene === 'sns' || scene === 'hanasaka') return null
  return <group position={P.yoshi}><primitive object={rig.g} /></group>
}

// ===== くだもの（ガンジューの おてつだい） =====
function Fruits() {
  const help = useSel(s => s.mini?.type === 'help'), fr = useSel(s => s.fruits.join(''))
  const ref = useRef()
  useFrame(({ clock }) => { if (ref.current) ref.current.children.forEach((c, i) => { c.position.y = .6 + Math.sin(clock.elapsedTime * 3 + i) * .15; c.rotation.y = clock.elapsedTime + i }) })
  if (!help) return null
  const list = ['🍍', '🥭', '🍌', '🍍', '🥭']
  return <group ref={ref}>
    {FRUITS.map(([x, z], i) => fr[i] === '1' && <group key={i} position={[x, .6, z]}>
      <sprite scale={[1.3, 1.3, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex(list[i])} /></sprite>
      <mesh position={[0, -.55, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[.6, .8, 20]} /><meshBasicMaterial color="#ffe066" /></mesh>
    </group>)}
  </group>
}

// ===== ドミノ =====
const DOM = [['🧘', '体《からだ》'], ['❤️', '気持《きも》ち'], ['🧠', '考《かんが》え'], ['🏃', '行動《こうどう》'], ['🌟', '結果《けっか》']]
function Dominoes() {
  const scene = useSel(s => s.scene)
  const pivots = useRef([]), star = useRef()
  const mats = useMemo(() => DOM.map((_, i) => new THREE.MeshLambertMaterial({ color: ['#7fc8a9', '#f08a8a', '#8fb8f0', '#f6c25a', '#c9a0f0'][i] })), [])
  useFrame(({ clock }) => {
    const T = rt.dominoT0 == null ? -1 : rt.clock - rt.dominoT0
    pivots.current.forEach((p, i) => { if (!p) return; const k = T < 0 ? 0 : Math.max(0, Math.min(1, (T - i * .38) / .4)); p.rotation.z = -k * 1.25 })
    if (star.current) { const k = Math.max(0, Math.min(1, (T - 2) / .5)); star.current.scale.setScalar(k * 2.6 + .001); star.current.position.y = 3.6 + Math.sin(clock.elapsedTime * 3) * .2 }
  })
  if (scene !== 'domino') return null
  return <group position={P.domino}>
    {DOM.map(([e, l], i) => <group key={i}>
      <group ref={el => (pivots.current[i] = el)} position={[-3.6 + i * 1.5 + .2, 0, 0]}>
        <mesh position={[-.18, 1, 0]} material={mats[i]}><boxGeometry args={[.36, 2, 1.1]} /></mesh>
      </group>
      <sprite position={[-3.6 + i * 1.5, 2.75, 0]} scale={[1.35, 1.35, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex(e, l, '#fffdf6')} /></sprite>
    </group>)}
    <mesh position={[-.4, .05, 0]}><boxGeometry args={[8.2, .1, 2]} /><meshLambertMaterial color="#d9c7a0" /></mesh>
    <sprite ref={star} position={[3.4, 3.6, .5]} scale={[.001, .001, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex('🌟')} /></sprite>
  </group>
}

// ===== サラバンジ（プレイヤー） =====
const OBST = [[-10, 3.4, 2.8], [11.5, 1, 2.8], [-1.5, -14, 2.6], [14, -9, 2.5], [10.5, -10.5, 2], [-8, -11.5, 1.3], [-15, -2, 1.2], [15.5, 6.5, 1.1], [0, -4, 1.2], [P.yoshi[0], P.yoshi[2], .8]]
// 家の かべ・かぐ・ベンチ（はこ形）[x0, x1, z0, z1]
const WALLS = [[-13.15, -2.85, 6.45, 6.75], [-13.15, -12.85, 6.45, 14.35], [-3.15, -2.85, 6.45, 10], [-3.15, -2.85, 12, 14.35], [-13.15, -2.85, 14.05, 14.35], [-12.4, -10.8, 7.5, 9.7], [-6.1, -4.3, 7.85, 8.95], [4, 6, 10.1, 10.9]]
function pushOut(p, r) {
  for (const [x0, x1, z0, z1] of WALLS) {
    const cx = Math.max(x0, Math.min(p[0], x1)), cz = Math.max(z0, Math.min(p[2], z1)), dx = p[0] - cx, dz = p[2] - cz, d = Math.hypot(dx, dz)
    if (d >= r) continue
    if (d > .0001) { p[0] = cx + dx / d * r; p[2] = cz + dz / d * r; continue }
    const m = Math.min(p[0] - x0, x1 - p[0], p[2] - z0, z1 - p[2])
    if (m === p[0] - x0) p[0] = x0 - r; else if (m === x1 - p[0]) p[0] = x1 + r; else if (m === p[2] - z0) p[2] = z0 - r; else p[2] = z1 + r
  }
}
const outdoors = () => rt.pos[0] > -2.2 || rt.pos[2] < 6 || rt.pos[2] > 14.7 || rt.pos[0] < -13.6
function interactables(s) {
  const L = []
  if (s.scene === 'morning') {
    if (!s.task.sleep) L.push({ id: 'bed', x: P.bed[0], z: P.bed[2], r: 2.4 })
    else {
      if (s.task.sun < 100 && !s.win) L.push({ id: 'window', x: P.window[0], z: P.window[2], r: 2.3 })
      if (!s.task.food) L.push({ id: 'table', x: P.table[0], z: P.table[2], r: 2.4 })
    }
  }
  if (s.scene === 'town' && !s.mini && s.g.sero < 100) L.push({ id: 'bask', x: P.sun[0], z: P.sun[2], r: 2.6 })
  if (s.scene === 'town' && !s.mini) ['harly', 'ganjuu', 'kagi'].forEach(id => { if (!s.solved[id]) L.push({ id, x: P[id][0], z: P[id][2], r: 3.2 }) })
  if (s.scene === 'town' && s.mini?.type === 'help' && !s.fruits.some(f => f)) L.push({ id: 'giveback', x: P.ganjuu[0], z: P.ganjuu[2], r: 3.2 })
  return L
}
export function act(id) {
  if (id === 'bed') actBed()
  else if (id === 'table') actFood()
  else if (id === 'window') actWindow()
  else if (id === 'bask') actBask()
  else if (id === 'giveback') { addG('oxy', 45); toast('🤝 オキシトシン +45（二人《ふたり》とも！）'); finishMini('ganjuu') }
  else talkNPC(id)
}
function Player() {
  const scene = useSel(s => s.scene)
  const rig = useMemo(() => buildAlpaca(LOOKS.sarabanji), [])
  const wrap = useMemo(() => { const w = new THREE.Group(); rig.g.scale.multiplyScalar(CS); w.add(rig.g); return w }, [rig])
  const z = useRef({ zzz: null })
  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, .05); rt.clock = clock.elapsedTime
    const s = get(), t = clock.elapsedTime
    const roam = (s.scene === 'morning' || s.scene === 'town') && !s.dialog && !s.choice && !s.fade && (!s.mini || s.mini.type === 'help')
    let ix = rt.input.x + ((rt.keys.ArrowRight || rt.keys.d ? 1 : 0) - (rt.keys.ArrowLeft || rt.keys.a ? 1 : 0))
    let iy = rt.input.y + ((rt.keys.ArrowDown || rt.keys.s ? 1 : 0) - (rt.keys.ArrowUp || rt.keys.w ? 1 : 0))
    if (!roam) { ix = 0; iy = 0 }
    const mag = Math.min(1, Math.hypot(ix, iy)), moving = mag > .12
    if (moving) {
      const sp = 6.5 * mag; rt.pos[0] += ix / Math.hypot(ix, iy) * sp * dt; rt.pos[2] += iy / Math.hypot(ix, iy) * sp * dt
      rt.rotY = lerpAng(rt.rotY, Math.atan2(ix, iy), 1 - Math.exp(-dt * 10))
      for (const [ox, oz, r] of OBST) { const dx = rt.pos[0] - ox, dz = rt.pos[2] - oz, d = Math.hypot(dx, dz), m = r + .7; if (d < m && d > .001) { rt.pos[0] = ox + dx / d * m; rt.pos[2] = oz + dz / d * m } }
      pushOut(rt.pos, .5)
      const R = Math.hypot(rt.pos[0], rt.pos[2]); if (R > 22) { rt.pos[0] *= 22 / R; rt.pos[2] *= 22 / R }
    }
    // ジャンプ
    let jy = 0
    if (rt.jumpT > 0) { rt.jumpT = Math.max(0, rt.jumpT - dt); const k = 1 - rt.jumpT / .55; jy = Math.sin(k * Math.PI) * 1.3 }
    wrap.position.set(rt.pos[0], jy, rt.pos[2]); wrap.rotation.y = rt.rotY
    animateRig(rig, t, moving, 1)
    if (rig.neck) rig.neck.rotation.x = (s.scene === 'morning' && s.night) ? .5 : 0
    if (!roam) return
    // ちかくの もの
    const L = interactables(s); let best = null, bd = 99
    for (const o of L) { const d = Math.hypot(rt.pos[0] - o.x, rt.pos[2] - o.z); if (d < o.r && d < bd) { bd = d; best = o.id } }
    if (best !== s.near) set({ near: best })
    // そとの 光（家の そとに 出て しばらく いる）
    if (s.scene === 'morning' && s.task.sleep && s.task.sun < 100) {
      if (outdoors()) { rt.sunAcc += dt; if (rt.sunAcc > 1.2) { rt.sunAcc = 0; outsideSun() } } else rt.sunAcc = 0
    }
    // くだもの ひろい
    if (s.mini?.type === 'help') {
      FRUITS.forEach(([x, zz], i) => {
        if (s.fruits[i] && Math.hypot(rt.pos[0] - x, rt.pos[2] - zz) < 1.4) {
          const f = [...get().fruits]; f[i] = 0; set({ fruits: f }); sfx('coin')
          const left = f.filter(Boolean).length
          toast(left ? `🍍 あと ${left}こ` : '🍍 全部《ぜんぶ》 集《あつ》めた！ ガンジューに わたそう'); if (!left) set({ near: null })
        }
      })
    }
  })
  if (scene === 'sns' || scene === 'title' || scene === 'prologue') return null
  return <primitive object={wrap} />
}

// ===== 第3章：スマホの 中の ランナー =====
const KINDS = {
  thanks: { e: '💛', good: true, w: .3, label: 'ありがとう' },
  like: { e: '❤️', like: true, w: .26, label: 'いいね' },
  insult: { e: '⚡', bad: true, w: .18, label: '悪口《わるぐち》' },
  link: { e: '🔗', bad: true, w: .12, label: 'あやしい リンク' },
  addr: { e: '📍', bad: true, w: .14, label: '住所《じゅうしょ》' }
}
function pickKind() { let r = Math.random(); for (const k in KINDS) { r -= KINDS[k].w; if (r <= 0) return k } return 'thanks' }
const SH = ['安心《あんしん》', 'しんらい', 'そんげん']
function Runner() {
  const scene = useSel(s => s.scene)
  const rig = useMemo(() => buildAlpaca(LOOKS.sarabanji), [])
  const wrap = useMemo(() => { const w = new THREE.Group(); rig.g.scale.multiplyScalar(CS * .9); rig.g.rotation.y = Math.PI; w.add(rig.g); return w }, [rig])
  const floorTex = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d')
    x.fillStyle = '#20083f'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#ff4fd8'; x.lineWidth = 4; x.strokeRect(0, 0, 128, 128)
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 30); return t
  }, [])
  const pool = useMemo(() => Array.from({ length: 14 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex("💛"), transparent: true, depthWrite: false })); s.scale.set(1.5, 1.5, 1); s.visible = false; return s }), [])
  const group = useMemo(() => { const g = new THREE.Group(); pool.forEach(p => g.add(p)); return g }, [pool])
  const pillars = useRef()
  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, .05); rt.clock = clock.elapsedTime
    const s = get(), R = rt.run, t = clock.elapsedTime
    if (s.scene !== 'sns') return
    floorTex.offset.y += dt * 2.3
    if (pillars.current) pillars.current.children.forEach(p => { p.position.z += dt * 14; if (p.position.z > 8) p.position.z -= 64 })
    animateRig(rig, t, true, 2)
    if (!R || s.sub !== 'run') { pool.forEach(p => (p.visible = false)); wrap.position.set(0, 0, 0); return }
    R.t += dt; R.x += (R.lane * 2.4 - R.x) * (1 - Math.exp(-dt * 12))
    wrap.position.set(R.x, R.over > 0 ? Math.abs(Math.sin(t * 20)) * .1 : 0, 0)
    wrap.rotation.z = R.over > 0 ? Math.sin(t * 25) * .12 : 0
    if (R.t < 30) { R.spawn -= dt; if (R.spawn <= 0) { R.spawn = .5 + Math.random() * .35; R.items.push({ id: R.nextId++, k: pickKind(), lane: Math.floor(Math.random() * 3) - 1, z: -55 }) } }
    const sp = 15 + R.t * .15
    R.items.forEach(it => { it.z += sp * dt })
    R.like = Math.max(0, R.like - dt * 9); R.inv = Math.max(0, R.inv - dt)
    if (R.over > 0) { R.over -= dt; if (R.over <= 0) toast('ふぅ…落《お》ち着《つ》いた') }
    R.items = R.items.filter(it => {
      if (it.z > -.7 && it.z < .7 && Math.abs(it.lane * 2.4 - R.x) < 1.1) {
        const K = KINDS[it.k]
        if (K.good) { addG('oxy', 3); sfx('coin') }
        else if (K.like) { addG('dopa', 4); R.like += 24; sfx('coin'); if (R.like >= 100 && R.over <= 0) { R.over = 2.6; R.like = 40; set({ overloaded: true }); sfx('ng'); toast('🌀 もっと もっと…！ 動《うご》きが 逆《ぎゃく》に！', 2200) } }
        else if (R.inv <= 0 && R.shields > 0) { R.shields--; R.inv = 1; sfx('hit'); toast(`${K.e} ${K.label}！ ${SH[2 - R.shields]}が きずついた`, 1800) }
        else if (R.inv <= 0) { sfx('hit'); R.inv = 1 }
        return false
      }
      return it.z < 8
    })
    pool.forEach((p, i) => {
      const it = R.items[i]
      if (!it) { p.visible = false; return }
      p.visible = true; p.position.set(it.lane * 2.4, .9 + Math.sin(t * 4 + it.id) * .15, it.z)
      const tex = emojiTex(KINDS[it.k].e); if (p.material.map !== tex) { p.material.map = tex; p.material.needsUpdate = true }
    })
    R.uiT -= dt
    if (R.uiT <= 0) { R.uiT = .1; set({ run: { t: R.t, shields: R.shields, like: R.like, over: R.over > 0 } }) }
    if (R.t >= 33 && R.items.length === 0 && !R.done) { R.done = true; finishRun() }
  })
  if (scene !== 'sns') return null
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -25]}><planeGeometry args={[9, 70]} /><meshBasicMaterial map={floorTex} /></mesh>
    {[-2.4, 0, 2.4].map(x => <mesh key={x} position={[x, .02, -25]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[.06, 70]} /><meshBasicMaterial color="#5ff2ff" /></mesh>)}
    <group ref={pillars}>
      {Array.from({ length: 16 }, (_, i) => <mesh key={i} position={[i % 2 ? 5.5 : -5.5, 2, -56 + Math.floor(i / 2) * 8]}><boxGeometry args={[.5, 4, .5]} /><meshBasicMaterial color={i % 3 ? '#ff4fd8' : '#5ff2ff'} /></mesh>)}
    </group>
    {[['💬', -5.2, 6, -30, 3], ['📱', 5.2, 7, -36, 3], ['🔔', -3, 4.5, -20, 2.2], ['👍', 3, 5, -18, 2.2]].map(([e, x, y, z, sc], i) => <sprite key={i} position={[x, y, z]} scale={[sc, sc, 1]}><spriteMaterial transparent depthWrite={false} map={emojiTex(e)} transparent opacity={.6} /></sprite>)}
    <primitive object={wrap} />
    <primitive object={group} />
  </group>
}

// ===== 殿様の お屋敷 =====
function TonoHall() {
  const g = useMemo(() => {
    const h = new THREE.Group()
    const b = (w, hh, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), M(c)); m.position.set(x, y, z); h.add(m); return m }
    b(13, .5, 3.4, 0, .25, -9.4, '#9a7048')
    b(12, 3.2, 4, 0, 2.1, -11.3, '#f2e6cc')
    for (let i = 0; i < 8; i++) { b(1.25, 2.1, .08, -5.6 + i * 1.6, 1.75, -9.28, '#fffaf0'); b(.14, 2.4, .14, -6.4 + i * 1.6, 1.7, -9.2, '#6b4a32') }
    b(13, .16, .18, 0, 2.85, -9.2, '#6b4a32')
    const roof = new THREE.Mesh(new THREE.ConeGeometry(10.2, 2.2, 4), M('#46485a')); roof.rotation.y = Math.PI / 4; roof.scale.set(1.05, 1, .5); roof.position.set(0, 4.9, -11); h.add(roof)
    ;[-1, 1].forEach(sd => {
      const pine = new THREE.Group(); pine.position.set(sd * 9, 0, -6.4)
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 2.6, 6), M('#6b5040')); tr.position.y = 1.3; pine.add(tr)
      ;[[0, 2.9, 1.5], [.3 * sd, 3.8, 1.1], [-.2 * sd, 4.6, .7]].forEach(([x, y, r]) => { const l = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), M('#3f7f4a')); l.scale.set(1.5, .55, 1.2); l.position.set(x, y, 0); pine.add(l) })
      h.add(pine)
    })
    return h
  }, [])
  return <primitive object={g} />
}
// ===== 入道雲（沖縄の 夏の 空） =====
function Nyudo() {
  const scene = useSel(s => s.scene)
  const clouds = useMemo(() => {
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .8, fog: false, flatShading: true })
    const geo = new THREE.IcosahedronGeometry(1, 1)
    const spots = [[20, -135, 1.15], [-120, -40, 1], [112, -52, 1.1], [-80, 90, 1], [90, 82, 1.2], [0, 130, 1], [-110, -95, 1.2], [75, -95, 1]]
    return spots.map(([x, z, k]) => {
      const c = new THREE.Group(); c.position.set(x, 0, z); c.scale.setScalar(k * .55); c.lookAt(0, 0, 0)
      const blob = (r, bx, by, bz) => { const m = new THREE.Mesh(geo, mat); m.scale.set(r * 1.15, r, r * 1.05); m.position.set(bx, by, bz); c.add(m) }
      for (let i = 0; i < 8; i++) blob(7 + rnd() * 3, (rnd() - .5) * 34, 5 + rnd() * 4, (rnd() - .5) * 10)
      for (let i = 0; i < 6; i++) blob(7 + rnd() * 2, (rnd() - .5) * 18, 13 + rnd() * 4, (rnd() - .5) * 7)
      for (let i = 0; i < 4; i++) blob(6 + rnd() * 2, (rnd() - .5) * 9, 21 + rnd() * 4, (rnd() - .5) * 5)
      blob(6, 0, 29, 0); blob(4.5, 3, 33, 0)
      return c
    })
  }, [])
  if (!['hanasaka', 'ending', 'result'].includes(scene)) return null
  return <group>{clouds.map((c, i) => <primitive key={i} object={c} />)}</group>
}

// ===== 第4章：花さかじいさんの 舞台 =====
const HS = [0, 0, -58]
function Hanasaka() {
  const scene = useSel(s => s.scene), sub = useSel(s => s.sub)
  const kind = useMemo(() => buildHuman({ robe: 0x9a7350, belt: 0x5a3a20, hair: 0xeeeeee, beard: true }), [])
  const mean = useMemo(() => buildHuman({ robe: 0x5d4a72, belt: 0x2a2030, hair: 0xbbbbbb, beard: true, angry: true }), [])
  const tono = useMemo(() => buildHuman({ robe: 0xc0392b, belt: 0xf1c40f, hat: 0x222222, scale: 1.3 }), [])
  const tree = useMemo(() => {
    const t = new THREE.Group()
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 2.4, 6), M('#6b5040')); tr.position.y = 1.2; t.add(tr)
    ;[[-.6, 2.4, .7], [.6, 2.5, -.7], [0, 2.8, 0]].forEach(([x, y, r]) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(.06, .12, 1.3, 5), M('#6b5040')); b.position.set(x * .7, y, 0); b.rotation.z = r; t.add(b) })
    const bl = new THREE.Group(); t.add(bl)
    for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.16, 0), M(i % 3 ? '#ffc0d8' : '#ff9ec4')); m.position.set(Math.sin(i * 2.3) * 1.1, 2.6 + Math.cos(i * 1.7) * .6 + .3, Math.cos(i * 2.3) * .6); bl.add(m) }
    t.userData.bl = bl; bl.scale.setScalar(.001); return t
  }, [])
  const cage = useRef()
  const aGeo = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(60 * 3), 3)); return g }, [])
  const ash = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, A = rt.hAnim
    animateRig(kind, t, false, 1); animateRig(mean, t, false, 2); animateRig(tono, t, false, 3)
    const KS = [-2.6, 0, 1.5], MS = [2.6, 0, 1.5]
    let k = 0, ty = 0, kx = KS[0], mx = MS[0], tonoShake = 0, cageY = 6, bloomK = 0, ashOn = false
    const done = rt.hDone || (rt.hDone = {})
    if (A && A.type === 'kind') {
      k = rt.clock - A.t0; kx = KS[0] + Math.min(1, k / 1.2) * 1.1
      kind.arms[1].rotation.x = k > 1.2 && k < 1.9 ? -2.2 * Math.sin((k - 1.2) / .7 * Math.PI) : 0
      bloomK = Math.max(0, Math.min(1, (k - 2.3) / 1))
      ty = k > 3 ? Math.abs(Math.sin((k - 3) * 6)) * .5 : 0
      ashOn = k > 1.4 && k < 2.8
      if (k > 3.4) done.kind = true
      const u = Math.max(0, Math.min(1, (k - 1.4) / 1.1)), pa = aGeo.attributes.position.array
      for (let i = 0; i < 60; i++) { const v = Math.max(0, Math.min(1, u * 1.3 - i / 200)); pa[i * 3] = kx + .5 + (-1.4 - kx - .5) * v + Math.sin(i) * .4 * v; pa[i * 3 + 1] = 1.8 + Math.sin(v * Math.PI) * 1.6 + v * .8 + Math.cos(i * 3) * .3 * v; pa[i * 3 + 2] = 1.2 + (-0.6 - 1.2) * v + Math.sin(i * 5) * .3 }
      aGeo.attributes.position.needsUpdate = true
    }
    if (done.kind) { bloomK = Math.max(bloomK, 1); kx = KS[0] + 1.1 }
    if (A && A.type === 'mean') {
      k = rt.clock - A.t0; mx = MS[0] - Math.min(1, k / 1.2) * 1.1
      mean.arms[0].rotation.x = k > 1.2 && k < 1.9 ? -2.2 * Math.sin((k - 1.2) / .7 * Math.PI) : 0
      tonoShake = k > 2.4 && k < 4 ? Math.sin(k * 40) * .12 : 0
      cageY = k > 3.1 ? Math.max(0, 6 - (k - 3.1) * 12) : 6
      ashOn = k > 1.4 && k < 2.8
      if (k > 3.6) done.mean = true
      const u = Math.max(0, Math.min(1, (k - 1.4) / 1)), pa = aGeo.attributes.position.array
      for (let i = 0; i < 60; i++) { const v = Math.max(0, Math.min(1, u * 1.3 - i / 200)); pa[i * 3] = mx - .5 + (0 - mx + .5) * v + Math.sin(i) * .3 * v; pa[i * 3 + 1] = 1.8 + Math.sin(v * Math.PI) * 1.2 + v * .4; pa[i * 3 + 2] = 1.2 + (-1.6) * v + .2 }
      aGeo.attributes.position.needsUpdate = true
    }
    if (done.mean) { mx = MS[0] - 1.1; cageY = 0 }
    kind.g.position.set(kx, 0, KS[2]); kind.g.rotation.y = .7
    mean.g.position.set(mx, 0, MS[2]); mean.g.rotation.y = -.7
    tono.g.position.set(tonoShake, ty, -1.2); tono.g.rotation.y = 0
    tono.head.children[0].material.color.set(done.mean || (A && A.type === 'mean' && k > 2.6) ? '#f08070' : '#f1c9a5')
    tree.userData.bl.scale.setScalar(.001 + bloomK)
    if (cage.current) cage.current.position.set(mx, cageY, MS[2])
    if (cage.current) cage.current.visible = cageY < 5.9
    if (ash.current) ash.current.visible = ashOn
  })
  if (scene !== 'hanasaka' || ['mineReady', 'mine', 'poof'].includes(sub)) return null
  return <group position={HS}>
    <mesh position={[0, -.4, 0]}><cylinderGeometry args={[13, 13.5, .8, 40]} /><meshLambertMaterial color="#e2d3aa" flatShading /></mesh>
    <mesh position={[0, -.2, 0]}><torusGeometry args={[13.1, .25, 6, 40]} /><meshLambertMaterial color="#8a6a50" /></mesh>
    <TonoHall />
    <mesh position={[0, .08, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[5.5, 32]} /><meshLambertMaterial color="#c9b58a" /></mesh>
    <primitive object={kind.g} /><primitive object={mean.g} /><primitive object={tono.g} />
    <group position={[-1.4, 0, -.6]} scale={.85}><primitive object={tree} /></group>
    <pointLight position={[0, 4, 3]} intensity={2.2} distance={14} color="#ffe2b0" />
    <group ref={cage}>
      {Array.from({ length: 8 }, (_, i) => <mesh key={i} position={[Math.cos(i / 8 * Math.PI * 2) * .9, 1.3, Math.sin(i / 8 * Math.PI * 2) * .9]}><cylinderGeometry args={[.05, .05, 2.6, 5]} /><meshLambertMaterial color="#555" /></mesh>)}
      <mesh position={[0, 2.6, 0]}><cylinderGeometry args={[1, 1, .12, 12]} /><meshLambertMaterial color="#555" /></mesh>
    </group>
    <points ref={ash} geometry={aGeo} position={[0, 0, -HS[2] + HS[2]]}><pointsMaterial color="#a0a0a0" size={.25} /></points>
    {[[-4.8, -1.5], [4.8, -1.5]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <mesh position={[0, 1, 0]}><cylinderGeometry args={[.06, .06, 2, 5]} /><meshLambertMaterial color="#6b4a32" /></mesh>
      <mesh position={[0, 2.2, 0]}><sphereGeometry args={[.35, 10, 8]} /><meshBasicMaterial color="#ffcf70" /></mesh>
    </group>)}
  </group>
}

// ===== 未来の 島 =====
function Future() {
  const sub = useSel(s => s.sub), scene = useSel(s => s.scene)
  if (!(scene === 'ending' && sub === 'future') && scene !== 'result') return null
  const spots = [[-14, 9], [14, 11], [-17, -6], [16, -14], [-6, 16], [7, 17], [-12, -17], [3, -19]]
  return <group>
    {spots.map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[.2, .35, 2.4, 6]} /><meshLambertMaterial color="#8b7765" /></mesh>
      <mesh position={[0, 2.8, 0]}><icosahedronGeometry args={[1.3, 0]} /><meshLambertMaterial color="#5aa54e" flatShading /></mesh>
      {Array.from({ length: 10 }, (_, j) => <mesh key={j} position={[Math.sin(j * 2.1) * 1.2, 2.8 + Math.cos(j * 1.3) * .9, Math.cos(j * 2.1) * 1.2]}><coneGeometry args={[.14, .4, 5]} /><meshLambertMaterial color="#e3242b" /></mesh>)}
    </group>)}
  </group>
}

// ===== カメラ =====
function CameraRig() {
  const { camera } = useThree()
  const look = useRef(new THREE.Vector3(0, 1, 0)), p = useRef(new THREE.Vector3()), l = useRef(new THREE.Vector3())
  useFrame(({ clock }, dt) => {
    const s = get(), t = clock.elapsedTime
    let k = 1 - Math.exp(-dt * 3)
    switch (s.scene) {
      case 'title': case 'prologue': { const a = t * .07; p.current.set(Math.sin(a) * 27, 15, Math.cos(a) * 27); l.current.set(0, 2, -2); break }
      case 'domino': p.current.set(P.domino[0] - .4, 7, P.domino[2] + 18.5); l.current.set(P.domino[0] - .4, 1.8, P.domino[2]); break
      case 'sns': p.current.set((rt.run?.x || 0) * .5, 4, 7.5); l.current.set((rt.run?.x || 0) * .3, 1, -8); k = 1 - Math.exp(-dt * 6); break
      case 'hanasaka':
        if (s.sub === 'mineReady' || s.sub === 'mine' || s.sub === 'poof') { p.current.set(2.5, 4.5, 11); l.current.set(0, 3.5, -3) }
        else { p.current.set(0, 4.2, HS[2] + 13); l.current.set(0, 2.5, HS[2] + .2) }
        break
      case 'ending': case 'result':
        if (s.sub === 'future' || s.scene === 'result') { const a = t * .05; p.current.set(Math.sin(a) * 30, 26, Math.cos(a) * 30); l.current.set(0, 0, 0) }
        else { const a = t * .12; p.current.set(Math.sin(a) * 12, 6, 9 + Math.cos(a) * 5); l.current.set(0, 4, -3) }
        k = 1 - Math.exp(-dt * 1.5); break
      default: {
        if (rt.focus && P[rt.focus]) {
          const n = P[rt.focus], mx = (n[0] + rt.pos[0]) / 2, mz = (n[2] + rt.pos[2]) / 2
          let dx = n[0] - rt.pos[0], dz = n[2] - rt.pos[2]; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d
          let px = dz, pz = -dx; if (pz < 0) { px = -px; pz = -pz }
          const ox = px * .8 + 0 * .2, oz = pz * .8 + .45, on = Math.hypot(ox, oz)
          p.current.set(mx + ox / on * 9, 4.8, mz + oz / on * 9); l.current.set(mx, 1.7, mz)
        } else if (s.scene === 'morning' && !outdoors()) { const cx = -8 + (rt.pos[0] + 8) * .35; p.current.set(cx, 11.5, 22.5); l.current.set(cx, .6, 9.6) }
        else { p.current.set(rt.pos[0], 10, rt.pos[2] + 12); l.current.set(rt.pos[0], 1, rt.pos[2] - 1) }
      }
    }
    camera.position.lerp(p.current, k); look.current.lerp(l.current, k); camera.lookAt(look.current)
  })
  return null
}

function IslandWorld() {
  const scene = useSel(s => s.scene)
  if (scene === 'sns') return null
  return <group>
    <Sea /><Island /><Deigo /><Dominoes /><Fruits /><Future />
    <NPC id="harly" /><NPC id="ganjuu" /><NPC id="kagi" /><Yoshi />
    <Hanasaka /><Nyudo />
  </group>
}

export default function World() {
  return <>
    <Atmosphere />
    <CameraRig />
    <IslandWorld />
    <Player />
    <Runner />
  </>
}
