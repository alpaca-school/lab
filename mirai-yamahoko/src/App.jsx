import { createPortal } from 'react-dom'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createWorld } from './world.js'
import * as A from './audio.js'
import { JAPAN, OTHERS, OKINAWA, OKINAWA_BOX, proj } from './mapdata.js'
import { SCENES, STAMPS, SPOTS, WORDS, CARDS, DECO, MIRAI, STORY, SOURCES, plain, yomi } from './data.js'

const KEY = 'mirai-yamahoko-v1'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)) } catch {} }

// {漢字|かな} → LabCore の《》記法（前の かなを 巻きこまないよう 区切りを 入れる）
function R({ s, long, as: Tag = 'span', ...rest }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const t = s.replace(/\{([^|}]+)\|([^}]+)\}/g, '\u200b$1《$2》')
    window.LabCore.renderRubyText(ref.current, t, { budoux: !!long && !!window.customElements?.get('budoux-ja') })
  }, [s, long])
  return <Tag ref={ref} {...rest} />
}
const Btn = ({ s, className = '', children, ...p }) => <button type="button" className={'gb ' + className} {...p}>{children}{s && <R s={s} />}</button>

function speak(text) {
  const sy = window.speechSynthesis; if (!sy) return
  sy.cancel(); const u = new SpeechSynthesisUtterance(yomi(text)); u.lang = 'ja-JP'; u.rate = .9; sy.speak(u)
}

/* ── 空の旅 ── */
// 地図の 見える はんい [西, 南, 東, 北]。ひこうきは 広い地図、電車は 関西の 拡大地図
const WIDE = [125.8, 25.4, 137.6, 37.2], KANSAI = [134.45, 34.1, 136.45, 35.55]
const NAHA = proj(127.65, 26.2), KIX = proj(135.24, 34.43), OSAKA = proj(135.5, 34.73), KOBE = proj(135.19, 34.69), KYOTO = proj(135.76, 34.99)
const FLIGHT = [NAHA, KIX], RAIL = [KIX, proj(135.5, 34.66), OSAKA, KYOTO]
const BIWA = [[136.12, 35.5], [136.17, 35.5], [136.27, 35.38], [136.24, 35.27], [136.12, 35.17], [135.99, 35.08], [135.93, 34.99], [135.88, 35.02], [135.93, 35.13], [136.0, 35.22], [136.05, 35.33], [136.06, 35.45]]
const line = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')
const lens = pts => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]))
const along = (pts, t) => {
  const L = lens(pts); let d = t * L.reduce((a, c) => a + c, 0)
  for (let i = 0; i < L.length; i++) { if (d <= L[i] || i === L.length - 1) { const k = d / L[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k] } d -= L[i] }
}
const nearest = (pts, [x, y]) => {
  const L = lens(pts), all = L.reduce((a, c) => a + c, 0); let best = [Infinity, 0], run = 0
  L.forEach((l, i) => {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (l * l)))
    const d = Math.hypot(x - ax - (bx - ax) * k, y - ay - (by - ay) * k); if (d < best[0]) best = [d, (run + l * k) / all]; run += l
  })
  return best[1]
}

