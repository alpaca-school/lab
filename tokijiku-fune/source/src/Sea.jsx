import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { animateRig } from './chars/chars3d.js'
import { M, ball, glowM, sky, still, useScene } from './three.js'
import { clouds, makeBoat } from './props.js'
import { Hud, Sheet, rate } from './ui.jsx'
import { R } from './Ruby.jsx'
import { rig } from './hero.js'
import { sfx } from './sound.js'

const LANES = [-1.5, 0, 1.5]
export default function Sea({ chapter, done, home, tools }) {
  const [lane, setLane] = useState(1)
  const [count, setCount] = useState(0)
  const [msg, setMsg] = useState('◀ ▶ で {船|ふね}を {動|うご}かして、{香|かお}りの {光|ひかり}を {集|あつ}めよう')
  const live = useRef({ lane: 1, count: 0, combo: 0, hits: 0 })
  const [combo, setCombo] = useState(0)
  const move = d => { const n = Math.max(0, Math.min(2, live.current.lane + d)); if (n !== live.current.lane) { live.current.lane = n; setLane(n); sfx.turn() } }
  useEffect(() => {
    const key = e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key)
  }, [])
  const host = useScene((scene, cam) => {
    scene.fog = new THREE.Fog(0xbfe8f5, 8, 22)
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 80, 60, 80), M(0x2bb3a3)); sea.rotation.x = -Math.PI / 2; sea.position.z = -20; scene.add(sea)
    const rigB = makeBoat(), boat = rigB.g; rigB.rigging.rotation.y = 1.25; rigB.rigging.scale.setScalar(.7); rigB.rigging.position.z = -1.2; rigB.seat.visible = false
    sky(scene, '#6fc0ec', '#c4ebf4', '#fdf0d4'); const cl = clouds(scene, [[-5, 4, -22, 1.6], [5, 5, -24, 1.8]])
    const sara = rig('tajima', .6); sara.g.position.set(0, .2, .75); sara.g.rotation.y = Math.PI; boat.add(sara.g)
    const pal = rig('sarabanji', .6); pal.g.position.set(0, .2, -.55); pal.g.rotation.y = Math.PI - .5; boat.add(pal.g)
    boat.scale.setScalar(.85); scene.add(boat)
    const splash = [...Array(10)].map(() => { const s = ball(.07, 0xffffff, [0, 0, 0]); scene.add(s); return s })
    const light = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.OctahedronGeometry(.28), new THREE.MeshBasicMaterial({ color: 0xffb020, fog: false })), new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: .45 }))); scene.add(g); return g }
    const wave = () => { const g = new THREE.Group(); g.add(ball(.5, 0x1f8fc4, [0, 0, 0], [1.2, .7, .5]), ball(.22, 0xffffff, [-.2, .32, 0], [1.4, .5, .8]), ball(.2, 0xffffff, [.25, .28, 0], [1.3, .5, .8])); scene.add(g); return g }
    const lights = [light(), light(), light()], waves = [wave(), wave()]
    let spawned = 0
    const place = (o, z, ln) => { o.userData.lane = ln; o.position.set(LANES[ln], .55, z); o.visible = true }
    const newLight = (o, z) => { spawned++; o.userData.gold = spawned % 5 === 0; o.scale.setScalar(o.userData.gold ? 1.5 : 1); o.children[0].material.color.setHex(o.userData.gold ? 0xff5a36 : 0xffb020); place(o, z, spawned % 2 === 0 ? live.current.lane : Math.floor(Math.random() * 3)) }   // 2回に1回は ふねの 正面
    lights.forEach((o, i) => newLight(o, -7 - i * 4.5))
    waves.forEach((o, i) => { place(o, -10 - i * 7, i ? 2 : 0); o.position.y = .1 })
    // ごうかくすると 光の 道が のびて、遠くに 黒い 雲が 出る（つぎの お話へ つながる）
    const road = [...Array(26)].map((_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.13), glowM(0xffd24a)); m.position.set(Math.sin(i * .35) * .7, .2, -1.6 - i * .8); m.visible = false; scene.add(m); return m })
    const dark = new THREE.Group(); [[-3, 0, 2], [0, .8, 2.6], [3, 0, 2], [5.4, -.3, 1.5], [-5.4, -.3, 1.5]].forEach(([x, y, r]) => { const m = ball(r, 0x6f7d92, [x, y, 0], [1.3, .7, .5]); m.material.fog = false; dark.add(m) }); dark.scale.setScalar(.62); dark.position.set(0, 0, -13); dark.visible = false; scene.add(dark)
    let winAt = null
    let slow = 0
    return {
      fit(a) { const d = Math.max(5.6, 4.1 / a); cam.position.set(0, d * .62, d * .72 + 1); cam.lookAt(0, 0, -2.2); scene.fog.near = d + 4; scene.fog.far = d + 20 },
      frame(t, dt) {
        const s = live.current, win = s.count >= 10
        slow = Math.max(0, slow - dt)
        const v = (slow > 0 ? 1.2 : 3.4 + Math.min(s.combo, 6) * .3) * dt   // 連続で取るほど はやく
        boat.position.x += (LANES[s.lane] - boat.position.x) * Math.min(1, dt * 9)
        if (!still()) { boat.position.y = Math.sin(t * 2.6) * .07; boat.rotation.z = Math.sin(t * 1.9) * .05 + (slow > 0 ? Math.sin(t * 22) * .12 : 0) }
        cam.position.x += (boat.position.x * .45 - cam.position.x) * Math.min(1, dt * 5)   // 船が 画面から はみ出さない
        const p = sea.geometry.attributes.position
        if (!still()) { for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getY(i) * 1.1 - t * 4) * .09 + Math.cos(p.getX(i) * .8 + t) * .05); p.needsUpdate = true }
        lights.forEach(o => {
          if (win) { o.visible = false; return }
          o.position.z += v; o.rotation.y += dt * 2
          if (o.visible && Math.abs(o.position.z) < .9 && o.userData.lane === s.lane) {
            o.visible = false; s.combo++; setCombo(s.combo); s.count = Math.min(10, s.count + (o.userData.gold ? 2 : 1)); setCount(s.count)
            if (s.count >= 10) { sfx.win(); setMsg('{香|かお}りの {道|みち}が {見|み}えた！ でも、{遠|とお}くに {黒|くろ}い {雲|くも}が…') } else { sfx.get(); setMsg(o.userData.gold ? '{大|おお}きな {光|ひかり}！ 2{個分|こぶん}だよ' : s.combo >= 3 ? `${s.combo} {連続|れんぞく}！ {船|ふね}が {速|はや}くなるよ` : 'いい {香|かお}り！') }
          }
          if (o.position.z > 3) newLight(o, -10.5)
        })
        waves.forEach(o => {
          if (win) { o.visible = false; return }
          o.position.z += v
          if (o.visible && Math.abs(o.position.z) < .8 && o.userData.lane === s.lane) { o.visible = false; slow = 1.6; s.combo = 0; setCombo(0); s.hits++; sfx.soft(); setMsg('ざっぱーん！ ゆっくりに なったよ。だいじょうぶ') }
          if (o.position.z > 3) { place(o, -12 - Math.random() * 5, Math.floor(Math.random() * 3)); o.position.y = .1 }
        })
        cl(t); if (win) { winAt ??= t; const k = still() ? 9 : t - winAt; road.forEach((o, i) => { o.visible = k > i * .07; o.rotation.y = t * 2 + i; o.position.y = .25 + (still() ? 0 : Math.sin(t * 3 - i * .5) * .1) }); dark.visible = k > .8; dark.position.y = Math.min(.7, -1.4 + (k - .8) * 1.4) }
        animateRig(pal, still() ? 1 : t, false, 1)
        splash.forEach((o, i) => { const k = (t * 1.6 + i / 10) % 1; o.position.set(boat.position.x + (i % 2 ? .5 : -.5) * (1 + k), .1 + Math.sin(k * 3.14) * .25, .6 + k * 1.6); o.scale.setScalar(1 - k) })
        animateRig(sara, still() ? 1 : t, false)
      }
    }
  }, () => { live.current.count = 10; setCount(10) })
  return <section className="screen play">
    <Hud count={`✨ ${count} / 10${combo >= 2 ? ` 🔥${combo}` : ''}`} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="海を すすむ ふねと かおりの 光" />
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {count >= 10 ? <button type="button" className="btn primary glow" onClick={() => done(rate(live.current.hits))}><R t="{先|さき}へ {進|すす}む ▶" /></button> :
        <div className="two">
          <button type="button" className="btn primary steer" aria-label="ひだりへ" disabled={lane === 0} onClick={() => move(-1)}>◀</button>
          <button type="button" className="btn primary steer" aria-label="みぎへ" disabled={lane === 2} onClick={() => move(1)}>▶</button>
        </div>}
    </Sheet>
  </section>
}
