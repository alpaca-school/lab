import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createScene } from './scene.js'
import * as audio from './audio.js'

// 「{漢字|かな}」を ルビにする
const R = ({ t }) => t.split(/(\{[^|}]+\|[^}]+\})/).map((s, i) => {
  const m = s.match(/^\{([^|]+)\|([^}]+)\}$/)
  return m ? <ruby key={i}>{m[1]}<rt>{m[2]}</rt></ruby> : s
})

const CARDS = [
  { id: 'stand', spot: 'waist', see: 'こしを {見|み}る', say: 'しゃがんで ばかりで、こしが いたいなあ。', name: 'かがみたくない', icon: '🧍' },
  { id: 'straight', spot: 'hand', see: '{手|て}もとを {見|み}る', say: '{種|たね}が ばらばらに ころがるんだよ。', name: 'まっすぐ {落|お}としたい', icon: '🎯' },
  { id: 'light', spot: 'talk', see: '{話|はなし}を {聞|き}く', say: '{重|おも}い {道具|どうぐ}は、うでが つかれるさ。', name: '{軽|かる}いのが いい', icon: '🪶' }
]
const SLOTS = [
  { id: 'body', label: 'どうたい', card: 'stand', choices: [
    { id: 'tube', icon: '📏', name: '{長|なが}い つつ' }, { id: 'scoop', icon: '🥄', name: '{短|みじか}い スコップ' }, { id: 'iron', icon: '🏗️', name: '{長|なが}い {鉄|てつ}の ぼう' }] },
  { id: 'mouth', label: '{入|い}れ{口|ぐち}', card: 'straight', choices: [
    { id: 'plate', icon: '🍽️', name: 'ひらたい さら' }, { id: 'funnel', icon: '🔻', name: 'じょうご' }, { id: 'lid', icon: '🔴', name: 'ふた' }] },
  { id: 'grip', label: '{持|も}つ ところ', card: 'light', choices: [
    { id: 'metal', icon: '🧱', name: '{鉄|てつ}の かたまり' }, { id: 'string', icon: '➰', name: 'ほそい ひも' }, { id: 'wood', icon: '🪵', name: '{木|き}の にぎり{手|て}' }] }
]
const judge = p => ({ stand: p.body === 'tube' || p.body === 'iron', straight: p.mouth === 'funnel' && (p.body === 'tube' || p.body === 'iron'), light: p.grip === 'wood' && p.body !== 'iron' })
const BEST = { body: 'tube', mouth: 'funnel', grip: 'wood' }
function why(p, ok) {
  if (!ok.stand) return 'どうたいが {短|みじか}いと、こしを まげるね。'
  if (p.body === 'iron') return '{鉄|てつ}の ぼうは、とても {重|おも}いね。'
  if (!ok.straight) return '{種|たね}が つつに {入|はい}る {形|かたち}は どれかな。'
  if (p.grip === 'string') return 'ひもだと、ぐらぐら ゆれるね。'
  return '{持|も}つ ところが {重|おも}いと、うでが つかれるね。'
}

