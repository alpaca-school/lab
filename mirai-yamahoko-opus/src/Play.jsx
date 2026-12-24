import React, { useEffect, useRef, useState } from 'react'
import * as A from './audio.js'
import { DECO, MIRAI, TALK } from './data.js'
import { S, T, Btn, Panel, Pin3, Touch, Hand, Ic, Meter, near, game } from './ui.jsx'
const HALF = Math.PI / 2
// 1かいの なぞりで 1ど だけ とどく
const useSwipe = (test, hit) => { const s = useRef(null); return { onDown: (x, y) => { s.current = [x, y] }, onMove: (x, y) => { if (s.current && test(x - s.current[0], y - s.current[1])) { s.current = null; hit() } }, onUp: () => { s.current = null } } }

/* 1 くむ */
export function Build({ done }) {
  const [n, setN] = useState(0), [r, setR] = useState(0), [k, setK] = useState(0), [msg, setMsg] = useState(''), [hold, setHold] = useState(false), miss = useRef(0), nr = useRef(0), rr = useRef(0), kk = useRef(0), ang = useRef(null), snd = useRef(0)
  const over = r >= 4, order = [0, 1, 3, 2]
  useEffect(() => { A.setMode('calm'); S(st => { st.set('workshop', 'room'); st.hoko(0, 0, true); st.H.setDeco({}); st.shot({ look: [0, 3.2, 1], dir: [.12, .42, 1], w: 8.4, h: 9 }, true); st.saraba(-3.9, 0, 1.6, .5, {}) }) }, [])
  useEffect(() => { S(st => { st.H.setBuild({ pillars: n, ropes: r, prog: k, done: over }); st.piles(4 - n); st.spot(n < 4 ? st.socket(n) : null) }) }, [n, r, k, over])
  useEffect(() => { if (n < 4) return; S(st => { if (over) { st.shot({ look: [0, 6.6, 0], dir: [.3, .16, 1], w: 9, h: 15.5, k: 1.8 }); st.party(2.5); st.saraba(-3.6, 0, 2.4, .4, { hop: true, fan: true }) } else { const j = st.joint(r), sx = Math.sign(j.x), sz = Math.sign(j.z); st.shot({ look: [j.x, j.y, j.z], dir: [sx * .75, .25, sz], w: 3, h: 3.2, k: 2.6 }) } }) }, [n >= 4, r])
  const put = () => { if (nr.current >= 4) return; nr.current++; miss.current = 0; A.sfx('wood'); setMsg(''); setN(nr.current) }
  const wind = v => { if (rr.current >= 4) return; kk.current += v; if (performance.now() - snd.current > 130) { snd.current = performance.now(); A.sfx('rope') } if (kk.current >= 1) { kk.current = 0; ang.current = null; rr.current++; setR(rr.current); setK(0); A.sfx(rr.current === 4 ? 'clear' : 'good') } else setK(kk.current) }
  const auto = () => { let c = 0; const f = () => { wind(.09); if (++c < 6 && kk.current > 0) setTimeout(f, 45) }; f() }
  if (n < 4) return <><Touch label="柱を もって 光る ところへ はこぶ" onDown={(x, y) => { setHold(true); S(st => st.log(true, x, y)) }} onMove={(x, y) => S(st => st.log(true, x, y))} onUp={(x, y) => { setHold(false); S(st => { st.log(false); if (x === null) return; if (near(st, st.socket(nr.current).setY(3), x, y, 105) || miss.current >= 2) put(); else { miss.current++; A.sfx('soft'); setMsg('{光|ひか}って いる ところまで はこぼう。') } }) }}>{n === 0 && !hold && <Hand kind="up" />}</Touch>
    <Pin3 className="target" at={st => st.socket(Math.min(3, n)).setY(1.9)}><b>ここ</b></Pin3>
    <Panel say={msg || '{木|き}の はしらを、{光|ひか}る ところへ はこぼう！'}><div className="row mid"><Meter v={n} n={4} /><Btn quiet go="pillar" s="ボタンで {立|た}てる" onClick={put} /></div></Panel></>
  if (!over) return <><Touch label="つなぎ目を 指で くるくる なぞる" onDown={() => { ang.current = null }} onMove={(x, y) => S(st => { const [a, b] = st.project(st.joint(rr.current)), q = st.canvas.getBoundingClientRect(), t = Math.atan2(y - q.top - b, x - q.left - a); if (ang.current !== null) { let v = t - ang.current; if (v > Math.PI) v -= 6.2832; if (v < -Math.PI) v += 6.2832; if (Math.abs(v) < 1.6) wind(Math.abs(v) / 12.6) } ang.current = t })} onUp={() => { ang.current = null }} />
    <Pin3 className="spin" at={st => st.joint(Math.min(3, r))}><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" /><circle className="p" cx="60" cy="60" r="50" pathLength="1" style={{ strokeDasharray: `${k} 1` }} /></svg>{r === 0 && k < .3 && <Hand kind="circle" />}</Pin3>
    <Panel say="くぎは {使|つか}わないよ。なわを ゆびで くるくる まこう！"><div className="row mid"><Meter v={r} n={4} /><Btn quiet go="rope" s="ボタンで まく" onClick={auto} /></div></Panel></>
  return <Panel say="なわで しばって、くみあがった！ これを「なわがらみ」と いうよ。"><Btn go="next" className="main" s="かざりを つける" onClick={done} /></Panel>
}

