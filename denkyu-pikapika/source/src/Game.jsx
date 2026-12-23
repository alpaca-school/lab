import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createEngine, setFilament, resetHeat, step, ITEMS, BULB, lightRadius, FILAMENTS, W, H, TUNE } from './engine.js'
import { draw } from './render.js'
import { unlockAudio, tone } from './sfx.js'
import { T } from './labui.jsx'

const STAGES = [
  {
    n: 1, filament: 'thin', select: false, burn: false, item: 'gecko',
    hint: 'もっと ひからせよう！',
    fact: ['でんしくんが ぶつかると', 'あつくなって ひかるよ！'],
    fact2: 'ぶつかった ところが あつくなって ひかるんだね。',
  },
  {
    n: 2, filament: 'thick', select: true, burn: true, item: 'shell',
    hint: 'フィラメントを かえてみよう',
    fact: ['ほそいと あつく なりやすい。', 'ぐるぐるは もっと ひかる！'],
    fact2: 'ふといのは あつく なりにくくて くらいね。（ゲームの なかの きまり）',
  },
  {
    n: 3, filament: 'thin', select: true, burn: true, item: 'shisa',
    hint: 'ほどよく！ あつすぎると きれるよ',
    fact: ['おしすぎると きれちゃう。', 'ほどよい つよさで ピカピカ！'],
    fact2: 'ほんものの でんきゅうも ぐるぐる（コイル）の かたち だよ。',
  },
  {
    n: 4, filament: 'coil', select: true, led: true, burn: true, charge: 0.18, item: 'crab',
    hint: 'でんちが すくない！ どれが いいかな？',
    hintLed: 'LEDは ほとんど あつくならない',
    factLed: ['LEDは ねつで ひかるのでは なく、', 'でんしが つなぎめで ひかりに なるよ！'],
    fact2Led: 'ゲームでは LEDの ほうが でんちが ながもち（かりの せってい）。',
    factOther: ['でんちを たくさん つかったね。', 'LEDに かえると どうなるかな？'],
    fact2Other: 'LEDは ひかりの いろも ちがうよ。ためして みよう！',
  },
]

const ac = unlockAudio
const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p) } catch { /* noop */ } }

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const px = (v, base) => `${(v / base) * 100}%`

function FilIcon({ type }) {
  if (type === 'led') return <svg viewBox="0 0 44 22"><rect x="8" y="4" width="14" height="14" rx="3" fill="#4a7bd8" /><rect x="22" y="4" width="14" height="14" rx="3" fill="#e0663f" /><rect x="21" y="2" width="2" height="18" fill="#fff" /></svg>

  if (type === 'thick') return <svg viewBox="0 0 44 22"><line x1="4" y1="11" x2="40" y2="11" stroke="#ffb02e" strokeWidth="9" strokeLinecap="round" /></svg>
  if (type === 'thin') return <svg viewBox="0 0 44 22"><line x1="4" y1="11" x2="40" y2="11" stroke="#ffb02e" strokeWidth="2.5" strokeLinecap="round" /></svg>
  return <svg viewBox="0 0 44 22"><polyline points="4,16 10,5 17,17 24,5 31,17 38,6 41,11" fill="none" stroke="#ffb02e" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" /></svg>
}