function Sora({ done }) {
  // p: 0→1 ひこうきで 関西空港へ、1→2 電車で 京都へ（京都には空港がない）
  const [p, setP] = useState(0), [z, setZ] = useState(0), [size, setSize] = useState([360, 320])
  const box = useRef(null), drag = useRef(false)
  const train = p >= 1, arrived = p >= 2
  useEffect(() => {
    const ro = new ResizeObserver(() => { const el = box.current; if (el) setSize([el.clientWidth, el.clientHeight]) })
    ro.observe(box.current); return () => ro.disconnect()
  }, [])
  useEffect(() => { // 関西空港に ついたら 地図を 大きくする
    if (!train) return
    let raf; const t0 = performance.now()
    const step = now => { const k = Math.max(0, Math.min(1, (now - t0 - 500) / 1100)); setZ(k * k * (3 - 2 * k)); if (k < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [train])
  const [w, h] = size
  const frameOf = ([west, south, east, north]) => { const [x0, y0] = proj(west, north), [x1, y1] = proj(east, south); return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, s: Math.min(w / (x1 - x0), h / (y1 - y0)) } }
  const A1 = frameOf(WIDE), A2 = frameOf(KANSAI)
  const sc = A1.s * Math.pow(A2.s / A1.s, z), m = z === 0 ? 0 : (1 - A1.s / sc) / (1 - A1.s / A2.s)
  const ox = w / 2 - (A1.cx + (A2.cx - A1.cx) * m) * sc, oy = h / 2 - (A1.cy + (A2.cy - A1.cy) * m) * sc
  const px = ([x, y], dx = 0, dy = 0) => ({ left: ox + x * sc + dx, top: oy + y * sc + dy })
  const path = train ? RAIL : FLIGHT, t = train ? p - 1 : p
  const go = v => {
    const end = train ? 2 : 1, n = Math.min(end, Math.max(p, v))
    if (n >= end - .03 && p < end) { drag.current = false; A.sfx('clear'); setP(end) } else setP(n)
  }
  const move = e => {
    if (!drag.current) return
    const r = box.current.getBoundingClientRect()
    go((train ? 1 : 0) + nearest(path, [(e.clientX - r.left - box.current.clientLeft - ox) / sc, (e.clientY - r.top - box.current.clientTop - oy) / sc]))
  }
  const near = z > .6
  const Pin = ({ at, dx, dy, s, cls = '' }) => <span className={'pin ' + cls} style={px(at, dx, dy)}><R s={s} /></span>
  const [bx0, by0, bx1, by1] = OKINAWA_BOX
  return <div className="full sora">
    <R as="h2" s="ひこうきと {電車|でんしゃ}で {京都|きょうと}へ！" />
    <div className="map geo" ref={box} onPointerMove={move} onPointerUp={() => { drag.current = false }} onPointerCancel={() => { drag.current = false }}>
      <svg aria-hidden="true">
        <g transform={`translate(${ox} ${oy}) scale(${sc})`}>
          <path d={OTHERS} fill="#b9c4ae" />
          <path d={JAPAN} fill="#8ac47a" stroke="#4f8a4a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          {near && <path d={line(BIWA.map(c => proj(...c))) + 'Z'} fill="#4a9fd6" />}
          <path d={line(FLIGHT)} stroke="#fff" strokeWidth="3" strokeDasharray="7 6" fill="none" vectorEffect="non-scaling-stroke" />
          {train && <path d={line(RAIL)} stroke="#3a2a00" strokeWidth="4" strokeDasharray="8 4" fill="none" vectorEffect="non-scaling-stroke" />}
          {[NAHA, KIX, KYOTO, ...(near ? [OSAKA, KOBE] : [])].map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={(i === 2 ? 6 : 4.5) / sc} fill={i === 2 ? '#d63f2a' : '#3a2a00'} />)}
        </g>
      </svg>
      {z < .2 && <>
        <Pin at={NAHA} dx={46} dy={-10} s="{那覇|なは}" />
        <Pin at={KIX} dx={14} dy={6} s="{関西|かんさい}{空港|くうこう}（{大阪|おおさか}）" />
        <Pin at={KYOTO} dy={-44} s="{京都|きょうと}" />
        <Pin at={proj(133.4, 35.5)} dy={-30} s="{本州|ほんしゅう}" cls="area" />
        <Pin at={proj(130.8, 32.7)} dy={-12} s="{九州|きゅうしゅう}" cls="area" />
        <Pin at={proj(133.5, 33.6)} dy={4} s="{四国|しこく}" cls="area" />
        <div className="inset">
          <svg viewBox={`${bx0 - 6} ${by0 - 4} ${bx1 - bx0 + 12} ${by1 - by0 + 8}`} aria-hidden="true">
            <path d={OKINAWA} fill="#8ac47a" stroke="#4f8a4a" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <circle cx={proj(127.68, 26.21)[0]} cy={proj(127.68, 26.21)[1]} r="3" fill="#d63f2a" />
          </svg>
          <b><R s="{沖縄|おきなわ}{本島|ほんとう}" /></b>
          <span style={{ left: '27%', top: '64%' }}><R s="{那覇|なは}" /></span>
        </div>
      </>}
      {near && <>
        <Pin at={KIX} dy={30} s="{関西|かんさい}{空港|くうこう}" />
        <Pin at={OSAKA} dx={34} dy={-6} s="{大阪|おおさか}" />
        <Pin at={KOBE} dx={-20} dy={-42} s="{神戸|こうべ}" />
        <Pin at={KYOTO} dx={-52} dy={-34} s="{京都|きょうと}" />
        <Pin at={proj(136.1, 35.3)} dx={30} dy={-14} s="びわ{湖|こ}" cls="area" />
        <Pin at={proj(134.95, 34.5)} dy={-6} s="{大阪|おおさか}{湾|わん}" cls="area" />
      </>}
      <span className="note"><R s="{上|うえ}が {北|きた}" /></span>
      <button type="button" className="plane" aria-label={train ? '電車を ゆびで うごかす' : 'ひこうきを ゆびで うごかす'} style={px(along(path, t))}
        onPointerDown={e => { drag.current = true; box.current.setPointerCapture(e.pointerId) }}>{train ? '🚃' : '✈️'}</button>
    </div>
    <R as="p" className="say" s={arrived ? 'とうちゃく！ {京都|きょうと}は {沖縄|おきなわ}より {北東|ほくとう}に あるよ' : train ? '{京都|きょうと}には {空港|くうこう}が ないよ。ここからは {電車|でんしゃ}！' : 'ひこうきを ゆびで {大阪|おおさか}の {空港|くうこう}まで はこぼう'} />
    {arrived ? <Btn className="primary" s="{町|まち}を あるく" onClick={done} />
      : <Btn key={train ? 't' : 'p'} s={train ? '{電車|でんしゃ}を すすめる' : 'ひこうきを すすめる'} onClick={() => go(p + .34)} />}
  </div>
}

/* ── 京都の町 ── */
function Town({ world, done }) {
  const [step, setStep] = useState(0) // 0 walk, 1 words, 2 cards
  const [seen, setSeen] = useState([])
  const [cur, setCur] = useState(null)
  const [at, setAt] = useState([50, 88])
  const [word, setWord] = useState({}), [side, setSide] = useState(null)
  const POS = { yasaka: [78, 72], kamo: [76, 24], machiya: [20, 72], kado: [30, 24] }
  const walk = s => {
    A.sfx('tap'); const [x, y] = POS[s.id]
    setAt([at[0], y]); setTimeout(() => setAt([x, y]), 260)
    setCur(s); setSeen(v => v.includes(s.id) ? v : [...v, s.id]); world().set({ spot: s.id })
  }
  if (step === 0) return <>
    <R as="p" className="say" s={cur ? cur.text : 'ごばんの{目|め}の {町|まち}だよ。{行|い}きたい ばしょを タップ！'} long />
    <div className="grid">
      {SPOTS.map(s => <button type="button" key={s.id} className={'spot' + (seen.includes(s.id) ? ' on' : '')} style={{ left: POS[s.id][0] + '%', top: POS[s.id][1] + '%' }} onClick={() => walk(s)}><R s={s.name} />{seen.includes(s.id) ? ' ✓' : ''}</button>)}
      <span className="walker" style={{ left: at[0] + '%', top: at[1] + '%' }} aria-hidden="true">🦙</span>
    </div>
    <div className="row">
      <span className="count">{seen.length} / 4</span>
      {seen.length === 4 && <Btn className="primary" s="ことばを しらべる" onClick={() => { setStep(1); world().set({ spot: null, view: 'kyo-thanks', say: false }) }} />}
    </div>
  </>
  const PLACE = { kyo: '{京都|きょうと}', oki: '{沖縄|おきなわ}' }
  const look = (w, to) => {
    A.sfx('good'); speak(w[to]); setSide({ id: w.id, to }); setWord(v => ({ ...v, [w.id]: { ...v[w.id], [to]: true } })); world().set({ view: `${to}-${w.id}`, say: true })
  }
  const allWords = WORDS.every(w => word[w.id]?.kyo && word[w.id]?.oki)
  if (step === 1) return <>
    <div className={'here ' + (side ? side.to : 'kyo')} aria-live="polite"><R s={`ここは ${PLACE[side ? side.to : 'kyo']}`} /></div>
    <R as="p" className="say" s="{京都|きょうと}と {沖縄|おきなわ}の ボタンを おして {聞|き}こう" />
    {WORDS.map(w => { const got = word[w.id] || {}; return <div key={w.id} className="word-row">
      <b><R s={w.mean} /></b>
      {['kyo', 'oki'].map(to => <button type="button" key={to} aria-pressed={side?.id === w.id && side.to === to} className={'wbtn ' + to + (side?.id === w.id && side.to === to ? ' on' : '')} onClick={() => look(w, to)}>
        <small><R s={PLACE[to]} />{got[to] ? ' ✓' : ''}</small><span>{got[to] ? w[to] : '🔊 きく'}</span>
      </button>)}
    </div> })}
    <R as="p" className="small" s="ちいきや {人|ひと}で いい{方|かた}は ちがうよ" />
    {allWords && <Btn className="primary" s="くらべっこ クイズへ" onClick={() => { setStep(2); world().set({ view: 'c0q', say: false }) }} />}
  </>
  return <Compare world={world} done={done} />
}

/* ── くらべっこ：京都と 沖縄を 両方 見てから こたえる ── */
const SHOW = [['{京都|きょうと}{御所|ごしょ}', '{首里|しゅり}{城|じょう}'], ['{山|やま}に かこまれた {町|まち}', '{海|うみ}に かこまれた {島|しま}'], ['{祇園祭|ぎおんまつり}の {山鉾|やまほこ}', '{那覇|なは}の {大|おお}つな{引|ひ}き']]
function Compare({ world, done }) {
  const [ci, setCi] = useState(-1), [ans, setAns] = useState(null)
  const [side, setSide] = useState(0), [seen, setSeen] = useState([true, false])
  const open = i => { setCi(i); setAns(null); setSide(0); setSeen([true, false]); world().set({ view: `c${i}q` }) }
  const look = k => { A.sfx('tap'); setSide(k); setSeen(v => v.map((x, i) => x || i === k)); world().set({ view: `c${ci}${k ? 'a' : 'q'}` }) }
  const photo = ci >= 0 && PHOTOS[`c${ci}${side ? 'a' : 'q'}`]
  if (ci < 0) return <>
    <R as="h3" className="ask" s="くらべっこ クイズ" />
    <R as="p" className="say" s="{京都|きょうと}と {沖縄|おきなわ}を {見|み}くらべよう。にている ところ、ちがう ところは どこかな？ 3もん あるよ。" long />
    <Btn className="primary" s="はじめる" onClick={() => open(0)} />
  </>
  const c = CARDS[ci], both = seen[0] && seen[1]
  const answer = v => { setAns(v); A.sfx(v === c.a ? 'good' : 'miss') }
  return <>
    {photo && <Photo key={photo.src} {...photo} />}
    <R as="p" className="count" s={`くらべっこ ${ci + 1} / ${CARDS.length}　2つの {絵|え}を {見|み}よう`} />
    <div className="word-row two">
      {['{京都|きょうと}', '{沖縄|おきなわ}'].map((n, k) => <button type="button" key={k} aria-pressed={side === k} className={'wbtn ' + (k ? 'oki' : 'kyo') + (side === k ? ' on' : '')} onClick={() => look(k)}>
        <small><R s={n} />{seen[k] ? ' ✓' : ''}</small><span><R s={SHOW[ci][k]} /></span>
      </button>)}
    </div>
    {!both ? <R as="p" className="say" s="「{沖縄|おきなわ}」も タップして {見|み}よう" /> : <>
      <R as="p" className="say big" s={c.q} long />
      {ans === null ? <div className="row">
        <Btn s={c.yes} onClick={() => answer(true)} />
        <Btn s={c.no} onClick={() => answer(false)} />
      </div> : <>
        <R as="p" className="say" s={(ans === c.a ? 'そのとおり！ ' : 'なるほど メモしよう。') + c.why} long />
        <Btn className="primary" s={ci < CARDS.length - 1 ? 'つぎへ' : '{山鉾|やまほこ}を くみに {行|い}く'} onClick={() => { if (ci < CARDS.length - 1) open(ci + 1); else done() }} />
      </>}
    </>}
  </>
}

/* ── 写真：3Dの 画面の 上に 重ねる。読めない ときは 3Dの まま ── */
const PHOTOS = {
  c0a: { src: './photo/shurijo.jpg', alt: '首里城の正殿', cap: '{首里|しゅり}{城|じょう}（2019{年|ねん}の {火事|かじ}の {前|まえ}）', credit: '写真：663highland（CC BY-SA 3.0）' },
  c2a: { src: './photo/tsunahiki.jpg', alt: '大きな綱をみんなで引く人たち', cap: 'みんなで つなを {引|ひ}く', credit: '' },
}
function Photo({ src, alt, cap, credit }) {
  const el = useRef(null)
  const [bad, setBad] = useState(false)
  useEffect(() => {
    let raf
    const step = () => {
      raf = requestAnimationFrame(step)
      const d = el.current, c = document.querySelector('canvas.stage'); if (!d || !c) return
      const top = 72
      Object.assign(d.style, { left: c.offsetLeft + 'px', top: c.offsetTop + top + 'px', width: c.clientWidth + 'px', height: c.clientHeight - top + 'px' })
    }
    step(); return () => cancelAnimationFrame(raf)
  }, [])
  const app = document.querySelector('.app'); if (!app || bad) return null
  return createPortal(<figure ref={el} className="photo">
    <img src={src} alt={alt} onError={() => setBad(true)} />
    <figcaption><R s={cap} />{credit && <small>{credit}</small>}</figcaption>
  </figure>, app)
}

/* ── くむ ── */
function Build({ world, done }) {
  const [pillars, setPillars] = useState(0), [ropes, setRopes] = useState(0), [prog, setProg] = useState(0)
  const [ghost, setGhost] = useState(null)
  const plan = useRef(null), ang = useRef(null), total = useRef(0), count = useRef(0)
  useEffect(() => { world().set({ parts: { pillars, ropes, ropeNow: prog, roof: 0 } }) }, [pillars, ropes, prog])
  const addPillar = () => { A.sfx('wood'); setPillars(v => Math.min(4, v + 1)) }
  const tie = v => {
    if (count.current >= 4) return
    if (v >= 1) { count.current++; total.current = 0; ang.current = null; setProg(0); setRopes(count.current); A.sfx('good'); return }
    setProg(v)
  }
  const circle = e => {
    if (!e.buttons && e.pointerType === 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2)
    if (ang.current !== null) { let d = a - ang.current; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; total.current += d; tie(Math.abs(total.current) / 5.5) }
    ang.current = a
  }
  const drop = e => {
    if (!ghost) return
    const r = plan.current.getBoundingClientRect()
    if (e.clientX > r.left - 30 && e.clientX < r.right + 30 && e.clientY > r.top - 30 && e.clientY < r.bottom + 30) addPillar()
    setGhost(null)
  }
  if (pillars < 4) return <>
    <R as="p" className="say" s="{木|き}の はしらを ずに はこぼう（4{本|ほん}）" />
    <div className="build-row">
      <div className="plan" ref={plan}>{[0, 1, 2, 3].map(i => <span key={i} className={'slot s' + i + (i < pillars ? ' on' : '')} />)}<i>↓ ここへ</i></div>
      <button type="button" className="wood" aria-label="はしらを はこぶ"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setGhost([e.clientX, e.clientY, e.clientX, e.clientY]) }}
        onPointerMove={e => ghost && setGhost(g => [e.clientX, e.clientY, g[2], g[3]])}
        onPointerUp={e => { if (ghost && Math.hypot(e.clientX - ghost[2], e.clientY - ghost[3]) < 8) { addPillar(); setGhost(null) } else drop(e) }}
        onPointerCancel={() => setGhost(null)}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') addPillar() }}>🪵</button>
    </div>
    <R as="p" className="small" s="はしらを タップしても はこべるよ" />
    {ghost && <span className="ghost" style={{ left: ghost[0], top: ghost[1] }}>🪵</span>}
  </>
  if (ropes < 4) return <>
    <R as="p" className="say" s={`くぎは {使|つか}わないよ。ゆびで くるくる まいて しばろう（${ropes + 1} / 4）`} long />
    <div className="circle" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); ang.current = null }} onPointerMove={circle} onPointerUp={() => { ang.current = null }} style={{ '--p': prog }} role="button" aria-label="まるく なぞる"><span>🌀</span></div>
    <Btn s="ボタンで まく" onClick={() => tie((prog || 0) + .34)} />
  </>
  return <>
    <R as="p" className="say big" s="くみあがった！ なわで しっかり しばると、ゆれても こわれにくいんだ。" long />
    <Btn className="primary" s="かざりを つける" onClick={done} />
  </>
}

