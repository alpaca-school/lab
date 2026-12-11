import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import World, { act } from './World'
import { get, set, reset, rt, useStore } from './store'
import { initAudio, sfx, setMuted } from './audio'
import { startGame, startChapter, pushDomino, onJump, runMove, finishMini, abortMini, addG, toast, BADGES, PROMISES, NPC } from './flow'

// ===== ふりがな：漢字《かんじ》 → <ruby> =====
export function R({ t }) {
  const lines = String(t).split('\n')
  return lines.map((line, li) => {
    const out = []; const re = /([一-鿿々〆ヶ]+)《([^》]+)》/g; let last = 0, m, k = 0
    while ((m = re.exec(line))) { if (m.index > last) out.push(line.slice(last, m.index)); out.push(<ruby key={k++}>{m[1]}<rt>{m[2]}</rt></ruby>); last = re.lastIndex }
    if (last < line.length) out.push(line.slice(last))
    return <span key={li}>{out}{li < lines.length - 1 && <br />}</span>
  })
}

const WHO = {
  yoshi: { name: '仲程《なかほど》の ヨシおばぁ', icon: '👵', c: '#e05a7a' },
  sara: { name: 'サラバンジ', icon: '🦙', c: '#2f6fd6' },
  harly: { name: 'ハーリー', icon: '🦙', c: '#d63b3b' },
  ganjuu: { name: 'ガンジュー', icon: '🦙', c: '#2e9a4f' },
  kagi: { name: 'カーギー', icon: '🦙', c: '#8a4fd0' },
  narr: { name: '', icon: '🌺', c: '#2b2a4a' }
}

function Gauges() {
  const s = useStore()
  if (s.scene === 'title' || s.scene === 'result') return null
  const G = [['☀️', 'セロトニン', s.g.sero, '#f6b93b'], ['🎯', 'ドーパミン', s.g.dopa, '#3b8ff6'], ['🤝', 'オキシトシン', s.g.oxy, '#f06292']]
  return <div className="hud">
    <div className="gauges">
      {G.map(([i, n, v, c]) => <div className="gauge" key={n}>
        <span className="gi">{i}</span>
        <div className="gb"><div className="gf" style={{ width: v + '%', background: c }} /></div>
        <span className="gn">{n}</span>
      </div>)}
    </div>
    <div className="bloom">🌺<b>{Math.round(s.bloom * 100)}</b><small>%</small></div>
  </div>
}

function MuteBtn() {
  const s = useStore()
  return <button className="mute" aria-label="おと" onClick={() => { const m = !s.muted; set({ muted: m }); setMuted(m) }}>{s.muted ? '🔇' : '🔊'}</button>
}

function HomeBtn() {
  const [ask, setAsk] = useState(false)
  useEffect(() => { if (!ask) return; const t = setTimeout(() => setAsk(false), 3000); return () => clearTimeout(t) }, [ask])
  const go = () => { sfx('tap'); if (!ask) { setAsk(true); return } setAsk(false); reset({ muted: get().muted }); set({ scene: 'title', sub: null, dialog: null, choice: null, fade: null }) }
  return <button className={'homebtn' + (ask ? ' ask' : '')} aria-label="タイトルへ もどる" onClick={go}>{ask ? <R t={'もどる？'} /> : '🏠'}</button>
}

