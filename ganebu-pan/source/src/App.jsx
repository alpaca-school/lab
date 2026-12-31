import React, { useCallback, useEffect, useRef, useState } from 'react'
import { World } from './world.js'
import faceShizu from './vendor/shizu.svg'
import faceSarabanji from './vendor/sarabanji.svg'
import faceKagi from './vendor/kagi.svg'
import * as A from './audio.js'

import { T, Long, plain } from './text.jsx'

const KEY = 'ganebu-pan-v1'
const load = () => { try { return { cards: [], breads: [], ...JSON.parse(localStorage.getItem(KEY)) } } catch { return { cards: [], breads: [] } } }
const CARDS = [['ganebu', '🍇', '{山|やま}ぶどう'], ['kobo', '🫧', '{酵母|こうぼ}'], ['awa', '✨', '{白|しろ}い あわ'], ['koneru', '🤲', 'こねる'], ['kama', '🔥', '{石|いし}がま'], ['wake', '🤝', '{分|わ}け{合|あ}う']]
const BREADS = { funwari: ['🍞', 'ふんわりパン'], kongari: ['🥖', 'こんがりパン'], koge: ['🌑', 'こげこげパン'] }
const HON = ['', '1{本|ぽん}', '2{本|ほん}', '3{本|ぼん}']
const STEPS = ['yama', 'arau', 'bin', 'sodate', 'kiji', 'kama', 'wake']

const Home = () => <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" fill="#2f4f8a" stroke="#2f4f8a" strokeWidth="1.6" strokeLinejoin="round" /></svg>
function Btn({ children, onClick, kind = '', ...rest }) {
  return <button type="button" className={'btn ' + kind} onClick={e => { A.unlock(); onClick?.(e) }} {...rest}><span>{children}</span></button>
}
function Spot({ world, id, label, onClick, children, glow = true }) {
  const ref = useCallback(el => { if (!world.current) return; el ? world.current.hot.set(id, el) : world.current.hot.delete(id) }, [id, world])
  return <button type="button" ref={ref} className={'spot' + (glow ? ' glow' : '')} aria-label={label} data-spot={id} onClick={() => { A.unlock(); onClick() }}>{children}</button>
}
// ゆびで なでる場所（タップでも少しずつ進む）
function Rub({ onRub, label }) {
  const last = useRef(null)
  return <button type="button" className="rub" aria-label={label}
    onPointerDown={e => { A.unlock(); e.currentTarget.setPointerCapture(e.pointerId); last.current = { x: e.clientX, y: e.clientY, t: performance.now() }; onRub(40, 0) }}
    onPointerMove={e => {
      const l = last.current; if (!l) return
      const d = Math.hypot(e.clientX - l.x, e.clientY - l.y), now = performance.now(); if (d < 6) return
      onRub(d, d / Math.max(8, now - l.t)); last.current = { x: e.clientX, y: e.clientY, t: now }
    }}
    onPointerUp={() => { last.current = null }} onPointerCancel={() => { last.current = null }}
    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onRub(40, 0) }}>
    <span className="finger" aria-hidden="true">👆</span>
  </button>
}

