import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import * as A from './audio.js'
import { JAPAN, OTHERS, proj } from './mapdata.js'
import { SPOTS, WORDS, CARDS, yomi } from './data.js'
import { S, T, Btn, Panel, Pin3, Ic, Hand } from './ui.jsx'
import { Art, Plane, Train } from './art.jsx'

/* 地図：那覇 → 関西空港（ひこうき）→ 京都（電車） */
const at = { naha: proj(127.65, 26.2), kix: proj(135.24, 34.43), osaka: proj(135.5, 34.70), kyoto: proj(135.76, 34.99) }
const arc = (a, b, k, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * k, my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * k; return [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * mx + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * my + t * t * b[1]] })
const LEG = [arc(at.naha, at.kix, -.16), [...arc(at.kix, at.osaka, .1, 20), ...arc(at.osaka, at.kyoto, .06, 20).slice(1)]]
const BOX = [[125.4, 25.1, 138.2, 37.4], [134.72, 34.18, 136.32, 35.36]].map(([w, s, e, n]) => { const a = proj(w, n), b = proj(e, s); return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, w: b[0] - a[0], h: b[1] - a[1] } })
const BIWA = [[136.12, 35.5], [136.17, 35.5], [136.27, 35.38], [136.24, 35.27], [136.12, 35.17], [135.99, 35.08], [135.93, 34.99], [135.88, 35.02], [135.93, 35.13], [136.0, 35.22], [136.05, 35.33], [136.06, 35.45]].map(p => proj(...p).join(' ')).join('L')
const d = p => 'M' + p.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L')