function Title() {
  const [got] = useState(() => { try { return JSON.parse(localStorage.getItem('chimu-deigo-badges') || '[]').length } catch (e) { return 0 } })
  const [view, setView] = useState('title')
  const go = () => { initAudio(); sfx('ok'); startGame() }
  if (view === 'chap') return <div className="title"><div className="tcard info">
    <div className="tsub"><R t={'とちゅうから 始《はじ》める'} /></div>
    <div className="chaplist">
      {[[2, '第《だい》2章《しょう》　町《まち》の こまった'], [3, '第《だい》3章《しょう》　スマホの かみなり雲《ぐも》'], [4, '第《だい》4章《しょう》　思《おも》いの 灰《はい》'], [5, 'エンディング']].map(([n, t]) =>
        <button key={n} className="big" onClick={() => { initAudio(); sfx('ok'); startChapter(n) }}><R t={t} /></button>)}
    </div>
    <button className="sub" onClick={() => { sfx('tap'); setView('title') }}>もどる</button>
  </div></div>
  if (view === 'story') return <div className="title"><div className="tcard info">
    <div className="tsub"><R t={'このゲームの お話《はなし》'} /></div>
    <ScrollHint className="infoscroll">
      <p className="itx"><R t={'デイゴの 花《はな》が さく 島《しま》に、こまった雲《ぐも》が 出《で》ているよ。\nサラバンジと いっしょに、島《しま》の 人《ひと》を 助《たす》けよう。'} /></p>
      <p className="itx"><R t={'🎯 聞《き》く → ドーパミン\n☀️ ごきげん → セロトニン\n🤝 May I help you? → オキシトシン\n心《こころ》と 体《からだ》の ひみつを、あそびながら 知《し》ろう。'} /></p>
      <p className="itx"><R t={'あそび方《かた》：左下《ひだりした》の 丸《まる》で 歩《ある》いて、ボタンを おすよ。'} /></p>
    </ScrollHint>
    <button className="big" onClick={go}>▶ はじめる</button>
    <button className="sub" onClick={() => { sfx('tap'); setView('title') }}>もどる</button>
  </div></div>
  if (view === 'src') return <div className="title"><div className="tcard info">
    <div className="tsub"><R t={'📚 出典《しゅってん》・参考《さんこう》'} /></div>
    <ScrollHint className="infoscroll">
      <p className="itx"><R t={'・アルパカすく〜るが 行《おこな》った 人権《じんけん》の 授業《じゅぎょう》（2026年《ねん》）の スライド'} /></p>
      <p className="itx"><R t={'・日本《にほん》の 昔話《むかしばなし》「花《はな》さかじいさん」'} /></p>
      <p className="itx"><R t={'ゲームの 内容《ないよう》は、授業《じゅぎょう》の 話《はなし》を やさしく 作《つく》りかえた ものです。ホルモンの はたらきの くわしい ことは、おとなの 人《ひと》に きいてね。'} /></p>
    </ScrollHint>
    <button className="big" onClick={() => { sfx('tap'); setView('title') }}>もどる</button>
  </div></div>
  if (view === 'adult') return <div className="title"><div className="tcard info">
    <div className="tsub"><R t={'👪 おとなの 方《かた》へ'} /></div>
    <ScrollHint className="infoscroll">
      <p className="itx"><R t={'このゲームは、「自分《じぶん》も 相手《あいて》も 大切《たいせつ》にして ともに 生《い》きる 力《ちから》」を 考《かんが》える 人権《じんけん》の 授業《じゅぎょう》を もとに 作《つく》った 学習《がくしゅう》ゲームです。'} /></p>
      <p className="itx"><R t={'体《からだ》・気持《きも》ち・考《かんが》え・行動《こうどう》・結果《けっか》が ドミノの ように つながる ことを、ねむる・光《ひかり》を 浴《あ》びる・人《ひと》の 話《はなし》を 聞《き》く・助《たす》ける、といった 体験《たいけん》で 伝《つた》えます。'} /></p>
      <p className="itx"><R t={'キャラクターと できごとは つくり話《ばなし》で、実在《じつざい》の 人《ひと》や 団体《だんたい》とは 関係《かんけい》ありません。病気《びょうき》の 判断《はんだん》や 助言《じょげん》では ありません。'} /></p>
      <p className="itx"><R t={'個人《こじん》の 情報《じょうほう》は 集《あつ》めません。バッジの 記録《きろく》は、この 機器《きき》の 中《なか》だけに 残《のこ》ります。'} /></p>
    </ScrollHint>
    <button className="big" onClick={() => { sfx('tap'); setView('title') }}>もどる</button>
  </div></div>
  return <div className="title">
    <div className="tcard">
      <div className="tsub">アルパカすく〜るラボ</div>
      <h1>サラバンジと<br /><span><R t={'デイゴの花《はな》'} /></span></h1>
      <p className="tlead"><R t={'自分《じぶん》も 相手《あいて》も 大切《たいせつ》に。\nこまった雲《ぐも》を はらして、島《しま》に 花《はな》を さかせよう。'} /></p>
      <button className="big" onClick={() => { sfx('tap'); setView('story') }}>▶ はじめる</button>
      <button className="sub" onClick={() => { sfx('tap'); setView('chap') }}>{<R t={'📖 とちゅうから 始《はじ》める'} />}</button>
      <button className="sub" onClick={() => { sfx('tap'); setView('adult') }}>{<R t={'👪 おとなの 方《かた》へ'} />}</button>
      <button className="sub" onClick={() => { sfx('tap'); setView('src') }}>{<R t={'📚 出典《しゅってん》'} />}</button>
      {got > 0 && <div className="tgot">あつめた バッジ {got} / 8</div>}
    </div>
  </div>
}