/* 2 かざる */
const FULL = { look: [0, 6.6, 0], dir: [.42, .16, 1], w: 9, h: 15.5, k: 2.4 }
const CLOSE = { roof: { look: [0, 6, 0], dir: [.45, .42, 1], w: 7, h: 6, k: 2.6 }, cloth: { look: [0, 3.1, 0], dir: [.55, .14, 1], w: 6.4, h: 5.4, k: 2.6 }, top: { look: [0, 11.6, 0], dir: [.3, -.08, 1], w: 5, h: 6, k: 2.6 } }
export function Deco({ pick, setPick, special, done }) {
  const [tab, setTab] = useState('roof'), [end, setEnd] = useState(false), names = { roof: 'やね', cloth: 'かざりの ぬの', top: 'てっぺん' }, ks = Object.keys(names), say = { roof: 'やねの {色|いろ}を えらぼう。', cloth: 'まわりに かける ぬのを えらぼう。', top: 'いちばん {上|うえ}の かざりを えらぼう。' }
  useEffect(() => { A.setMode('calm'); S(st => { st.set('workshop', 'room'); st.hoko(0, 0, true); st.H.setBuild({}); st.saraba(-3.7, 0, 2.6, .4, { fan: true }) }) }, [])
  useEffect(() => { S(st => st.H.setDeco(pick)) }, [pick]); useEffect(() => { S(st => { st.shot(end ? FULL : CLOSE[tab]); if (end) st.party(3) }) }, [tab, end])
  if (end) return <Panel say="できた！ {山鉾|やまほこ}は「{動|うご}く {美|び}じゅつ{館|かん}」と よばれて いるよ。"><div className="row"><Btn go="again" s="えらびなおす" onClick={() => setEnd(false)} /><Btn go="next" className="main" s="{町|まち}へ {出|だ}す" onClick={done} /></div></Panel>
  const opts = DECO[tab].filter(o => !o.special || special), i = ks.indexOf(tab)
  return <Panel say={say[tab]}><div className="tabs">{ks.map(k => <button type="button" key={k} data-go={'tab-' + k} aria-pressed={k === tab} className={k === tab ? 'on' : ''} onClick={() => { A.sfx('tap'); setTab(k) }}>{names[k]}{pick[k] && <Ic n="check" s={14} />}</button>)}</div>
    <div className="opts">{opts.map(o => <button type="button" key={o.id} data-go={'opt-' + o.id} aria-pressed={pick[tab] === o.id} className={'opt' + (pick[tab] === o.id ? ' on' : '')} onClick={() => { A.unlock(); A.sfx('good'); setPick({ ...pick, [tab]: o.id }) }}>{o.c ? <i style={{ background: o.c }} /> : <Ic n={o.id} s={32} />}<T s={o.name} /></button>)}</div>
    <Btn go="ok" className="main" disabled={!pick[tab]} s={i < 2 ? 'つぎへ' : 'これで できあがり'} onClick={() => { if (i < 2) setTab(ks[i + 1]); else { A.sfx('clear'); setEnd(true) } }} /></Panel>
}

