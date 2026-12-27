import { useRef, useState } from 'react'
import * as THREE from 'three'
import { animateRig } from './chars/chars3d.js'
import { rig } from './hero.js'
import { M, aim, ball, glowM, rod, shade, sky, still, useScene } from './three.js'
import { bush, clouds, flakes, makeSea, makeTree } from './props.js'
import { R } from './Ruby.jsx'
import { Btn, Hud, Sheet, rate } from './ui.jsx'
import { sfx } from './sound.js'

const SEASONS = ['{春|はる}', '{夏|なつ}', '{秋|あき}', '{冬|ふゆ}']
const MARK = { flower: ['🌼', '花'], green: ['🟢', '青い実'], turning: ['🟡', '色づいた実'], gold: ['🍊', '黄色い実'] }
const NORMAL = ['flower', 'green', 'turning', 'gold'], MAGIC = ['gold', 'gold', 'gold', 'gold']
const LOOK = [ // 空, 草, つぶ
  [['#a8dcf4', '#e4f4f0', '#fff0ea'], 0xbfe3a6, 0xffb8cc], [['#4fb4ea', '#b8e8f4', '#e8f8f0'], 0x9bd384, 0xfff6b0],
  [['#8fb8dc', '#f4dcc0', '#fff0d8'], 0xd9cc8a, 0xe88a3a], [['#a4b8d0', '#dfe8f0', '#ffffff'], 0xeaf2f0, 0xffffff]]