function Dialog() {
  const s = useStore(), d = s.dialog
  if (!d) return null
  const [who, text] = d.lines[d.i], w = WHO[who] || WHO.narr
  const next = () => {
    sfx('tap')
    if (d.i < d.lines.length - 1) set({ dialog: { ...d, i: d.i + 1 } })
    else { const f = d.onDone; set({ dialog: null }); f && f() }
  }
  return <div className="dlg" onClick={next}>
    <div className={'dbox' + (who === 'narr' ? ' narr' : '')} style={{ borderColor: w.c }}>
      {w.name && <div className="dname" style={{ background: w.c }}>{w.icon} <R t={w.name} /></div>}
      <div className="dtext"><R t={text} /></div>
      <div className="dnext">▼ タップ</div>
    </div>
  </div>
}

function ScrollHint({ className, children, after }) {
  const ref = useRef(), [more, setMore] = useState(false)
  const chk = () => { const e = ref.current; if (e) setMore(e.scrollHeight - e.clientHeight - e.scrollTop > 4) }
  useEffect(() => { chk(); const t = setTimeout(chk, 600); window.addEventListener('resize', chk); return () => { clearTimeout(t); window.removeEventListener('resize', chk) } })
  return <div className="shwrap">
    <div className={className} ref={ref} onScroll={chk}>{children}</div>
    {more && <div className="more" data-qa-more aria-hidden="false">⬇ つづき</div>}
    {after}
  </div>
}

function Choice() {
  const s = useStore(), c = s.choice
  if (!c || s.dialog) return null
  const pick = v => { sfx('tap'); const before = get().choice; c.onPick(v); if (c.type && get().choice === before) set({ choice: null }) }
  return <div className="choice">
    <ScrollHint className="cpanel">
      <div className="ctitle"><R t={c.title} /></div>
      {c.sub && <div className="csub"><R t={c.sub} /></div>}
      {c.type === 'chain' && <div className="chain">{c.chain.map(([e, l], i) => <div className="ch" key={i} style={{ animationDelay: i * .35 + 's' }}><div className="cb"><span>{e}</span><small><R t={l} /></small></div>{i < c.chain.length - 1 && <i>→</i>}</div>)}</div>}
      {c.type === 'threats' && <div className="threats">{c.threats.map(([e, l], i) => <div className="th" key={i}><span>{e}</span><div><R t={l} /></div></div>)}</div>}
      {c.type === 'formula' && <div className="formula"><span>🏃<small>こうどう</small></span><b>＋</b><span>💭<small>おもい</small></span><b>→</b><span>🌟<small>けっか</small></span></div>}
      <div className={'opts n' + c.options.length}>
        {c.options.map(o => <button key={o.value} className="opt" onClick={() => pick(o.value)}>
          <span className="oi">{o.icon}</span><span className="ol"><R t={o.label} /></span>{o.sub && <span className="os"><R t={o.sub} /></span>}
        </button>)}
      </div>
    </ScrollHint>
  </div>
}