function App() {
  const [page, setPage] = useState('title')
  const [sound, setSound] = useState(true)
  const go = p => { audio.sfx.tap(); setPage(p) }
  const Sound = <button className="sound" onClick={() => setSound(audio.toggle())} aria-label="音のオンとオフ">{sound ? '🔊' : '🔇'}</button>
  return <div className="app">
    {page === 'play' ? <Play done={() => go('clear')} home={() => go('title')} sound={Sound} /> :
    <div className={'page ' + page}>
      {Sound}
      {page === 'title' && <>
        <div className="logo">🏭🔧</div>
        <p className="sub">こまりごと</p><h1>はつめい<R t="{工場|こうじょう}" /></h1>
        <p className="note"><R t="ためし{版|ばん}・{畑|はたけ}の おじさん" /></p>
        <button className="main" onClick={() => { audio.start(); go('story') }}>はじめる</button>
        <button onClick={() => go('adult')}>👪 <R t="おとなの{方|かた}へ" /></button>
        <a className="lab-back" href="https://lab.alpaca-school.okinawa/">← 🔬 <R t="ラボ{一|いち}らんに もどる" /></a>
      </>}
      {page === 'story' && <>
        <h2><R t="このゲームの お{話|はなし}" /></h2>
        <div className="box"><p><R t="{身|み}の {回|まわ}りに、ちょっと こまる ことは あるかな？" /></p>
          <p><R t="ガンジューは、{小|ちい}さな {工場|こうじょう}を ひきつぎました。" /></p>
          <p><R t="「{自分|じぶん}で {考|かんが}えた {物|もの}を {作|つく}りたい」と、{町|まち}へ {出|で}ます。" /></p></div>
        <button className="main" onClick={() => go('how')}><R t="つぎへ" /></button>
      </>}
      {page === 'how' && <>
        <h2><R t="あそびかた" /></h2>
        <ol className="steps"><li>👂 <b><R t="{聞|き}く" /></b><span>こまりカードを 3まい</span></li><li>🔧 <b><R t="{作|つく}る" /></b><span><R t="{部品|ぶひん}を 3つ" /></span></li><li>🌱 <b>ためす</b><span><R t="🤔 は {直|なお}せる" /></span></li></ol>
        <p className="note">まちがえても だいじょうぶ。</p>
        <button className="main" onClick={() => go('play')}><R t="{畑|はたけ}へ いく" /></button>
      </>}
      {page === 'clear' && <>
        <h2>できた！</h2>
        <div className="box zukan"><b><R t="はつめい{図|ず}かん ①" /></b><div className="big">🌱</div><p><R t="{立|た}ったまま {種|たね}まき{器|き}" /></p>
          <p className="small"><R t="{長|なが}い つつ ＋ じょうご ＋ {木|き}の にぎり{手|て}" /></p></div>
        <div className="box"><p><R t="よく {聞|き}いたから、{役|やく}に {立|た}つ {道具|どうぐ}に なったね。" /></p><p className="q"><R t="だれの、どんな こまったを {直|なお}してみたい？" /></p></div>
        <button className="main" onClick={() => go('play')}><R t="もう{一度|いちど}" /></button>
        <button onClick={() => go('title')}>タイトルへ</button>
        <a className="lab-back" href="https://lab.alpaca-school.okinawa/">← 🔬 <R t="ラボ{一|いち}らんにもどる" /></a>
      </>}
      {page === 'adult' && <>
        <h2><R t="おとなの{方|かた}へ" /></h2>
        <div className="box text">
          <p><R t="このお{話|はなし}は{作|つく}り{話|ばなし}です。{町|まち}の{人|ひと}、{工場|こうじょう}、{道具|どうぐ}は{実際|じっさい}にあるものではありません。{実在|じつざい}の{会社|かいしゃ}や{商品|しょうひん}とは{関係|かんけい}ありません。" /></p>
          <p><R t="{作|つく}ったきっかけ: {使|つか}う{人|ひと}のこまりごとから{物|もの}を{作|つく}る、という{考|かんが}え{方|かた}を{遊|あそ}びにしました。{歴史|れきし}や{科学|かがく}の{事実|じじつ}は{使|つか}っていないので、{参考|さんこう}ぶんけんはありません。" /></p>
          <p><R t="{学|まな}べること: {使|つか}う{人|ひと}の「こまった」をよく{聞|き}くと{役|やく}に{立|た}つ{物|もの}が{作|つく}れること。{一度|いちど}でうまくいかなくても{直|なお}せばよいこと。" /></p>
          <p><R t="{声|こえ}かけの{例|れい}: 「おじさんは{何|なに}にこまっていたかな？」「{家|いえ}や{教室|きょうしつ}で、ちょっとこまることはある？」{話|はな}したくないときは「パス」でだいじょうぶです。" /></p>
          <p><R t="{実際|じっさい}に{道具|どうぐ}を{作|つく}るときは、はさみなどの{使|つか}い{方|かた}を{大人|おとな}が{見守|みまも}ってください。" /></p></div>
        <button className="main" onClick={() => go('title')}>もどる</button>
      </>}
    </div>}
  </div>
}

