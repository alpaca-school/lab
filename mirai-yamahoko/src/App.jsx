import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createWorld } from './world.js'
import * as A from './audio.js'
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
function Sora({ done }) {
  // p: 0→1 ひこうきで 大阪の空港へ、1→2 電車で 京都へ（京都には空港がない）
  const [p, setP] = useState(0)
  const box = useRef(null), drag = useRef(false)
  const A0 = [18, 76], O = [64, 34], B = [80, 17]
  const train = p >= 1, arrived = p >= 2
  const [from, to] = train ? [O, B] : [A0, O], t = train ? p - 1 : p
  const pos = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]
  const go = v => {
    const end = train ? 2 : 1, n = Math.min(end, Math.max(p, v))
    if (n >= end - .03 && p < end) { drag.current = false; A.sfx('clear'); setP(end) } else setP(n)
  }
  const move = e => {
    if (!drag.current) return
    const r = box.current.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100
    const v = ((x - from[0]) * (to[0] - from[0]) + (y - from[1]) * (to[1] - from[1])) / ((to[0] - from[0]) ** 2 + (to[1] - from[1]) ** 2)
    go((train ? 1 : 0) + v)
  }
  return <div className="full sora">
    <R as="h2" s="ひこうきと {電車|でんしゃ}で {京都|きょうと}へ！" />
    <div className="map" ref={box} onPointerMove={move} onPointerUp={() => { drag.current = false }} onPointerCancel={() => { drag.current = false }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M38 40 Q50 30 58 24 Q68 10 86 8 Q96 14 88 24 Q92 36 80 34 Q66 40 56 40 Q46 48 38 40Z" fill="#8ac47a" />
        <path d="M12 82 Q10 76 17 72 Q19 66 25 68 Q21 74 22 77 Q18 84 12 82Z" fill="#8ac47a" />
        <path d={`M${A0} L${O}`} stroke="#fff" strokeWidth=".8" strokeDasharray="2 2" fill="none" />
        <path d={`M${O} L${B}`} stroke="#3a2a00" strokeWidth=".8" strokeDasharray="1.5 1" fill="none" />
      </svg>
      <span className="note"><R s="かんたんな {絵|え}の {地図|ちず}" /></span>
      <span className="pin" style={{ left: A0[0] + '%', top: A0[1] + 7 + '%' }}><R s="{那覇|なは}（{沖縄|おきなわ}）" /></span>
      <span className="pin" style={{ left: O[0] + '%', top: O[1] + 9 + '%' }}><R s="{大阪|おおさか}の {空港|くうこう}" /></span>
      <span className="pin" style={{ left: B[0] + '%', top: B[1] - 15 + '%' }}><R s="{京都|きょうと}" /></span>
      <button type="button" className="plane" aria-label={train ? '電車を ゆびで うごかす' : 'ひこうきを ゆびで うごかす'} style={{ left: pos[0] + '%', top: pos[1] + '%' }}
        onPointerDown={e => { drag.current = true; box.current.setPointerCapture(e.pointerId) }}>{train ? '🚃' : '✈️'}</button>
    </div>
    <R as="p" className="say" s={arrived ? 'とうちゃく！ {京都|きょうと}は {沖縄|おきなわ}より {北東|ほくとう}に あるよ' : train ? '{京都|きょうと}には {空港|くうこう}が ないよ。ここからは {電車|でんしゃ}！' : 'ひこうきを ゆびで {大阪|おおさか}まで はこぼう'} />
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
  const [ci, setCi] = useState(0), [ans, setAns] = useState(null)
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
  const look = w => {
    const got = word[w.id] || {}
    const to = !got.kyo ? 'kyo' : !got.oki ? 'oki' : side && side.id === w.id && side.to === 'kyo' ? 'oki' : 'kyo'
    A.sfx('good'); speak(w[to]); setSide({ id: w.id, to }); setWord(v => ({ ...v, [w.id]: { ...v[w.id], [to]: true } })); world().set({ view: `${to}-${w.id}`, say: true })
  }
  const allWords = WORDS.every(w => word[w.id]?.kyo && word[w.id]?.oki)
  if (step === 1) return <>
    <R as="p" className="say" s="タップして {京都|きょうと}と {沖縄|おきなわ}の ことばを {聞|き}こう" />
    {WORDS.map(w => { const got = word[w.id] || {}; return <button type="button" key={w.id} className={'card word' + (got.oki ? ' on' : '')} onClick={() => look(w)}>
      <b><R s={w.mean} /></b>
      {got.kyo ? <span><R s={`{京都|きょうと}「${w.kyo}」`} /><br /><R s={got.oki ? `{沖縄|おきなわ}「${w.oki}」` : 'もう いちど タップ ▶ {沖縄|おきなわ}'} /></span> : <span>？</span>}
    </button> })}
    <R as="p" className="small" s="ちいきや {人|ひと}で いい{方|かた}は ちがうよ" />
    {allWords && <Btn className="primary" s="にてる？ちがう？" onClick={() => { setStep(2); world().set({ view: 'c0q', say: false }) }} />}
  </>
  const c = CARDS[ci]
  const SHOW = [['{京都|きょうと}{御所|ごしょ}（{昔|むかし}の てんのうの すまい）', '{首里|しゅり}{城|じょう}'], ['{山|やま}に かこまれた {京都|きょうと}の {町|まち}', '{海|うみ}に かこまれた {沖縄|おきなわ}の {島|しま}'], ['{夜|よる}の {山鉾|やまほこ}（{祇園祭|ぎおんまつり}）', '{那覇|なは}の {大|おお}つな{引|ひ}きと {旗頭|はたがしら}']]
  const answer = v => { setAns(v); A.sfx(v === c.a ? 'good' : 'miss'); world().set({ view: `c${ci}a` }) }
  return <>
    <R as="p" className="count" s={`にてる？ちがう？ ${ci + 1} / ${CARDS.length}`} />
    <R as="p" className="small" s={`うえの {絵|え}：${SHOW[ci][ans === null ? 0 : 1]}`} />
    <R as="p" className="say big" s={c.q} long />
    {ans === null ? <div className="row">
      <Btn s="⭕ そうだね" onClick={() => answer(true)} />
      <Btn s="❌ ちがうね" onClick={() => answer(false)} />
    </div> : <>
      <R as="p" className="say" s={(ans === c.a ? 'そのとおり！ ' : 'なるほど メモしよう。') + c.why} long />
      <Btn className="primary" s={ci < CARDS.length - 1 ? 'つぎへ' : '{山鉾|やまほこ}を くみに {行|い}く'} onClick={() => { if (ci < CARDS.length - 1) { setCi(ci + 1); setAns(null); world().set({ view: `c${ci + 1}q` }) } else done() }} />
    </>}
  </>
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
  const [b, setB] = useState(0), [w, setW] = useState(0), [turns, setTurns] = useState(0), [hold, setHold] = useState(0)
  const last = useRef(null), down = useRef(null), timer = useRef(null)
  const [dy, setDy] = useState(0), [drop, setDrop] = useState(null)
  useEffect(() => { world().set({ bamboo: b, water: w, tyaw: -turns * Math.PI / 6 }) }, [b, w, turns])
  useEffect(() => () => clearInterval(timer.current), [])
  const addB = () => { if (b >= 3) return; A.sfx('wood'); setB(b + 1); if (b + 1 >= 3) setStep(1) }
  const addW = v => { A.sfx('water'); setW(o => { const n = Math.min(1, o + v); if (n >= 1) setStep(s => s === 1 ? 2 : s); return n }) }
  const turnNow = () => { setTurns(t => { if (t >= 3) return t; const n = t + 1; A.sfx('pull'); world().jolt(); if (n === 3) { world().party(4); A.sfx('clear') } return n }); setHold(0) }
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
  if (step === 1) return <>
    <R as="p" className="say" s="{竹|たけ}に {水|みず}を まくと すべるよ。ゆびを {右|みぎ}と {左|ひだり}へ なんども {動|うご}かそう" long />
    <div className="pad wet" role="button" tabIndex={0} aria-label="ゆびを 左右に こすって 水を まく"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); last.current = [e.clientX, e.clientY] }}
      onPointerMove={e => { if (!last.current) return; const r = e.currentTarget.getBoundingClientRect(); setDrop([e.clientX - r.left, e.clientY - r.top]); const d = Math.hypot(e.clientX - last.current[0], e.clientY - last.current[1]); if (d > 45) { last.current = [e.clientX, e.clientY]; addW(.1) } }}
      onPointerUp={() => { last.current = null; setDrop(null) }} onPointerCancel={() => { last.current = null; setDrop(null) }}
      onKeyDown={e => { if (e.key === 'Enter') addW(.34) }}>
      <span className="bars" style={{ '--p': w }} />
      {drop ? <span className="splash" style={{ left: drop[0], top: drop[1] }} aria-hidden="true">💦</span> : <span className="demo side" aria-hidden="true">👆</span>}
      <b><R s={`⬅ こする ➡　{水|みず} ${Math.round(w * 100)}%`} /></b>
    </div>
    <Btn s="ボタンで まく" onClick={() => addW(.34)} />
  </>
  const start = e => {
    e.currentTarget.setPointerCapture(e.pointerId); down.current = e.clientX; clearInterval(timer.current)
    const s = performance.now(); timer.current = setInterval(() => { const h = Math.min(1, (performance.now() - s) / 700); setHold(h); if (h >= 1) clearInterval(timer.current) }, 50)
  }
  const end = e => {
    clearInterval(timer.current)
    if (down.current !== null && hold >= 1 && Math.abs(e.clientX - down.current) > 40) turnNow(); else setHold(0)
    down.current = null
  }
  return <>
    <R as="p" className="say" s={`2つの うごきで {鉾|ほこ}を まわそう（${turns} / 3）`} />
    <div className="turn-steps"><span className={hold < 1 ? 'on' : 'done'}><R s="① おしたまま まつ" /></span><span className={hold >= 1 ? 'on' : ''}><R s="② {右|みぎ}へ すべらせる" /></span></div>
    <div className={'pad turn' + (hold >= 1 ? ' now' : '')} role="button" tabIndex={0} aria-label="長おしして 右へ すべらせる" style={{ '--p': hold }} onPointerDown={start} onPointerUp={end} onPointerCancel={() => { clearInterval(timer.current); setHold(0) }} onKeyDown={e => { if (e.key === 'Enter') turnNow() }}>
      {hold >= 1 ? <><span className="slide" aria-hidden="true">👉</span><b><R s="いまだ！ {右|みぎ}へ ➡➡" /></b></>
        : <><em aria-hidden="true">✊</em><b><R s={hold > 0 ? `{力|ちから}を ためて いるよ… ${Math.round(hold * 100)}%` : 'ここを おしたまま まって'} /></b></>}
    </div>
    <Btn s="ボタンで まわす" onClick={turnNow} />
  </>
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
      <R as="p" className="small" s="{音|おと}・{絵|え}・3Dの {形|かたち}は、この ゲームの ために {作|つく}った ものです。" long />
    </Reading>}

    {screen === 'play' && sid === 'mirai' && mirai.includes('kotoba') && <div className="kotoba-chips" aria-label="しまくとぅば">
      {['はいさい', 'にふぇーでーびる', 'めんそーれ', 'ちゅら'].map(w => <span key={w}>{w}</span>)}
    </div>}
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
