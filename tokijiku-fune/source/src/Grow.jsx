import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { makeCharacter, animateRig } from './chars/chars3d.js'
import { rig } from './hero.js'
import { M, ball, shade, sky, still, useScene } from './three.js'
import { bush, clouds, gajumaru, house as makeHouse, makeSea, stoneWall } from './props.js'
import { Hud, Sheet, rate } from './ui.jsx'
import { R } from './Ruby.jsx'
import { sfx } from './sound.js'

const ACTS = [['soil', '🟤 {土|つち}を かける'], ['water', '💧 {水|みず}を あげる'], ['sun', '☀️ {日|ひ}なたに する']]
const ORDER = ['soil', 'water', 'sun', 'wait']
const SAY = [
  'お{話|はなし}の {種|たね}を {村|むら}に {植|う}えよう。まずは {土|つち}を かけてね',
  '{芽|め}が のびた！ {次|つぎ}は {水|みず}を あげよう',
  '{木|き}が {大|おお}きく なった！ {日|ひ}なたで {育|そだ}てよう',
  '{白|しろ}い {花|はな}が さいた！ {冬|ふゆ}まで {待|ま}ってみよう',
  '{黄色|きいろ}い {実|み}が なったよ！ {本当|ほんとう}は {何年|なんねん}も かかるんだ'
]
export default function Grow({ chapter, done, home, tools }) {
  const [step, setStep] = useState(0)
  const [msg, setMsg] = useState(SAY[0])
  const live = useRef({ step: 0, fx: null })
  const gauge = useRef(null), dot = useRef({ x: 0, miss: 0 })
  const [wide, setWide] = useState(34)
  useEffect(() => {
    let raf, t0 = performance.now()
    const speed = still() ? 3200 : 2200   // 左から右へ いく 時間(ms)
    const loop = ms => { const k = ((ms - t0) / speed) % 2; dot.current.x = k < 1 ? k : 2 - k; if (gauge.current) gauge.current.style.left = `calc(${dot.current.x * 100}% - ${dot.current.x * 26}px)`; raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf)
  }, [])
  const act = a => {
    const s = live.current.step
    if (s >= 4) return
    if (a !== ORDER[s]) { sfx.soft(); setMsg(['まずは {土|つち}を かけよう', '{次|つぎ}は {水|みず}だよ', '{次|つぎ}は {日|ひ}なただよ', '{次|つぎ}は「{冬|ふゆ}まで {待|ま}つ」だよ'][s]); return }
    if (s < 3) {
      // 丸の まん中が 緑の 中なら せいこう
      const w = dot.current.width || 300, c = (dot.current.x * (w - 26) + 13) / w
      if (Math.abs(c - .5) > wide / 200) { dot.current.miss++; setWide(v => Math.min(80, v + 14)); sfx.soft(); setMsg('おしい！ {緑|みどり}の ところで もう {一度|いちど}'); return }
    }
    live.current.step = s + 1; live.current.fx = a; setStep(s + 1); setMsg(SAY[s + 1]); setWide(Math.max(26, 34 - s * 4)); s === 3 ? sfx.win() : sfx.get()
  }
  const host = useScene((scene, cam) => {
    sky(scene, '#8fd3f0', '#d8f1f5', '#fdf3dc'); const cl = clouds(scene, [[-3.6, 6, -12, 1.2], [4.2, 6.8, -13, 1.4]]), sea = makeSea(); sea.position.set(0, -.5, -30); scene.add(sea)
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(10, 10, .4, 40), M(0xb7dc98)); ground.position.y = -.2; scene.add(ground)
    const house = makeHouse(); house.position.set(-2, 0, -2.4); house.rotation.y = .2; const gaj = gajumaru(); gaj.position.set(2.4, 0, -2.8)
    const wall = stoneWall(12, 9); wall.position.set(0, 0, -4.2); const bu = bush(); bu.position.set(2.5, 0, -.6); scene.add(house, gaj, wall, bu, shade(.4, -1.25, .6), shade(.4, 1.3, .5))
    const bud = new THREE.Group(); [-1, 1].forEach(k => { const l = ball(.2, 0x57b84a, [k * .17, .5, 0], [1.2, .35, .7]); l.rotation.z = k * .5; bud.add(l) }); const stem = new THREE.Mesh(new THREE.CylinderGeometry(.035, .05, .5, 8), M(0x57b84a)); stem.position.y = .3; bud.add(stem); scene.add(bud)
    const seed = ball(.1, 0xd8a860, [0, .12, 0], [1, .8, 1.3]); scene.add(seed)
    const soil = ball(.6, 0x8a5a3b, [0, 0, 0], [1, .2, 1]); scene.add(soil)
    const plant = new THREE.Group(); scene.add(plant)
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.09, .15, 1, 10), M(0x8a5a3b)); trunk.position.y = .5; plant.add(trunk)
    const crown = new THREE.Group(); plant.add(crown)
    ;[[0, 0, 0, .7], [-.42, -.2, .18, .46], [.42, -.15, .18, .48], [0, .42, 0, .48]].forEach(([x, y, z, r]) => crown.add(ball(r, 0x3c8c4a, [x, y, z])))
    const spots = [[-.45, -.25, .58], [.05, -.1, .74], [.48, -.2, .58], [-.22, .38, .5], [.3, .4, .48]]
    const flowers = new THREE.Group(), fruits = new THREE.Group(); crown.add(flowers, fruits)
    spots.forEach(p => {
      const f = new THREE.Group(); f.position.set(...p)
      for (let a = 0; a < 5; a++) f.add(ball(.06, 0xffffff, [Math.cos(a * 1.257) * .07, Math.sin(a * 1.257) * .07, 0]))
      f.add(ball(.045, 0xffd84a, [0, 0, .04])); flowers.add(f)
      fruits.add(ball(.15, 0xffb020, p))
    })
    const sara = rig('sarabanji', .6); sara.g.position.set(-1.25, 0, .6); sara.g.rotation.y = .7; scene.add(sara.g)
    const shizu = makeCharacter('shizu'); shizu.g.scale.setScalar(.6); shizu.g.position.set(1.3, 0, .5); shizu.g.rotation.y = -.6; scene.add(shizu.g)
    const sunBall = ball(.45, 0xffd84a, [1.8, 3.1, -3]); scene.add(sunBall)
    const drops = [...Array(14)].map(() => { const d = ball(.06, 0x3aa8e8, [0, 0, 0], [1, 1.6, 1]); d.visible = false; scene.add(d); return d })
    const flies = [0xffd84a, 0xff7a6b, 0xffffff].map(c => { const f = new THREE.Group(); [-1, 1].forEach(k => f.add(ball(.08, c, [k * .07, 0, 0], [1, .25, .8]))); scene.add(f); return f })
    let size = .32, fxAt = -9, fx = null
    return {
      fit(a) { const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)); const d = Math.max(2.1 / (tan * a), 2 / tan); cam.position.set(0, 1.4 + d * .22, d + .6); cam.lookAt(0, 1.25, 0) },
      frame(t, dt) {
        const s = live.current
        if (s.fx) { fx = s.fx; fxAt = t; s.fx = null }
        cl(t); seed.visible = s.step === 0; plant.visible = s.step > 1; bud.visible = s.step === 1; bud.scale.setScalar(Math.min(1.3, size * 2.4))
        const target = [.32, .55, 1, 1.15, 1.2][s.step]
        size += (target - size) * Math.min(1, dt * 2.5)
        plant.scale.setScalar(size); crown.position.y = 1.25
        crown.scale.setScalar(s.step < 1 ? .5 : 1)
        soil.visible = s.step >= 1
        flowers.visible = s.step === 3; fruits.visible = s.step >= 4
        const k = t - fxAt
        drops.forEach((d, i) => { const q = k - i * .06; d.visible = fx === 'water' && q > 0 && q < .9; d.position.set((i % 5 - 2) * .16, 2.4 - q * 2.4, (i % 3 - 1) * .2) })
        sunBall.scale.setScalar(fx === 'sun' && k < 2 && !still() ? 1 + Math.sin(k * 8) * .2 : 1)
        flies.forEach((f, i) => { f.visible = s.step >= 3; const a = still() ? i * 2 : t * .8 + i * 2.1; f.position.set(Math.cos(a) * 1.3, 1.6 + Math.sin(a * 2) * .35, .6 + Math.sin(a) * .7); f.children.forEach((w, j) => w.rotation.z = still() ? 0 : Math.sin(t * 16) * (j ? -.7 : .7)) })
        animateRig(sara, still() ? 1 : t, false); animateRig(shizu, still() ? 1 : t, false, 2)
      }
    }
  })
  return <section className="screen play">
    <Hud count={`🌱 ${step} / 4`} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="村で たちばなの なえを そだてる" />
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {step < 3 && <div className="gauge" aria-hidden="true" ref={e => { if (e) dot.current.width = e.clientWidth }}><i style={{ width: wide + '%' }} /><b ref={gauge} /></div>}
      {step >= 4 ? <button type="button" className="btn primary glow" onClick={() => done(rate(dot.current.miss))}><R t="{次|つぎ}へ ▶" /></button> : <>
        <div className="three">{ACTS.map(([k, t]) => <button type="button" key={k} className={'btn ' + (ORDER[step] === k ? 'primary glow' : 'secondary')} onClick={() => act(k)}><R t={t} /></button>)}</div>
        <button type="button" className={'btn ' + (step === 3 ? 'primary glow' : 'secondary')} disabled={step !== 3} onClick={() => act('wait')}><R t="❄️ {冬|ふゆ}まで {待|ま}つ" /></button>
      </>}
    </Sheet>
  </section>
}
