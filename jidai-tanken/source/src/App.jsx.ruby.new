import React, { useEffect, useReducer, useRef } from 'react'
import { Engine } from './engine.js'
import { Audio } from './audio.js'
import { R, plain } from './ruby.jsx'
import * as D from './data.js'
import kagiSvg from '../../../shared/characters/2d/kagi.svg?raw'

const KEY = 'jidai-tanken-ryukyu-v1'
const QA = /[?&]qa=1/.test(location.search)
const blank = () => ({ shards: [], placed: [null, null, null, null, null], cards: [], stars: {}, seeds: {}, finished: false })
function loadSave() { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch (e) { return blank() } }
function persist(s) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { /* 保存できなくても あそべる */ } }

const HUB_DOORS = D.TOWN_ORDER.map((id, i) => ({
  id: 'door-' + id, town: id, pos: { x: -5.2 + i * 2.6, z: -3.6 },
  color: parseInt(D.SHARDS[D.TOWNS[id].shard].color.slice(1), 16),
  label: { sengoku: 'さんざん', qin: 'しょうはし', san: 'しょうえん', sou: 'しょうしん', ryu: 'おうこくの へんか' }[id]
}))
const HUB_SLOTS = [0, 1, 2, 3, 4].map(i => ({ pos: { x: -4.8 + i * 2.4, z: 2.2 } }))
const BGM = { hub: ['ryukyu', 261.6], sengoku: ['ryukyu', 220], qin: ['ryukyu', 261.6], san: ['ryukyu', 293.7], sou: ['ryukyu', 246.9], ryu: ['ryukyu', 261.6], okinawa: ['ryukyu', 293.7] }

// ---------- ゲームの流れ ----------
function toast(G, text, ms = 7000) {
  G.toast = text; clearTimeout(G.toastT)
  if (ms) G.toastT = setTimeout(() => { G.toast = ''; G.bump() }, ms)
  G.bump()
}
function say(G, speaker, lines, buttons = null, after = null, kagi = false) {
  G.dialog = { speaker, lines: [].concat(lines), idx: 0, buttons, after, kagi }
  G.engine.setPaused(true); G.bump()
}
function closeDialog(G) {
  const a = G.dialog && G.dialog.after
  G.dialog = null; if (G.engine) G.engine.setPaused(false); G.bump(); if (a) a()
}
function gainCard(G, cardId) {
  if (!cardId || G.save.cards.includes(cardId)) return
  G.save.cards.push(cardId); persist(G.save)
  G.newCard = D.CARDS[cardId].title; G.bump()
}

function enterHub(G) {
  const e = G.engine, s = G.save
  G.mode = 'hub'; G.sel = null; G.clear = null; G.hintOpen = false
  e.loadHub({
    doors: HUB_DOORS.map(d => ({ ...d, done: s.shards.includes(D.TOWNS[d.town].shard) })),
    gate: { pos: { x: 0, z: -7.2 }, open: s.placed.every(Boolean) }, slots: HUB_SLOTS
  })
  HUB_DOORS.forEach(d => e.setDone(d.id, false))
  s.placed.forEach((sid, i) => e.setSlotShard(i, sid ? D.SHARDS[sid] : null))
  e.setGate(s.placed.every(Boolean))
  HUB_DOORS.forEach(d => e.setMarker(d.id, s.shards.includes(D.TOWNS[d.town].shard) ? '✅' : '🚪'))
  Audio.bgm(...BGM.hub)
  const first = s.shards.length === 0
  toast(G, first ? D.KAGI.hubFirst : (s.placed.every(Boolean) ? D.KAGI.hubAll : D.KAGI.hubOrder), 9000)
  G.screen = 'game'; G.bump()
}

function enterTown(G, id) {
  const e = G.engine, t = D.TOWNS[id]
  G.mode = id; G.sel = null; G.clear = null; G.hintOpen = false; G.inv = {}; G.got = {}; G.spotCount = {}; G.spotUsed = new Set(); G.npcDone = {}; G.seeds = {}
  e.loadTown(t)
  Audio.bgm(...BGM[id])
  Audio.sfx('door')
  toast(G, t.intro + ' ' + t.hint, 10000)
  G.screen = 'game'; G.bump()
}