function Orchard({ season, got, found, magicSide, onTap }) {
  const live = useRef({}); live.current = { season, got, found, onTap }
  const host = useScene((scene, cam) => {
    let shown = -1
    const cl = clouds(scene, [[-4, 6, -12, 1.2], [4, 6.6, -13, 1.4]]), sea = makeSea(); sea.position.y = -.35; scene.add(sea)
    const grass = rod(3.4, 3.5, .08, 0xbfe3a6, [0, .02, 0]); scene.add(rod(4, 4.6, .5, 0xf4e3c3, [0, -.25, 0]), grass)
    const x = magicSide === 'left' ? -1.25 : 1.25
    const magic = makeTree({ fruit: 4 }), normal = makeTree({ fruit: 4, flowers: 6 }); magic.g.position.x = x; normal.g.position.x = -x; scene.add(magic.g, normal.g, shade(1, x, 0, .08), shade(1, -x, 0, .08))
    const b1 = bush(0xff9ab0); b1.position.set(-2.9, 0, .5); b1.scale.setScalar(.7); scene.add(b1)
    const cast = [['sarabanji', -1.4, 1.4, .35, .72], ['honoka', .05, 1.3, 0, .72], ['tajima', 1.4, 1.4, -.35, .72]].map(([id, a, z, r, s]) => { const k = rig(id, s); k.g.position.set(a, .06, z); k.g.rotation.y = r; scene.add(k.g, shade(id === 'sarabanji' ? .5 : .38, a, z, .09)); return k })
    const fall = flakes(scene, 30, 0xffb8cc, { r: .05, w: 7, h: 4.6, speed: .5, z0: -1.5, d: 4 })
    const glow = [...Array(16)].map(() => { const s = new THREE.Mesh(new THREE.OctahedronGeometry(.06), glowM(0xfff2a8)); scene.add(s); return s })
    return {
      tap(ray) { if (ray.intersectObjects(magic.fruits, false).some(h => h.object.visible)) live.current.onTap() },
      frame(t) {
        const v = aim(cam, { at: [0, 1.5, 0], w: 2.55, h: 1.95, dir: [0, .22, 1] }); cam.position.copy(v.pos); cam.lookAt(v.at)
        const { season, got, found } = live.current, mv = !still()
        if (season !== shown) { shown = season; sky(scene, ...LOOK[season][0]); grass.material.color.setHex(LOOK[season][1]); fall.color(LOOK[season][2]) }
        cl(t); fall(t); sea.userData.move(t)
        normal.blossoms.visible = season === 0
        normal.fruits.forEach(f => { f.visible = season > 0; f.material.color.setHex([0, 0x57b84a, 0xc9d23a, 0xffb020][season]); f.scale.setScalar([1, .7, .88, 1][season]) })
        magic.fruits.forEach((f, i) => { f.visible = i >= got / 2; f.scale.setScalar(found && mv ? 1.05 + Math.sin(t * 3 + i) * .08 : 1) })
        if (mv) { normal.crown.rotation.z = Math.sin(t * 1.1) * .025; magic.crown.rotation.z = Math.sin(t * 1.1 + 2) * .025 }
        glow.forEach((s, i) => { s.visible = found; const a = i * .9 + (mv ? t * .5 : 0); s.position.set(x + Math.cos(a) * 1.15, 1.2 + (i % 7) * .28, Math.sin(a) * .9) })
        cast.forEach((r, i) => animateRig(r, mv ? t : 1, false, i * 1.4))
      }
    }
  })
  return <div className="world" ref={host} role="img" aria-label="左の 木と 右の 木が ある 島" />
}
export default function Play({ chapter, done, home, tools, shuffle }) {
  const [side] = useState(() => shuffle && Math.random() < .5 ? 'left' : 'right')
  const [season, setSeason] = useState(0)
  const [seen, setSeen] = useState([0])
  const [found, setFound] = useState(false)
  const [got, setGot] = useState(0)
  const [msg, setMsg] = useState('さがして いるのは「いつも {実|み}が ある {木|き}」。{季節|きせつ}を {進|すす}めて {比|くら}べよう')
  const miss = useRef(0), all = seen.length === 4
  const name = { left: '{左|ひだり}', right: '{右|みぎ}' }, other = side === 'left' ? 'right' : 'left'
  const turn = () => {
    const n = (season + 1) % 4; setSeason(n); sfx.turn()
    const next = seen.includes(n) ? seen : [...seen, n]; setSeen(next)
    setMsg(next.length === 4 ? '{表|ひょう}を {見|み}て {考|かんが}えよう。いつも {実|み}が ある {木|き}は どっち？' : `${SEASONS[n]}に なったよ。2{本|ほん}の {木|き}は どう {変|か}わった？`)
  }
  const answer = s => {
    if (s === side) { setFound(true); sfx.win(); setMsg(`ホノカ「{正解|せいかい}！」 ${name[side]}は いつでも {実|み}が ある、ときじくの{木|き}だよ`) }
    else { miss.current++; sfx.soft(); setMsg(`おしい！ ${name[other]}の {木|き}は、{花|はな}だけの {季節|きせつ}が あるよ。{表|ひょう}を {見|み}てね`) }
  }
  const take = () => {
    if (!found || got >= 8) return
    const n = got + 2; setGot(n)
    if (n >= 8) { sfx.win(); setMsg('8{個|こ} {取|と}れた！ ふつうの たちばなは、{季節|きせつ}で すがたが {変|か}わるんだね') } else { sfx.get(); setMsg(`${n}{個|こ} {取|と}れた！ いい {香|かお}り`) }
  }
  return <section className="screen play">
    <Hud title={SEASONS[season]} count={found ? `🍊 ${got} / 8` : null} chapter={chapter} home={home} tools={tools} />
    <Orchard season={season} got={got} found={found} magicSide={side} onTap={take} />
    <Sheet>
      <div className="msg" aria-live="polite"><div><R t={msg} /></div></div>
      {!found && <table className="log"><thead><tr><th></th>{SEASONS.map((s, i) => <th key={i} className={i === season ? 'on' : ''}><R t={s} /></th>)}</tr></thead>
        <tbody>{['left', 'right'].map(k => <tr key={k}><th><R t={name[k]} /></th>{(k === side ? MAGIC : NORMAL).map((v, i) => <td key={i} aria-label={seen.includes(i) ? MARK[v][1] : 'まだ'}>{seen.includes(i) ? MARK[v][0] : '？'}</td>)}</tr>)}</tbody></table>}
      {got >= 8 ? <Btn kind="primary glow" t="ホノカに {見|み}せる ▶" onClick={() => done(rate(miss.current))} />
        : found ? <Btn kind="primary glow" t="🧺 {実|み}を {取|と}る" onClick={take} />
          : !all ? <Btn kind="primary glow" t="🔄 {次|つぎ}の {季節|きせつ}へ" onClick={turn} />
            : <><Btn kind="secondary slim" t="🔄 もう {一度|いちど} {季節|きせつ}を {見|み}る" onClick={turn} />
              <div className="two"><Btn kind="primary glow" t="{左|ひだり}の {木|き}" onClick={() => answer('left')} /><Btn kind="primary glow" t="{右|みぎ}の {木|き}" onClick={() => answer('right')} /></div></>}
    </Sheet>
  </section>
}