/* ── かざる ── */
function Deco({ world, pick, setPick, done }) {
  const [tab, setTab] = useState('roof')
  const names = { roof: 'やね', cloth: 'かざり{布|ぬの}', top: 'てっぺん' }
  useEffect(() => { world().set({ parts: { pillars: 4, ropes: 4, roof: 1 }, deco: { roofColor: DECO.roof.find(r => r.id === pick.roof)?.c, cloth: pick.cloth, top: pick.top } }) }, [pick])
  const n = ['roof', 'cloth', 'top'].filter(k => pick[k]).length
  return <>
    <R as="p" className="say" s="じぶんの {山鉾|やまほこ}を かざろう" />
    <div className="row tabs">{Object.keys(names).map(k => <Btn key={k} className={tab === k ? 'sel' : ''} aria-pressed={tab === k} onClick={() => setTab(k)} s={names[k] + (pick[k] ? ' ✓' : '')} />)}</div>
    <div className="row">{DECO[tab].map(o => <button type="button" key={o.id} className={'gb opt' + (pick[tab] === o.id ? ' sel' : '')} aria-pressed={pick[tab] === o.id}
      onClick={() => { A.sfx('good'); setPick({ ...pick, [tab]: o.id }); const next = ['roof', 'cloth', 'top'].find(k => k !== tab && !pick[k]); if (next) setTimeout(() => setTab(next), 500) }}>
      {o.c !== undefined ? <i style={{ background: '#' + o.c.toString(16).padStart(6, '0') }} /> : <em>{o.icon}</em>}<R s={o.name} /></button>)}</div>
    {n === 3 ? <Btn className="primary" s="{町|まち}へ ひき{出|だ}す" onClick={done} /> : <p className="count">{n} / 3</p>}
  </>
}