function interact(G, id) {
  const e = G.engine
  Audio.sfx('tap')
  if (G.mode === 'hub') {
    if (id.startsWith('door-')) { enterTown(G, id.slice(5)); return }
    if (id === 'gate') {
      if (G.save.placed.every(Boolean)) { enterTown(G, 'okinawa') } else { toast(G, D.KAGI.doorLocked); Audio.sfx('soft') }
      return
    }
    if (id.startsWith('slot')) { placeShard(G, +id.slice(4)); return }
    return
  }
  const t = D.TOWNS[G.mode]
  if (id === 'door') {
    if (G.mode === 'okinawa') {
      say(G, 'カーギー', ['ひろばに もどる？'], [
        { label: 'もどる', act: () => { closeDialog(G); enterHub(G) } }, { label: 'ここに いる', act: () => closeDialog(G) }], null, true)
      return
    }
    if (keyDone(G, t)) { enterHub(G); return }
    say(G, 'カーギー', ['まだ やることが あるよ。', 'ひろばに もどる？'], [
      { label: 'もどる', act: () => { closeDialog(G); enterHub(G) } }, { label: 'ここに いる', act: () => closeDialog(G) }], null, true)
    return
  }
  const npc = t.npcs.find(n => n.id === id)
  if (npc) { talkNpc(G, t, npc); return }
  const spot = t.spots.find(s => s.id === id)
  if (spot) useSpot(G, t, spot)
}

function keyDone(G, t) { return t.npcs.filter(n => n.key).every(n => G.npcDone[n.id]) }
function remaining(G, n) { const r = {}; for (const [k, v] of Object.entries(n.wants || {})) { const left = v - ((G.got[n.id] || {})[k] || 0); if (left > 0) r[k] = left } return r }

function useSpot(G, t, s) {
  const e = G.engine
  G.spotUsed.add(s.id)
  if (s.give) {
    const c = G.spotCount[s.id] || 0
    if (c < s.max) {
      G.spotCount[s.id] = c + 1; G.inv[s.give] = (G.inv[s.give] || 0) + 1
      Audio.sfx('get'); e.hop()
      if (c + 1 >= s.max) { e.setDone(s.id, true); e.setMarker(s.id, null) }
      say(G, 'しらべた！', [s.text + ' ' + D.ITEMS[s.give].emoji])
    } else say(G, 'しらべた！', ['もう なにも ないよ。'])
  } else {
    Audio.sfx('good'); e.setMarker(s.id, '📘')
    gainCard(G, s.card)
    say(G, 'しらべた！', [s.text])
  }
}

function talkNpc(G, t, n) {
  const e = G.engine
  if (t.id === 'okinawa') { talkProblem(G, t, n); return }
  if (!n.wants) { // はなしだけの人
    say(G, n.name, n.say, null, () => gainCard(G, n.card)); e.setMarker(n.id, '📘'); return
  }
  if (G.npcDone[n.id]) { say(G, n.name, [n.done]); return }
  const need = remaining(G, n)
  // えらんだ もちものを わたす
  if (G.sel && G.sel.startsWith('item:')) {
    const item = G.sel.slice(5)
    if (need[item] && (G.inv[item] || 0) > 0) { give(G, t, n, item); return }
    G.sel = null
    say(G, n.name, [(n.wrong && n.wrong[item]) || 'ありがとう。でも いまは いらないよ。'])
    Audio.sfx('soft'); return
  }
  const btns = Object.keys(need).filter(k => (G.inv[k] || 0) > 0).map(k => ({ label: D.ITEMS[k].emoji + ' ' + D.ITEMS[k].name + 'を わたす', act: () => { closeDialog(G); give(G, t, n, k) } }))
  const lines = btns.length ? [...n.say.slice(0, 1), 'もちものを わたして みよう。'] : n.say
  say(G, n.name, lines, btns.length ? btns.concat([{ label: 'あとで', act: () => closeDialog(G) }]) : null)
}

