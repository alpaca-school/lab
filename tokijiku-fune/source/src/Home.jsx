import { useRef, useState } from 'react'
import * as THREE from 'three'
import { animateRig } from './chars/chars3d.js'
import { rig } from './hero.js'
import { M, aim, ball, glowM, rod, sky, still, useScene } from './three.js'
import { basket, clouds, flakes, makeBoat, makeSea } from './props.js'
import { R } from './Ruby.jsx'
import { Btn, Hud, Sheet, rate } from './ui.jsx'
import { ClothIcon, RopeIcon } from './icons.jsx'
import { sfx } from './sound.js'

const TOOLS = [['water', '💧', '{水|みず}'], ['cloth', <ClothIcon />, '{布|ぬの}'], ['rope', <RopeIcon />, '{縄|なわ}']]
const TROUBLE = [
  { year: 3, need: 'cloth', say: '{日|ひ}ざしが とても {強|つよ}い。{葉|は}が {暑|あつ}そうだよ。{何|なに}を {使|つか}う？', hint: 'おしい！ {日|ひ}かげを {作|つく}れる {物|もの}は どれかな？', act: '{布|ぬの}を {広|ひろ}げる', on: '{布|ぬの}で {日|ひ}かげを {作|つく}ろう。もっと {広|ひろ}げよう', ok: 'すずしく なったね！ {葉|は}が {元気|げんき}に なったよ' },
  { year: 6, need: 'water', say: '{何日|なんにち}も {雨|あめ}が ふらない。{土|つち}が からからだよ。{何|なに}を {使|つか}う？', hint: 'おしい！ {土|つち}を しめらせる {物|もの}は どれかな？', act: '{水|みず}を あげる', on: '{少|すこ}しずつ、{根元|ねもと}に {水|みず}を あげよう', ok: 'ごくごく。{枝|えだ}が ぴんと {立|た}ったよ' },
  { year: 9, need: 'rope', say: '{大|おお}きな {波|なみ}！ かごが {落|お}ちそうだよ。{何|なに}を {使|つか}う？', hint: 'おしい！ かごを {結|むす}べる {物|もの}は どれかな？', act: '{縄|なわ}で {結|むす}ぶ', on: 'ぐるぐる まいて、しっかり {結|むす}ぼう', ok: 'もう だいじょうぶ！ {都|みやこ}の {山|やま}が {見|み}えて きたよ' }
]
const SKIES = [['#4fb4ea', '#ffe9a8', '#ffd98a'], ['#e8a868', '#f8d8a8', '#ffe8c8'], ['#5d7088', '#a0b0bc', '#d0d8d8']]
export default function Home({ chapter, done, home, tools }) {
  const [q, setQ] = useState(0)
  const [taps, setTaps] = useState(0)
  const [msg, setMsg] = useState(TROUBLE[0].say)
  const live = useRef({ q: 0, taps: 0 }), miss = useRef(0)
  const T = TROUBLE[q]
  const tap = () => { const n = taps + 1; setTaps(n); live.current.taps = n; if (n >= 3) { sfx.win(); setMsg(T.ok) } else { sfx.get(); setMsg(T.on) } }
  const choose = id => { if (id === T.need) return tap(); miss.current++; sfx.soft(); setMsg(T.hint) }
  const next = () => { if (q === 2) return done(rate(miss.current)); const n = q + 1; setQ(n); setTaps(0); live.current = { q: n, taps: 0 }; sfx.turn(); setMsg(TROUBLE[n].say) }
  const host = useScene((scene, cam, { hemi }) => {
    sky(scene, ...SKIES[0]); let shown = 0
    const cl = clouds(scene, [[-3.6, 4.6, -12, 1], [4, 5.4, -13, 1.2]]), dark = clouds(scene, [[-3.4, 5.1, -9, 1.1], [0, 5.6, -10, 1.3], [3.4, 5, -9, 1.1]], 0x5a6678), sea = makeSea(0x2bb3a3, 1, 60); scene.add(sea)
    const sun = new THREE.Mesh(new THREE.SphereGeometry(.75, 24, 16), glowM(0xffc83a)); scene.add(sun)
    const rays = new THREE.Group(); for (let i = 0; i < 10; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(.12, .5), glowM(0xffd860)); const a = i / 10 * 6.283; r.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0); r.rotation.z = a - Math.PI / 2; rays.add(r) } scene.add(rays)
    const land = new THREE.Group(); [[-2, 1.4], [0, 2], [2.2, 1.5]].forEach(([x, r]) => land.add(ball(r, 0x5f9478, [x, 0, 0], [1.4, .7, .6]))); land.position.set(1.5, -.2, -14); scene.add(land)
    const boat = makeBoat(); boat.state('patched'); boat.g.scale.setScalar(1.55); boat.g.rotation.y = -Math.PI / 2 + .16; boat.rigging.position.z = -1.15; boat.rigging.scale.setScalar(.72); boat.seat.visible = false; boat.g.position.y = .16; scene.add(boat.g)
    const pals = { tajima: rig('tajima', .5), sarabanji: rig('sarabanji', .5) }; pals.tajima.g.position.set(-.1, .2, 1.02); pals.tajima.g.rotation.y = 2; pals.sarabanji.g.position.set(.1, .2, -.75); pals.sarabanji.g.rotation.y = 1.1; boat.g.add(pals.tajima.g, pals.sarabanji.g)
    const bas = basket(8); bas.g.rotation.y = Math.PI / 2; bas.g.scale.setScalar(.98); bas.g.position.set(.06, .2, .18); boat.g.add(bas.g)
    // 布の 日かげ
    const tent = new THREE.Group(); tent.position.set(0, .2, .18); boat.g.add(tent)
    ;[[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]].forEach(([x, z]) => tent.add(rod(.02, .025, 1.45, 0x8a5a3b, [x, .72, z])))
    const cg = new THREE.PlaneGeometry(1.1, 1.1, 8, 8); const p = cg.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -.16 * (p.getX(i) ** 2 + p.getY(i) ** 2)); cg.computeVertexNormals()
    const cloth = new THREE.Mesh(cg, new THREE.MeshLambertMaterial({ color: 0x5aa8d8, emissive: 0x3a88c0, emissiveIntensity: .45, side: THREE.DoubleSide })); cloth.rotation.x = -Math.PI / 2; cloth.position.y = 1.5; tent.add(cloth)
    const drops = [...Array(16)].map(() => { const d = ball(.035, 0x3aa8e8, [0, 0, 0], [1, 1.7, 1]); boat.g.add(d); return d })
    const ropes = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(.4 + i * .02, .034, 6, 26), M(0xffe9b0)); [-1, 1].forEach(s => { const l = rod(.022, .022, .62, 0xffe9b0, [0, s * (.62), .05]); l.rotation.x = s * .12; if (i === 2) m.add(l) }); m.rotation.x = Math.PI / 2; m.position.set(.06, .28 + i * .1, .18); boat.g.add(m); return m })
    const rain = flakes(scene, 40, 0xe0eef6, { r: .015, w: 8, h: 6, speed: 7, sway: .05, long: 8 })
    const good = new THREE.Color(0x3c9a4a), dry = new THREE.Color(0xc0a040); let health = 0, amp = 1, dropAt = -9, last = 0
    return {
      frame(t, dt) {
        const v = aim(cam, { at: [-.1, 1.4, 0], w: 2.15, h: 1.7, dir: [0, .3, 1] }); cam.position.copy(v.pos); cam.lookAt(v.at)
        const s = live.current, mv = !still()
        if (s.q !== shown) { shown = s.q; sky(scene, ...SKIES[shown]); health = 0; hemi.intensity = shown === 2 ? 1.8 : 2.2; sea.material.color.setHex([0x2bb3a3, 0x3aa39a, 0x2c7f92][shown]) }
        health += (s.taps / 3 - health) * Math.min(1, dt * 3)
        const calm = s.q === 2 ? s.taps / 3 : 0; amp += ((s.q === 2 ? 4 - calm * 2.4 : 1) - amp) * Math.min(1, dt * 2); sea.userData.move(t, amp); cl(t); dark(t); dark.show(s.q === 2 && s.taps < 3)
        rain(t); rain.show(s.q === 2 && s.taps < 3); land.visible = s.q === 2 && s.taps >= 3
        const sick = s.q === 2 ? 1 : health
        bas.leaves.forEach((l, i) => { l.material.color.copy(dry).lerp(good, .25 + sick * .75); l.rotation.x = (1 - sick) * .5; l.position.y = .25 + (i % 6) * .1 - (1 - sick) * .1 })
        const loose = s.q === 2 && s.taps < 3 ? 1 - s.taps / 3 : 0; bas.g.rotation.z = mv ? Math.sin(t * 3.4) * .16 * loose : .15 * loose; bas.g.position.x = .06 + (mv ? Math.sin(t * 3.4) * .1 * loose : 0)
        if (mv) { boat.g.position.y = .16 + Math.sin(t * 1.8) * .035 * amp; boat.g.rotation.z = Math.sin(t * 1.5) * .02 * amp }
        sun.visible = rays.visible = s.q < 2; sun.position.set(-1.5, 3.7, -4); rays.position.copy(sun.position); rays.rotation.z = mv ? t * .3 : 0
        tent.visible = s.q === 0 && s.taps > 0; const k = [.01, .4, .72, 1][Math.min(3, s.taps)]; cloth.scale.x += (k - cloth.scale.x) * Math.min(1, dt * 6)
        if (s.taps !== last) { if (s.q === 1 && s.taps) dropAt = t; last = s.taps }
        drops.forEach((d, i) => { const e = t - dropAt - i * .05; d.visible = e > 0 && e < .7; d.position.set(.06 + (i % 4 - 1.5) * .1, 1.5 - e * 1.5, .18 + (i % 3 - 1) * .1) })
        ropes.forEach((r, i) => { r.visible = s.q === 2 && s.taps > i })
        Object.values(pals).forEach((r, i) => animateRig(r, mv ? t : 1, false, i))
      }
    }
  })
  return <section className="screen play">
    <Hud title={`${T.year}{年目|ねんめ}の {海|うみ}`} chapter={chapter} home={home} tools={tools} />
    <div className="world" ref={host} role="img" aria-label="船の 上の かごと 実の えだ"><b key={q} className="year"><R t={`${T.year}{年目|ねんめ}`} /></b></div>
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {taps >= 3 ? <Btn kind="primary glow" t={q === 2 ? '{都|みやこ}に {着|つ}く ▶' : '{旅|たび}を {続|つづ}ける ▶'} onClick={next} />
        : taps > 0 ? <button type="button" className="btn primary glow act" onClick={tap}><span><R t={T.act} /> {taps} / 3</span></button>
          : <div className="three items">{TOOLS.map(([id, ic, n]) => <button type="button" key={id} data-tool={id} className="btn secondary glow" onClick={() => choose(id)}><span aria-hidden="true" className="ic">{ic}</span><R t={n} /></button>)}</div>}
    </Sheet>
  </section>
}