function Fly({ done }) {
  const [leg, setLeg] = useState(0), [k, setK] = useState(0), [z, setZ] = useState(0), [sz, setSz] = useState([360, 400]), box = useRef(null), drag = useRef(false), busy = useRef(false)
  const [touched, setTouched] = useState(false), end = leg === 1 && k >= 1
  useLayoutEffect(() => { const f = () => setSz([box.current.clientWidth, box.current.clientHeight]); f(); const r = new ResizeObserver(f); r.observe(box.current); return () => r.disconnect() }, [])
  const e = z * z * (3 - 2 * z), [w, h] = sz, fit = b => Math.min(w / b.w, h / b.h), s0 = fit(BOX[0]), s1 = fit(BOX[1]), s = s0 * (s1 / s0) ** e, m = e === 0 ? 0 : (1 - s0 / s) / (1 - s0 / s1), cx = BOX[0].x + (BOX[1].x - BOX[0].x) * m, cy = BOX[0].y + (BOX[1].y - BOX[0].y) * m
  const px = p => [(p[0] - cx) * s + w / 2, (p[1] - cy) * s + h / 2], path = LEG[leg], pos = path[Math.round(k * (path.length - 1))], q = path[Math.min(path.length - 1, Math.round(k * (path.length - 1)) + 1)], q0 = path[Math.max(0, Math.round(k * (path.length - 1)) - 1)]
  const kr = useRef(0); kr.current = k
  const to = n => {
    if (busy.current) return; n = Math.max(kr.current, Math.min(1, n)); if (n > .95) n = 1; kr.current = n; setK(n)
    if (n === 1) { drag.current = false; A.sfx('clear'); if (leg === 0) { busy.current = true; const t0 = performance.now() + 500; const f = t => { const v = Math.max(0, Math.min(1, (t - t0) / 1300)); setZ(v); if (v < 1) requestAnimationFrame(f); else { busy.current = false; setLeg(1); setK(0); setTouched(false) } }; requestAnimationFrame(f) } }
  }
  const move = ev => { if (!drag.current) return; const r = box.current.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top; let b = 1e9, bi = 0; path.forEach((p, i) => { const [a, c] = px(p), D = Math.hypot(a - x, c - y); if (D < b) { b = D; bi = i } }); if (b < 110 && bi / (path.length - 1) - kr.current < .4) to(bi / (path.length - 1)) }
  const auto = () => { setTouched(true); const n = Math.min(1, kr.current + .34), f = () => { const v = Math.min(n, kr.current + .02); to(v); if (kr.current < n) requestAnimationFrame(f) }; f() }
  const L = ({ p, s: str, dx = 0, dy = 0, c = '' }) => { const [x, y] = px(p); return <span className={'maplabel ' + c} style={{ left: x + dx, top: y + dy }}><T s={str} /></span> }
  const [vx, vy] = px(pos), ang = Math.atan2(q[1] - q0[1], q[0] - q0[0]) * 180 / Math.PI + 90
  const say = end ? 'とうちゃく！ {京都|きょうと}は、{沖縄|おきなわ}の {北東|ほくとう}に あるよ。' : leg ? '{京都|きょうと}には {空港|くうこう}が ないよ。{電車|でんしゃ}を ゆびで はこぼう！' : 'ひこうきを ゆびで {大阪|おおさか}の {空港|くうこう}まで はこぼう！'
  return <>
    <div className="map" ref={box} onPointerMove={move} onPointerUp={() => { drag.current = false }} onPointerCancel={() => { drag.current = false }}>
      <svg viewBox={`${cx - w / 2 / s} ${cy - h / 2 / s} ${w / s} ${h / s}`} aria-hidden="true"><path className="far" d={OTHERS} /><path className="shore" d={JAPAN} /><path className="land" d={JAPAN} />{e > .3 && <path className="lake" d={'M' + BIWA + 'Z'} />}
        <path className="way" d={d(path)} /><path className="way go" d={d(path.slice(0, Math.max(2, Math.round(k * (path.length - 1)) + 1)))} /></svg>
      {[...(e < .5 ? [at.naha, at.kix] : [at.kix, at.osaka]), at.kyoto].map((p, i) => { const [x, y] = px(p); return <i key={i} className={'dot' + (i === (leg ? 2 : 1) ? ' goal' : '')} style={{ left: x, top: y }} /> })}
      {e < .05 && <><L p={at.naha} s="{沖縄|おきなわ}（{那覇|なは}）" dx={6} dy={-58} /><L p={at.kix} s="{関西|かんさい}{空港|くうこう}" dx={8} dy={28} /><L p={at.kyoto} s="{京都|きょうと}" dx={4} dy={-26} c="hot" /></>}
      {e > .95 && <><L p={at.kix} s="{関西|かんさい}{空港|くうこう}" dy={34} /><L p={at.osaka} s="{大阪|おおさか}" dx={44} dy={6} /><L p={at.kyoto} s="{京都|きょうと}" dy={-36} c="hot" /><L p={proj(136.1, 35.26)} s="びわ{湖|こ}" c="water" /></>}
      <button type="button" data-go="vehicle" className="vehicle" style={{ left: vx, top: vy, visibility: busy.current ? 'hidden' : '' }} aria-label={leg ? '電車を ゆびで はこぶ' : 'ひこうきを ゆびで はこぶ'} onPointerDown={ev => { A.unlock(); setTouched(true); drag.current = true; try { box.current.setPointerCapture(ev.pointerId) } catch {} }}><span style={{ transform: leg ? '' : `rotate(${ang}deg)` }}>{leg ? <Train /> : <Plane />}</span>{!touched && !end && <Hand kind="diag" />}</button>
    </div>
    <Panel say={say}>{end ? <Btn go="town" className="main" s="{町|まち}を {歩|ある}く" onClick={done} /> : <Btn go="move" s="ボタンで すすめる" onClick={auto} />}</Panel>
  </>
}