function give(G, t, n, item) {
  const e = G.engine
  G.inv[item]--; if (G.inv[item] <= 0) delete G.inv[item]
  G.got[n.id] = { ...(G.got[n.id] || {}), [item]: ((G.got[n.id] || {})[item] || 0) + 1 }
  G.sel = null
  Audio.sfx('good'); e.hop()
  const left = remaining(G, n)
  if (Object.keys(left).length === 0) {
    G.npcDone[n.id] = true; e.setDone(n.id, true); e.setMarker(n.id, '✅')
    if (t.id === 'sou' && n.id === 'oyakata') e.setFire(true)
    say(G, n.name, [n.done], null, () => { if (keyDone(G, t)) completeTown(G, t) })
  } else {
    const rest = Object.entries(left).map(([k, v]) => D.ITEMS[k].emoji + (v > 1 ? '×' + v : '')).join(' ')
    say(G, n.name, ['ありがとう！ あと ' + rest + ' ほしいな。'])
  }
}

function completeTown(G, t) {
  const s = G.save, e = G.engine
  const allSpots = t.spots.every(sp => G.spotUsed.has(sp.id))
  const cardIds = Object.keys(D.CARDS).filter(c => D.CARDS[c].town === t.id)
  const allCards = cardIds.every(c => s.cards.includes(c))
  const stars = 1 + (allSpots ? 1 : 0) + (allCards ? 1 : 0)
  s.stars[t.id] = Math.max(s.stars[t.id] || 0, stars)
  const isNew = !s.shards.includes(t.shard)
  if (isNew) s.shards.push(t.shard)
  persist(s)
  Audio.sfx('shard'); e.hop()
  G.clear = { town: t, stars, isNew, allSpots, allCards }
  e.setHighlight(['door']); G.bump()
}

// ---------- 年表の広場 ----------
function placeShard(G, slot) {
  const e = G.engine, s = G.save
  if (s.placed[slot]) { toast(G, 'ここには もう ならんで いるよ。'); return }
  if (!G.sel || !G.sel.startsWith('shard:')) { toast(G, D.KAGI.needSelect); Audio.sfx('soft'); return }
  const sid = G.sel.slice(6)
  if (D.SHARD_ORDER[slot] === sid) {
    s.placed[slot] = sid; persist(s); G.sel = null
    e.setSlotShard(slot, D.SHARDS[sid]); e.hop(); Audio.sfx('good')
    if (s.placed.every(Boolean)) { e.setGate(true); Audio.sfx('shard'); toast(G, D.KAGI.hubAll, 10000); e.setHighlight(['gate']) } else toast(G, D.KAGI.hubRight)
  } else {
    G.wrongTries = (G.wrongTries || 0) + 1; G.sel = null; Audio.sfx('soft')
    toast(G, D.KAGI.hubWrong + (G.wrongTries >= 2 ? ' ヒント：いちばん むかしは 三山《さんざん》。さいごは 尚寧《しょうねい》と 尚泰《しょうたい》の じだい。' : ''), 9000)
  }
  G.bump()
}

// ---------- いまの沖縄 ----------
function talkProblem(G, t, n) {
  const s = G.save, e = G.engine
  if (G.seeds[n.problem]) { say(G, n.name, [D.HELP[n.problem][G.seeds[n.problem]]]); return }
  const owned = s.shards
  const btns = owned.map(sid => ({
    label: D.SHARDS[sid].emoji + ' ' + D.SHARDS[sid].name,
    act: () => {
      closeDialog(G)
      G.seeds[n.problem] = sid; s.seeds[n.problem] = sid; persist(s)
      e.growSeed(n.id, D.HELP[n.problem].seed); e.setMarker(n.id, '✅'); e.setDone(n.id, true); e.hop(); Audio.sfx('shard')
      const count = Object.keys(G.seeds).length
      say(G, n.name, [D.HELP[n.problem][sid], D.KAGI.seedDone], null, () => {
        if (count >= 3) {
          e.setBright(1); s.finished = true; persist(s); Audio.sfx('shard')
          say(G, 'カーギー', [D.KAGI.allSeeds], null, () => { G.screen = 'ending'; G.bump() }, true)
        }
      })
    }
  }))
  say(G, n.name, n.say.concat(['どの かけらで たすける？']), btns.concat([{ label: 'あとで', act: () => closeDialog(G) }]))
}