/* 3 ひく：はじめは ひとり → みんなを よぶ → おはやしに 合わせて ひく */
const NEED = 8
export function Pull({ pick, done }) {
  const [ph, setPh] = useState(0), [n, setN] = useState(0), [msg, setMsg] = useState(''), [help, setHelp] = useState(false), nr = useRef(0), miss = useRef(0), used = useRef(-1), ring = useRef(null), phr = useRef(0); phr.current = ph
  const VIEW = { follow: 'hoko', look: [6, 5.5, 0], dir: [1, .3, .12], w: 8, h: 17.6, k: 2.2 }
  useEffect(() => { A.setMode('calm'); S(st => { st.set('kyoto', 'dusk'); st.hoko(-26, HALF, true); st.H.setBuild({}); st.H.setDeco(pick); st.shot(VIEW, true); st.ropes(true); st.saraba(-20.2, .05, 0, -HALF) }); return () => A.setMode('calm') }, [])
  useEffect(() => { if (ph !== 2) return; A.setMode('fest'); let raf; const f = () => { const { f: k } = A.beat(), el = ring.current; if (el) { const q = Math.min(1, k / .75); el.style.setProperty('--s', 2.5 - 1.5 * q); const now = k > .52; el.classList.toggle('now', now); S(st => { st.st.cue = now }) } raf = requestAnimationFrame(f) }; f(); return () => { cancelAnimationFrame(raf); S(st => { st.st.cue = false }) } }, [ph])
  const alone = () => { A.sfx('creak'); S(st => { st.st.alone = .9; st.tug(.35) }); setTimeout(() => { if (phr.current === 0) setPh(1) }, 950) }
  const call = () => { A.sfx('good'); S(st => { st.team(12); st.ride(true) }); setPh(2) }
  const pull = btn => {
    if (nr.current >= NEED) return; const { i, f } = A.beat(); if (used.current === i) return; used.current = i
    if (help || f > .5) { miss.current = 0; nr.current++; setN(nr.current); setMsg(['それっ！ {動|うご}いた！', 'いいぞ！ いきが {合|あ}って いる！', 'よいしょ！ すすんだ！'][nr.current % 3]); A.sfx('pull'); S(st => { st.tug(1); st.hoko(-26 + nr.current * 3.25, HALF) }); if (nr.current >= NEED) setTimeout(() => { A.sfx('clear'); S(st => { st.party(3.5); st.shot({ ...VIEW, look: [5, 6, 0], w: 9, h: 18 }) }); setPh(3) }, 900) }
    else { miss.current++; A.sfx('soft'); setMsg('すこし {早|はや}いよ。わが {重|かさ}なるまで {待|ま}ってね。'); used.current = -1; if (miss.current >= 3) { setHelp(true); setMsg('いっしょに ひくよ。いつでも だいじょうぶ！') } }
  }
  // ボタンは つぎの 拍に 合わせて ひいて くれる
  const later = useRef(0), pullBtn = () => { const { f } = A.beat(); clearTimeout(later.current); if (f > .52) pull(); else later.current = setTimeout(pull, (.56 - f) * A.PERIOD) }
  useEffect(() => () => clearTimeout(later.current), [])
  const sw = useSwipe((x, y) => y > 34, () => (phr.current === 0 ? alone() : phr.current === 2 && pull()))
  if (ph === 3) return <Panel say="{本物|ほんもの}の {大|おお}きな {鉾|ほこ}は やく 12トン。40〜50{人|にん}で ひくよ。みんなの {力|ちから}だね！"><Btn go="next" className="main" s="{交差点|こうさてん}に {着|つ}いた！" onClick={done} /></Panel>
  return <><Touch label="つなを 下へ ひく" {...sw}>{ph === 0 && <Hand kind="down" />}{ph === 2 && <div className={'ring' + (help ? ' help' : '')} ref={ring}><i /><span /><b>いま！</b></div>}{ph === 2 && n < 2 && <Hand kind="down low" />}</Touch>
    {ph === 0 && <Panel say="ひとりで {動|うご}かせるかな？ {画面|がめん}を {下|した}へ なぞって ひいて みよう。"><Btn quiet go="alone" s="ボタンで ひく" onClick={alone} /></Panel>}
    {ph === 1 && <Panel say="びくとも しない！ どうしたら {動|うご}くかな？"><Btn quiet go="call" className="main" onClick={call}><Ic n="people" s={28} /><T s="{町|まち}の みんなを よぶ" /></Btn></Panel>}
    {ph === 2 && <Panel say={msg || 'わが {重|かさ}なったら、つなを {下|した}へ ひこう！'}><div className="row mid"><Meter v={n} n={NEED} /><Btn quiet go="pull" s="ボタンで ひく" onClick={pullBtn} /></div></Panel>}</>
}