// ---------- 遊びの場面 ----------
function Yama({ w, say, done }) {
  const [taken, setTaken] = useState([])
  const green = [1, 6]
  useEffect(() => { w.current.show('yama', { taken: [] }); say('むらさきの {実|み}を タップしてね') }, [])
  const pick = i => {
    if (green.includes(i)) { w.current.bump('g' + i); A.se('no'); return say('まだ {青|あお}いね。むらさきを さがそう') }
    if (taken.length >= 4) { A.se('tori'); return say('{残|のこ}りは メジロの {分|ぶん}。{全部|ぜんぶ}は とらないよ') }
    const n = [...taken, i]; setTaken(n); w.current.set({ taken: n }); A.se('pochan')
    if (n.length === 4) { A.se('tori'); say('4つ とれた！ {残|のこ}りは メジロの {分|ぶん}だね') } else if (n.length === 1) { A.se('tori'); say('メジロが {来|き}たよ。あと 3つ') } else say(`かごに ${n.length}つ。あと ${4 - n.length}つ`)
  }
  return {
    stage: [...Array(8).keys()].filter(i => !taken.includes(i)).map(i => <Spot key={i} world={w} id={'g' + i} label={green.includes(i) ? '青い実' : 'むらさきの実'} glow={!green.includes(i) && taken.length < 4} onClick={() => pick(i)} />),
    panel: <>
      <div className="meter" aria-label={`かご ${taken.length}こ`}>{[0, 1, 2, 3].map(i => <span key={i}>{i < taken.length ? '🍇' : '○'}</span>)}</div>
      <p className="note"><T t='{知|し}らない {実|み}は とらない・{食|た}べない。おとなと いっしょに' /></p>
      {taken.length >= 4 && <Btn kind="primary" onClick={() => done('ganebu')}>あらいに いく ▶</Btn>}
    </>
  }
}
function Arau({ w, say, done }) {
  const acc = useRef(0), [pr, setPr] = useState(0), warned = useRef(0)
  useEffect(() => { w.current.show('arau', { progress: 0 }); say('{指|ゆび}で ゆっくり なでて あらおう') }, [])
  const rub = (d, speed) => {
    if (speed > 1.6) { if (performance.now() - warned.current > 900) { warned.current = performance.now(); A.se('no'); say('そっとね。つぶれちゃうよ') } return }
    w.current.bump('rub')
    const before = acc.current; acc.current = Math.min(1, before + d / 1400)
    if (Math.floor(before * 6) !== Math.floor(acc.current * 6)) A.se('pochan')
    setPr(acc.current); w.current.set({ progress: acc.current })
    if (acc.current >= 1) say('きれい！ {白|しろ}い {粉|こな}は むりに {落|お}とさなくて いいよ')
    else if (performance.now() - warned.current > 900) say('そう、そのくらい やさしく')
  }
  return {
    stage: <Rub onRub={rub} label="やさしく あらう" />,
    panel: <>
      <div className="bar"><i style={{ width: pr * 100 + '%' }} /></div>
      {pr >= 1 && <Btn kind="primary" onClick={() => done()}>びんに <T t='{入|い}れる' /> ▶</Btn>}
    </>
  }
}
function Bin({ w, say, done }) {
  const items = [['{実|み}', '🍇'], ['さとう', '🍬'], ['{水|みず}', '💧'], ['ふた', '🔴']]
  const [n, setN] = useState(0), drag = useRef(null)
  useEffect(() => { w.current.show('bin', { n: 0 }); say('{実|み} → さとう → {水|みず} → ふた の {順|じゅん}に {入|い}れよう') }, [])
  const put = i => {
    if (i !== n) { A.se('no'); return say(`{先|さき}に「${items[n][0]}」だよ`) }
    setN(n + 1); w.current.set({ n: n + 1 }); A.se(i === 3 ? 'tap' : 'pochan')
    say(['{実|み}が {入|はい}った！ {次|つぎ}は さとう', 'さとうは {酵母|こうぼ}の ごはん。{次|つぎ}は {水|みず}', 'ちゃぽん！ ふたを しよう', 'できた！ あとは {育|そだ}てよう'][i])
  }
  return {
    stage: null,
    panel: <>
      <div className="items">{items.map(([name, icon], i) => <button type="button" key={i} disabled={i < n} className={'item' + (i === n ? ' glow' : '')}
        onPointerDown={e => { drag.current = e.clientY }}
        onPointerUp={e => { if (drag.current != null && drag.current - e.clientY > 50) { A.unlock(); put(i) } drag.current = null }}
        onClick={() => { A.unlock(); put(i) }}><b>{icon}</b><span><T t={name} /></span></button>)}</div>
      {n >= 4 && <Btn kind="primary" onClick={() => done()}><T t='{酵母|こうぼ}を {育|そだ}てる' /> ▶</Btn>}
    </>
  }
}
function Sodate({ w, say, done, card }) {
  const init = { day: 1, growth: 0, shakes: 0, opened: false, miss: 0, mold: false, pressure: 0 }
  const [s, setS] = useState(init), sw = useRef(null)
  const up = next => { setS(next); w.current.set(next) }
  useEffect(() => { w.current.show('sodate', init); say('1{日目|にちめ}。びんを ふって、ふたを {開|あ}けよう') }, [])
  const ready = s.growth >= 3
  const shake = () => {
    if (s.mold || ready) return
    w.current.bump('shake'); A.se('puku')
    const shakes = Math.min(3, s.shakes + 1); up({ ...s, shakes })
    say(shakes < 3 ? `ちゃぷちゃぷ。あと ${3 - shakes}{回|かい}` : s.opened ? 'よし！「{次|つぎ}の {朝|あさ}」を おそう' : '{今度|こんど}は ふたを {開|あ}けて ガスぬき')
  }
  const open = () => {
    if (s.mold || ready) return
    w.current.bump('open'); A.se('psh'); up({ ...s, opened: true, pressure: 0 })
    say(s.shakes >= 3 ? 'ぷしゅっ！「{次|つぎ}の {朝|あさ}」を おそう' : 'ぷしゅっ！ びんも ふってね')
  }
  const morning = () => {
    const good = s.shakes >= 3 && s.opened
    const miss = good ? 0 : s.miss + 1
    if (miss >= 2) { A.se('no'); up({ ...s, mold: true, miss }); return say('あっ、ふわふわの カビ。これは {使|つか}わないよ') }
    const growth = good ? s.growth + 1 : s.growth
    up({ ...s, day: s.day + 1, growth, shakes: 0, opened: false, miss, pressure: s.opened ? 0 : s.pressure + 1 })
    if (growth >= 3) { A.se('ok'); card('kobo'); card('awa'); say('{全部|ぜんぶ} ういた！ {白|しろ}い あわ！ {酵母|こうぼ}の できあがり') }
    else if (good) { A.se('puku'); say(['', 'あわが {出|で}てきた。{実|み}が 1つ ういたよ', 'あわが ふえた！ {実|み}が 2つ ういたよ'][growth]) }
    else { A.se('no'); say(s.opened ? 'あわが {少|すく}ないね。{今日|きょう}は 3{回|かい} ふろう' : 'ぱんぱんだ。ふたを {開|あ}けて あげよう') }
  }
  return {
    stage: <div className="swipe" data-swipe onPointerDown={e => { sw.current = e.clientX }} onPointerUp={e => { if (sw.current != null && Math.abs(e.clientX - sw.current) > 40) { A.unlock(); shake() } sw.current = null }}>
      <div className="daytag"><T t={s.day + '{日目|にちめ}'} /></div>
      {!ready && !s.mold && s.shakes < 3 && <div className="swipehint" aria-hidden="true">👈 👆 👉</div>}
    </div>,
    panel: s.mold ? <Btn kind="primary" onClick={() => { up(init); w.current.show('sodate', init); say('{新|あたら}しい びんで もう{一度|いちど}。だいじょうぶ！') }}><T t='{作|つく}り{直|なお}す' /> 🔁</Btn>
      : ready ? <><p className="note warn"><T t='この {水|みず}は {飲|の}まないよ。パンを ふくらませる ための もの' /></p><Btn kind="primary" onClick={() => done()}><T t='パン{生地|きじ}を {作|つく}る' /> ▶</Btn></>
        : <>
          <div className="row">
            <Btn kind={s.shakes < 3 ? 'glow' : ''} onClick={shake}>🫙 ふる {s.shakes}/3</Btn>
            <Btn kind={s.shakes >= 3 && !s.opened ? 'glow' : ''} onClick={open} disabled={s.opened}>💨 <T t='ふたを {開|あ}ける' /></Btn>
          </div>
          <Btn kind={'primary' + (s.shakes >= 3 && s.opened ? ' glow' : '')} onClick={morning}>🌅 <T t='{次|つぎ}の {朝|あさ}' /></Btn>
          <p className="note"><T t='{本当|ほんとう}は {数日|すうじつ}。{果物|くだもの}や {暑|あつ}さで {変|か}わるよ' /></p>
        </>
  }
}
function Kiji({ w, say, done }) {
  const items = [['{酵母|こうぼ}', '🫙'], ['{小麦粉|こむぎこ}', '🌾'], ['さとう', '🍬'], ['{塩|しお}', '🧂'], ['{油|あぶら}', '🫗']]
  const [added, setAdded] = useState([]), [stage, setStage] = useState(0), [rise, setRise] = useState(0), acc = useRef(0), [kn, setKn] = useState(0)
  useEffect(() => { w.current.show('kiji', { added: [], stage: 0, knead: 0, rise: 0 }); say('{材料|ざいりょう}を {全部|ぜんぶ} {入|い}れよう') }, [])
  const add = i => {
    const n = [...added, i]; setAdded(n); w.current.set({ added: n }); A.se('pochan')
    if (n.length === 5) { setStage(1); w.current.set({ stage: 1 }); say('まぜたら べたべた。{指|ゆび}で くるくる こねよう') } else say(`${items[i][0]}を {入|い}れた。あと ${5 - n.length}つ`)
  }
  const rub = d => {
    if (stage !== 1) return
    w.current.bump('rub'); const before = acc.current; acc.current = Math.min(1, before + d / 1800)
    if (Math.floor(before * 8) !== Math.floor(acc.current * 8)) A.se('tap')
    setKn(acc.current); w.current.set({ knead: acc.current })
    if (acc.current >= 1) { setStage(2); w.current.set({ stage: 2 }); A.se('ok'); say('つるつる！ あたたかい {所|ところ}で {待|ま}とう') }
  }
  const wait = () => {
    const r = Math.min(5, rise + 1.7); setRise(r); w.current.set({ rise: r }); A.se('fukkura')
    if (r >= 5) { setStage(3); say('2{倍|ばい}に ふくらんだ！ {酵母|こうぼ}の あわの {力|ちから}だ') } else say(r < 3 ? '{少|すこ}し ふくらんだ。もう{少|すこ}し {待|ま}とう' : 'ふっくら してきた。あと ちょっと')
  }
  return {
    stage: stage === 1 ? <Rub onRub={rub} label="きじを こねる" /> : null,
    panel: stage === 0 ? <div className="items">{items.map(([name, icon], i) => <button type="button" key={i} disabled={added.includes(i)} className="item glow" onClick={() => { A.unlock(); add(i) }}><b>{icon}</b><span><T t={name} /></span></button>)}</div>
      : stage === 1 ? <div className="bar"><i style={{ width: kn * 100 + '%' }} /></div>
        : stage === 2 ? <Btn kind="primary glow" onClick={wait}>⏳ <T t='{少|すこ}し {待|ま}つ' /></Btn>
          : <Btn kind="primary" onClick={() => done('koneru')}><T t='{石|いし}がまへ' /> ▶</Btn>
  }
}
function Kama({ w, say, done, bread }) {
  const [phase, setPhase] = useState('fire'), [wood, setWood] = useState(0), [kind, setKind] = useState(null)
  const bake = useRef(0), bar = useRef(null)
  useEffect(() => { w.current.show('kama', { phase: 'fire', wood: 0, bake: 0 }); say('おばぁと いっしょにね。まきを 3{本|ぼん} くべよう') }, [])
  useEffect(() => {
    if (phase !== 'bake') return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now(), dt = Math.min(.3, (now - last) / 1000); last = now
      if (document.hidden) return
      const b = bake.current, n = Math.min(1, b + dt / 16); bake.current = n; w.current.set({ bake: n })
      if (bar.current) bar.current.style.left = n * 100 + '%'
      if (b < .45 && n >= .45) { A.se('fukkura'); say('いい {色|いろ}に なってきた！') }
      if (b < .85 && n >= .85) { A.se('no'); say('こげてきた！ {早|はや}く とり{出|だ}そう') }
    }, 100)
    return () => clearInterval(id)
  }, [phase])
  const go = p => { setPhase(p); w.current.set({ phase: p }) }
  const fire = () => {
    if (wood >= 3) return
    const n = wood + 1; setWood(n); w.current.set({ wood: n }); A.se('pachi')
    say(n < 3 ? `ぱちぱち。あと ${HON[3 - n]}` : 'よく もえた！ {火|ひ}が {落|お}ち{着|つ}くまで {待|ま}とう')
  }
  const out = () => {
    const b = bake.current
    if (b < .4) { A.se('no'); return say('まだ {白|しろ}いよ。{色|いろ}を よく {見|み}て') }
    const k = b < .62 ? 'funwari' : b < .85 ? 'kongari' : 'koge'
    setKind(k); go('out'); bread(k); A.se(k === 'koge' ? 'no' : 'ok')
    say(`${BREADS[k][1]}が {焼|や}けた！` + (k === 'koge' ? ' こげも {発見|はっけん}。もう{一度|いちど} {焼|や}けるよ' : ''))
  }
  const again = () => { bake.current = 0; setKind(null); w.current.set({ bake: 0 }); go('ready'); say('もう{一度|いちど}。パンを {入|い}れよう') }
  return {
    stage: phase === 'fire' && wood < 3 ? <Spot world={w} id="oven" label="まきを くべる" onClick={fire}>🪵</Spot> : null,
    panel: phase === 'fire' ? (wood < 3 ? <Btn kind="primary" onClick={fire}>🪵 まきを くべる {wood}/3</Btn>
      : <Btn kind="primary glow" onClick={() => { go('ready'); say('ほのおが {消|き}えて、{赤|あか}い {炭|すみ}に なった。パンを {入|い}れよう') }}>⏳ <T t='{火|ひ}が {落|お}ち{着|つ}くまで {待|ま}つ' /></Btn>)
      : phase === 'ready' ? <Btn kind="primary glow" onClick={() => { go('bake'); A.se('tap'); say('{色|いろ}を {見|み}て。いいな と {思|おも}ったら とり{出|だ}そう') }}>🫓 <T t='パンを {入|い}れる' /></Btn>
        : phase === 'bake' ? <><div className="bake" aria-hidden="true"><i ref={bar} /></div><Btn kind="primary" onClick={out}>🥄 <T t='とり{出|だ}す' /></Btn></>
          : <div className="row"><Btn onClick={again}><T t='もう{一度|いちど} {焼|や}く' /></Btn><Btn kind="primary" onClick={() => done('kama')}><T t='{分|わ}けに {行|い}く' /> ▶</Btn></div>
  }
}
function Wake({ w, say, done }) {
  const [given, setGiven] = useState([])
  useEffect(() => { w.current.show('wake', { given: [] }); say('3{人|にん}に パンを {分|わ}けよう') }, [])
  const give = i => {
    const n = [...given, i]; setGiven(n); w.current.set({ given: n }); w.current.bump('hop' + i); A.se('ok')
    say(['サラバンジ「いい におい！」', 'シズおばぁ「{上手|じょうず}に やけたね」', 'カーギー「みんなで {食|た}べると おいしいね」'][i])
  }
  const names = ['サラバンジに わたす', 'シズおばぁに わたす', 'カーギーに わたす']
  return {
    stage: [0, 1, 2].filter(i => !given.includes(i)).map(i => <Spot key={i} world={w} id={'p' + i} label={names[i]} onClick={() => give(i)}>🍞</Spot>),
    panel: given.length === 3 && <Btn kind="primary" onClick={() => done('wake')}>ふりかえる ▶</Btn>
  }
}
const SCENES = { yama: Yama, arau: Arau, bin: Bin, sodate: Sodate, kiji: Kiji, kama: Kama, wake: Wake }