function Joystick() {
  const base = useRef(), [k, setK] = useState([0, 0]), pid = useRef(null)
  const upd = e => {
    const r = base.current.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, R = r.width / 2
    let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d }
    setK([dx, dy]); rt.input = { x: dx / R, y: dy / R }
  }
  const end = () => { pid.current = null; setK([0, 0]); rt.input = { x: 0, y: 0 } }
  return <div className="joy" ref={base}
    onPointerDown={e => { initAudio(); pid.current = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId); upd(e) }}
    onPointerMove={e => { if (pid.current === e.pointerId) upd(e) }}
    onPointerUp={end} onPointerCancel={end}>
    <div className="knob" style={{ transform: `translate(${k[0]}px,${k[1]}px)` }} />
  </div>
}

const NEAR_LABEL = { bed: '🛌 ねる', table: '🍚 食《た》べる', window: '🪟 まどを あける', bask: '☀️ ひなたぼっこ', harly: '💬 話《はな》す', ganjuu: '💬 話《はな》す', kagi: '💬 話《はな》す', giveback: '🍍 わたす' }
function Controls() {
  const s = useStore()
  const roam = (s.scene === 'morning' || s.scene === 'town') && !s.dialog && !s.choice && !s.fade && (!s.mini || s.mini.type === 'help')
  if (!roam) return null
  const label = s.near ? NEAR_LABEL[s.near] : '⤴ ジャンプ'
  return <>
    <Joystick />
    <button className={'abtn' + (s.near ? ' hot' : '')} onClick={() => {
      initAudio()
      if (s.near) { sfx('tap'); set({ near: null }); act(s.near) }
      else if (rt.jumpT <= 0) { rt.jumpT = .55; sfx('jump'); onJump() }
    }}>{label}</button>
  </>
}

function TaskPanel() {
  const s = useStore()
  if (s.scene !== 'morning' || s.dialog) return null
  const t = s.task
  const items = [['🛌', 'ねる', t.sleep], ['☀️', 'まどを 開《あ》けて 光《ひかり》', t.sun >= 100], ['🍚', 'ご飯《はん》', t.food], ['🏃', `ジャンプ ${t.jump}/5`, t.jump >= 5]]
  return <div className="tasks">{items.map(([i, l, ok]) => <div key={l} className={ok ? 'ok' : ''}>{ok ? '✅' : i} <R t={l} /></div>)}
    {t.sleep && t.sun < 100 && <div className="hint"><R t={'まど か、そとの 光《ひかり》へ'} /></div>}</div>
}

function TownPanel() {
  const s = useStore()
  if (s.scene !== 'town' || s.dialog || s.choice || (s.mini && s.mini.type !== 'help')) return null
  if (s.mini?.type === 'help') return <div className="tasks"><div>🍍 くだもの {5 - s.fruits.filter(Boolean).length}/5</div><div className="hint"><R t={s.fruits.some(Boolean) ? '光《ひか》る 果物《くだもの》へ 歩《ある》こう' : 'ガンジューの ところへ もどろう'} /></div></div>
  return <div className="tasks">{['harly', 'kagi', 'ganjuu'].map(id => <div key={id} className={s.solved[id] ? 'ok' : ''}>{s.solved[id] ? '✅' : '☁️'} {NPC[id].name}</div>)}</div>
}

