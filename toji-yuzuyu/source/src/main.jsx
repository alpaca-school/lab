import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { R } from './Ruby.jsx'
import { createScene, SEASONS, YELLOW } from './scene.js'
import { unlock, setMuted, sfx } from './sound.js'
import * as D from './data.js'
import './style.css'

const KEY = 'toji-yuzuyu'
const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return Array.isArray(v) ? { cards: v, badges: [] } : { cards: v.cards || [], badges: v.badges || [], muted: !!v.muted } } catch (e) { return { cards: [], badges: [] } } }

function Btn({ t, className = '', ...p }) { return <button type="button" className={'btn ' + className} {...p}><R t={t} /></button> }
const P = ({ t }) => <p><R t={t} /></p>
const Home = ({ onClick }) => <button type="button" className="icon home" aria-label="タイトル画面にもどる" onClick={onClick}>
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z" /></svg></button>

function Reading({ title, children, nav }) {
  const body = useRef(null), [more, setMore] = useState(false)
  const check = () => { const e = body.current; if (e) setMore(e.scrollHeight - e.scrollTop - e.clientHeight > 4) }
  useEffect(() => { body.current.scrollTop = 0; check(); const ro = new ResizeObserver(check); ro.observe(body.current); return () => ro.disconnect() }, [title])
  return <section className="reading">
    <h2><R t={title} /></h2>
    <div className="body" ref={body} onScroll={check}>{children}</div>
    <button type="button" className={'more' + (more ? ' show' : '')} tabIndex={more ? 0 : -1} aria-hidden={!more} onClick={() => body.current.scrollBy({ top: body.current.clientHeight * .7, behavior: 'smooth' })}>▼ つづきが あるよ</button>
    <div className={'nav n' + nav.length}>{nav}</div>
  </section>
}
// まひる（南中）の かげ くらべ。お日さまを 自分で 動かす。高さは 3Dの 道と 同じ 数（ちがいが 分かる めやす）
const NOON = { spring: SEASONS.spring.alt, summer: SEASONS.summer.alt, autumn: SEASONS.spring.alt, winter: SEASONS.winter.alt }
const LOW = 30, HIGH = 85
const noonWord = alt => alt >= 71 ? '☀️ {夏|なつ}：かげは みじかい' : alt >= 49 ? '🌸 {春|はる}・{秋|あき}：かげは {中|なか}くらい' : '⛄ {冬|ふゆ}：かげは {長|なが}い'
const lenOf = alt => 70 / Math.tan(alt * Math.PI / 180)
function Noon({ onBack }) {
  const [alt, setAlt] = useState(NOON.spring), svg = useRef(null)
  const move = e => {
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse())
    const a = Math.atan2(Math.max(0, 80 - y), Math.max(0, 100 - x)) * 180 / Math.PI
    setAlt(Math.round(Math.max(LOW, Math.min(HIGH, a))))
  }
  const len = lenOf(alt), rad = alt * Math.PI / 180, sx = 100 - 68 * Math.cos(rad), sy = 80 - 68 * Math.sin(rad)
  const word = noonWord(alt)
  return <Reading title="📏 まひるの かげ" nav={[<Btn key="b" t="◀ じっけんに もどる" className="primary" onClick={onBack} />]}>
    <p className="noonlead"><R t="お{日|ひ}さまを ゆびで うごかしてね。" /></p>
    <svg ref={svg} className="noonfig" viewBox="0 0 300 196" role="img" aria-label="ぼうと お日さまと かげの 図"
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e) }} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) }}>
      <path className="arc" d={`M${100 - 68 * Math.cos(LOW * Math.PI / 180)} ${80 - 68 * Math.sin(LOW * Math.PI / 180)}A68 68 0 0 1 ${100 - 68 * Math.cos(HIGH * Math.PI / 180)} ${80 - 68 * Math.sin(HIGH * Math.PI / 180)}`} />
      <path className="ground" d="M8 150H292" />
      <path className="ray" d={`M${sx} ${sy}L${100 + len} 150`} />
      <path className="shadow" d={`M100 150h${len}`} />
      <path className="stick" d="M100 150V80" />
      <circle className="sun" cx={sx} cy={sy} r="13" />
      {[['summer', '☀️'], ['spring', '🌸🍁'], ['winter', '⛄']].map(([k, e], i) => <g key={k} className={'mem ' + k}><text x="96" y={166 + i * 13} textAnchor="end">{e}</text><path d={`M100 ${162 + i * 13}h${lenOf(NOON[k])}`} /></g>)}
    </svg>
    <p className="noonword" aria-live="polite"><R t={word} /></p>
    <input className="noonrange" type="range" min={LOW} max={HIGH} value={alt} aria-label="お日さまの 高さ" onChange={e => setAlt(+e.target.value)} />
    <div className="row four">{D.TRY.map(([k, e, n]) => <button type="button" key={k} className={'btn season ' + k + (alt === NOON[k] ? ' on' : '')} aria-pressed={alt === NOON[k]} onClick={() => { sfx.tap(); setAlt(NOON[k]) }}><i aria-hidden="true">{e}</i><R t={n} /></button>)}</div>
  </Reading>
}
function Talk({ who, t }) {
  return <div className="talk" role="status">{who && <span className={'who ' + who}><i aria-hidden="true">{D.WHO[who][0]}</i>{D.WHO[who][1]}</span>}<p key={t}><R t={t} /></p></div>
}
const SunArt = () => <svg className="art" viewBox="0 0 300 104" role="img" aria-label="夏の お日さまは高い道、冬至の お日さまは低い道を通る絵">
  <rect width="300" height="104" rx="14" fill="#dff1fa" /><path d="M0 86h300v4a14 14 0 0 1-14 14H14A14 14 0 0 1 0 90z" fill="#b9d684" />
  <path d="M42 86C70-14 230-14 258 86" fill="none" stroke="#ff8a3d" strokeWidth="4" /><path d="M88 86C105 32 195 32 212 86" fill="none" stroke="#4a7fd6" strokeWidth="4" />
  <circle cx="150" cy="12" r="9" fill="#ffd23f" stroke="#ff8a3d" strokeWidth="2" /><circle cx="150" cy="46" r="9" fill="#ffd23f" stroke="#4a7fd6" strokeWidth="2" /><path d="M150 92V66" stroke="#7a5234" strokeWidth="4" /><circle cx="150" cy="64" r="4" fill="#e3242b" />
  <text x="238" y="28" fontSize="14" fontWeight="700" fill="#b9520f">なつ</text><text x="192" y="60" fontSize="14" fontWeight="700" fill="#2b5cab">とうじ</text></svg>