function Play({ scene, world, ...p }) {
  const [msg, setMsg] = useState('')
  const Scene = SCENES[scene]
  // 場面ごとに同じ形（stage と panel）を返すフック
  return <Inner key={scene} Scene={Scene} world={world} msg={msg} say={setMsg} {...p} />
}
// 案内役の顔：ふだんはシズおばぁ。「名前「…」」の せりふは その キャラの顔
const FACES = { 'シズおばぁ': faceShizu, 'サラバンジ': faceSarabanji, 'カーギー': faceKagi }
function Guide({ msg }) {
  const m = msg.match(/^(シズおばぁ|サラバンジ|カーギー)「(.*)」$/)
  const who = m ? m[1] : 'シズおばぁ'
  return <div className="guide">
    <figure><img src={FACES[who]} alt="" width="44" height="44" /><figcaption>{who === 'シズおばぁ' ? 'おばぁ' : who}</figcaption></figure>
    <p className="msg" role="status"><T t={m ? m[2] : msg} /></p>
  </div>
}
function Inner({ Scene, world, msg, say, off, ...p }) {
  const { stage, panel } = Scene({ w: world, say, ...p })
  return <>
    <div className="overlay" inert={off ? '' : undefined}>{stage}</div>
    <div className="panel" inert={off ? '' : undefined}><Guide msg={msg} />{panel}</div>
  </>
}