// ---------- ヒント ----------
function nextTargets(G) {
  const s = G.save
  if (G.mode === 'hub') {
    if (s.placed.every(Boolean)) return ['gate']
    const owned = s.shards.filter(x => !s.placed.includes(x))
    if (owned.length) { if (G.sel && G.sel.startsWith('shard:')) { const i = D.SHARD_ORDER.indexOf(G.sel.slice(6)); return ['slot' + i] } return [] }
    const d = HUB_DOORS.find(d => !s.shards.includes(D.TOWNS[d.town].shard)); return d ? [d.id] : []
  }
  const t = D.TOWNS[G.mode]
  if (G.mode === 'okinawa') return t.npcs.filter(n => !G.seeds[n.problem]).map(n => n.id)
  if (keyDone(G, t)) return ['door']
  const out = []
  for (const n of t.npcs) {
    if (!n.wants || G.npcDone[n.id]) continue
    const need = remaining(G, n)
    const hold = Object.keys(need).some(k => (G.inv[k] || 0) > 0)
    if (hold) out.push(n.id)
    Object.keys(need).forEach(k => { if ((G.inv[k] || 0) === 0) t.spots.forEach(sp => { if (sp.give === k && (G.spotCount[sp.id] || 0) < sp.max) out.push(sp.id) }) })
  }
  return [...new Set(out)]
}

function hintTick(G) {
  const e = G.engine; if (!e || G.dialog || G.clear || G.screen !== 'game') return
  if (G.hintOpen) { e.setHighlight(nextTargets(G)); return }
  if (e.idleT > 16) {
    const tg = nextTargets(G); e.setHighlight(tg)
    if (tg.length && !G.toast) toast(G, 'ひかって いる ところを タップして みよう！', 8000)
  } else if (!G.clear) e.setHighlight([])
}

// ゆうやく工房と同じ「押して読む・閉じる」ヒント。自動移動はしない。
function hintMessage(G) {
  if (G.mode === 'hub') {
    if (G.save.placed.every(Boolean)) return '五《いつ》つの かけらが そろったよ。にじいろの とびらへ いこう！'
    const owned = G.save.shards.filter(id => !G.save.placed.includes(id))
    if (owned.length) return G.sel && G.sel.startsWith('shard:')
      ? 'えらんだ かけらを、むかしの じゅんに あう だいへ おいてね。'
      : 'したの かけらを ひとつ えらんで、年表《ねんぴょう》の だいへ おこう。'
    return 'ひかる とびらを タップして、むかしの 町《まち》へ いこう。'
  }
  if (G.mode === 'okinawa') return 'こまって いる 人《ひと》に はなしかけて、あつめた かけらを えらぼう。'
  const t = D.TOWNS[G.mode]
  if (!t) return 'ひかる ものや 人《ひと》を タップして みよう。'
  if (keyDone(G, t)) return 'よく できたね！ とびらから 年表《ねんぴょう》の 広場《ひろば》に もどろう。'
  for (const n of t.npcs) {
    if (!n.wants || G.npcDone[n.id]) continue
    const need = remaining(G, n)
    const owned = Object.entries(need).find(([item]) => (G.inv[item] || 0) > 0)
    if (owned) return D.ITEMS[owned[0]].name + 'を もって いるね。' + n.name + 'に はなしかけよう。'
  }
  return t.hint + ' ひかる ものを しらべて みよう。'
}

// ---------- 画面 ----------
const KagiFace = ({ size = 46 }) => <span className="kagi-face" style={{ width: size, height: size }} dangerouslySetInnerHTML={{ __html: kagiSvg }} />