const BathArt = () => <svg className="art" viewBox="0 0 300 104" role="img" aria-label="ゆずを うかべた おふろの絵">
  <rect width="300" height="104" rx="14" fill="#fdf0d2" /><g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M118 32c-8-8 8-12 0-22M150 28c-8-8 8-12 0-22M182 32c-8-8 8-12 0-22" /></g>
  <path d="M70 50h160l-14 44H84z" fill="#c58d55" /><ellipse cx="150" cy="50" rx="80" ry="13" fill="#9fdde4" stroke="#b0773f" strokeWidth="4" />{[96, 124, 152, 180, 206].map((x, i) => <g key={x}><circle cx={x} cy={48 + (i % 2) * 5} r="9" fill="#ffc21a" stroke="#e0a400" /><path d={`M${x} ${40 + (i % 2) * 5}l6-4`} stroke="#4f9a45" strokeWidth="3" /></g>)}</svg>

function App() {
  const [screen, setScreen] = useState('title'), [back, setBack] = useState('title')
  const [save, setSave] = useState(load), [toasts, setToasts] = useState([]), [wipe, setWipe] = useState(0)
  const [busy, setBusy] = useState(false), [bubble, setBubble] = useState('')
  const [line, setLine] = useState(0)
  const [year, setYear] = useState(0), [count, setCount] = useState(0), [care, setCare] = useState('')
  const [picked, setPicked] = useState([]), [green, setGreen] = useState(false)
  const [inBath, setInBath] = useState(false), [stir, setStir] = useState(0)
  const [food, setFood] = useState([]), [meal, setMeal] = useState('mix'), [offered, setOffered] = useState(false)   // mix→cook→done→eaten
  const [seen, setSeen] = useState([]), [now, setNow] = useState(null), [miss, setMiss] = useState(0), [right, setRight] = useState(false), [days, setDays] = useState(0)
  const [tried, setTried] = useState([]), [tryNow, setTryNow] = useState(null), [tryFrom, setTryFrom] = useState('title')
  const [page, setPage] = useState(1), [help, setHelp] = useState(false), [fail, setFail] = useState(false), [noon, setNoon] = useState(false), [noonAlt, setNoonAlt] = useState(NOON.spring), [noonMoved, setNoonMoved] = useState(false)
  const muted = !!save.muted, muteRef = useRef(muted)
  const host = useRef(null), world = useRef(null), panel = useRef(null), bub = useRef(null), app = useRef(null), helpBtn = useRef(null), live = useRef({}), epoch = useRef(0)

  // 3Dが 使えない スマホでも ボタンだけで さいごまで すすめる
  const w = (fn, ...a) => world.current ? world.current[fn](...a) : Promise.resolve()
  const act = async (fn, ...a) => { const e = epoch.current; setBusy(true); await w(fn, ...a); if (e === epoch.current) { setBusy(false); return true } return false }
  const say = (t, ms = 2200) => { setBubble(t); clearTimeout(live.current.bt); live.current.bt = setTimeout(() => setBubble(''), ms) }

  useEffect(() => {
    setMuted(muteRef.current)
    const s = world.current = createScene(host.current, () => setFail(true)); if (!s) return
    Object.assign(s.fx, { thud: sfx.thud, plop: sfx.plop, splash: sfx.splash, open: sfx.open, bell: sfx.bell, munch: sfx.munch, grow: sfx.win, year: setCount,
      bubble: (x, y, W) => { const b = bub.current; if (b) { const h = b.offsetWidth / 2 + 6; b.style.transform = `translate(${Math.max(h, Math.min(W - h, x))}px,${Math.max(104, y)}px) translate(-50%,-100%)` } } })
    // 3Dを さわる：実を とる・おけを ぐるぐる
    let turn = null, sunny = false
    const down = e => { const L = live.current; if (L.help) return
      if (L.screen === 'try' && L.noon) { sunny = true; setNoonMoved(true); setNoonAlt(s.dragSun(e, LOW, HIGH)) }
      if (L.screen === 'pick') { const i = s.fruitAt(e); if (i >= 0) L.touch(i) }
      if (L.screen === 'bath' && L.canStir()) turn = { a: s.angle(e), sum: 0 } }
    const moveTo = e => { if (sunny) { if (live.current.noon) setNoonAlt(s.dragSun(e, LOW, HIGH)); return } if (!turn) return; const a = s.angle(e); let d = a - turn.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; turn.a = a; turn.sum += d; s.nudge(d)
      if (Math.abs(turn.sum) > 5.2 && live.current.canStir()) { turn = null; live.current.mix() } }
    const up = () => { turn = null; sunny = false }
    s.canvas.addEventListener('pointerdown', down); window.addEventListener('pointermove', moveTo); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    if (new URLSearchParams(location.search).has('qa')) window.__world = s
    return () => { window.removeEventListener('pointermove', moveTo); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); s.dispose(); world.current = null }
  }, [])
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(save)) } catch (e) {} }, [save])

  const mode = { open: 'open', grow: 'grow', pick: 'pick', bath: 'bath', play: 'sun', try: 'sun', pot: 'pot' }[screen] || (screen === 'story' ? 'pot' : 'title')
  useLayoutEffect(() => { w('enter', mode); app.current.scrollTop = 0 }, [mode])
  // 文の 板の 高さに 合わせて、絵を 見える ところの 真ん中へ
  useLayoutEffect(() => {
    const p = panel.current, send = () => w('inset', p ? p.offsetHeight + 16 : Math.round(app.current.clientHeight * .35))
    send(); const ro = new ResizeObserver(send); ro.observe(p || app.current); return () => ro.disconnect()
  }, [screen])
  const warm = (picked.length >= 5) + (stir >= 3) + (right && days >= 3) + (meal === 'eaten')
  useEffect(() => { w('warm', warm) }, [warm])

  const toast = (icon, t) => { const id = Math.random(); setToasts(q => [...q, { id, icon, t }]); setTimeout(() => setToasts(q => q.filter(x => x.id !== id)), 2800) }
  const collect = id => { if (save.cards.includes(id) || live.current['c' + id]) return; live.current['c' + id] = 1; const c = D.CARDS.find(x => x[0] === id); toast('🃏', 'ずかん「' + c[2] + '」'); setSave(s => ({ ...s, cards: [...new Set([...s.cards, id])] })) }
  const badge = id => { const b = D.BADGES.find(x => x[0] === id); toast(b[1], 'バッジ「' + b[2] + '」'); setSave(s => ({ ...s, badges: [...new Set([...s.badges, id])] })) }

  const reset = () => {
    epoch.current++; w('reset'); clearTimeout(live.current.bt); setBubble(''); setBusy(false); setLine(0); setYear(0); setCount(0); setCare(''); setPicked([]); setGreen(false); setInBath(false); setStir(0)
    setFood([]); setMeal('mix'); setOffered(false); setSeen([]); setNow(null); setMiss(0); setRight(false); setDays(0); setPage(1); setToasts([]); setTried([]); setTryNow(null); setNoon(false)
  }
  const home = () => { reset(); setHelp(false); setWipe(0); setScreen('title') }
  const start = () => { unlock(); reset(); setScreen('open'); say(D.OPENING[0][2], 5000) }
  const openCards = from => { sfx.tap(); setBack(from); setScreen('cards') }
  const goto = s => { sfx.tap(); setBubble(''); setScreen(s) }

  // お日さま じっけん：はじめと おわりの 両方から 開けて、何回でも ためせる
  const clearTry = () => { epoch.current++; setNoon(false); setBusy(false); setBubble(''); setTried([]); setTryNow(null); w('sunClear') }
  const openTry = from => { unlock(); sfx.tap(); clearTry(); setTryFrom(from); setScreen('try') }
  const closeTry = () => { sfx.tap(); clearTry(); setHelp(false); setScreen(tryFrom) }
  const tryLook = async k => { sfx.turn(); setTryNow(k); if (await act('look', k)) { sfx.get(); setTried(s => s.includes(k) ? s : [...s, k]) } }
  // はじめの お話
  const next = async () => {
    if (busy) return; sfx.tap()
    if (line === 3) return toGrow()
    const n = line + 1; setLine(n); if (n === 2) { if (!await act('run')) return } say(D.OPENING[n][2], 3000)
  }
  const toGrow = () => { epoch.current++; setBusy(false); goto('grow'); say(D.YEARS[0][2]) }
  // ① 育てる
  const tend = async k => {
    if (busy || year > 2) return
    setCare(k); setBubble(''); setCount(year * 3); ({ water: sfx.water, food: sfx.soil, guard: sfx.wind })[k]()
    if (!await act('care', k, year)) return
    const y = year + 1; setYear(y); setCount(y * 3); say(D.YEARS[y][2], 2600); if (y === 3) { collect('kotowaza'); badge('grow') }
  }
  // ② とる（ref で 数えて、つづけて おしても 数が ずれない）
  live.current.touch = i => {
    const got = live.current.got ||= []; if (got.length >= 5 || got.includes(i)) return
    if (i > 4) { sfx.soft(); setGreen(true); w('green', i); return }
    got.push(i); setGreen(false); setPicked([...got]); sfx.get(); w('pick', i, got.length - 1); if (got.length === 5) { say('いい かおりっしょ！'); sfx.win() }
  }
  const pickNext = () => live.current.touch(YELLOW.find(i => !live.current.got.includes(i)))
  // ③ ゆず湯
  const float = async () => { if (await act('float')) { setInBath(true); collect('yu') } }
  live.current.canStir = () => inBath && !busy && stir < 3
  live.current.mix = async () => { if (!live.current.canStir()) return; const n = stir + 1; sfx.stir(); if (!await act('stir')) return; setStir(n); sfx.get(); if (n === 3) { say('ふぅ〜 ぽかぽか', 4000); sfx.win() } }
  // ④ お日さま
  const look = async k => { sfx.turn(); setNow(k); if (await act('look', k)) { sfx.get(); setSeen(s => s.includes(k) ? s : [...s, k]) } }
  const answer = async k => {
    if (k === 'winter') { setRight(true); collect('toji'); sfx.win(); w('right') }
    else { setMiss(m => m + 1); sfx.soft(); say('ズコーッ！', 1500); act('miss') }
  }
  const forward = async () => { const n = days + 1; sfx.turn(); setDays(n); if (!await act('forward', n)) return; sfx.get(); if (n === 3) { collect('yang'); badge('sun'); sfx.win() } }
  // ⑤ ジューシー
  const drop = i => { if (food.includes(i)) return; setFood(f => [...f, i]); w('drop', i); if (i === 5) collect('tanmu') }
  const cook = async () => { setMeal('cook'); sfx.boil(); if (!await act('cook')) return; setMeal('done'); collect('jushi'); sfx.win(); say('うまそうっしょ！') }
  const offer = async () => { if (await act('offer')) setOffered(true) }
  const eat = async () => { if (!await act('eat')) return; setMeal('eaten'); badge('warm'); sfx.win(); say('ぽかぽか〜！', 3500) }
  Object.assign(live.current, { screen, help, noon })
  const openNoon = () => { sfx.tap(); clearTry(); setNoonAlt(NOON.spring); setNoonMoved(false); w('noon', true); setNoon(true) }
  const closeNoon = () => { sfx.tap(); clearTry() }
  const noonTo = k => { sfx.tap(); setNoonMoved(true); setNoonAlt(NOON[k]); w('setSun', NOON[k]) }
  useEffect(() => { if (screen === 'pick') live.current.got = [] }, [screen])
  useEffect(() => { if (!help) return; const k = e => { if (e.key === 'Escape') setHelp(false) }; window.addEventListener('keydown', k); app.current.querySelector('.modal button')?.focus(); return () => { window.removeEventListener('keydown', k); helpBtn.current?.focus() } }, [help])

  const asking = seen.length === 3 && !right
  const sunTalk = right
    ? days === 0 ? ['shizu', 'せいかい！ {冬至|とうじ}は {昼|ひる}が いちばん {短|みじか}い {日|ひ}。では、{日|ひ}を すすめてみよう。']
      : days < 3 ? ['shizu', days + 'か{月|げつ}あと。お{日|ひ}さまの {道|みち}が {高|たか}く なって、かげが {短|みじか}く なったね。']
        : ['shizu', '{春|はる}に なったさぁ。{冬至|とうじ}の {次|つぎ}の {日|ひ}から、{昼|ひる}は また {長|なが}く なって いくんだよ。']
    : asking
      ? miss === 0 ? ['shizu', '{問題|もんだい}！ {昼|ひる}が いちばん {短|みじか}いのは どれ？']
        : miss === 1 ? ['hari', 'おしい！ {下|した}の {線|せん}の {長|なが}さを {比|くら}べて、もう {一回|いっかい}っしょ！'] : ['shizu', 'ヒント。いちばん ひくい {道|みち}、いちばん {長|なが}い かげの {日|ひ}さぁ。']
      : busy && now ? ['shizu', 'お{日|ひ}さまが {東|ひがし}から {西|にし}へ。かげも {見|み}てごらん。'] : now ? ['shizu', D.SAY[now]] : ['shizu', '3つの {日|ひ}を おして、お{日|ひ}さまの {道|みち}と かげを {見|み}くらべよう。']
  const potTalk = meal === 'eaten' ? ['shizu', D.taste(food, offered)] : meal === 'cook' ? ['hari', 'ぐつぐつ…。まだか！ オレ、{待|ま}ちきれないっしょ！']
    : meal === 'done' ? offered ? ['shizu', '{家族|かぞく}が {元気|げんき}で いられますように。さあ、いただこうねぇ。'] : ['shizu', 'トゥンジージューシーの できあがり！ そなえる {家|いえ}も、そうで ない {家|いえ}も あるよ。']
      : food.length === 0 ? ['shizu', '{冬至|とうじ}の ごはんを たこう。まず お{米|こめ}。それから すきな ぐを えらんでね。'] : [food.at(-1) === 5 ? 'shizu' : 'hari', D.INTO[food.at(-1)]]
  const BTN = { summer: '☀️ {夏|なつ}', spring: '🌸 {春|はる}', winter: '⛄ {冬至|とうじ}' }
  const step = { open: 'はじまり', grow: '① そだてる', pick: '② {実|み}を とる', bath: '③ ゆず{湯|ゆ}', play: '④ お{日|ひ}さま', pot: '⑤ ジューシー' }[screen]
  const same = tried.includes('spring') && tried.includes('autumn') && (tryNow === 'spring' || tryNow === 'autumn')
  const tryTalk = busy ? 'お{日|ひ}さまが {東|ひがし}から {西|にし}へ。かげも {見|み}てごらん。' : !tryNow ? D.TRY_SAY.first : same ? D.TRY_SAY.same : D.TRY_SAY[tryNow]
  const off = help ? { inert: '' } : {}
  const Panel = kids => <section className="panel" ref={panel} {...off} {...(noon && fail ? { inert: '' } : {})}>{kids}</section>
  return <main className={'app s-' + screen} ref={app}>
    <div className="world" ref={host} role="img" aria-label="海の見える庭。赤い屋根の家と ゆずの木、ハーリーと シズおばぁが いる" />
    {step && bubble && !fail && <div className="bubble" ref={bub} aria-hidden="true">{bubble}</div>}
    {screen === 'grow' && busy && count > year * 3 && <div className="years" aria-hidden="true"><b>{count}</b><R t="{年|ねん}め" /></div>}
    {fail && screen === 'title' && <p className="fail"><R t="この スマホでは 3Dの {絵|え}が でません。ボタンだけで あそべます。" /></p>}
    <div className="toasts" aria-live="polite">{step && toasts.slice(0, 2).map(x => <div key={x.id}><i aria-hidden="true">{x.icon}</i><R t={x.t} /></div>)}</div>
    <header {...off}>
      {screen !== 'title' ? <Home onClick={home} /> : <span />}
      {screen === 'try' && <span className="tag try"><R t="お{日|ひ}さま じっけん" /></span>}
      {step && <span className="tag"><R t={step} /><span className="meter" role="img" aria-label={'ぽかぽか メーター ' + warm + '／4'}>{[0, 1, 2, 3].map(i => <i key={i} className={i < warm ? 'on' : ''}>{i < warm ? '🧡' : '🤍'}</i>)}</span></span>}
      <span className="tools">
        {(step || screen === 'try') && <button type="button" className="icon" ref={helpBtn} aria-label="せつめい" onClick={() => { sfx.tap(); setHelp(true) }}>❓</button>}
        <button type="button" className="icon" aria-pressed={muted} aria-label={muted ? '音を出す' : '音を消す'} onClick={() => { setMuted(!muted); setSave(s => ({ ...s, muted: !muted })); if (muted) unlock() }}>{muted ? '🔇' : '🔊'}</button>
      </span>
    </header>

    {screen === 'title' && Panel(<>
      <h1><R t="ゆずの ひかり{湯|ゆ}" /></h1>
      <p className="sub"><R t="いちばん {昼|ひる}が {短|みじか}い {日|ひ}に、ぽかぽかに なろう！" /></p>
      <Btn t="はじめる ▶" className="primary glow" onClick={() => { unlock(); sfx.get(); reset(); setBack('new'); setScreen('intro') }} />
      <Btn t="🔆 お{日|ひ}さまを うごかす" className="trybtn" onClick={() => openTry('title')} />
      <div className="row three"><Btn t="📖 お{話|はなし}" onClick={() => { unlock(); setBack('title'); setScreen('intro') }} /><Btn t="🃏 ずかん" onClick={() => openCards('title')} /><Btn t="👪 おとな" aria-label="おとなの方へ" onClick={() => setScreen('adult')} /></div>
    </>)}

    {screen === 'intro' && <Reading title="📖 この ゲームの お{話|はなし}" nav={[
      <Btn key="b" t="◀ もどる" onClick={home} />, <Btn key="g" t={back === 'new' ? 'すすむ ▶' : 'はじめる ▶'} className="primary" onClick={start} />]}>
      <p className="big"><R t="{寒|さむ}い {日|ひ}に、{体|からだ}も {心|こころ}も あったまる ことは なに？" /></p>
      <ol className="flow">
        <li><i>🌳</i><R t="ゆずを {育|そだ}てる" /></li><li><i>♨️</i><R t="ゆず{湯|ゆ}を わかす" /></li><li><i>🔆</i><R t="お{日|ひ}さまと かげを {比|くら}べる" /></li><li><i>🍲</i><R t="ジューシーを たく" /></li></ol>
      <P t="{案内|あんない}は、{物知|ものし}りの「マタグワァの シズおばぁさん」。まちがえても だいじょうぶ。{何回|なんかい}でも ためせるよ。" />
    </Reading>}

    {screen === 'open' && Panel(<>
      <Talk who={D.OPENING[line][0]} t={D.OPENING[line][1]} />
      <div className="row two"><Btn t="とばす" onClick={toGrow} /><Btn t={line === 3 ? 'なえを うえる ▶' : 'つぎへ ▶'} className="primary glow" disabled={busy} onClick={next} /></div>
    </>)}

    {screen === 'grow' && Panel(<>
      <Talk who={busy ? null : D.YEARS[year][0]} t={busy ? D.CARED[care] : D.YEARS[year][1]} />
      {year < 3 ? <div className="row three">{Object.keys(D.CARE).map(k => <Btn key={k} t={D.CARE[k]} className={busy ? '' : 'glow'} disabled={busy} onClick={() => tend(k)} />)}</div>
        : <Btn t="{実|み}を とる ▶" className="primary glow" onClick={() => goto('pick')} />}
    </>)}

    {screen === 'pick' && Panel(<>
      <Talk who="shizu" t={green ? 'みどりの {実|み}は まだだねぇ。{黄色|きいろ}い {実|み}を とろう。' : D.PICK[picked.length]} />
      <div className="basket" role="img" aria-label={'とった 実 ' + picked.length + '／5'}>{[0, 1, 2, 3, 4].map(i => <i key={i} className={i < picked.length ? 'on' : ''} />)}</div>
      {picked.length < 5 ? <Btn t="✋ とる" className="primary" onClick={pickNext} /> : <Btn t="ゆず{湯|ゆ}へ ▶" className="primary glow" onClick={() => goto('bath')} />}
    </>)}

    {screen === 'bath' && Panel(<>
      <Talk who="shizu" t={!inBath ? '{湯|ゆ}が わいたよ。とった ゆずを うかべよう。' : stir < 3 ? D.STIR[stir] : D.CLEAR} />
      {!inBath ? <Btn t="🍊 ゆずを うかべる" className="primary glow" disabled={busy} onClick={float} />
        : stir < 3 ? <Btn t={'🌀 まぜる（' + stir + '/3）'} className="primary glow" disabled={busy} onClick={() => live.current.mix()} />
          : <Btn t="お{日|ひ}さまを {見|み}る ▶" className="primary glow" onClick={() => goto('play')} />}
    </>)}

    {screen === 'play' && Panel(<>
      <Talk who={sunTalk[0]} t={sunTalk[1]} />
      <div className="bars" role="img" aria-label="昼の長さを比べる図">
        <small><R t="{昼|ひる}の {長|なが}さ" /></small>
        {(right ? [['winter', '{冬至|とうじ}', DAY(0)], ['sunny', days ? days + 'か{月|げつ}あと' : 'いま', DAY(days)]] : Object.keys(SEASONS).map(k => [k, { summer: '{夏|なつ}', spring: '{春|はる}', winter: '{冬至|とうじ}' }[k], seen.includes(k) || now === k ? D.DAY[k] : 0]))
          .map(([k, n, v]) => <div key={k} className="bar"><span><R t={n} /></span><i><b className={k} style={{ width: v + '%', transitionDuration: right ? '1.2s' : 2.5 * (SEASONS[k]?.half || 1) + .2 + 's' }} /></i></div>)}
      </div>
      {!right ? <div className="row three">{Object.keys(SEASONS).map(k => <Btn key={k} t={BTN[k]} className={k + (!asking && !busy && !seen.includes(k) ? ' glow' : '')} disabled={busy} onClick={() => asking ? answer(k) : look(k)} />)}</div>
        : days < 3 || busy ? <Btn t={'1か{月|げつ} すすめる ▶（' + days + '/3）'} className="primary glow" disabled={busy} onClick={forward} /> : <Btn t="ジューシーを たく ▶" className="primary glow" onClick={() => goto('pot')} />}
    </>)}

    {screen === 'try' && noon && fail && <Noon onBack={closeNoon} />}
    {screen === 'try' && Panel(noon && !fail ? <>
      <Talk who="shizu" t={noonMoved ? noonWord(noonAlt) : 'お{日|ひ}さまを ゆびで {上下|じょうげ}に うごかしてね。'} />
      <div className="row four">{D.TRY.map(([k, e, n]) => <button type="button" key={k} className={'btn season ' + k + (noonAlt === NOON[k] ? ' on' : '')} aria-pressed={noonAlt === NOON[k]} onClick={() => noonTo(k)}><i aria-hidden="true">{e}</i><R t={n} /></button>)}</div>
      <Btn t="◀ じっけんに もどる" onClick={closeNoon} />
    </> : <>
      <Talk who="shizu" t={tryTalk} />
      <div className="bars two" role="img" aria-label="昼の長さを比べる図">
        <small><R t="{昼|ひる}の {長|なが}さ" /></small>
        {D.TRY.map(([k, , n]) => <div key={k} className="bar"><span><R t={n} /></span><i><b className={k} style={{ width: (tried.includes(k) || tryNow === k ? D.DAY[k] : 0) + '%', transitionDuration: '2s' }} /></i></div>)}
      </div>
      <div className="row four">{D.TRY.map(([k, e, n]) => <button type="button" key={k} className={'btn season ' + k + (tryNow === k ? ' on' : '')} aria-pressed={tryNow === k} disabled={busy} onClick={() => tryLook(k)}><i aria-hidden="true">{e}</i><R t={n} /></button>)}</div>
      <div className="row three"><Btn t="◀ もどる" onClick={closeTry} /><Btn t="📏 かげ くらべ" className="noonbtn" aria-label="まひるの かげを くらべる" disabled={busy} onClick={openNoon} /><Btn t="↻ もう{一回|いっかい}" className={'primary' + (tryNow && !busy ? ' glow' : '')} disabled={busy || !tryNow} onClick={() => tryLook(tryNow)} /></div>
    </>)}

    {screen === 'pot' && Panel(<>
      <Talk who={potTalk[0]} t={potTalk[1]} />
      {meal === 'mix' && <div className="row three food">{D.FOOD.map(([e, f], i) => <Btn key={i} t={(food.includes(i) ? '✓ ' : e + ' ') + f} disabled={food.includes(i) || (i > 0 && !food.includes(0))} className={i === 0 && !food.includes(0) ? 'glow' : ''} onClick={() => drop(i)} />)}</div>}
      {meal === 'mix' || meal === 'cook' ? <Btn t={food.length < 3 ? '🔥 たく（あと ' + (3 - food.length) + 'つ）' : '🔥 たく'} className={'primary' + (food.length > 2 && !busy ? ' glow' : '')} disabled={busy || food.length < 3} onClick={cook} />
        : meal === 'done' ? <div className={offered ? '' : 'row even2'}>{!offered && <Btn t="🙏 そなえる" disabled={busy} onClick={offer} />}<Btn t="いただきます" className={'primary wide' + (busy ? '' : ' glow')} disabled={busy} onClick={eat} /></div>
          : <Btn t="{本当|ほんとう}の お{話|はなし}を {読|よ}む ▶" className="primary glow" onClick={() => { setPage(1); goto('story') }} />}
    </>)}

    {screen === 'story' && <Reading title={`{本当|ほんとう}の お{話|はなし} ${page}/2`} nav={[
      page === 1 ? <Btn key="b" t="◀ もどる" onClick={() => goto(meal === 'eaten' ? 'pot' : 'end')} /> : <Btn key="b" t="◀ もどる" onClick={() => { sfx.tap(); setPage(1) }} />,
      <Btn key="n" t={page === 1 ? 'つぎへ ▶' : 'おわりへ ▶'} className="primary" onClick={() => { sfx.tap(); page === 1 ? setPage(2) : setScreen('end') }} />]}>
      {page === 1 ? <>
        <SunArt /><h3><R t="🔎 わかっている こと" /></h3>
        <P t="{冬至|とうじ}は、1{年|ねん}で {昼|ひる}が いちばん {短|みじか}い {日|ひ}。 12{月|がつ}22{日|にち}ごろです。{次|つぎ}の {日|ひ}から、{昼|ひる}は また {長|なが}く なって いきます。" />
        <h3><R t="🌺 {沖縄|おきなわ}の {習|なら}わし" /></h3>
        <P t="{冬至|とうじ}の ころの {寒|さむ}さを「トゥンジービーサ」と いいます。トゥンジージューシーを ヒヌカンや ぶつだんに そなえて、{家族|かぞく}の {健康|けんこう}を {願|ねが}います。やりかたは {家|いえ}ごとに ちがいます。" />
      </> : <>
        <BathArt /><h3><R t="💬 {言|い}いつたえ" /></h3>
        <P t="{冬至|とうじ}に ゆず{湯|ゆ}に {入|はい}る {習|なら}わしが あります。{昔|むかし}の {人|ひと}は、{強|つよ}い かおりが じゃき（{悪|わる}い もの）を はらうと {考|かんが}えました。" />
        <P t="ゆず{湯|ゆ}は、えど{時代|じだい}の おふろやさんで ひろまったと いわれます。「ゆず」と「ゆうずう」の ごろあわせ、という {話|はなし}も あります。" />
        <P t="「ゆずは 9{年|ねん}で なりかかる」は ことわざ。つぎ{木|き}の なえなら、6〜7{年|ねん}ほどで {実|み}が なる ことも あります。" />
      </>}
    </Reading>}

    {screen === 'end' && <Reading title="🌅 おわり" nav={[
      <Btn key="a" t="↻ もう{一度|いちど}" className="primary wide" onClick={() => { reset(); live.current.got = []; goto('grow'); say(D.YEARS[0][2]) }} />,
      <Btn key="h" t="🏠 はじめへ" onClick={home} />,
      <Btn key="c" t="🃏 ずかん" onClick={() => openCards('end')} />,
      <Btn key="s" t="📖 お{話|はなし}" onClick={() => { setPage(1); goto('story') }} />,
      <Btn key="r" t="📚 もとの{本|ほん}" aria-label="出典・参考" onClick={() => goto('src')} />,
      <a key="f" className="btn feedback" href="https://ittoushouguu.ryukyu-tane.com/?campaign=alpaca-lab-feedback-2026&game=%E3%82%86%E3%81%9A%E3%81%AE%20%E3%81%B2%E3%81%8B%E3%82%8A%E6%B9%AF" target="_blank" rel="noopener noreferrer"><R t="💬 {一灯照隅|いっとうしょうぐう}で {感想|かんそう}を {送|おく}る" /></a>]}>
      <div className="badges">{D.BADGES.map(([id, e, n]) => <div key={id} className={save.badges.includes(id) ? 'on' : ''}><i aria-hidden="true">{save.badges.includes(id) ? e : '❔'}</i><span><R t={n} /></span></div>)}</div>
      <Btn t="🔆 お{日|ひ}さまを うごかす" className="trybtn" onClick={() => openTry('end')} />
      <p className="ask"><R t="おうちの まわりの かげは、{冬|ふゆ}と {夏|なつ}で どう ちがうかねぇ？" /></p>
      <P t="{晴|は}れた {日|ひ}の お{昼|ひる}に、かげを {見|み}てみよう。お{日|ひ}さまを じかに {見|み}ては いけないよ。" />
      <P t="おうちの {人|ひと}にも {聞|き}いてみよう。「うちの {冬至|とうじ}は、どうしてる？」" />
    </Reading>}

    {screen === 'cards' && <Reading title={'🃏 ずかん ' + save.cards.length + '/6'} nav={[<Btn key="b" t="◀ もどる" className="primary" onClick={() => { sfx.tap(); back === 'end' ? setScreen('end') : home() }} />]}>
      {D.CARDS.map(([id, e, n, d]) => save.cards.includes(id) ? <div key={id} className="card"><i aria-hidden="true">{e}</i><div><b><R t={n} /></b><P t={d} /></div></div> : <div key={id} className="card off"><i aria-hidden="true">❔</i><b>あそぶと ふえるよ</b></div>)}
    </Reading>}

    {screen === 'src' && <Reading title="📚 {出典|しゅってん}・{参考|さんこう}" nav={[<Btn key="b" t="◀ もどる" className="primary" onClick={() => goto('end')} />]}>
      <div className="links">{D.SOURCES.map(([n, u]) => <a key={u} href={u} target="_blank" rel="noopener noreferrer"><R t={n} /></a>)}</div>
      <P t="もやもやくも、かおりの わ、ぽかぽか メーター、ハーリーが 9{年|ねん} {育|そだ}てる お{話|はなし}は、ゲームの {作|つく}りばなしです。" />
    </Reading>}

    {screen === 'adult' && <Reading title="👪 おとなの {方|かた}へ" nav={[<Btn key="b" t="◀ もどる" className="primary" onClick={home} />]}>
      <h3><R t="{学|まな}べる こと" /></h3><P t="{理科|りか}（お{日|ひ}さまの {高|たか}さと {昼|ひる}の {長|なが}さ）と、{社会|しゃかい}（{季節|きせつ}の {行事|ぎょうじ}と ちいき）の {入口|いりぐち}。あそぶ {時間|じかん}は 5〜7{分|ふん}ほどです。" />
      <h3><R t="{声|こえ}かけの {例|れい}" /></h3><P t="「お{日|ひ}さまは、どう {変|か}わった？」「おうちの {冬至|とうじ}は、なにを {食|た}べる？」" />
      <h3><R t="{安全|あんぜん}の ために" /></h3><P t="{本物|ほんもの}の ゆず{湯|ゆ}は、はだが ひりひり する {子|こ}も います。{湯|ゆ}の {熱|あつ}さと はだの ようすを、おとなが たしかめて ください。ゆずの {木|き}には とげが あります。" />
      <P t="からだの ふちょうを なおす・しらべる ための ものでは ありません。" />
      <h3><R t="お{話|はなし}の もと" /></h3><P t="{冬至|とうじ}の いちようらいふくと ゆず{湯|ゆ}の {言|い}いつたえ、{沖縄|おきなわ}の {冬至|とうじ}の {習|なら}わしが もとです。{庭|にわ}で 9{年|ねん} {育|そだ}てる {流|なが}れは ゲームの {作|つく}り。お{日|ひ}さまの {道|みち}と かげは、ちがいが わかるように {大|おお}きく {見|み}せて いて、{正|ただ}しい {角度|かくど}や {長|なが}さでは ありません。" />
      <h3><R t="きろく" /></h3><P t="ずかんと バッジは、この スマホの {中|なか}だけに のこります。" />
      <Btn t={['🗑️ きろくを けす', 'ほんとうに けす？ もう{一度|いちど} おす', 'けしました'][wipe]} disabled={wipe === 2} onClick={() => { if (wipe === 1) { for (const c of D.CARDS) delete live.current['c' + c[0]]; setSave(s => ({ cards: [], badges: [], muted: s.muted })) } setWipe(wipe + 1) }} />
    </Reading>}

    {help && <div className="shade" onClick={() => setHelp(false)}><div className="modal" role="dialog" aria-modal="true" aria-label="せつめい" onClick={e => e.stopPropagation()}>
      <P t={D.HELP[screen] || ''} /><Btn t="とじる" className="primary" onClick={() => setHelp(false)} />
    </div></div>}
  </main>
}
const DAY = n => D.DAY.winter + (D.DAY.spring - D.DAY.winter) * n / 3
createRoot(document.getElementById('root')).render(<App />)