// ===== きく ミニゲーム（カーギー） =====
const LISTEN = [
  '明日《あした》の テスト、全然《ぜんぜん》 自信《じしん》が ないの。',
  'れんしゅうでは できたのに、あせると まちがえるの。',
  'まえがみも きまらないし…なんだか 全部《ぜんぶ》 うまく いかない。',
  'ほんとは、だれかに 聞《き》いて ほしかったんだ。',
  '話《はな》して いたら、すこし 落《お》ち着《つ》いて きたかも。',
  'もう一度《いちど》、ゆっくり やって 見《み》ようかな。'
]
const GOOD = ['うんうん、それで？', 'そうなんだ…', 'それは つらいね', 'うん、聞《き》いてるよ', 'そっか、そっか', 'いいね、やって見《み》よう']
const BAD = ['でもさ、それより 聞《き》いて！', 'そんなの かんたんだよ', '📱（スマホを 見る）', 'こうすれば いいじゃん！', 'はいはい、次《つぎ》 次《つぎ》']
function ListenGame() {
  const [i, setI] = useState(0), [miss, setMiss] = useState(0), [sad, setSad] = useState(false), [heart, setHeart] = useState(0)
  const opts = useMemo(() => {
    const b = [...BAD].sort(() => Math.random() - .5).slice(0, 2)
    return [{ t: GOOD[i], ok: true }, ...b.map(t => ({ t, ok: false }))].sort(() => Math.random() - .5)
  }, [i])
  const pick = o => {
    if (o.ok) {
      sfx('ok'); addG('dopa', 14); rt.nod.kagi = rt.clock; setSad(false); setHeart(h => h + 1)
      if (i < LISTEN.length - 1) setI(i + 1)
      else setTimeout(() => finishMini('kagi', miss), 500)
    } else { sfx('ng'); setMiss(m => m + 1); setSad(true) }
  }
  return <div className="mini listen">
    <div className="mhead"><R t={'👂 最後《さいご》まで 聞《き》こう'} />　<span>{'💜'.repeat(heart)}{'🤍'.repeat(LISTEN.length - heart)}</span></div>
    <div className={'bubble' + (sad ? ' sad' : '')}>
      <div className="bwho">🦙 カーギー</div>
      {sad ? <div><R t={'……。（最後《さいご》まで 聞《き》いて ほしいな）'} /></div> : <div key={i} className="pop"><R t={LISTEN[i]} /></div>}
    </div>
    <div className="lopts">{opts.map(o => <button key={o.t} className="opt" onClick={() => pick(o)}><span className="ol"><R t={o.t} /></span></button>)}</div>
  </div>
}