// ---------- 読むページ（見出し／本文スクロール／下のボタン。第2版 §13.2・§37） ----------
function Page({ title, children, nav, id }) {
  const box = useRef(null), [more, setMore] = useState(false)
  useEffect(() => {
    const el = box.current; el.scrollTop = 0
    const check = () => setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 6)
    check(); el.addEventListener('scroll', check, { passive: true })
    const ro = new ResizeObserver(check); ro.observe(el); ro.observe(el.firstElementChild)
    return () => { el.removeEventListener('scroll', check); ro.disconnect() }
  }, [id])
  return <section className="page" data-page={id}>
    <h2><T t={title} /></h2>
    <div className="scroll" ref={box}><article className="card">{children}</article></div>
    {more && <button type="button" className="more" data-qa-more onClick={() => box.current.scrollBy({ top: box.current.clientHeight * .8, behavior: 'smooth' })}>▼ <T t="{下|した}に つづきが あるよ" /></button>}
    {nav && <nav className="nav">{nav}</nav>}
  </section>
}
const P = ({ t, ...r }) => <p {...r}><Long t={t} /></p>
const SOURCES = [
  ['琉球新報（リュウキュウガネブ）', 'https://ryukyushimpo.jp/photo/entry-1736225.html'],
  ['農林水産省 aff（ぶどうの皮の白い粉）', 'https://www.maff.go.jp/j/pr/aff/1905_06/pdf/aff1905_06_09.pdf'],
  ['デリッシュキッチン（りんごの酵母：ふた・ふる・あわ）', 'https://delishkitchen.tv/recipes/471844853450277287'],
  ['クックパッド（なしの酵母：実がうく例）', 'https://cookpad.com/recipe/287826'],
  ['Tasting Table（カビが出たら使わない・英語）', 'https://www.tastingtable.com/1601330/red-flags-sourdough-starter-bad/'],
  ['ノブドウの実は食べられない', 'https://www.ne.jp/asahi/nonohana/sanpo/sub180.htm'],
  ['国税庁（酒類の定義・おとなの方へ）', 'https://www.nta.go.jp/taxes/sake/shiori-gaikyo/shiori/2002/pdf/02.pdf']
]