function Play({ done, home, sound }) {
  const cv = useRef(), sc = useRef(), spotRefs = useRef({})
  const [phase, setPhase] = useState('listen')
  const [got, setGot] = useState([])
  const [talk, setTalk] = useState({ who: 'シズおばぁ', text: '{光|ひか}る ところを おして、よく {見|み}てごらん。' })
  const [parts, setParts] = useState({})
  const [slot, setSlot] = useState(0)
  const [result, setResult] = useState(null)
  const [fails, setFails] = useState(0)
  const drag = useRef(null)
  const [ghost, setGhost] = useState(null)
  const [flat, setFlat] = useState(false)

  useEffect(() => {
    try { sc.current = createScene(cv.current) }
    catch (e) {
      // 3D（WebGL）が つかえない端末でも、絵文字の 画面で 最後まで 遊べる
      setFlat(true)
      sc.current = { setAct() {}, setTool() {}, dispose() {}, watch(fn) {
        const put = () => { const r = cv.current.parentNode.getBoundingClientRect(); fn({ waist: [r.width * .3, r.height * .62], hand: [r.width * .7, r.height * .7], talk: [r.width * .5, r.height * .42] }) }
        requestAnimationFrame(put); addEventListener('resize', put)
      } }
    }
    sc.current.watch(pos => { for (const k in pos) { const el = spotRefs.current[k]; if (el) el.style.transform = `translate(${pos[k][0] - 28}px,${pos[k][1] - 28}px)` } })
    return () => sc.current.dispose()
  }, [])
  useEffect(() => { sc.current.setTool(parts) }, [parts])

  const listen = c => {
    audio.sfx.card(); sc.current.setAct(c.spot)
    setTalk({ who: 'おじさん', text: c.say })
    setGot(g => g.includes(c.id) ? g : [...g, c.id])
  }
  const toMake = () => { audio.sfx.tap(); sc.current.setAct('idle'); setPhase('make'); setTalk({ who: 'ガンジュー', text: 'カードを {見|み}ながら、{部品|ぶひん}を えらぼう…！' }) }
  const locked = id => result && result[SLOTS.find(s => s.id === id).card]
  const pick = (sid, cid) => {
    if (locked(sid)) return
    audio.sfx.snap()
    const next = { ...parts, [sid]: cid }
    setParts(next)
    const i = SLOTS.findIndex(s => !next[s.id])
    if (i >= 0) setSlot(i)
  }
  const test = () => {
    const ok = judge(parts), all = ok.stand && ok.straight && ok.light
    sc.current.setAct('test', ok); setResult(ok); setPhase('test')
    if (all) { audio.sfx.good(); setTalk({ who: 'おじさん', text: 'これは いい！ {立|た}ったまま まけるさ！' }) }
    else { audio.sfx.hmm(); setFails(f => f + 1); setTalk({ who: '{長嶺|ながみね}おじぃ', text: why(parts, ok) }) }
  }
  const fix = () => {
    audio.sfx.tap(); sc.current.setAct('idle')
    // 🤔 に かかわる 部品だけ 直せる。鉄の ぼうは 重いので どうたいも 直せるようにする
    const ok = { ...result, stand: result.stand && parts.body !== 'iron' }
    setResult(ok); setPhase('make')
    setSlot(Math.max(0, SLOTS.findIndex(s => !ok[s.card])))
  }
  const down = (e, sid, c) => { if (!locked(sid)) drag.current = { sid, id: c.id, icon: c.icon, x: e.clientX, y: e.clientY, moved: false } }
  useEffect(() => {
    const move = e => { const d = drag.current; if (!d) return; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) d.moved = true; if (d.moved) setGhost({ icon: d.icon, x: e.clientX, y: e.clientY }) }
    const up = e => {
      const d = drag.current; drag.current = null; setGhost(null)
      if (!d) return
      const r = cv.current.getBoundingClientRect()
      if (!d.moved || (e.clientY >= r.top && e.clientY <= r.bottom)) pick(d.sid, d.id)
    }
    const cancel = () => { drag.current = null; setGhost(null) }
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', cancel)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel) }
  })

  const s = SLOTS[slot]
  const all = result && result.stand && result.straight && result.light
  const full = SLOTS.every(x => parts[x.id])
  const hint = fails >= 2 && phase === 'make'
  return <div className="play">
    <header>
      <button className="small-btn" onClick={home} aria-label="タイトル画面にもどる">🏠</button>
      <ul className="cards">{CARDS.map(c => <li key={c.id} className={got.includes(c.id) ? 'on' : ''}>
        <span className="ic">{got.includes(c.id) ? c.icon : '？'}</span>
        <span>{got.includes(c.id) ? <R t={c.name} /> : 'こまり'}</span>
        {result && <em>{result[c.id] ? '🙂' : '🤔'}</em>}</li>)}</ul>
      {sound}
    </header>
    <div className="stage">
      <canvas ref={cv} />
      {flat && <div className="flat" aria-hidden="true">👨‍🌾🌱🦙</div>}
      {phase === 'listen' && CARDS.map(c => <button key={c.id} ref={el => (spotRefs.current[c.spot] = el)} className={'spot ' + (got.includes(c.id) ? 'seen' : '')} onClick={() => listen(c)} aria-label={c.id === 'stand' ? 'こしを見る' : c.id === 'straight' ? '手もとを見る' : '話を聞く'}>{got.includes(c.id) ? '✓' : '✨'}</button>)}
      <div className="talk" aria-live="polite"><b><R t={talk.who} /></b><span><R t={talk.text} /></span></div>
    </div>
    <footer>
      {phase === 'listen' && (got.length < 3
        ? <div className="row">{CARDS.map(c => <button key={c.id} className={'choice ' + (got.includes(c.id) ? 'sel' : '')} onClick={() => listen(c)}><i>{got.includes(c.id) ? '✓' : '👀'}</i><span><R t={c.see} /></span></button>)}</div>
        : <button className="main" onClick={toMake}>🔧 <R t="{道具|どうぐ}を {作|つく}る" /></button>)}
      {phase === 'make' && <>
        <div className="tabs">{SLOTS.map((x, i) => <button key={x.id} className={i === slot ? 'cur' : ''} onClick={() => setSlot(i)}><R t={x.label} />{locked(x.id) ? ' 🙂' : parts[x.id] ? ' ✓' : ''}</button>)}</div>
        <div className="row">{s.choices.map(c => <button key={c.id} disabled={locked(s.id) && parts[s.id] !== c.id}
          className={'choice drag ' + (parts[s.id] === c.id ? 'sel ' : '') + (hint && !locked(s.id) && BEST[s.id] === c.id ? 'glow' : '')}
          onPointerDown={e => down(e, s.id, c)} onClick={e => { if (e.detail === 0) pick(s.id, c.id) }}><i>{c.icon}</i><span><R t={c.name} /></span></button>)}</div>
        <button className="main" disabled={!full} onClick={test}>🌱 ためす</button>
      </>}
      {phase === 'test' && (all ? <button className="main" onClick={done}><R t="{図|ず}かんに {入|い}れる" /></button> : <button className="main" onClick={fix}>🔧 <R t="{直|なお}す" /></button>)}
    </footer>
    {ghost && <div className="ghost" style={{ left: ghost.x, top: ghost.y }}>{ghost.icon}</div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