// ===== ごきげん ミニゲーム（ハーリー） =====
const SPIKES = ['うるさい！', 'ほっとけ！', 'ねむいんだよ！', 'しらない！', 'あっち いけ！', 'もう いや！', 'うるさいって！', 'ふん！']
function SmileGame() {
  const s = useStore()
  const [items, setItems] = useState([]), spawned = useRef(0), miss = useRef(0), done = useRef(false), [, tick] = useState(0)
  useEffect(() => {
    const t0 = performance.now()
    const iv = setInterval(() => {
      const now = performance.now()
      setItems(list => {
        let L = list
        if (spawned.current < SPIKES.length && now - t0 > spawned.current * 1100 + 600) {
          const id = spawned.current++; L = [...L, { id, x: (id % 2 ? 72 : 28) + (Math.random() - .5) * 8, born: now, state: 'spike', text: SPIKES[id] }]
        }
        L = L.map(it => {
          if (it.state === 'spike' && now - it.born > 3600) { miss.current++; sfx('hit'); return { ...it, state: 'hit', at: now } }
          return it
        }).filter(it => it.state === 'spike' || now - it.at < 700)
        return L
      })
      tick(x => x + 1)
    }, 50)
    return () => clearInterval(iv)
  }, [])
  useEffect(() => {
    if (!done.current && spawned.current >= SPIKES.length && items.length === 0) { done.current = true; setTimeout(() => finishMini('harly', miss.current), 300) }
  })
  const tap = it => {
    if (it.state !== 'spike') return
    if (get().g.sero < 8) { sfx('ng'); toast('☀️セロトニンが たりない！'); return }
    addG('sero', -8); sfx('pop'); setItems(L => L.map(x => x.id === it.id ? { ...x, state: 'flower', at: performance.now() } : x))
  }
  const low = s.g.sero < 8
  return <div className="mini smile">
    <div className="mhead"><R t={'😊 トゲトゲの 言葉《ことば》を タップして お花《はな》に！'} />　☀️{s.g.sero}</div>
    <div className="field">
      {items.map(it => {
        const k = Math.min(1, (performance.now() - it.born) / 3600)
        const st = { left: it.x + '%', top: (8 + k * 62) + '%' }
        if (it.state !== 'spike') return <div key={it.id} className={'spike ' + it.state} style={st} aria-hidden="true">{it.state === 'flower' ? '🌼' : '💥'}</div>
        return <button key={it.id} className="spike spike" style={st} onPointerDown={() => tap(it)}>🌵<small><R t={it.text} /></small></button>
      })}
      <div className="me">😊</div>
    </div>
    {low && <button className="opt warn" onClick={() => abortMini('ごきげんで いるには ☀️セロトニンが いるよ。ベンチで ひなたぼっこ して ためてから、もう一度《いちど》 ハーリーに 話《はな》しかけよう。')}><R t={'☀️ ひなたぼっこ に 行《い》く'} /></button>}
  </div>
}

function RunnerHUD() {
  const s = useStore()
  const sw = useRef(null)
  if (s.scene !== 'sns' || s.sub !== 'run' || !s.run) return null
  const r = s.run, SH = [['🛡️', '安心《あんしん》'], ['🤝', 'しんらい'], ['👑', 'そんげん']]
  return <div className={'runner' + (r.over ? ' over' : '')}
    onPointerDown={e => { sw.current = e.clientX }}
    onPointerUp={e => { if (sw.current != null) { const dx = e.clientX - sw.current; if (Math.abs(dx) > 40) runMove(dx > 0 ? 1 : -1) } sw.current = null }}>
    <div className="rtop">
      <div className="shields">{SH.map(([e, l], i) => <span key={l} className={i < r.shields ? '' : 'lost'}>{e}<small><R t={l} /></small></span>)}</div>
      <div className="rtime">⏱ {Math.max(0, Math.ceil(30 - r.t))}</div>
    </div>
    <div className="likem"><span>❤️ いいね</span><div className="lb"><div className="lf" style={{ width: Math.min(100, r.like) + '%' }} /></div>{r.over && <b>もっと もっと…</b>}</div>
    <div className="lanes">
      <button onPointerDown={e => { e.stopPropagation(); runMove(-1) }}>◀</button>
      <button onPointerDown={e => { e.stopPropagation(); runMove(1) }}>▶</button>
    </div>
  </div>
}

function DominoUI() {
  const s = useStore()
  if (s.scene !== 'domino' || s.sub !== 'ready' || s.dialog) return null
  return <div className="center-btn"><button className="big" onClick={() => { initAudio(); pushDomino() }}>👉 さいしょの ドミノを おす</button></div>
}

function Overlays() {
  const s = useStore()
  return <>
    {s.fade === 'zzz' && <div className="fade"><div>🌙 Zzz…</div></div>}
    {s.toast && <div className="toast" key={s.toast.id}><R t={s.toast.msg} /></div>}
    {s.newBadge && (() => { const b = BADGES.find(x => x.id === s.newBadge); return <div className="badgepop"><span>{b.icon}</span><div><small>バッジ ゲット！</small><R t={b.name} /></div></div> })()}
  </>
}