function Title({ G }) {
  const s = G.save, has = s.shards.length > 0 || s.cards.length > 0
  return (
    <section className="screen title-screen active" data-screen>
      <div className="safe-top" />
      <div className="title-content">
        <p className="eyebrow">アルパカすく〜るラボ</p>
        <R as="h1" t={D.GAME_TITLE} className="game-title" />
        <div className="title-kagi"><KagiFace size={120} /></div>
        <R as="p" className="lead" t="むかしの 町《まち》を あるいて、かけらを あつめよう。さいごは いまの 沖縄《おきなわ》へ！" />
        <button className="btn btn-primary btn-wide" id="start-btn" type="button" onClick={() => { Audio.unlock(); Audio.sfx('tap'); G.fresh = !has; G.screen = 'intro'; G.bump() }}>
          <R t={has ? 'はじめる' : 'はじめる'} />
        </button>
        {has && <button className="btn btn-secondary btn-wide mt" id="continue-btn" type="button" onClick={() => { Audio.unlock(); G.screen = 'game'; G.pendingMode = 'hub'; G.bump() }}>つづきから</button>}
        <div className="row mt">
          <button className="btn btn-secondary" type="button" onClick={() => { G.screen = 'zukan'; G.bump() }}>📘 ずかん</button>
          <button className="btn btn-secondary" type="button" id="adult-btn" onClick={() => { G.screen = 'adult'; G.bump() }}><R t="👪 おとなの 方《かた》へ" /></button>
        </div>
        {has && <button className="btn-text mt" type="button" onClick={() => { if (G.confirmReset) { G.save = blank(); persist(G.save); G.confirmReset = false; G.bump() } else { G.confirmReset = true; G.bump() } }}>{G.confirmReset ? 'ほんとうに はじめから？ もういちど タップ' : 'はじめから やりなおす'}</button>}
              </div>
    </section>
  )
}

function Intro({ G }) {
  return (
    <section className="screen reading-screen active" id="screen-intro" data-screen>
      <div className="safe-top" />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <p className="eyebrow">はじめに</p>
          <R as="h2" tabIndex={-1} t="📖 このゲームの お話《はなし》" />
          <R as="p" className="story-text" id="intro-text" t={D.INTRO.lead} />
          <ol className="intro-steps">{D.INTRO.steps.map((x, i) => <li key={i}><R t={x} /></li>)}</ol>
          <R as="p" className="story-text" id="intro-safe" t={D.INTRO.safe} />
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="お話ページの操作">
        <button className="btn btn-secondary" type="button" onClick={() => { G.screen = 'title'; G.bump() }}>◀ もどる</button>
        <button className="btn btn-primary" id="intro-go" type="button" onClick={() => { G.screen = 'game'; G.pendingMode = 'hub'; G.bump() }}>はじめる ▶</button>
      </nav>
    </section>
  )
}

function Adult({ G }) {
  return (
    <section className="screen reading-screen active" id="screen-adult" data-screen>
      <div className="safe-top" />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <p className="eyebrow">保護者・先生・まわりの おとなへ</p>
          <h2 tabIndex={-1}>👪 おとなの方へ</h2>
          <p className="story-text" id="adult-origin">{D.ADULT.origin}</p>
          <p className="story-text" id="adult-learn" style={{ marginTop: 10 }}>{D.ADULT.learn}</p>
          <p className="story-text" id="adult-talk" style={{ marginTop: 10 }}>{D.ADULT.talk}</p>
          <p className="story-text" id="adult-note" style={{ marginTop: 10 }}>{D.ADULT.note}</p>
          <section className="source-card" id="sources" aria-labelledby="source-title">
            <h3 id="source-title">📚 出典・参考文献</h3>
            {D.SOURCES.map(x => <p key={x.u}><a href={x.u} target="_blank" rel="noopener noreferrer">{x.t}</a><br /><span className="src-note">{x.n}</span></p>)}
            <p className="src-note">確認できなかった事実は、ゲームに入れていません。</p>
          </section>
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" aria-label="おとなの方へページの操作" style={{ gridTemplateColumns: '1fr' }}>
        <button className="btn btn-primary" type="button" onClick={() => { G.screen = 'title'; G.bump() }}>◀ もどる</button>
      </nav>
    </section>
  )
}

