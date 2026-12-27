import { useRef, useState } from 'react'
import * as THREE from 'three'
import { rig } from './hero.js'
import { animateRig } from './chars/chars3d.js'
import { aim, glowM, rnd, sky, still, useScene } from './three.js'
import { makeBoat, makeSea } from './props.js'
import { R } from './Ruby.jsx'
import { Btn, Hud, Sheet, rate } from './ui.jsx'
import { sfx } from './sound.js'

const HUE = [0xff8a7a, 0x7ac8ff, 0xffe070], NAME = ['{赤|あか}い {星|ほし}', '{青|あお}い {星|ほし}', '{黄色|きいろ}い {星|ほし}']
// 色ごとの [まん中からの きょり, はじめの 角度]。きょり 0 が 動かない 星
const ROUNDS = [[[1.5, .5], [0, 0], [2.15, 2.5]], [[0, 0], [2.1, 1.2], [1.4, 3.5]]]
const POLE = 3.2, TURN = Math.PI / 4
export default function Stars({ chapter, done, home, tools }) {
  const [round, setRound] = useState(0)
  const [turns, setTurns] = useState(0)
  const [ok, setOk] = useState(false)
  const [msg, setMsg] = useState('{夜空|よぞら}に、1つだけ {動|うご}かない {星|ほし}が あるよ。{時間|じかん}を {進|すす}めて さがそう')
  const live = useRef({ round: 0, turns: 0, ok: false }), miss = useRef(0)
  const put = o => Object.assign(live.current, o)
  const turn = () => {
    const n = turns + 1; setTurns(n); put({ turns: n }); sfx.turn()
    setMsg(n === 1 ? '{動|うご}いた {星|ほし}の {後|うし}ろに、{線|せん}が {残|のこ}るよ。もう {一度|いちど} {進|すす}めよう' : '{線|せん}が ない {星|ほし}は どれ？ それが {動|うご}かない {星|ほし}だよ')
  }
  const answer = c => {
    if (ROUNDS[round][c][0] === 0) {
      setOk(true); put({ ok: true }); sfx.win()
      setMsg(round === 0 ? '{正解|せいかい}！ {動|うご}かない {星|ほし}は {北|きた}の {目印|めじるし}。{船|ふね}の {向|む}きが {分|わ}かるね' : '{見|み}つけた！ {沖縄|おきなわ}では {北|きた}の {星|ほし}を「ニヌファブシ」と よぶよ')
    } else { miss.current++; sfx.soft(); setMsg(`おしい！ ${NAME[c]}には {線|せん}が あるね。{動|うご}いて いるよ`) }
  }
  const next = () => {
    if (round) return done(rate(miss.current))
    setRound(1); setTurns(0); setOk(false); put({ round: 1, turns: 0, ok: false }); sfx.turn()
    setMsg('{雲|くも}が {通|とお}って、{星|ほし}の {色|いろ}が {変|か}わったよ。もう {一度|いちど} さがそう')
  }
  const host = useScene((scene, cam, { hemi, sun }) => {
    sky(scene, '#0d1840', '#22366e', '#5a6fa8'); hemi.intensity = 1.5; sun.intensity = .7
    const sea = makeSea(0x24507f); scene.add(sea)
    const boat = makeBoat(); boat.state('patched'); boat.g.position.set(0, .05, 1.5); boat.g.scale.setScalar(.85); boat.g.rotation.y = .7; boat.rigging.rotation.y = 1.1; boat.rigging.position.z = -1.2; boat.rigging.scale.setScalar(.75); boat.seat.visible = false; scene.add(boat.g)
    const pals = [rig('tajima', .55), rig('sarabanji', .55)]; pals[0].g.position.set(0, .2, .6); pals[1].g.position.set(0, .2, -.5); pals.forEach(p => { p.g.rotation.y = Math.PI - .5; boat.g.add(p.g) })
    const spin = new THREE.Group(); spin.position.set(0, POLE, 0); scene.add(spin)
    for (let i = 0; i < 90; i++) { const r = .55 + rnd(i) * 6, a = rnd(i + 200) * 6.283, m = new THREE.Mesh(new THREE.CircleGeometry(.018 + (i % 4) * .008, 6), glowM(0xdfe8ff)); m.position.set(Math.cos(a) * r, Math.sin(a) * r, -.6); m.userData = { r, a }; spin.add(m) }
    const starShape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .09 : .21; starShape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) }
    const num = n => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.font = '900 48px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#0d1840'; x.strokeText(n, 32, 34); x.fillStyle = '#fff'; x.fillText(n, 32, 34); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); s.scale.setScalar(.42); return s }
    const stars = HUE.map((h, i) => {
      const g = new THREE.Group(), halo = new THREE.Mesh(new THREE.CircleGeometry(.3, 20), glowM(h, .28)), n = num(i + 1); halo.position.z = -.02; n.position.set(.33, .2, .1)
      g.add(new THREE.Mesh(new THREE.ShapeGeometry(starShape), glowM(h)), halo, n); scene.add(g)
      const trail = [...Array(48)].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(.04, 8), glowM(h, .8)); m.visible = false; scene.add(m); return m })
      return { g, halo, trail }
    })
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(.34, 3.2), glowM(0xfff2b0, .25)); beam.position.set(0, POLE - 1.7, -.1); scene.add(beam)
    const cloud = new THREE.Group(); [[0, 0, 1.6], [1.6, -.2, 1.3], [-1.6, -.1, 1.3], [.5, .8, 1.2], [-.9, -.9, 1.3], [1, -1, 1.2]].forEach(([x, y, r]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), glowM(0x51659c)); m.position.set(x, y, .4); cloud.add(m) }); cloud.position.set(-12, POLE, 0); scene.add(cloud)
    let ang = 0, shown = 0
    return {
      frame(t, dt) {
        const v = aim(cam, { at: [0, 2.75, 0], w: 2.7, h: 2.85, dir: [0, -.2, 1] }); cam.position.copy(v.pos); cam.lookAt(v.at)
        const s = live.current, moving = !still()
        if (s.round !== shown) { if (cloud.position.x < -11) cloud.position.x = -7; cloud.position.x += dt * 9; if (cloud.position.x > 0 || !moving) { shown = s.round; ang = 0 } } else if (cloud.position.x > -11) { cloud.position.x += dt * 9; if (cloud.position.x > 8) cloud.position.x = -12 }
        const want = shown === s.round ? s.turns * TURN : ang; ang = moving ? Math.min(want, ang + dt * .9) : want
        spin.rotation.z = ang + shown * 1.3
        spin.children.forEach(m => { m.visible = POLE + Math.sin(m.userData.a + spin.rotation.z) * m.userData.r > .75 })   // 海の 上だけに 星
        stars.forEach((st, i) => {
          const [r, a] = ROUNDS[shown][i], A = a + ang
          st.g.position.set(Math.cos(A) * r, POLE + Math.sin(A) * r, 0)
          st.halo.scale.setScalar((s.ok && r === 0 ? 1.9 : 1) + (moving ? Math.sin(t * 3 + i) * .1 : 0))
          st.trail.forEach((m, k) => { const back = (k + 1) * .075; m.visible = r > 0 && back <= ang; m.position.set(Math.cos(A - back) * r, POLE + Math.sin(A - back) * r, -.05) })
        })
        beam.visible = s.ok && shown === s.round
        boat.g.rotation.y += ((s.ok ? 0 : s.round ? -.7 : .7) - boat.g.rotation.y) * Math.min(1, dt * 2)
        sea.userData.move(t, .7); if (moving) { boat.g.position.y = .05 + Math.sin(t * 1.5) * .04; boat.g.rotation.z = Math.sin(t * 1.2) * .03 }
        pals.forEach((p, i) => animateRig(p, moving ? t : 1, false, i))
      }
    }
  })
  return <section className="screen play">
    <Hud count={`⭐ ${round + (ok ? 1 : 0)} / 2`} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="夜の 海と 星空。赤・青・黄色の 星が ある" />
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {ok ? <Btn kind="primary glow" t={round ? '{北|きた}を {目印|めじるし}に {進|すす}む ▶' : 'もう {一度|いちど} さがす ▶'} onClick={next} /> : <>
        <Btn kind={'primary' + (turns < 2 ? ' glow' : '')} t="🕐 {時間|じかん}を {進|すす}める" disabled={turns >= 6} onClick={turn} />
        {turns >= 2 && <div className="three">{NAME.map((n, i) => <button type="button" key={n} className="btn secondary glow starbtn" data-star={i} onClick={() => answer(i)}><span><i className={'dot d' + i} aria-hidden="true">{i + 1}</i><R t={n} /></span></button>)}</div>}
      </>}
    </Sheet>
  </section>
}