function Result() {
  const s = useStore()
  if (s.scene !== 'result') return null
  const total = Object.values(s.stars).reduce((a, b) => a + b, 0)
  const pr = PROMISES.find(p => p.value === s.promise)
  const ch = [['c1', '自分《じぶん》を 整《ととの》える'], ['c2', '町《まち》の こまった'], ['c3', 'スマホの 中《なか》'], ['c4', '思《おも》いの 灰《はい》']]
  return <div className="result">
    <ScrollHint className="rscroll" after={<div className="rbtns">
        <button className="big" onClick={() => { sfx('ok'); startGame() }}>🔁 もういちど</button>
        <button className="sub" onClick={() => { sfx('tap'); set({ scene: 'title', sub: null }) }}>🏠 タイトルへ</button>
      </div>}>
    <div className="rcard">
      <div className="rhead">🌺 へいわの やくそくカード 🌺</div>
      {pr && <div className="promise"><span>{pr.icon}</span><div><small>あしたから やって みること</small><b><R t={pr.label} /></b></div></div>}
      <div className="stars">{ch.map(([k, l]) => <div key={k}><R t={l} /><b>{'⭐'.repeat(s.stars[k] || 1)}{'☆'.repeat(3 - (s.stars[k] || 1))}</b></div>)}</div>
      <div className="rtotal">ほし {total} / 12</div>
      <div className="badges">{BADGES.map(b => <div key={b.id} className={s.badges.includes(b.id) ? 'on' : ''}><span>{b.icon}</span><small><R t={b.name} /></small></div>)}</div>
      <div className="rmsg"><R t={'人権《じんけん》とは、自分《じぶん》も 相手《あいて》も 大切《たいせつ》に して、ともに 生《い》きる 力《ちから》。\nこまった ときは 👂聞《き》く・😊ごきげん・🤲May I help you？'} /></div>
      <div className="credit"><R t={'アルパカすく〜るが 行《おこな》った 人権《じんけん》の 授業《じゅぎょう》を もとに 作《つく》りました。\nキャラクター・できごとは 作《つく》り話《ばなし》です。'} /></div>
    </div>
    </ScrollHint>
  </div>
}

function Minis() {
  const s = useStore()
  if (!s.mini || s.dialog) return null
  if (s.mini.type === 'listen') return <ListenGame />
  if (s.mini.type === 'smile') return <SmileGame />
  return null
}

export default function App() {
  const scene = useStore().scene
  useEffect(() => {
    const kd = e => { rt.keys[e.key] = true; if (e.key === ' ') { const s = get(); if (s.near) act(s.near); else if (rt.jumpT <= 0) { rt.jumpT = .55; sfx('jump'); onJump() } } if (e.key === 'ArrowLeft') runMove(-1); if (e.key === 'ArrowRight') runMove(1) }
    const ku = e => { rt.keys[e.key] = false }
    const vv = () => { const h = window.visualViewport ? window.visualViewport.height : window.innerHeight; if (!window.visualViewport || window.visualViewport.scale <= 1.01) document.documentElement.style.setProperty('--app-height', h + 'px') }
    const resume = () => initAudio()
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku)
    window.visualViewport?.addEventListener('resize', vv); window.addEventListener('resize', vv); vv()
    window.addEventListener('pointerdown', resume, { once: false })
    return () => { window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('pointerdown', resume) }
  }, [])
  return <div className="app">
    <Canvas className="cv" dpr={[1, 2]} camera={{ fov: 50, position: [20, 15, 20], near: .1, far: 200 }} gl={{ antialias: true }}>
      <World />
    </Canvas>
    <Gauges />
    {scene !== 'title' && <MuteBtn />}
    {scene !== 'title' && scene !== 'result' && <HomeBtn />}
    <TaskPanel /><TownPanel />
    <Controls />
    <DominoUI />
    <RunnerHUD />
    <Minis />
    <Choice />
    <Dialog />
    <Overlays />
    {scene === 'title' && <Title />}
    <Result />
  </div>
}