/* ── ひく ── */
const NEED = 8
function Pull({ world, done }) {
  const [n, setN] = useState(0), [msg, setMsg] = useState(''), [help, setHelp] = useState(false)
  const ring = useRef(null), rope = useRef(null), t0 = useRef(performance.now()), miss = useRef(0), used = useRef(-1), sy = useRef(null), nRef = useRef(0)
  const period = help ? 2600 : 1900
  const phase = () => { const t = performance.now() - t0.current; return { i: Math.floor(t / period), f: (t % period) / period } }
  useEffect(() => {
    let raf, lastBeat = -1
    const step = () => {
      const { i, f } = phase()
      if (ring.current) { ring.current.style.transform = `scale(${1.6 - .65 * Math.min(1, f / .8)})`; ring.current.parentElement.classList.toggle('now', f > .55) }
      if (f > .72 && i !== lastBeat) { lastBeat = i; A.sfx('tap') }
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [period])
  const tug = y => { if (rope.current) rope.current.style.transform = `translateY(${y}px)` }
  const pull = () => {
    if (nRef.current >= NEED) return
    const { i, f } = phase()
    if (used.current === i) return
    used.current = i
    if (help || f > .52) {
      nRef.current++; setN(nRef.current); miss.current = 0; setMsg('それっ！ {動|うご}いた！'); A.sfx('pull'); tug(34); setTimeout(() => tug(0), 220)
      world().set({ tz: nRef.current * 1.5 }); world().jolt()
      if (nRef.current >= NEED) { world().party(4); A.sfx('clear') }
    } else {
      miss.current++; A.sfx('miss'); setMsg('すこし はやいよ。「いま！」まで まってね')
      if (miss.current >= 3 && !help) { setHelp(true); used.current = -1; t0.current = performance.now(); setMsg('サラバンジが てつだうよ。いつ ひいても だいじょうぶ！') }
    }
  }
  if (n >= NEED) return <>
    <R as="p" className="say big" s="みんなの いきが あった！" />
    <R as="p" className="say" s="{大|おお}きな {鉾|ほこ}は やく 12トン。{本物|ほんもの}は 40〜50{人|にん}で ひくんだよ。ひとりでは {動|うご}かせないね。" long />
    <Btn className="primary" s="{交差点|こうさてん}へ すすむ" onClick={done} />
  </>
  return <>
    <R as="p" className="say" s="「いま！」が {出|で}たら、つなを ゆびで {下|した}へ ひこう" />
    <div className="meter" aria-label={`${n}/${NEED}`}><i style={{ width: n / NEED * 100 + '%' }} /></div>
    <div className={'pad tug' + (help ? ' always' : '')} role="button" tabIndex={0} aria-label="つなを 下へ ひく"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); sy.current = e.clientY }}
      onPointerMove={e => { if (sy.current !== null) tug(Math.max(0, Math.min(34, e.clientY - sy.current))) }}
      onPointerUp={e => { tug(0); if (sy.current !== null && e.clientY - sy.current > 30) pull(); else if (sy.current !== null) setMsg('{指|ゆび}を {下|した}へ すべらせてね'); sy.current = null }}
      onPointerCancel={() => { tug(0); sy.current = null }}
      onKeyDown={e => { if (e.key === 'Enter') pull() }}>
      <span className="cord" ref={rope}><i>✊</i></span>
      <span className="target" /><span className="ring" ref={ring} />
      <b className="wait">まって…</b><b className="go">いま！<br />⬇ ひく</b>
    </div>
    <div className="row"><Btn s="ボタンで ひく" onClick={pull} /><R as="p" className="small grow" s={msg || 'まちがえても だいじょうぶ'} long /></div>
  </>
}

