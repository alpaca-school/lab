import { useRef, useState } from 'react'
import { animateRig } from './chars/chars3d.js'
import { rig } from './hero.js'
import { aim, ball, box, rod, shade, sky, still, useScene } from './three.js'
import { clothRoll, clouds, foods, jar, makeBoat, makeSea, makeTree, pine, ropeCoil, snowman } from './props.js'
import { R } from './Ruby.jsx'
import { Btn, Hud, Sheet, rate } from './ui.jsx'
import { ClothIcon, RopeIcon } from './icons.jsx'
import { sfx } from './sound.js'

const ITEMS = [
  ['water', '💧', '{水|みず}', true, '{水|みず}だね。のどが かわいた {時|とき}に {要|い}るよ'],
  ['snow', '⛄', '{雪|ゆき}だるま', false, '{雪|ゆき}だるまは、とけちゃうよ。{別|べつ}の {物|もの}に しよう'],
  ['food', '🍙', '{食|た}べ{物|もの}', true, '{食|た}べ{物|もの}だね。{長|なが}い {旅|たび}でも {元気|げんき}で いられるよ'],
  ['cloth', <ClothIcon />, '{布|ぬの}', true, '{布|ぬの}だね。{風|かぜ}を {受|う}けたり、{日|ひ}かげを {作|つく}ったり できるよ'],
  ['tree', '🌳', '{大|おお}きな {木|き}', false, '{大|おお}きな {木|き}は {重|おも}すぎて、{船|ふね}が しずんじゃうよ'],
  ['rope', <RopeIcon />, '{縄|なわ}', true, '{縄|なわ}だね。{物|もの}を {結|むす}ぶ {時|とき}に {使|つか}うよ']
]
export default function Pack({ chapter, done, home, tools }) {
  const [got, setGot] = useState([])
  const [msg, setMsg] = useState('{旅|たび}に {要|い}る {物|もの}を 4つ {選|えら}んで、{船|ふね}に {積|つ}もう')
  const live = useRef({ got: [], bad: null }), miss = useRef(0), seen = useRef(new Set())
  const full = got.length >= 4
  const pick = ([id, , , ok, say]) => {
    if (got.includes(id) || full) return
    if (!ok) { if (!seen.current.has(id)) { seen.current.add(id); miss.current++ } live.current.bad = id; sfx.soft(); return setMsg(say) }
    const g = [...got, id]; live.current.got = g; live.current.bad = null; setGot(g)
    if (g.length >= 4) { sfx.win(); setMsg('{準備|じゅんび} できた！ この 4つが、{旅|たび}で {役|やく}に {立|た}つよ') } else { sfx.get(); setMsg(say) }
  }
  const host = useScene((scene, cam) => {
    sky(scene, '#8ccdf0', '#e6f4f0', '#fff0d0')
    const cl = clouds(scene, [[-4, 6, -13, 1.2], [4.4, 6.6, -14, 1.3]]), sea = makeSea(); sea.position.y = -.25; scene.add(sea)
    const sand = rod(7, 7.6, .5, 0xf4e3c3, [0, -.24, 4.6]); scene.add(sand)
    const p1 = pine(), p2 = pine(); p1.position.set(-3, 0, .4); p2.position.set(3.2, 0, .6); scene.add(p1, p2)
    const boat = makeBoat(); boat.g.position.set(0, .1, .2); boat.g.rotation.y = -Math.PI / 2 + .12; boat.g.scale.setScalar(1.3); boat.rigging.scale.setScalar(.8); boat.rigging.position.z = -1; scene.add(boat.g)
    const cast = { tajima: rig('tajima', .82), sarabanji: rig('sarabanji', .82) }
    cast.tajima.g.position.set(-1.55, .02, 1.5); cast.tajima.g.rotation.y = .7; cast.sarabanji.g.position.set(1.45, .02, 1.65); cast.sarabanji.g.rotation.y = -.8
    Object.values(cast).forEach(r => { scene.add(r.g, shade(r === cast.sarabanji ? .55 : .42, r.g.position.x, r.g.position.z, .05)) })
    const props = { water: jar(), food: foods(), cloth: clothRoll(), rope: ropeCoil() }, slot = { water: -.85, food: -.3, cloth: .3, rope: .85 }
    Object.values(props).forEach(o => { o.visible = false; o.scale.setScalar(1.2); scene.add(o) })
    const bads = { snow: snowman(), tree: makeTree({}).g }; bads.tree.scale.setScalar(.36); Object.values(bads).forEach(o => { o.visible = false; scene.add(o) })
    let bad = null, badAt = 0; const start = {}
    return {
      frame(t, dt) {
        const v = aim(cam, { at: [0, 1.1, .5], w: 2.35, h: 1.9, dir: [0, .32, 1] }); cam.position.copy(v.pos); cam.lookAt(v.at)
        cl(t); sea.userData.move(t); Object.values(cast).forEach((r, i) => animateRig(r, still() ? 1 : t, false, i))
        const s = live.current
        for (const id in props) {
          const on = s.got.includes(id), o = props[id]; if (!on) continue
          if (start[id] == null) start[id] = t
          const k = still() ? 1 : Math.min(1, (t - start[id]) / .8); o.visible = true
          o.position.set(slot[id], .5 + Math.sin(k * Math.PI) * 1.3 + (1 - k) * .1, .35 + (1 - k) * 1.6); o.rotation.y = (1 - k) * 5
        }
        if (s.bad !== bad) { bad = s.bad; badAt = t }
        for (const id in bads) {
          const o = bads[id]; o.visible = id === s.bad; if (!o.visible) continue
          const k = Math.min(1, (t - badAt) / 1.8); o.position.set(0, .05, 1.65)
          if (id === 'snow') o.scale.set(1 + k * .5, Math.max(.12, 1.5 * (1 - k * .9)), 1 + k * .5); else o.rotation.z = still() ? 0 : Math.sin(t * 9) * .08 * (1 - k * .6)
        }
        const dip = s.bad === 'tree' && !still() ? -.12 : 0; boat.g.position.y += (.1 + dip + (still() ? 0 : Math.sin(t * 1.5) * .02) - boat.g.position.y) * Math.min(1, dt * 5)
      }
    }
  })
  return <section className="screen play">
    <Hud count={`🧺 ${got.length} / 4`} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="はまべの 船に 荷物を つむ" />
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {full ? <Btn kind="primary glow" t="{次|つぎ}へ ▶" onClick={() => done(rate(miss.current))} /> :
        <div className="three items">{ITEMS.map(it => <button type="button" key={it[0]} className={'btn secondary' + (got.includes(it[0]) ? ' picked' : '')} disabled={got.includes(it[0])} onClick={() => pick(it)}><span aria-hidden="true" className="ic">{it[1]}</span><R t={it[2]} /></button>)}</div>}
    </Sheet>
  </section>
}