/* 4 まわす：竹を しく → 水を まく → ためて まわす */
export function Turn({ pick, done }) {
  const [ph, setPh] = useState(0), [b, setB] = useState(0), [w, setW] = useState(0), [full, setFull] = useState(false), [q, setQ] = useState(0), [ch, setCh] = useState(0), [msg, setMsg] = useState(''), [hold, setHold] = useState(false)
  const br = useRef(0), wr = useRef(0), fr = useRef(0), qr = useRef(0), cr = useRef(0), miss = useRef(0), lp = useRef(null), sx = useRef(null), timer = useRef(0), tm = useRef(0), live = useRef(true)
  useEffect(() => { live.current = true; A.setMode('calm'); S(st => { st.set('kyoto', 'dusk'); st.hoko(0, HALF, true); st.H.setBuild({}); st.H.setDeco(pick); st.saraba(5, .05, 1.2, -1, {}); st.bamboo(0); st.wet(0) }); return () => { live.current = false; clearInterval(timer.current) } }, [])
  useEffect(() => { S(st => { if (ph === 0) st.shot({ look: [2.2, 1.6, .6], dir: [-.06, 1.15, 1], w: 9, h: 7.4 }, b === 0); if (ph === 1) { st.shot({ look: [3, .9, 1.4], dir: [-.06, 1.15, 1], w: 9.6, h: 7.6 }); st.bucket(true); st.spot(null); st.saraba(7.2, .05, -1.8, -.6) } if (ph === 2) { st.bucket(false); st.ropes(false); st.ride(true); st.shot({ look: [0, 5.8, 0], dir: [.18, .4, 1], w: 9.5, h: 15.5 }); A.setMode('fest') } if (ph === 3) { st.party(4); st.shot({ look: [0, 6.4, 0], dir: [.3, .2, 1], w: 9, h: 15.5, k: 1.6 }) } }) }, [ph])
  useEffect(() => { S(st => { st.bamboo(b); if (ph === 0 && b < 3) st.spot(st.bamPos(b)) }) }, [b, ph]); useEffect(() => { S(st => st.wet(w)) }, [w])
  const lay = () => { if (br.current >= 3) return; br.current++; miss.current = 0; A.sfx('wood'); setMsg(''); setB(br.current); if (br.current === 3) setTimeout(() => live.current && setPh(1), 700) }
  const scoop = () => { if (fr.current > 0) return; fr.current = 1; setFull(true); A.sfx('water') }
  const pour = (v, p) => { if (fr.current <= 0 || wr.current >= 1) return; fr.current -= v; wr.current = Math.min(1, wr.current + v * .5); setW(wr.current); S(st => st.splash(p || st.bamPos(1), v > .3 ? 26 : 5)); if (performance.now() - tm.current > 160) { tm.current = performance.now(); A.sfx('water') } if (fr.current <= 0) { fr.current = 0; setFull(false) } if (wr.current >= .99) { A.sfx('good'); setTimeout(() => live.current && setPh(2), 800) } }
  const yaw = v => S(st => st.hoko(0, HALF + v * HALF))
  const turnOne = () => { qr.current++; setQ(qr.current); cr.current = 0; setCh(0); clearInterval(timer.current); sx.current = null; A.sfx('pull'); yaw(qr.current / 3); S(st => st.tug(1)); setMsg(''); if (qr.current >= 3) setTimeout(() => { if (live.current) { A.sfx('clear'); setPh(3) } }, 900) }
  const charge = () => { clearInterval(timer.current); cr.current = miss.current >= 3 ? 1 : 0; setCh(cr.current); if (cr.current < 1) A.sfx('creak'); timer.current = setInterval(() => { cr.current = Math.min(1, cr.current + .07); setCh(cr.current); S(st => st.tug(.25)); if (cr.current >= 1) { clearInterval(timer.current); A.sfx('good'); S(st => { st.st.cue = true }); setTimeout(() => S(st => { st.st.cue = false }), 900) } }, 50) }
  const autoTurn = () => { if (qr.current >= 3 || (cr.current > 0 && cr.current < 1)) return; charge(); setTimeout(() => { if (live.current && qr.current < 3) turnOne() }, 950) }
  if (ph === 0) return <><Touch label="竹を 光る ところへ はこぶ" onDown={(x, y) => { setHold(true); S(st => st.bamHold(true, x, y)) }} onMove={(x, y) => S(st => st.bamHold(true, x, y))} onUp={(x, y) => { setHold(false); S(st => { st.bamHold(false); if (x === null || br.current >= 3) return; if (near(st, st.bamPos(br.current), x, y, 100) || miss.current >= 2) lay(); else { miss.current++; A.sfx('soft'); setMsg('{車|くるま}の {前|まえ}の {光|ひか}る ところへ はこぼう。') } }) }}>{b === 0 && !hold && <Hand kind="up" />}</Touch>
    {b < 3 && <Pin3 className="target" at={st => st.bamPos(b)}><b>ここ</b></Pin3>}
    <Panel say={msg || '{角|かど}を まがるよ。わった {竹|たけ}を {車|くるま}の {前|まえ}に しこう！'}><div className="row mid"><Meter v={b} n={3} /><Btn quiet go="bamboo" s="ボタンで しく" onClick={lay} /></div></Panel></>
  if (ph === 1) return <><Touch label="ひしゃくで 水を くみ、竹に まく" onDown={(x, y) => { lp.current = [x, y]; S(st => { st.ladle(x, y, fr.current > 0); if (near(st, st.bucketPos(), x, y, 72)) scoop() }) }} onMove={(x, y) => S(st => { st.ladle(x, y, fr.current > 0); if (near(st, st.bucketPos(), x, y, 66)) scoop(); else if (fr.current > 0 && st.vec().distanceTo && Math.abs(st.ladlePos().x - 1.75) < 3 && Math.abs(st.ladlePos().z) < 3.8) { const v = Math.hypot(x - lp.current[0], y - lp.current[1]); if (v > 7) { pour(Math.min(.12, v / 260), st.ladlePos().setY(.6)); lp.current = [x, y] } } else lp.current = [x, y] })} onUp={() => S(st => st.ladleHome(fr.current > 0))} />
    <Pin3 className={'target' + (full ? ' off' : '')} at={st => st.bucketPos()}><b>くむ</b></Pin3><Pin3 className={'target' + (full ? '' : ' off')} at={st => st.bamPos(1)}><b>まく</b></Pin3>
    <Panel say={full ? '{竹|たけ}の {上|うえ}で ゆびを {動|うご}かして、{水|みず}を まこう！' : 'おけに さわって、ひしゃくで {水|みず}を くもう。'}><div className="row mid"><div className="bar" role="img" aria-label={`水 ${Math.round(w * 100)}%`}><i style={{ width: w * 100 + '%' }} /></div><Btn quiet key={full ? 'a' : 'b'} go="water" s={full ? 'ボタンで まく' : 'ボタンで くむ'} onClick={() => { if (!full) { scoop(); S(st => st.ladleHome(true)) } else { S(st => st.ladleHome(false)); pour(1) } }} /></div></Panel></>
  if (ph === 2) return <><Touch label="長くおして ためてから、左へ なぞる" onDown={x => { sx.current = x; charge() }} onMove={x => { if (sx.current === null) return; const v = (sx.current - x) / 110; if (cr.current >= 1) { if (v > 0) yaw((qr.current + Math.min(1, v)) / 3); if (v >= 1) turnOne() } else if (Math.abs(v) > .35) { sx.current = null; clearInterval(timer.current); cr.current = 0; setCh(0); miss.current++; A.sfx('soft'); setMsg('ゆびを おいたまま、{力|ちから}を ためてからね。') } }} onUp={() => { clearInterval(timer.current); if (sx.current !== null) { yaw(qr.current / 3); if (cr.current < 1) { miss.current++; setMsg('ゆびを はなさずに、{長|なが}く おして みよう。') } } sx.current = null; cr.current = 0; setCh(0) }}>
    <div className={'charge' + (ch >= 1 ? ' go' : '')}><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" /><circle className="p" cx="60" cy="60" r="50" pathLength="1" style={{ strokeDasharray: `${ch} 1` }} /></svg><b>{ch >= 1 ? 'エンヤラヤー！' : ch > 0 ? 'ヨーイ…' : 'おす'}</b>{ch >= 1 && <Hand kind="left" />}</div></Touch>
    <Panel say={ch >= 1 ? 'いまだ！ ゆびを {左|ひだり}へ なぞろう！' : msg || '{画面|がめん}を {長|なが}く おして {力|ちから}を ため、{左|ひだり}へ なぞろう！'}><div className="row mid"><Meter v={q} n={3} /><Btn quiet go="turn" s="ボタンで まわす" onClick={autoTurn} /></div></Panel></>
  return <Panel say="{辻回|つじまわ}し せいこう！ 90{度|ど} まがったよ。{竹|たけ}と {水|みず}で すべらせるんだね。"><Btn go="next" className="main" s="みらい{鉾|ほこ}へ" onClick={done} /></Panel>
}