function Walk({ visited, visit, done }) {
  const [cur, setCur] = useState(null), [go, setGo] = useState(null), all = SPOTS.every(s => visited.includes(s.id)), [here, setHere] = useState([])
  useEffect(() => { S(st => { st.pause(false); st.set('kyoto', 'dusk'); st.H.g.visible = false; st.saraba(-37, .05, 0, Math.PI / 2); st.shot({ look: [-14, 0, 0], dir: [-.75, 1.05, .1], w: 26, h: 46 }, true); setTimeout(() => st.shot({ follow: 'saraba', look: [5, 1.4, 0], dir: [-1, .6, .06], w: 9, h: 13, k: 1.6 }), 900) }) }, [])
  const to = s => { setGo(s.id); const f = () => { setCur(s); setGo(null); A.sfx('good'); setHere(h => h.includes(s.id) ? h : [...h, s.id]); visit(s.id); S(st => { st.shot({ follow: 'saraba', look: [s.id === 'yasaka' ? 6 : 4, s.id === 'yasaka' ? 4 : 2.4, s.id === 'machiya' ? -2.6 : 0], dir: [-1, .4, s.id === 'machiya' ? .26 : .06], w: 9, h: s.id === 'yasaka' ? 13 : 10, k: 2 }) }) }; const r = S(st => { st.shot({ follow: 'saraba', look: [6, 1.8, 0], dir: [-1, .55, .06], w: 9, h: 12, k: 2 }); st.walkTo(s.x, f); return 1 }); if (!r) f() }
  const n = here.length
  return <>
    {SPOTS.map(s => <Pin3 key={s.id} className="label" at={st => st.vec(...s.at)}><button type="button" className={'sign' + (here.includes(s.id) ? ' seen' : '')} style={{ '--c': s.color }} aria-hidden="true" tabIndex={-1} onClick={() => { A.unlock(); A.sfx('tap'); to(s) }}><T s={s.name} /></button></Pin3>)}
    <Panel say={cur ? cur.text : 'ごばんの {目|め}の ような {町|まち}だよ。{行|い}きたい {場所|ばしょ}を タップ！'}>
      <div className="grid2">{SPOTS.map(s => <button type="button" key={s.id} data-go={'spot-' + s.id} className={'chip' + (cur?.id === s.id ? ' cur' : '')} style={{ '--c': s.color }} onClick={() => { A.unlock(); A.sfx('tap'); to(s) }}><T s={s.name} />{here.includes(s.id) && <Ic n="check" s={18} />}</button>)}</div>
      {n >= 4 && <Btn go="words" className="main" s="ことばを くらべる" onClick={done} />}
    </Panel></>
}