/* ── 辻回し ── */
function Turn({ world, done }) {
  const [step, setStep] = useState(0) // 0 bamboo 1 water 2 pull
  const [b, setB] = useState(0), [w, setW] = useState(0), [turns, setTurns] = useState(0)
  const down = useRef(null)
  const [dy, setDy] = useState(0)
  const [full, setFull] = useState(false), [near, setNear] = useState(null)
  const [cue, setCue] = useState(false), [prog, setProg] = useState(0)
  const fullRef = useRef(false), progRef = useRef(0)
  const scoop = () => { if (fullRef.current) return; fullRef.current = true; setFull(true); A.sfx('tap'); world().ladleFull(true) }
  const pour = () => { if (!fullRef.current) return; fullRef.current = false; setFull(false); A.sfx('water'); world().pourFx(); world().ladleFull(false); addW(.34) }
  useEffect(() => { world().set({ bamboo: b, water: w, ladle: step === 1, ondo: step === 2 && turns < 3 }) }, [b, w, step, turns])
  useEffect(() => { world().set({ tyaw: -(Math.min(3, turns + prog)) * Math.PI / 6 }) }, [turns, prog])
  useEffect(() => { if (step !== 2 || turns >= 3) return; setCue(false); world().set({ cue: false }); const t = setTimeout(() => { setCue(true); A.sfx('good'); world().set({ cue: true }) }, 1100); return () => clearTimeout(t) }, [step, turns])
  useEffect(() => () => world().set({ ladle: false, ondo: false, cue: false }), [])
  const addB = () => { if (b >= 3) return; A.sfx('wood'); setB(b + 1); if (b + 1 >= 3) setStep(1) }
  const addW = v => { setW(o => { const n = Math.min(1, o + v); if (n >= 1) setStep(s => s === 1 ? 2 : s); return n }) }
  const turnNow = () => { setTurns(t => { if (t >= 3) return t; const n = t + 1; A.sfx('pull'); world().jolt(); if (n === 3) { world().party(4); A.sfx('clear') } return n }); progRef.current = 0; setProg(0) }
  if (turns >= 3) return <>
    <R as="p" className="say big" s="{辻回|つじまわ}し {成功|せいこう}！ 90{度|ど} まがった！" />
    <R as="p" className="say" s="{本物|ほんもの}も、わった{竹|たけ}を しいて {水|みず}を かけ、すべらせて {向|む}きを かえるよ。" long />
    <Btn className="primary" s="みらい{鉾|ほこ}へ" onClick={done} />
  </>
  if (step === 0) return <>
    <R as="p" className="say" s={`{車|くるま}の {下|した}に {竹|たけ}を しくよ。{竹|たけ}を ゆびで {下|した}の「ここ」へ！（${b} / 3）`} long />
    <div className="pad lay" role="button" tabIndex={0} aria-label="竹を 下へ はこぶ"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); down.current = e.clientY }}
      onPointerMove={e => { if (down.current !== null) setDy(Math.max(0, Math.min(70, e.clientY - down.current))) }}
      onPointerUp={e => { if (down.current !== null && e.clientY - down.current > 30) addB(); down.current = null; setDy(0) }}
      onPointerCancel={() => { down.current = null; setDy(0) }}
      onKeyDown={e => { if (e.key === 'Enter') addB() }}>
      <span className="stick" style={{ transform: `translateY(${dy}px)` }} />
      {dy === 0 && <span className="demo down" aria-hidden="true">👆</span>}
      <span className="goal"><R s={`ここ ▼ ${'🎋'.repeat(b)}`} /></span>
    </div>
    <Btn s={`ボタンで しく（${b} / 3）`} onClick={addB} />
  </>
  if (step === 1) {
    const move = e => { const r = e.currentTarget.getBoundingClientRect(); const n = world().ladleMove(e.clientX - r.left, e.clientY - r.top + e.currentTarget.dataset.top * 1); setNear(n); if (n === 'bucket') scoop(); else if (n === 'bamboo') pour() }
    return <>
      <StagePad world={world} label="{上|うえ}の {画面|がめん}で ひしゃくを ゆびで うごかす" marks={[{ id: 'bucket', s: '{桶|おけ}', on: !full }, { id: 'bamboo', s: '{竹|たけ}', on: full }]}
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); down.current = true; move(e) }}
        onPointerMove={e => { if (down.current) move(e) }}
        onPointerUp={() => { down.current = null; setNear(null); world().ladleMove(null) }} onPointerCancel={() => { down.current = null; setNear(null); world().ladleMove(null) }} />
      <R as="p" className="say" s={full ? '② そのまま ひしゃくを {竹|たけ}へ はこんで まこう ⬆' : '① {上|うえ}の {画面|がめん}の {桶|おけ}を さわって {水|みず}を くもう ⬆'} />
      <R as="p" className="count" s={`{竹|たけ}の {水|みず} ${Math.round(w * 100)}%`} />
      <Btn key={full ? 'p' : 's'} s={full ? 'ボタンで まく' : 'ボタンで くむ'} onClick={full ? pour : scoop} />
    </>
  }
  const pull = e => {
    if (down.current === null || !cue) return
    const d = down.current - e.clientX; down.current = e.clientX
    if (d <= 0) return
    progRef.current = Math.min(1, progRef.current + d / (e.currentTarget.clientWidth * .45))
    if (progRef.current >= 1) { down.current = null; turnNow() } else setProg(progRef.current)
  }
  return <>
    <StagePad world={world} label="{上|うえ}の {画面|がめん}を 左へ なぞって 鉾を まわす" marks={[]}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); down.current = e.clientX }} onPointerMove={pull}
      onPointerUp={() => { down.current = null }} onPointerCancel={() => { down.current = null }}>
      <span className={'call' + (cue ? ' go' : '')} aria-live="polite"><R s={cue ? 'エンヤラヤー！' : 'ヨーイ…'} /></span>
      {cue && <span className="swipe" aria-hidden="true"><i>👈</i><b><R s="{左|ひだり}へ なぞる" /></b></span>}
    </StagePad>
    <R as="p" className="say" s={cue ? '{上|うえ}の {画面|がめん}を ゆびで {左|ひだり}へ なぞって、{鉾|ほこ}を まわそう ⬆' : '{音頭取|おんどと}りの {合図|あいず}を まってね…'} />
    <div className="meter" aria-label={`まわった ${turns * 30}度`}><i style={{ width: Math.min(100, (turns + prog) / 3 * 100) + '%' }} /><R s={`${Math.round(Math.min(3, turns + prog) * 30)}{度|ど} / 90{度|ど}`} /></div>
    <Btn s="ボタンで まわす" onClick={turnNow} />
  </>
}