/* 5 みらい鉾 */
export function Mirai({ pick, choice, setChoice, act, setAct, setPhoto, done }) {
  const [ph, setPh] = useState(0), [n, setN] = useState(0), [msg, setMsg] = useState(''), nr = useRef(0), [talk, setTalk] = useState(0), used = useRef(0), peek = useRef(0)
  const VIEW = { follow: 'hoko', look: [4.2, 6.2, .8], dir: [1, .32, .1], w: 9.5, h: 18, k: 2 }
  useEffect(() => { A.setMode('oki'); S(st => { st.set('okinawa', 'day'); st.hoko(-26, HALF, true); st.H.setBuild({}); st.H.setDeco(pick); st.effects([]); st.team(12, true); st.ride(true); st.shot({ ...VIEW, look: [2.6, 5.9, .8] }, true) }); return () => { clearTimeout(peek.current); A.setMode('calm') } }, [])
  useEffect(() => { S(st => { st.H.setMirai(choice); st.effects(choice) }) }, [choice])
  useEffect(() => { const i = setInterval(() => setTalk(t => t + 1), 2600); return () => clearInterval(i) }, [])
  const tap = m => { A.unlock(); if (choice.includes(m.id)) { A.sfx('tap'); setChoice(choice.filter(x => x !== m.id)); setMsg('') } else if (choice.length < 3) { A.sfx('good'); setChoice([...choice, m.id]); setMsg(m.change); clearTimeout(peek.current); const q = { umi: { look: [-3, 1.6, 9.5], dir: [1, .5, -.3], w: 11, h: 9 }, mori: { look: [-4, 3.6, -15], dir: [1, .5, .5], w: 12, h: 10 } }[m.id]; const wide = { ...VIEW, look: [2.6, 5.9, .8] }; S(st => { st.shot(q ? { follow: 'hoko', k: 2.6, ...q } : wide); if (q) peek.current = setTimeout(() => st.shot(wide), 2300) }) } else { A.sfx('soft'); setMsg('3つ えらんだよ。かえる ときは、えらんだ ものを もう1{回|かい} タップ。') } }
  const pull = () => { if (nr.current >= 6 || performance.now() - used.current < 650) return; used.current = performance.now(); nr.current++; setN(nr.current); A.sfx('pull'); S(st => { st.tug(1); st.hoko(-26 + nr.current * 6, HALF) }); if (nr.current === 6) setTimeout(() => { A.sfx('clear'); S(st => { st.party(5); st.shot({ follow: 'hoko', look: [1, 7.2, .6], dir: [1, .2, -.12], w: 9, h: 17.6, k: 1.8 }) }); setPh(3) }, 1300) }
  const sw = useSwipe((x, y) => y > 34, pull), end = () => { S(st => setPhoto(st.photo())); done() }
  const bub = choice.includes('kotoba') && game.stage && ph !== 1 && <Pin3 className="bubble" at={st => { const p = st.talkers().map(m => m.position).filter(p => Math.abs(p.x - st.st.x - 2) < 11)[talk % 2]; return p ? st.vec(p.x, 2.9, p.z) : null }}><span>{TALK[talk % 3]}</span></Pin3>
  if (ph === 0) return <>{bub}<Panel className="tall" say={msg || 'ここは {沖縄|おきなわ}。みらいに {残|のこ}したい ものを 3つ えらぼう！'}><div className="grid2 six">{MIRAI.map(m => <button type="button" key={m.id} data-go={'pick-' + m.id} aria-pressed={choice.includes(m.id)} className={'chip big' + (choice.includes(m.id) ? ' cur' : '')} style={{ '--c': m.c }} onClick={() => tap(m)}><Ic n={m.id} s={26} /><span><T s={m.name} />{m.sub && <small><T s={m.sub} /></small>}</span></button>)}</div>
    <Btn go="ok" className="main" disabled={choice.length < 3} s={choice.length < 3 ? `あと ${3 - choice.length}つ` : 'これに きめた！'} onClick={() => { clearTimeout(peek.current); S(st => st.shot({ ...VIEW, look: [2.6, 5.9, .8] })); setPh(1) }} /></Panel></>
  if (ph === 1) return <Panel say="{町|まち}の {人|ひと}「それを {守|まも}るために、きょう {何|なに}が できる？」"><div className="list">{MIRAI.filter(m => choice.includes(m.id)).map(m => <button type="button" key={m.id} data-go={'act-' + m.id} aria-pressed={act === m.id} className={'chip big' + (act === m.id ? ' cur' : '')} style={{ '--c': m.c }} onClick={() => { A.sfx('good'); setAct(m.id) }}><Ic n={m.id} s={24} /><T s={m.act} /></button>)}</div><Btn go="ok" className="main" disabled={!choice.includes(act)} s="みらい{鉾|ほこ}を ひく！" onClick={() => { setPh(2); S(st => st.shot(VIEW)) }} /></Panel>
  if (ph === 2) return <>{bub}<Touch label="つなを 下へ ひく" {...sw}>{n === 0 && <Hand kind="down" />}</Touch><Panel say={n >= 3 ? '{旗頭|はたがしら}が {出|で}て きた！ {沖縄|おきなわ}にも、みんなで ささえる まつりが あるよ。' : '{画面|がめん}を {下|した}へ なぞって、みらい{鉾|ほこ}を ひこう！'}><div className="row mid"><Meter v={n} n={6} /><Btn quiet go="pull" s="ボタンで ひく" onClick={pull} /></div></Panel></>
  return <>{bub}<Panel say="みんなで {残|のこ}したい みらいが、{町|まち}を {通|とお}ったよ！"><Btn go="next" className="main" s="カードを {見|み}る" onClick={end} /></Panel></>
}