export default function Game({ sound, setSound, onExit, onFinish, onBonus, onCollected, startAt = 0 }) {
  const [screen, setScreen] = useState('play') // play | clear
  const [stageIdx, setStageIdx] = useState(startAt)
  const [collected, setCollected] = useState([])
  const [ftype, setFtype] = useState(STAGES[startAt].filament)
  const [burned, setBurned] = useState(false)
  const [empty, setEmpty] = useState(false)
  const [memo, setMemo] = useState(false)
  const [book, setBook] = useState(false)
  const muted = !sound

  const stageEl = useRef(null)
  const canvasEl = useRef(null)
  const barL = useRef(null)
  const barT = useRef(null)
  const hintEl = useRef(null)
  const engRef = useRef(null)
  const screenRef = useRef('play')
  const stageRef = useRef(startAt)
  const mutedRef = useRef(false)
  const holdIds = useRef(new Set())
  const startedRef = useRef(false)
  const burnedRef = useRef(false)
  const emptyRef = useRef(false)
  const viewRef = useRef({
    collected: new Set(), targetId: 'gecko', holding: false, bursts: [],
    alphaOf: () => 0,
  })

  screenRef.current = screen
  stageRef.current = stageIdx
  mutedRef.current = muted
  burnedRef.current = burned
  emptyRef.current = empty

  if (!engRef.current) {
    const c0 = STAGES[startAt]
    engRef.current = startAt === 0 ? createEngine('thin', 7, { burnEnabled: false })
      : createEngine(c0.filament, 7 + startAt, { burnEnabled: c0.burn, useCharge: !!c0.charge, chargeStart: c0.charge })
  }

  // ---- 画面サイズ(--u) ----
  useEffect(() => {
    const el = stageEl.current
    const upd = () => {
      const w = el.clientWidth
      el.style.setProperty('--u', `${w / 360}px`)
      const c = canvasEl.current
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      c.width = Math.round(w * dpr)
      c.height = Math.round((w * 16 / 9) * dpr)
    }
    upd()
    const ro = new ResizeObserver(upd)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // ---- メインループ ----
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let time = 0
    let lastHitSound = 0
    const view = viewRef.current
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      const dt = clamp((now - last) / 1000, 0, 0.05)
      last = now
      time += dt
      const eng = engRef.current
      const scr = screenRef.current
      const cfg = STAGES[stageRef.current]
      view.holding = holdIds.current.size > 0 || keyHold.current
      eng.holding = scr === 'play' && view.holding
      const ev = step(eng, dt)
      if (ev.hit && !mutedRef.current && now - lastHitSound > 70 && scr === 'play') {
        lastHitSound = now
        tone(380 + Math.random() * 260 + eng.p * 300, 0.05, 'triangle', 0.025)
      }
      // LED：ぶつからない かわりに、つなぎめを とおるたび 光る音（でんきゅうの「コツ」とは ちがう やさしい音）
      if (ev.cross && !mutedRef.current && now - lastHitSound > 70 && scr === 'play') {
        lastHitSound = now
        tone(880 + Math.random() * 300 + eng.p * 300, 0.09, 'sine', 0.035)
      }
      if (ev.burn) {
        setBurned(true)
        if (!mutedRef.current) { tone(120, 0.25, 'sawtooth', 0.07); tone(70, 0.35, 'square', 0.05, 0.05) }
        vib([60, 40, 90])
      }
      if (ev.empty) {
        setEmpty(true)
        if (!mutedRef.current) { tone(300, 0.2, 'sine', 0.06); tone(200, 0.3, 'sine', 0.06, 0.15) }
        vib(80)
      }
      // 暗闇・アイテム
      const R = lightRadius(eng.L)
      view.alphaOf = (it) => clamp((R - Math.hypot(it.x - BULB.x, it.y - BULB.y)) / 40, 0, 1)
      view.targetId = cfg.item
      for (const b of view.bursts) { b.y -= 30 * dt; b.x += b.vx * dt; b.life -= dt * 1.4 }
      view.bursts = view.bursts.filter((b) => b.life > 0)

      const c = canvasEl.current
      if (c) {
        const ctx = c.getContext('2d')
        const s = c.width / W
        ctx.setTransform(s, 0, 0, s, 0, 0)
        draw(ctx, eng, view, time)
      }
      // 小さな表示の更新
      if (barL.current) barL.current.style.height = `${clamp(eng.L, 0, 1) * 100}%`
      if (barT.current) {
        barT.current.style.height = `${clamp(eng.meanT / 1.1, 0, 1) * 100}%`
        barT.current.style.background = eng.meanT > TUNE.burnAt - 0.1 ? '#ff4a2a' : '#ff9a3a'
      }
      if (hintEl.current) {
        let txt = ''
        if (scr === 'play' && !burnedRef.current && !emptyRef.current) {
          const it = ITEMS.find((i) => i.id === cfg.item)
          if (!startedRef.current) txt = '👆 ここを ながおし！'
          else if (!view.collected.has(it.id) && view.alphaOf(it) > 0.6) txt = '👉 まるを タップ！'
          else txt = cfg.led && eng.type === 'led' ? cfg.hintLed : cfg.hint
        }
        if (hintEl.current.textContent !== txt) hintEl.current.textContent = txt
        hintEl.current.style.display = txt ? 'block' : 'none'
      }
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // ---- キーボード(PCでの確認用: スペースで おす) ----
  const keyHold = useRef(false)
  useEffect(() => {
    const dn = (e) => { if (e.code === 'Space') { keyHold.current = true; startedRef.current = true; ac(); e.preventDefault() } }
    const up = (e) => { if (e.code === 'Space') keyHold.current = false }
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up) }
  }, [])

  const toLogical = (e) => {
    const r = stageEl.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }

  const collect = useCallback((it) => {
    const view = viewRef.current
    if (view.collected.has(it.id)) return
    view.collected.add(it.id)
    for (let i = 0; i < 8; i++) view.bursts.push({ x: it.x + (Math.random() - 0.5) * 50, y: it.y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 40, life: 1 })
    if (!mutedRef.current) { [660, 830, 990, 1320].forEach((f, i) => tone(f, 0.18, 'triangle', 0.06, i * 0.09)) }
    vib(40)
    setCollected(Array.from(view.collected))
    onCollected && onCollected(it.id)
    setTimeout(() => setScreen('clear'), 800)
  }, [])

  const onDown = (e) => {
    if (screenRef.current !== 'play') return
    ac()
    const { x, y } = toLogical(e)
    if (y >= 500) {
      try { stageEl.current.setPointerCapture(e.pointerId) } catch { /* noop */ }
      holdIds.current.add(e.pointerId)
      startedRef.current = true
    } else if (!burnedRef.current && !emptyRef.current) {
      const view = viewRef.current
      const it = ITEMS.find((i) => i.id === STAGES[stageRef.current].item)
      if (it && !view.collected.has(it.id) && view.alphaOf(it) > 0.6 && Math.hypot(x - it.x, y - it.y) < 36) collect(it)
    }
  }
  const onUp = (e) => { holdIds.current.delete(e.pointerId) }

  const startStage = (i) => {
    const cfg = STAGES[i]
    engRef.current = createEngine(cfg.filament, 7 + i, { burnEnabled: cfg.burn, useCharge: !!cfg.charge, chargeStart: cfg.charge })
    holdIds.current.clear()
    startedRef.current = i > 0 ? false : false
    viewRef.current.holding = false
    setFtype(cfg.filament)
    setBurned(false)
    setEmpty(false)
    setStageIdx(i)
    setScreen('play')
  }
  const retry = () => { resetHeat(engRef.current); setBurned(false); setEmpty(false) }
  const replayWithLed = () => {
    const it = ITEMS.find((q) => q.id === STAGES[stageIdx].item)
    viewRef.current.collected.delete(it.id)
    setCollected(Array.from(viewRef.current.collected))
    startStage(stageIdx)
    const eng = engRef.current
    setFilament(eng, 'led')
    resetHeat(eng)
    setFtype('led')
  }
  const pick = (type) => {
    if (type === ftype) return
    const eng = engRef.current
    setFilament(eng, type)
    resetHeat(eng, true)
    setFtype(type)
    setBurned(false)
  }

  const cfg = STAGES[stageIdx]
  const item = ITEMS.find((i) => i.id === cfg.item)
  const needL = (Math.hypot(item.x - BULB.x, item.y - BULB.y) + 40 - 30) / 360
  const last = stageIdx === STAGES.length - 1
  const ledClear = !!cfg.led && ftype === 'led'
  const fact = cfg.led ? (ledClear ? cfg.factLed : cfg.factOther) : cfg.fact
  const fact2 = cfg.led ? (ledClear ? cfg.fact2Led : cfg.fact2Other) : cfg.fact2
  const fTypes = cfg.led ? ['thick', 'thin', 'coil', 'led'] : ['thick', 'thin', 'coil']
  const playing = screen === 'play'

  const Slots = () => (
    <div className="dk-slots">
      {ITEMS.map((it) => {
        const ok = collected.includes(it.id)
        return <div key={it.id} className={`dk-slot${ok ? '' : ' no'}`}>{ok ? it.emoji : '❓'}<small>{ok ? it.name : '？？？'}</small></div>
      })}
    </div>
  )

  return (
    <section className="screen active dk-play">
      <div className="dk-stage" ref={stageEl} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={onUp} onContextMenu={(e) => e.preventDefault()}>
        <canvas ref={canvasEl} />

        {/* HUD */}
        {(
          <div className="dk-hud">
            <div className="dk-pill">ステージ {stageIdx + 1} / {STAGES.length}</div>
            <div className="dk-row">
              <button className="dk-ibtn" aria-label="ホームへもどる" onClick={onExit}>🏠</button>
              <button className="dk-ibtn" aria-label="かりのせってい" onClick={() => setMemo(true)}>ⓘ</button>
              <button className="dk-ibtn" aria-label="ずかん" onClick={() => setBook(true)}>📖</button>
              <button className="dk-ibtn" aria-label={sound ? "おとを けす" : "おとを だす"} onClick={() => { setSound(!sound); ac() }}>{muted ? '🔇' : '🔊'}</button>
            </div>
          </div>
        )}

        {/* あかるさ・あつさ */}
        {playing && (
          <>
            <div className="dk-bar" style={{ left: px(14, 360), top: px(60, 640), height: px(120, 640) }}>
              <i ref={barL} style={{ background: 'linear-gradient(#fff6c8,#ffc94a)' }} />
              <b style={{ bottom: `${clamp(needL, 0, 1) * 100}%` }} />
            </div>
            <div className="dk-blabel" style={{ left: px(17, 360), top: px(183, 640) }}>あかるさ</div>
            {cfg.burn && (
              <>
                <div className="dk-bar" style={{ left: px(340, 360), top: px(60, 640), height: px(120, 640) }}>
                  <i ref={barT} style={{ background: '#ff9a3a' }} />
                  <b style={{ bottom: `${(TUNE.burnAt / 1.1) * 100}%`, background: '#ff4a2a' }} />
                </div>
                <div className="dk-blabel" style={{ left: px(343, 360), top: px(183, 640) }}>あつさ</div>
              </>
            )}
          </>
        )}
        {!playing && <><i ref={barL} style={{ display: 'none' }} /><i ref={barT} style={{ display: 'none' }} /></>}

        {/* ヒント */}
        <div className="dk-hint" ref={hintEl} style={{ top: px(498, 640), display: 'none' }} />

        {/* フィラメント選択 */}
        {playing && cfg.select && !burned && !empty && (
          <div className="dk-sel" style={{ top: px(425, 640), gap: fTypes.length > 3 ? 'calc(7*var(--u))' : undefined }} onPointerDown={(e) => e.stopPropagation()}>
            {fTypes.map((t) => (
              <button key={t} className={`dk-fbtn${ftype === t ? ' on' : ''}`} style={fTypes.length > 3 ? { width: 'calc(60*var(--u))' } : undefined} onClick={() => pick(t)}>
                <FilIcon type={t} />{FILAMENTS[t].name}
              </button>
            ))}
          </div>
        )}

        {/* 切れた */}
        {playing && burned && (
          <div className="dk-burnov" onPointerDown={(e) => e.stopPropagation()}>
            <div className="dk-puchi">プチッ！ きれちゃった</div>
            <button className="dk-btn" onClick={retry}>もういちど ▶</button>
          </div>
        )}

        {playing && empty && !burned && (
          <div className="dk-burnov" onPointerDown={(e) => e.stopPropagation()}>
            <div className="dk-puchi">でんち ぎれ！</div>
            <div className="dk-sub" style={{ color: '#ffe9a8', marginTop: 4 }}>でんきを たくさん つかったよ</div>
            <button className="dk-btn" onClick={retry}>もういちど ▶</button>
          </div>
        )}

        {/* クリア */}
        {screen === 'clear' && (
          <div className="dk-ov clear" onPointerDown={(e) => e.stopPropagation()}>
            <div className="dk-card">
              <div className="dk-big">{item.emoji}</div>
              <div className="dk-h1">みつけた！ {item.name}</div>
              <div className="dk-t">{fact[0]}<br />{fact[1]}</div>
              <div className="dk-sub">{fact2}</div>
              {cfg.led && !ledClear ? (
                <>
                  <button className="dk-btn" onClick={replayWithLed}>LEDで やってみる ▶</button>
                  <div><button className="dk-btn ghost" onClick={() => onFinish()}>おわる</button></div>
                </>
              ) : (
                <button className="dk-btn" onClick={() => (last ? onBonus() : startStage(stageIdx + 1))}>{last ? 'ボーナスへ ▶' : 'つぎへ ▶'}</button>
              )}
            </div>
          </div>
        )}

        {/* ずかん */}
        {book && (
          <div className="dk-ov" style={{ zIndex: 5 }} onPointerDown={(e) => e.stopPropagation()}>
            <div className="dk-card">
              <div className="dk-h1">📖 ずかん</div>
              <Slots />
              <div className="dk-sub">あかりで みつけると ふえるよ</div>
              <button className="dk-btn" onClick={() => setBook(false)}>とじる</button>
            </div>
          </div>
        )}

        {/* ぎもんメモ(仮設定) */}
        {memo && (
          <div className="dk-ov" style={{ zIndex: 5 }} onPointerDown={(e) => e.stopPropagation()}>
            <div className="dk-card">
              <div className="dk-h1">ⓘ かりの せってい</div>
              <ul className="dk-memo">
                <li><T text="でんしくんの はやさ・かずは、わかりやすく かえた「仮設定《かりせってい》」です。" /></li>
                <li><T text="太《ふと》い・​細《ほそ》い・ぐるぐるで ひかりかたが ちがう ところと、あつさ・あかるさの 数字《すうじ》は、ゲームの ための 仮設定《かりせってい》です。" /></li>
                <li><T text="本当《ほんとう》の 電球《でんきゅう》は、フィラメントが 熱《あつ》く なって ひかります（確認《かくにん》できた 内容《ないよう》は 最後《さいご》の ページに あります）。" /></li>
                <li><T text="LEDも 少《すこ》し 熱《あつ》く なります。電池《でんち》の へりかた・ひかりの つよさは 仮設定《かりせってい》です。" /></li>
                <li><T text="電気《でんき》の 流《なが》れる 向《む》きは、ふつう でんしの 向《む》きと ぎゃくです。このゲームは でんしの 向《む》きで かいています。" /></li>
              </ul>
              <button className="dk-btn" onClick={() => setMemo(false)}>とじる</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