function Words({ done }) {
  const [sel, setSel] = useState(null), [ok, setOk] = useState([]), [line, setLine] = useState(null), [msg, setMsg] = useState(''), miss = useRef(0), root = useRef(null), R = useRef({}), [lines, setLines] = useState([])
  useEffect(() => { S(st => { st.set('kyoto', 'dusk'); st.H.g.visible = false; st.saraba(29, .05, 0, -Math.PI / 2, { hop: true, fan: true }); st.shot({ look: [31, 3, 0], dir: [-1, .3, .2], w: 7, h: 9 }) }) }, [])
  const c = (el, right) => { const r = el.getBoundingClientRect(), b = root.current.getBoundingClientRect(); return [(right ? r.right : r.left) - b.left, r.top + r.height / 2 - b.top] }
  useLayoutEffect(() => { const f = () => setLines(ok.map(id => [...c(R.current['k' + id], true), ...c(R.current['o' + id], false)])); f(); const o = new ResizeObserver(f); o.observe(root.current); return () => o.disconnect() }, [ok])
  const join = (k, o) => { setSel(null); if (k === o) { const w = WORDS.find(w => w.id === k); setOk(v => v.includes(k) ? v : [...v, k]); A.sfx('good'); setMsg(`どちらも「${w.mean}」だね！`) } else { miss.current++; A.sfx('soft'); setMsg('{絵|え}を {見|み}て、{同|おな}じ {意味|いみ}を さがそう。') } }
  const all = ok.length === WORDS.length, help = miss.current >= 3
  const drop = e => { if (!line) return; const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-oki]'); const far = Math.hypot(line[2] - line[0], line[3] - line[1]) > 24; setLine(null); if (el) join(sel, el.dataset.oki); else if (far) setSel(null) }
  return <Panel say={all ? 'ことばは ちがっても、{気持|きも}ちは {同|おな}じだね。' : msg || '{同|おな}じ {意味|いみ}の ことばを {線|せん}で むすぼう。'}>
    <div className="words" ref={root} onPointerMove={e => { if (line) { const b = root.current.getBoundingClientRect(); setLine([line[0], line[1], e.clientX - b.left, e.clientY - b.top]) } }} onPointerUp={drop} onPointerCancel={() => setLine(null)}>
      <b className="kyo"><T s="{京都|きょうと}" /></b><b className="oki"><T s="{沖縄|おきなわ}" /></b>
      {WORDS.map((w, i) => { const o = WORDS[1 - i]; return <React.Fragment key={w.id}>
        <button type="button" data-go={'k-' + w.id} ref={e => { R.current['k' + w.id] = e }} disabled={ok.includes(w.id)} className={'word kyo' + (sel === w.id ? ' sel' : '') + (ok.includes(w.id) ? ' ok' : '')} onPointerDown={e => { A.unlock(); setSel(w.id); const [x, y] = c(e.currentTarget, true); setLine([x, y, x, y]); if (e.target.hasPointerCapture?.(e.pointerId)) e.target.releasePointerCapture(e.pointerId) }} onClick={() => { A.sfx('tap'); setSel(w.id); A.speak(w.kyo) }}><Art id={w.id} /><span>{w.kyo}</span></button>
        <button type="button" data-go={'o-' + o.id} data-oki={o.id} ref={e => { R.current['o' + o.id] = e }} disabled={ok.includes(o.id)} className={'word oki' + (ok.includes(o.id) ? ' ok' : '') + (help && sel === o.id ? ' hint' : '')} onClick={() => { A.unlock(); if (sel) join(sel, o.id); else { A.speak(o.oki); setMsg('さきに {京都|きょうと}の ことばを タップしてね。') } }}><Art id={o.id} /><span>{o.oki}</span></button></React.Fragment> })}
      <svg className="lines" aria-hidden="true">{lines.map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}{line && <line className="now" x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} />}</svg>
    </div>
    {all && <Btn go="cards" className="main" s="にてる？ ちがう？" onClick={done} />}
  </Panel>
}

function Cards({ done }) {
  const [i, setI] = useState(0), [a, setA] = useState(null), c = CARDS[i], ans = v => { setA(v); A.sfx(v === c.same ? 'good' : 'soft') }
  return <Panel key={i} say={a === null ? c.q : (a === c.same ? 'そのとおり！ ' : 'そう {思|おも}ったんだね。 ') + c.why}>
    <div className="pair"><figure><Art id={c.id + '-k'} /><figcaption><T s={c.k} /></figcaption></figure><figure><Art id={c.id + '-o'} /><figcaption className="oki"><T s={c.o} /></figcaption></figure></div>
    {a === null ? <div className="row"><Btn quiet go="same" s={i === 1 ? '{同|おな}じ' : 'どちらも そう'} onClick={() => ans(true)} /><Btn quiet go="diff" s="ちがう" onClick={() => ans(false)} /></div>
      : <Btn go="next" className="main" s={i < 2 ? 'つぎの カード' : '{山鉾|やまほこ}を くみに {行|い}く'} onClick={() => { if (i < 2) { setA(null); setI(i + 1) } else done() }} />}
  </Panel>
}
export default function Journey({ done, visited, visit }) {
  const [p, setP] = useState(0); useEffect(() => { A.setMode('calm'); S(st => st.pause(true)); return () => S(st => st.pause(false)) }, [])
  return [<Fly key="f" done={() => setP(1)} />, <Walk key="w" visited={visited} visit={visit} done={() => setP(2)} />, <Words key="o" done={() => setP(3)} />, <Cards key="c" done={done} />][p]
}