// 上の 3D画面に かさねる 指の 操作面
function StagePad({ world, label, marks, children, ...on }) {
  const el = useRef(null)
  useEffect(() => {
    let raf
    const step = () => {
      raf = requestAnimationFrame(step)
      const d = el.current, c = document.querySelector('canvas.stage'); if (!d || !c) return
      const top = 72
      Object.assign(d.style, { left: c.offsetLeft + 'px', top: c.offsetTop + top + 'px', width: c.clientWidth + 'px', height: c.clientHeight - top + 'px' })
      d.dataset.top = top
      const sp = world().spots()
      d.querySelectorAll('[data-mark]').forEach(m => { const [x, y] = sp[m.dataset.mark]; m.style.left = x + 'px'; m.style.top = y - top + 'px' })
    }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [])
  const app = document.querySelector('.app'); if (!app) return null
  return createPortal(<div ref={el} className="stagepad" role="application" aria-label={plain(label)} {...on}>
    {marks.map(m => <span key={m.id} data-mark={m.id} className={'mark' + (m.on ? ' on' : '')} aria-hidden="true"><b><R s={m.s} /></b></span>)}
    {children}
  </div>, app)
}

// 町の 人の 吹き出し：1人ずつ 出たり 消えたり する
const SHIMA = [['はいさい', 'こんにちは'], ['ちゃーがんじゅー？', '{元気|げんき}？'], ['みーどぅーさんやー', 'ひさしぶりだね'], ['にふぇーでーびる', 'ありがとう']]
function Chatter({ world }) {
  const el = useRef(null)
  useEffect(() => {
    let raf; const t0 = performance.now(); let turn = -1, who = 0
    const step = now => {
      raf = requestAnimationFrame(step)
      const b = el.current, canvas = document.querySelector('canvas.stage'); if (!b || !canvas) return
      const n = Math.floor((now - t0) / 2600), f = ((now - t0) % 2600) / 2600
      const heads = world().talkers(), W = canvas.clientWidth, H = canvas.clientHeight
      const seen = heads.map((h, i) => [h, i]).filter(([[x, y]]) => x > 30 && x < W - 30 && y > 120 && y < H - 10)
      if (n !== turn) { turn = n; b.querySelectorAll(':scope>span').forEach((e, i) => { e.hidden = i !== n % SHIMA.length }); if (seen.length) who = seen[(n * 3) % seen.length][1] }
      const [x, y] = heads[who], half = b.offsetWidth / 2
      const left = Math.max(half + 6, Math.min(W - half - 6, x))
      b.style.left = canvas.offsetLeft + left + 'px'; b.style.top = canvas.offsetTop + y + 'px'
      b.style.setProperty('--tail', Math.max(12, Math.min(b.offsetWidth - 12, half + x - left)) + 'px')
      b.classList.toggle('show', seen.length > 0 && f < .8)
    }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [])
  return <span className="bubble" ref={el}>{SHIMA.map(([w, m]) => <span key={w}>{w}<small>（<R s={m} />）</small></span>)}</span>
}

/* ── みらい鉾 ── */
function Mirai({ world, pick, setPick, act, setAct, done }) {
  const [step, setStep] = useState(0), [ai, setAi] = useState(0)
  useEffect(() => { world().set({ mirai: [...pick], tz: step === 0 ? 0 : 20 }) }, [pick, step])
  const toggle = id => { A.sfx('tap'); setPick(pick.includes(id) ? pick.filter(x => x !== id) : pick.length < 3 ? [...pick, id] : pick) }
  if (step === 0) return <>
    <R as="p" className="say" s="{沖縄|おきなわ}の みらいに のこしたい たからを 3つ えらぼう" long />
    <div className="choices">{MIRAI.map(m => <button type="button" key={m.id} aria-pressed={pick.includes(m.id)} className={'gb opt' + (pick.includes(m.id) ? ' sel' : '')} onClick={() => toggle(m.id)}><em>{m.icon}</em><R s={m.name} /></button>)}</div>
    {pick.length === 3 ? <Btn className="primary" s="みらい{鉾|ほこ}を すすめる" onClick={() => { setStep(1); setAct([]); world().party(5); A.sfx('clear') }} /> : <p className="count">{pick.length} / 3</p>}
  </>
  if (step === 1) return <>
    <R as="p" className="say big" s="{鉾|ほこ}が すすむと、{町|まち}が かわった！" />
    <R as="p" className="say" s="{那覇|なは}の {大|おお}つな{引|ひ}きでも、{旗頭|はたがしら}を もって {町|まち}を ねり{歩|ある}くよ。どれを えらんでも すてきな みらいだね。" long />
    <Btn className="primary" s="{今日|きょう}から できることを えらぶ" onClick={() => setStep(2)} />
  </>
  const opts = MIRAI.filter(m => pick.includes(m.id))
  return <>
    <R as="p" className="say" s="{今日|きょう}から できることを 1つ えらぼう。ほかの ことでも いいよ" long />
    {opts.map(m => <button type="button" key={m.id} className={'gb wide' + (act[0] === m.act ? ' sel' : '')} aria-pressed={act[0] === m.act} onClick={() => { A.sfx('good'); setAct([m.act]) }}><em>{m.icon}</em><R s={m.act} /></button>)}
    {act.length > 0 && <Btn className="primary" s="カードを {見|み}る" onClick={done} />}
  </>
}

/* ── 読みもの ── */
// スクロールできる間は「つづき」の合図を出す
function Scroller({ className, reset, children }) {
  const sc = useRef(null), [more, setMore] = useState(false)
  const upd = () => { const e = sc.current; if (e) setMore(e.scrollHeight - e.scrollTop - e.clientHeight > 3) }
  useEffect(() => { sc.current.scrollTop = 0 }, [reset])
  useEffect(() => { upd(); const t = setTimeout(upd, 350); window.addEventListener('resize', upd); return () => { clearTimeout(t); window.removeEventListener('resize', upd) } })
  return <>
    <div className={className} ref={sc} onScroll={upd} data-reading-scroll>{children}</div>
    {more && <button type="button" className="more" onClick={() => sc.current.scrollBy({ top: sc.current.clientHeight * .7, behavior: 'smooth' })}>▼ つづき</button>}
  </>
}
function Reading({ title, children, nav }) {
  return <div className="reading">
    <Scroller className="scroll" reset={title}><article><R as="h2" s={title} />{children}</article></Scroller>
    <nav>{nav}</nav>
  </div>
}

export default function App() {
  const canvas = useRef(null), worldRef = useRef(null)
  const world = () => worldRef.current
  const saved = useRef(load())
  const [screen, setScreen] = useState('title')
  const [scene, setScene] = useState(0)
  const [run, setRun] = useState(0)
  const [stamps, setStamps] = useState(saved.current.stamps || [])
  const [deco, setDeco] = useState(saved.current.deco || {})
  const [mirai, setMirai] = useState(saved.current.mirai || [])
  const [act, setAct] = useState([])
  const [muted, setMuted] = useState(!!saved.current.muted)
  const [zukan, setZukan] = useState(false)
  const [sp, setSp] = useState(0)

  useEffect(() => { worldRef.current = createWorld(canvas.current); window.__world = worldRef.current; return () => worldRef.current.dispose() }, [])
  useEffect(() => { A.setMuted(muted) }, [muted])
  useEffect(() => { save({ ...saved.current, stamps, deco, mirai, muted }) }, [stamps, deco, mirai, muted])
  useEffect(() => () => window.speechSynthesis?.cancel(), [screen])

  const decoW = { roofColor: DECO.roof.find(r => r.id === deco.roof)?.c, cloth: deco.cloth, top: deco.top }
  const full = { pillars: 4, ropes: 4, roof: 1 }

  const enter = i => {
    A.unlock(); window.speechSynthesis?.cancel()
    const id = SCENES[i].id
    A.setMode(id === 'mirai' ? 'oki' : id === 'pull' || id === 'turn' ? 'festival' : 'calm')
    const base = { party: 0, spot: null, view: null, say: false, bamboo: 0, water: 0, tyaw: 0, snap: true, deco: decoW, parts: full, mirai }
    const o = { sora: { mode: 'town', tz: 0 }, town: { mode: 'town', tz: 0 }, build: { mode: 'build', tz: 0, parts: { pillars: 0, ropes: 0, roof: 0 } }, deco: { mode: 'deco', tz: 0 }, pull: { mode: 'pull', tz: 0 }, turn: { mode: 'turn', tz: 30 }, mirai: { mode: 'mirai', tz: 0, mirai: [] } }[id]
    world().set({ ...base, ...o })
    if (id === 'mirai') { setMirai([]); setAct([]) }
    saved.current.at = i; save({ ...saved.current, stamps, deco, mirai, muted })
    setScene(i); setRun(r => r + 1); setScreen('play')
  }
  const stamp = id => setStamps(v => v.includes(id) ? v : [...v, id])
  const finish = () => {
    const id = SCENES[scene].id
    const key = { town: 'kyoto', build: 'kumu', deco: 'kazaru', pull: 'iki', turn: 'tsuji', mirai: 'mirai' }[id]
    if (key) stamp(key)
    if (scene < SCENES.length - 1) { A.sfx('clear'); enter(scene + 1) }
    else {
      A.sfx('clear'); setScreen('result'); world().set({ mode: 'mirai', tz: 20, mirai, deco: decoW, parts: full })
      if (new Set([...stamps, 'mirai']).size === STAMPS.length) world().party(12); else world().party(3)
    }
  }
  const home = () => { window.speechSynthesis?.cancel(); A.setMode('calm'); world().set({ mode: 'title', tz: 0, tyaw: 0, party: 0, spot: null, deco: decoW, parts: full, snap: true }); setScreen('title') }
  const go = id => { A.unlock(); A.sfx('tap'); setScreen(id); setSp(0) }

  const readText = () => speak([...document.querySelectorAll('.sheet .say, .reading article p, .full h2, .full .say')].map(e => { const c = e.cloneNode(true); c.querySelectorAll('ruby').forEach(r => r.replaceWith(r.querySelector('rt').textContent)); return c.textContent.replace(/\u200b/g, '').replace(/ /g, '') }).join('。'))

  const sid = SCENES[scene].id
  const HomeBtn = <button type="button" className="ico" aria-label="タイトル画面にもどる" onClick={home}>🏠</button>
  const listLink = <a className="gb link" href="../"><R s="ラボ いちらん" /></a>

  return <div className={'app ' + screen + ' ' + (screen === 'play' ? sid : '')}>
    <canvas ref={canvas} className="stage" aria-label="3Dの {山鉾|やまほこ}" />
    {screen !== 'title' && <header inert={zukan ? '' : undefined}>
      {HomeBtn}
      <span className="step">{screen === 'play' ? <R s={`${scene + 1}/7 ${SCENES[scene].name}`} /> : null}</span>
      <button type="button" className="ico" aria-label="よみあげ" onClick={readText}>🗣️</button>
      <button type="button" className="ico" aria-label={muted ? '音を 出す' : '音を 止める'} aria-pressed={muted} onClick={() => { A.unlock(); setMuted(!muted) }}>{muted ? '🔇' : '🔊'}</button>
    </header>}

    {screen === 'title' && <div className="title">
      <div className="head"><R as="p" className="eyebrow" s="アルパカすく〜るラボ" /><R as="h1" s="ひけ！みらいの やまほこ" /><R as="p" s="{京都|きょうと}の {祇園祭|ぎおんまつり}から、{沖縄|おきなわ}の みらいへ" /></div>
      <div className="menu">
        <Btn className="primary" s="はじめる" onClick={() => go('intro')} />
        <div className="row">
          {saved.current.at > 0 && <Btn s="つづきから" onClick={() => enter(saved.current.at)} />}
          <Btn s="{場面|ばめん}を えらぶ" onClick={() => go('select')} />
        </div>
        <div className="row"><Btn s="👪 おとなの{方|かた}へ" onClick={() => go('adult')} />{listLink}
          <button type="button" className="ico" aria-label={muted ? '音を 出す' : '音を 止める'} aria-pressed={muted} onClick={() => { A.unlock(); setMuted(!muted) }}>{muted ? '🔇' : '🔊'}</button></div>
      </div>
    </div>}

    {screen === 'intro' && <Reading title="このゲームの お{話|はなし}" nav={<><Btn s="◀ もどる" onClick={home} /><Btn className="primary" s="はじめる ▶" onClick={() => enter(0)} /></>}>
      <R as="p" className="ask" s="{京都|きょうと}の {大|おお}きな {山鉾|やまほこ}、ひとりで {動|うご}かせるかな？" long />
      <ol><li><R s="{京都|きょうと}へ {行|い}って {町|まち}を しらべる" /></li><li><R s="{山鉾|やまほこ}を くんで、かざって、みんなで ひく" /></li><li><R s="{沖縄|おきなわ}の みらいの {鉾|ほこ}を つくる" /></li></ol>
      <R as="p" s="まちがえても だいじょうぶ。{何回|なんかい}でも できるよ。" long />
    </Reading>}

    {screen === 'adult' && <Reading title="👪 おとなの{方|かた}へ" nav={<Btn className="primary span" s="◀ もどる" onClick={home} />}>
      <R as="p" s="{京都|きょうと}の {祇園祭|ぎおんまつり}の {山鉾|やまほこ}を {題材|だいざい}に、{力|ちから}を {合|あ}わせることと、{町|まち}の {文化|ぶんか}を うけつぐことを {体験|たいけん}する ゲームです。" long />
      <R as="p" s="{後半|こうはん}では、{京都|きょうと}と {沖縄|おきなわ}の にている ところ・ちがう ところを もとに、{沖縄|おきなわ}の {未来|みらい}に のこしたい ものを えらびます。{正解|せいかい}は ありません。" long />
      <R as="p" s="あそんだ あとに「どれを のこしたい？ どうして？」と {聞|き}いて みてください。" long />
      <R as="p" s="ゲームの {中|なか}の {形|かたち}・{音|おと}・{動|うご}かし{方|かた}は、わかりやすく かんたんに した ものです。{本物|ほんもの}の {祭|まつ}りとは ちがいます。{記録|きろく}は この スマホなどの {中|なか}だけに のこります。" long />
    </Reading>}

    {screen === 'select' && <Reading title="{場面|ばめん}を えらぶ" nav={<Btn className="primary span" s="◀ もどる" onClick={home} />}>
      <div className="list">{SCENES.map((s, i) => <Btn key={s.id} s={`${i + 1}　${s.name}`} onClick={() => enter(i)} />)}</div>
    </Reading>}

    {screen === 'play' && (sid === 'sora' ? <Sora key={run} done={finish} /> :
      <section className={'sheet ' + sid} key={run} inert={zukan ? '' : undefined}>
        {sid === 'town' && <><Town world={world} done={finish} /></>}
        {sid === 'build' && <Build world={world} done={finish} />}
        {sid === 'deco' && <Deco world={world} pick={deco} setPick={setDeco} done={finish} />}
        {sid === 'pull' && <Pull world={world} done={finish} />}
        {sid === 'turn' && <Turn world={world} done={finish} />}
        {sid === 'mirai' && <Mirai world={world} pick={mirai} setPick={setMirai} act={act} setAct={setAct} done={finish} />}
      </section>)}
    {screen === 'play' && sid === 'town' && <button type="button" className="zbtn" inert={zukan ? '' : undefined} onClick={() => setZukan(true)}><R s="📘 ずかん" /></button>}

    {screen === 'result' && <Reading title="わたしの みらい{鉾|ほこ}" nav={<><Btn s="◀ もどる" onClick={() => enter(6)} /><Btn className="primary" s="{本当|ほんとう}の お{話|はなし} ▶" onClick={() => go('story')} /></>}>
      <div className="mycard">
        {MIRAI.filter(m => mirai.includes(m.id)).map(m => <p key={m.id}><em>{m.icon}</em> <R s={m.name} /></p>)}
        {act[0] && <R as="p" s={'{今日|きょう}から：' + act[0]} long />}
      </div>
      <R as="h3" s={`スタンプ ${stamps.length} / ${STAMPS.length}`} />
      <ul className="stamps">{STAMPS.map(s => <li key={s.id} className={stamps.includes(s.id) ? 'on' : ''}><b>{stamps.includes(s.id) ? '🏮' : '・'}</b><R s={s.name} /></li>)}</ul>
      {stamps.length === STAMPS.length && <R as="p" className="ask" s="ぜんぶ そろった！ {花火|はなび}の かわりに {紙|かみ}ふぶきで おいわい！" long />}
    </Reading>}

    {screen === 'story' && <Reading key={sp} title={STORY[sp].h} nav={<><Btn s="◀ もどる" onClick={() => sp ? setSp(sp - 1) : setScreen('result')} /><Btn className="primary" s={sp < STORY.length - 1 ? 'つぎへ ▶' : '{出|で}どころ ▶'} onClick={() => sp < STORY.length - 1 ? setSp(sp + 1) : setScreen('sources')} /></>}>
      <R as="p" s={STORY[sp].t} long />
      <p className="page">{sp + 1} / {STORY.length}</p>
    </Reading>}

    {screen === 'sources' && <Reading title="{出典|しゅってん}と {参考|さんこう} {資料|しりょう}" nav={<div className="grid4"><Btn s="◀ もどる" onClick={() => { setScreen('story'); setSp(STORY.length - 1) }} /><button type="button" className="gb" aria-label="タイトル画面にもどる" onClick={home}>🏠 ホーム</button><Btn className="primary" s="もう{一度|いちど}" onClick={() => enter(0)} />{listLink}</div>}>
      <ul className="src">{SOURCES.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
      <R as="p" className="small" s="{音|おと}・{絵|え}・3Dの {形|かたち}は、この ゲームの ために {作|つく}った ものです。{写真|しゃしん}は べつです。" long />
    </Reading>}

    {screen === 'play' && sid === 'mirai' && mirai.includes('kotoba') && <Chatter world={world} />}
    {zukan && <div className="modal" role="dialog" aria-modal="true" aria-label="京都ずかん">
      <div>
        <R as="h2" s="{京都|きょうと}ずかん" />
        <Scroller className="scroll">
          {SPOTS.map(s => <div key={s.id}><R as="h3" s={s.name} /><R as="p" s={s.text} long /></div>)}
          <R as="p" s="{京都|きょうと}の {町|まち}は、{昔|むかし}の {都|みやこ}「{平安京|へいあんきょう}」から つづいて いるよ。794{年|ねん}に できました。" long />
        </Scroller>
        <Btn className="primary" s="とじる" onClick={() => setZukan(false)} />
      </div>
    </div>}
  </div>
}