function Zukan({ G }) {
  const ids = Object.keys(D.CARDS)
  return (
    <section className="screen reading-screen active" id="screen-zukan" data-screen>
      <div className="safe-top" />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <p className="eyebrow">ずかん</p>
          <h2 tabIndex={-1}>📘 ずかん</h2>
          <p className="story-text">あつめた カード：{G.save.cards.length} / {ids.length}</p>
          <div className="cards">
            {ids.map(id => G.save.cards.includes(id)
              ? <div className="card got" key={id}><R as="strong" t={D.CARDS[id].title} /><R as="p" t={D.CARDS[id].text} /></div>
              : <div className="card" key={id}><strong>？</strong><p>まだ みつけて いないよ。</p></div>)}
          </div>
          {G.save.finished && <div className="card got mine"><R as="strong" t={D.ENDING.title} /><p>{['umi', 'ojii', 'wakamono'].map(k => G.save.seeds[k] ? D.SHARDS[G.save.seeds[k]].emoji : '・').join(' ')}</p></div>}
        </article>
      </div>
      <nav className="nav nav-sticky safe-bottom" style={{ gridTemplateColumns: '1fr' }}>
        <button className="btn btn-primary" type="button" onClick={() => { G.screen = 'title'; G.bump() }}>◀ もどる</button>
      </nav>
    </section>
  )
}

function Ending({ G }) {
  const s = G.save
  const who = { umi: 'うみの 人《ひと》', ojii: 'おじい', wakamono: 'わかい 人《ひと》' }
  return (
    <section className="screen reading-screen active" id="screen-ending" data-screen>
      <div className="safe-top" />
      <div className="reading-scroll" data-reading-scroll>
        <article className="reading-card">
          <p className="eyebrow">おめでとう！</p>
          <R as="h2" t={D.ENDING.title} />
          <R as="p" className="story-text" t={D.ENDING.lead} />
          <div className="mirai-card" id="mirai-card">
            {['umi', 'ojii', 'wakamono'].map(k => (
              <div className="mirai-row" key={k}>
                <span className="mirai-emoji">{({ umi: '🌊', ojii: '🏡', wakamono: '🧑‍🔧' })[k]}</span>
                <div><R as="strong" t={who[k]} /><div><span aria-hidden>{s.seeds[k] ? D.SHARDS[s.seeds[k]].emoji : ''}</span> <R t={s.seeds[k] ? D.SHARDS[s.seeds[k]].name : ''} /></div></div>
              </div>
            ))}
          </div>
          <div className="kagi-say"><KagiFace /><R as="p" className="story-text" t="琉球《りゅうきゅう》の れきしから、いまの 沖縄《おきなわ》の ことも かんがえよう。きみの えらんだ みらいを、だいじに してね。" /></div>
          <div className="stars-row">{D.TOWN_ORDER.map(id => <span key={id}>{'★'.repeat(s.stars[id] || 0)}{'☆'.repeat(3 - (s.stars[id] || 0))}</span>)}</div>
          <nav className="nav nav-final" aria-label="さいごの 操作">
            <button className="btn btn-secondary" type="button" onClick={() => { G.screen = 'zukan'; G.bump() }}>📘 ずかん</button>
            <button className="btn btn-secondary" type="button" onClick={() => { G.screen = 'title'; G.bump() }}>タイトルへ</button>
            <button className="btn btn-primary" type="button" onClick={() => { G.screen = 'game'; G.pendingMode = 'hub'; G.bump() }}><R t="もう 一度《いちど》" /></button>
            <a className="btn btn-secondary btn-link" href="../"><R t="ラボ一覧《いちらん》" /></a>
          </nav>
        </article>
      </div>
    </section>
  )
}