export default function App() {
  const canvas = useRef(null), world = useRef(null)
  const [screen, setScreen] = useState('title')
  const [save, setSave] = useState(load)
  const [bgm, setBgm] = useState(true), [se, setSe] = useState(true), [home, setHome] = useState(false)
  const [quiz, setQuiz] = useState(null), [run, setRun] = useState(0), [ready, setReady] = useState(false), [no3d, setNo3d] = useState(false)
  const saveRef = useRef(save)
  const update = f => { const n = f(saveRef.current); saveRef.current = n; setSave(n); try { localStorage.setItem(KEY, JSON.stringify(n)) } catch {} }
  const add = (k, v) => update(s => s[k].includes(v) ? s : { ...s, [k]: [...s[k], v] })
  const card = id => add('cards', id)

  useEffect(() => {
    try { world.current = new World(canvas.current); world.current.show('title'); A.hooks.onSe = k => { if (['pochan', 'ok', 'puku', 'fukkura', 'pachi'].includes(k)) world.current && world.current.cheer() }; setReady(true) } catch { setNo3d(true) }
    const vv = window.visualViewport
    const sync = () => { if (vv && Math.abs(vv.scale - 1) > .01) return; document.documentElement.style.setProperty('--app-height', Math.round(vv ? vv.height : innerHeight) + 'px') }
    sync(); addEventListener('resize', sync); vv?.addEventListener('resize', sync)
    return () => { removeEventListener('resize', sync); vv?.removeEventListener('resize', sync); world.current?.dispose(); A.stopBgm() }
  }, [])
  useEffect(() => {
    A.setSong(screen === 'kama' || screen === 'wake' ? 'kama' : 'yama')
    if (ready && ['title', 'intro', 'adult'].includes(screen) && world.current.name !== 'title') world.current.show('title')
  }, [screen, ready])

  const next = cardId => { if (cardId) card(cardId); A.se('tap'); const i = STEPS.indexOf(screen); setScreen(STEPS[i + 1] || 'furikaeri') }
  const start = () => { setRun(r => r + 1); setQuiz(null); setScreen('yama') }
  const playing = STEPS.includes(screen)

  if (no3d) return <div className="page"><div className="scroll"><article className="card"><h2>3Dを ひらけませんでした</h2><p>ブラウザを あたらしくするか、ほかの アプリを とじて もういちど ひらいてね。</p></article></div></div>
  return <main className={'app ' + (playing ? 'playing' : screen)}>
    <header className="hud" inert={home ? '' : undefined}>
      {playing ? <button type="button" className="icon" aria-label="タイトル画面にもどる" title="タイトル画面にもどる" onClick={() => setHome(true)}><Home /></button>
        : screen === 'title' ? <a className="lab-home-link hudlab" href="https://lab.alpaca-school.okinawa/">← 🔬 <T t='ラボ{一|いち}らん' /></a> : <span className="icon ghost" />}
      <div className="dots" aria-label={playing ? `${STEPS.indexOf(screen) + 1} / 7` : undefined}>{playing && STEPS.map((s, i) => <i key={s} className={i <= STEPS.indexOf(screen) ? 'on' : ''} />)}</div>
      <button type="button" className={'icon' + (bgm ? '' : ' off')} aria-pressed={bgm} aria-label="おんがく" onClick={() => { A.setBgm(!bgm); setBgm(!bgm) }}>🎵</button>
      <button type="button" className={'icon' + (se ? '' : ' off')} aria-pressed={se} aria-label="こうかおん" onClick={() => { A.unlock(); A.setSe(!se); setSe(!se) }}>{se ? '🔊' : '🔇'}</button>
    </header>
    <div className="stage"><canvas ref={canvas} aria-hidden="true" /></div>

    {playing && ready && <Play key={run} scene={screen} world={world} done={next} card={card} bread={k => add('breads', k)} off={home} />}

    {screen === 'title' && <div className="titlebox">
      <h1><small>ガネブの</small>ぷくぷく<br />パンこうぼう</h1>
      <div className="titlebtns">
        <Btn kind="primary" onClick={() => setScreen('intro')}><T t="{始|はじ}める" /></Btn>
        <Btn onClick={() => setScreen('adult')}>👪 おとなの<T t='{方|かた}' />へ</Btn>
      </div>
    </div>}
    {screen === 'intro' && <Page id="intro" title="📖 このゲームの お{話|はなし}" nav={<><Btn onClick={() => setScreen('title')}>◀ もどる</Btn><Btn kind="primary" onClick={start}><T t="{始|はじ}める" /> ▶</Btn></>}>
      <P t="パンは、どうして ふくらむのかな。そう{思|おも}ったこと、ない？{山|やま}ぶどうで「{酵母|こうぼ}」を{育|そだ}てて、たしかめよう。" />
      <ol><li><Long t="{山|やま}ぶどうを、びんに{入|い}れる" /></li><li><Long t="{毎日|まいにち}よく{見|み}て、{酵母|こうぼ}を{育|そだ}てる" /></li><li><Long t="パンを{焼|や}いて、みんなで{分|わ}ける" /></li></ol>
      <P t="まちがえても、だいじょうぶ。{何回|なんかい}でも ためせるよ。" />
    </Page>}
    {screen === 'adult' && <Page id="adult" title="👪 おとなの{方|かた}へ" nav={<Btn kind="primary" onClick={() => setScreen('title')}>◀ もどる</Btn>}>
      <h3><T t="{学|まな}べること" /></h3>
      <P t="{待|ま}って{観察|かんさつ}すると、{酵母|こうぼ}が{育|そだ}ったことに{気|き}づけます。{理科|りか}と{家庭科|かていか}に つながる{内容|ないよう}です。{長|なが}い{説明|せつめい}を{読|よ}むより、さわって{知|し}るほうが{合|あ}う{子|こ}に{向|む}けて{作|つく}りました。" />
      <h3><T t="{遊|あそ}んだ{後|あと}の {声|こえ}かけ" /></h3>
      <P t="「びんの{中|なか}は、どう{変|か}わった？」「パンの{中|なか}の{小|ちい}さな あなは、{何|なに}の あとかな？」" />
      <h3><T t="{本物|ほんもの}で{作|つく}る{時|とき}の{注意|ちゅうい}" /></h3>
      <P t="{野山|のやま}には{似|に}た{実|み}があります。{分|わ}からない{実|み}は、とらない、{食|た}べない。とってよい{場所|ばしょ}かも{確|たし}かめてください。{火|ひ}と{石|いし}がまは、{必|かなら}ず おとなが あつかいます。" />
      <P t="びんには ガスが たまります。{時々|ときどき}ふたを{開|あ}けてください。カビが{出|で}たら、{全部|ぜんぶ}すてます。" />
      <P t="ぶどうと さとう{水|みず}の はっこうでは、アルコールが できることが あります。{酵母|こうぼ}の{水|みず}は{飲|の}ませないでください。アルコール{分|ぶん}1{度|ど}{以上|いじょう}の{飲|の}み{物|もの}は、{国|くに}の きまりで、お{酒|さけ}に なります。パン{作|づく}りの{酵母|こうぼ}が{当|あ}てはまるかは{確|たし}かめられていません。{教室|きょうしつ}などで{行|おこな}う{前|まえ}に、{税務|ぜいむ}しょへ{相談|そうだん}してください。" />
      <h3><T t="ゲームと{本当|ほんとう}の ちがい" /></h3>
      <P t="{日数|にっすう}は{短|みじか}くしてあります。{育|そだ}ち{方|かた}は、りんごや なしの{酵母|こうぼ}の{作|つく}り{方|かた}を もとに しました。ガネブだけの{記録|きろく}では ありません。" />
    </Page>}
    {screen === 'furikaeri' && <Page id="furikaeri" title="🔍 ふり{返|かえ}り" nav={<Btn kind="primary" disabled={quiz !== 0} onClick={() => setScreen('final')}><T t="ずかんを {見|み}る" /> ▶</Btn>}>
      <P t="パンは、どうして ふくらんだかな？" />
      <div className="choices">{[[0, '🫧', '{酵母|こうぼ}が あわを {出|だ}したから'], [1, '✋', 'だれかが {引|ひ}っぱったから'], [2, '🧂', '{塩|しお}が {大|おお}きく なったから']].map(([i, icon, label]) =>
        <button type="button" key={i} className={'choice' + (quiz === i ? (i === 0 ? ' right' : ' wrong') : '')} onClick={() => { A.unlock(); A.se(i === 0 ? 'ok' : 'no'); setQuiz(i) }}><b>{icon}</b><strong><T t={label} /></strong></button>)}</div>
      <p role="status" className="answer">{quiz == null ? '' : <Long t={quiz === 0 ? 'そのとおり！びんの あわと{同|おな}じ。{酵母|こうぼ}が{生地|きじ}の{中|なか}で、あわを{作|つく}ったんだ。' : 'びんの{中|なか}を{思|おも}い{出|だ}して。{何|なに}が ふえていった？'} />}</p>
    </Page>}
    {screen === 'final' && <Page id="final" title="🏅 ぷくぷく ずかん">
      <div className="zukan">{CARDS.map(([id, icon, name]) => <div key={id} className={save.cards.includes(id) ? 'got' : ''}><b>{save.cards.includes(id) ? icon : '？'}</b><span><T t={name} /></span></div>)}</div>
      <h3><T t="{焼|や}けた パン" /></h3>
      <div className="zukan">{Object.entries(BREADS).map(([id, [icon, name]]) => <div key={id} className={save.breads.includes(id) ? 'got' : ''}><b>{save.breads.includes(id) ? icon : '？'}</b><span>{name}</span></div>)}</div>
      <div className="finalnav">
        <Btn kind="primary wide" onClick={start}><T t="もう{一度|いちど} あそぶ" /></Btn>
        <Btn onClick={() => setScreen('title')}>タイトルへ</Btn>
        <Btn onClick={() => setScreen('sources')}>📚 <T t="{出典|しゅってん}" /></Btn>
        <a className="btn wide" href="https://ittoushouguu.ryukyu-tane.com/?campaign=alpaca-lab-feedback-2026&game=%E3%82%AC%E3%83%8D%E3%83%96%E3%81%AE%20%E3%81%B7%E3%81%8F%E3%81%B7%E3%81%8F%E3%83%91%E3%83%B3%E3%81%93%E3%81%86%E3%81%BC%E3%81%86" target="_blank" rel="noopener noreferrer"><span>📝 アンケートに こたえる</span></a>
      </div>
    </Page>}
    {screen === 'sources' && <Page id="sources" title="📚 {出典|しゅってん}・{参考|さんこう}に した{資料|しりょう}" nav={<Btn kind="primary" onClick={() => setScreen('final')}>◀ もどる</Btn>}>
      <ul className="src">{SOURCES.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
      <P className="made" t="お{話|はなし}、ぷくちゃん、{音楽|おんがく}は、このゲームの ために{作|つく}ったものです。" />
    </Page>}

    {home && <div className="modal" role="dialog" aria-modal="true" aria-label="タイトルにもどるかの確認"><div className="card">
      <p><T t='タイトルに もどる？ {次|つぎ}は {最初|さいしょ}からに なるよ。' /></p>
      <div className="row"><Btn onClick={() => setHome(false)}>つづける</Btn><Btn kind="primary" onClick={() => { setHome(false); setScreen('title') }}>もどる</Btn></div>
    </div></div>}
  </main>
}