function Game({ G }) {
  const cv = useRef(null)
  useEffect(() => {
    const eng = new Engine(cv.current, { preserve: QA, onInteract: id => interact(G, id), onTap: () => Audio.unlock() })
    G.engine = eng
    G.dialog = null; G.toast = ''
    if (G.pendingMode === 'okinawa') enterTown(G, 'okinawa'); else enterHub(G)
    const iv = setInterval(() => hintTick(G), 1000)
    return () => { clearInterval(iv); eng.destroy(); G.engine = null; Audio.stop() }
  }, [])
  const d = G.dialog, s = G.save, hub = !G.mode || G.mode === 'hub'
  const t = !hub && G.mode ? D.TOWNS[G.mode] : null
  const unplaced = s.shards.filter(x => !s.placed.includes(x))
  const items = hub ? unplaced.map(id => ({ key: 'shard:' + id, emoji: D.SHARDS[id].emoji, name: D.SHARDS[id].name, n: 1, shard: true })) : Object.entries(G.inv || {}).map(([id, n]) => ({ key: 'item:' + id, emoji: D.ITEMS[id].emoji, name: D.ITEMS[id].name, n }))
  const sel = k => { if (G.dialog) return; Audio.sfx('tap'); G.sel = G.sel === k ? null : k; if (hub && G.sel) toast(G, 'ならべる ばしょ（いちから ごの だい）を タップしてね。', 6000); G.bump() }
  const last = d && d.idx >= d.lines.length - 1

  return (
    <section className="screen game-screen active" id="screen-game" data-screen>
      <canvas ref={cv} id="gl" aria-label="3Dの ゲーム画面" />
      <div className="lab-zone-status hud2">
        <button className="icon-btn hud-btn" id="back-btn" type="button" aria-label={hub ? 'タイトルへ' : 'ひろばへ もどる'} title={hub ? 'タイトル' : 'ひろばへ'}
          onClick={() => { Audio.sfx('tap'); if (hub) { G.screen = 'title'; G.bump() } else { enterHub(G) } }}><span aria-hidden>{hub ? '🏠' : '🚪'}</span></button>
        <div className="hud-title"><R t={hub ? 'ねんぴょうの ひろば' : t.name} /></div>
        <div className="hud-shards" aria-label="あつめた かけら">
          {D.SHARD_ORDER.map(id => <span key={id} className={'shard-dot' + (s.shards.includes(id) ? ' on' : '')} style={s.shards.includes(id) ? { background: D.SHARDS[id].color } : null}>{s.shards.includes(id) ? D.SHARDS[id].emoji : ''}</span>)}
        </div>
        <button className="icon-btn hud-btn" id="sound-btn" type="button" aria-pressed={Audio.isMuted()} aria-label={Audio.isMuted() ? '音をオンにする' : '音をオフにする'}
          onClick={() => { Audio.unlock(); Audio.setMuted(!Audio.isMuted()); G.bump() }}><span aria-hidden>{Audio.isMuted() ? '🔇' : '🔊'}</span></button>
      </div>

      {G.mode && !d && !G.clear && !G.toast && (
        <>
          <button className="hint-action" id="hint-go" type="button"
            aria-expanded={!!G.hintOpen} aria-controls="hint-message"
            aria-label={G.hintOpen ? 'ヒントを閉じる' : 'ヒントを表示'}
            onClick={() => {
              Audio.unlock(); Audio.sfx('tap')
              G.hintOpen = !G.hintOpen
              G.engine.setHighlight(G.hintOpen ? nextTargets(G) : [])
              G.bump()
            }}>
            {G.hintOpen ? '✕ とじる' : '💡 ヒント'}
          </button>
          {G.hintOpen && <div className="hint-message" id="hint-message" role="status">
            <R as="p" t={hintMessage(G)} />
          </div>}
        </>
      )}

      {G.toast && !d && !G.clear && <div className="kagi-toast" id="toast"><KagiFace size={38} /><R as="p" t={G.toast} /></div>}
      {G.newCard && !d && !G.clear && <button className="card-chip" id="card-chip" type="button" onClick={() => { G.newCard = null; G.bump() }}>📘 ずかんカード「<R t={G.newCard} />」を てにいれた！</button>}

      {d && (
        <div className="dialog" id="dialog" role="dialog" aria-live="polite">
          <div className="dialog-head">{d.kagi ? <KagiFace size={36} /> : null}<R as="strong" t={d.speaker} /></div>
          <R as="p" className="dialog-text" t={d.lines[d.idx]} />
          <div className="dialog-btns">
            {!last && <button className="btn btn-primary" id="dialog-next" type="button" onClick={() => { Audio.sfx('tap'); d.idx++; G.bump() }}>つぎへ ▶</button>}
            {last && d.buttons && d.buttons.map((b, i) => <button className="btn btn-primary" key={i} type="button" onClick={() => { Audio.sfx('tap'); b.act() }}>{b.label}</button>)}
            {last && !d.buttons && <button className="btn btn-primary" id="dialog-close" type="button" onClick={() => { Audio.sfx('tap'); closeDialog(G) }}>とじる</button>}
          </div>
        </div>
      )}

      {!d && !G.clear && (
        <div className="invbar" id="invbar" aria-label="もちもの">
          {items.length === 0 && <span className="inv-empty">{hub ? 'かけらは まだ ないよ' : 'もちもの：なし'}</span>}
          {items.map(it => <button key={it.key} type="button" className={'inv-btn' + (G.sel === it.key ? ' sel' : '')} aria-label={it.name} aria-pressed={G.sel === it.key} onClick={() => sel(it.key)}><span aria-hidden>{it.emoji}</span>{it.n > 1 && <b>{it.n}</b>}</button>)}
          {G.sel && <span className="inv-help"><R t={hub ? 'だいを タップ' : 'ひとを タップ'} /></span>}
        </div>
      )}

      {G.clear && (
        <div className="clear" id="clear" role="dialog">
          <div className="clear-card">
            <p className="eyebrow">{G.clear.town.era && <R t={G.clear.town.era} />} クリア！</p>
            <div className="clear-gem" style={{ background: D.SHARDS[G.clear.town.shard].color }}>{D.SHARDS[G.clear.town.shard].emoji}</div>
            <R as="h2" t={D.SHARDS[G.clear.town.shard].name + ' を てに いれた！'} />
            <div className="clear-stars" aria-label={'ほし ' + G.clear.stars + ' こ'}>{'★'.repeat(G.clear.stars)}{'☆'.repeat(3 - G.clear.stars)}</div>
            <ul className="clear-list">
              <li><R t="✅ こまって いる 人《ひと》を たすけた" /></li>
              <li><R t={(G.clear.allSpots ? '✅' : '⬜') + ' しらべる ところを ぜんぶ 見《み》た'} /></li>
              <li><R t={(G.clear.allCards ? '✅' : '⬜') + ' ずかんカードを ぜんぶ 集《あつ》めた'} /></li>
            </ul>
            <R as="p" className="story-text" t={'まなび：' + G.clear.town.ending} />
            <div className="clear-btns">
              <button className="btn btn-secondary" type="button" onClick={() => { G.clear = null; G.engine.setHighlight([]); G.bump() }}><R t="この 町《まち》に いる" /></button>
              <button className="btn btn-primary" id="clear-next" type="button" onClick={() => { Audio.sfx('door'); enterHub(G) }}>ひろばへ ▶</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default function App() {
  const ref = useRef(null)
  const [, bump] = useReducer(x => x + 1, 0)
  if (!ref.current) ref.current = { screen: 'title', save: loadSave(), mode: null, inv: {}, got: {}, spotCount: {}, spotUsed: new Set(), npcDone: {}, seeds: {}, sel: null, dialog: null, toast: '', clear: null, pendingMode: 'hub' }
  const G = ref.current; G.bump = bump
  if (QA) window.__jt = { G, D }
  useEffect(() => { if (G.screen !== 'game' && G.screen !== 'ending') Audio.stop() }, [G.screen])
  let body
  if (G.screen === 'title') body = <Title G={G} />
  else if (G.screen === 'intro') body = <Intro G={G} />
  else if (G.screen === 'adult') body = <Adult G={G} />
  else if (G.screen === 'zukan') body = <Zukan G={G} />
  else if (G.screen === 'ending') body = <Ending G={G} />
  else body = <Game G={G} />
  return <main id="app" className="app-shell">{body}</main>
}
