import React, { useEffect, useRef, useState } from 'react'
import { tone, unlockAudio } from './sfx.js'
import { T } from './labui.jsx'

/* ボーナス「ひかりの つなぎめ」
   LED：でんし(−)とあな(＋)が つなぎめで であうと、ねつを とおらずに ひかりが できる
   でんきゅう：でんしが げんしに ぶつかって ねつが たまり、そのあとで ひかる
   ※ 数や速さ・ゲージの量は ゲームのための 仮設定 */
const W = 360, H = 640
const CHIP = { x: 30, y: 190, w: 300, h: 130 }
const JX = 180 // つなぎめの中心
const GOAL = 12 // であう回数（仮設定）
const CX = 180, CY = 255
const FIRE = { x: 85, y: 130 }
const LAMP = { x: 285, y: 108 } // となりの ランプ：ひかりの つぶが とどくと あかるくなる
const PH_GAIN = 0.1 // つぶ1つで ふえる あかるさ（仮設定）
const LAMP_DECAY = 0.8
const rnd = (a, b) => a + Math.random() * (b - a)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const px = (v, base) => `${(v / base) * 100}%`

function newE(x) { return { x: x ?? rnd(40, 150), y: rnd(208, 302), k: rnd(0.8, 1.2), wait: false, ph: rnd(0, 6) } }
function newH(x) { return { x: x ?? rnd(210, 320), y: rnd(208, 302), k: rnd(0.8, 1.2), wait: false, ph: rnd(0, 6) } }
function makeState(mode) {
  return {
    mode, p: 0, count: 0, flash: 0, ledLight: 0, heat: 0, bulbLight: 0, lamp: 0, emit: 0, total: 0, tried: { led: mode === 'led', bulb: mode === 'bulb' },
    e: Array.from({ length: 7 }, () => newE()), h: Array.from({ length: 7 }, () => newH()),
    atoms: [208, 245, 282, 306].map((y) => ({ y, heat: 0, hit: 0 })), ph: [], t: 0, fireOn: false, done: false, progress: 0,
  }
}

function step(S, dt, hold, sfx) {
  S.t += dt
  S.p = hold ? Math.min(1, S.p + 0.8 * dt) : Math.max(0, S.p - 0.3 * dt)
  const v = 25 + 160 * S.p
  S.flash = Math.max(0, S.flash - dt * 3)
  if (S.mode === 'led') {
    for (const e of S.e) { if (!e.wait) { e.x += v * e.k * dt; if (e.x >= JX - 12) { e.x = JX - 12 + rnd(0, 6); e.wait = true } } }
    for (const h of S.h) { if (!h.wait) { h.x -= v * h.k * dt; if (h.x <= JX + 12) { h.x = JX + 12 - rnd(0, 6); h.wait = true } } }
    // であい：まっているでんしとあなを、近い高さどうしで ペアにする
    for (const e of S.e) {
      if (!e.wait) continue
      let best = null, bd = 70
      for (const h of S.h) { if (h.wait) { const d = Math.abs(h.y - e.y); if (d < bd) { bd = d; best = h } } }
      if (best) {
        const y = (e.y + best.y) / 2
        for (let i = 0; i < 2; i++) S.ph.push({ x: JX, y, vx: 0, vy: 0, life: 1, fly: true, c: 'led' })
        for (let i = 0; i < 2; i++) S.ph.push({ x: JX, y, vx: rnd(-70, 70), vy: rnd(-110, -30), life: 0.8 })
        S.total += 2
        S.count++; S.ledLight = Math.min(1, S.ledLight + 0.22); S.flash = 1
        sfx && sfx(900 + rnd(0, 300))
        Object.assign(e, newE(rnd(40, 70))); Object.assign(best, newH(rnd(290, 320)))
      }
    }
    S.ledLight = Math.max(0, S.ledLight - dt * 1.3)
    S.heat += ((0.03 + 0.05 * S.p) - S.heat) * Math.min(1, dt * 0.8) // LEDも すこしだけ あつくなる（仮設定）
    S.bulbLight = Math.max(0, S.bulbLight - dt * 1.5)
  } else {
    for (const e of S.e) {
      const px0 = e.x
      e.x += v * e.k * dt
      if (px0 < JX && e.x >= JX) {
        let a = null, bd = 24
        for (const at of S.atoms) { const d = Math.abs(at.y - e.y); if (d < bd) { bd = d; a = at } }
        if (a) { a.heat = Math.min(1, a.heat + 0.2); a.hit = 1; sfx && sfx(160 + rnd(0, 40), true) }
      }
      if (e.x > CHIP.x + CHIP.w - 6) Object.assign(e, newE(CHIP.x + 8))
    }
    let m = 0
    for (const a of S.atoms) { a.heat = Math.max(0, a.heat - dt * 0.35); a.hit = Math.max(0, a.hit - dt * 4); m += a.heat }
    const g = clamp((m / S.atoms.length) * 1.7, 0, 1)
    S.heat += (g - S.heat) * Math.min(1, dt * 6)
    S.bulbLight += (S.heat - S.bulbLight) * Math.min(1, dt * 1.0) // ひかりは ねつに おくれてついてくる
    S.emit += dt * 14 * S.bulbLight // ひかりが つよいほど つぶが たくさん でる（仮設定）
    while (S.emit >= 1) { S.emit -= 1; S.ph.push({ x: JX, y: rnd(215, 300), vx: 0, vy: 0, life: 1, fly: true, c: 'bulb' }); S.total += 1 }
    S.ledLight = Math.max(0, S.ledLight - dt * 1.3)
  }
  for (const q of S.ph) {
    if (q.fly) {
      const dx = LAMP.x - q.x, dy = LAMP.y - q.y, d = Math.hypot(dx, dy) || 1
      const sp = 300 * dt
      if (d <= sp + 8) { q.life = 0; S.lamp = Math.min(1, S.lamp + PH_GAIN); S.pulse = 1; continue }
      q.x += (dx / d) * sp; q.y += (dy / d) * sp
    } else { q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * 0.9 }
  }
  S.ph = S.ph.filter((q) => q.life > 0)
  S.lamp = Math.max(0, S.lamp - dt * LAMP_DECAY)
  S.pulse = Math.max(0, (S.pulse || 0) - dt * 6)
  S.progress = Math.min(1, S.count / GOAL)
}

function roomRadius(S) {
  const led = 20 + S.progress * 270 + S.ledLight * 40 + S.lamp * 30
  return Math.max(led, S.mode === 'bulb' ? 20 + S.bulbLight * 90 : 0)
}
function fireAlpha(S) { return clamp((roomRadius(S) - Math.hypot(FIRE.x - CX, FIRE.y - CY)) / 40, 0, 1) }

function face(ctx, x, y, r, c1, c2, wait) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = c1; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = c2; ctx.stroke()
  ctx.fillStyle = '#1b2442'
  ctx.beginPath(); ctx.arc(x - r * 0.33, y - r * 0.1, r * 0.13, 0, 6.283); ctx.arc(x + r * 0.33, y - r * 0.1, r * 0.13, 0, 6.283); ctx.fill()
  ctx.beginPath(); ctx.arc(x, y + r * 0.15, r * 0.3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 1.5; ctx.strokeStyle = '#1b2442'; ctx.stroke()
  if (wait) { ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 6.283); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.stroke() }
}

function drawScene(ctx, S, t) {
  const led = S.mode === 'led'
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101a3a'); g.addColorStop(1, '#0a1022')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  // へやのかげ（ひかりで見える）
  ctx.fillStyle = '#26345f'; ctx.fillRect(235, 70, 84, 96); ctx.fillStyle = '#16203f'; ctx.fillRect(240, 75, 34, 86); ctx.fillRect(280, 75, 34, 86)
  ctx.fillStyle = '#2a3560'; ctx.fillRect(30, 360, 120, 12); ctx.fillRect(40, 372, 8, 60); ctx.fillRect(132, 372, 8, 60)
  // くらやみ
  const r = roomRadius(S)
  const dg = ctx.createRadialGradient(CX, CY, r * 0.25, CX, CY, r)
  dg.addColorStop(0, 'rgba(4,7,18,0)'); dg.addColorStop(1, 'rgba(4,7,18,0.93)')
  ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H)
  // となりの ランプ（ひかりの つぶが とどくと あかるくなる）
  {
    const L = S.lamp, led2 = led
    const col = led2 ? [190, 228, 255] : [255, 214, 120]
    if (L > 0.02) {
      const gg = ctx.createRadialGradient(LAMP.x, LAMP.y, 6, LAMP.x, LAMP.y, 28 + L * 70)
      gg.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${0.2 + L * 0.7})`); gg.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`)
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(LAMP.x, LAMP.y, 28 + L * 70, 0, 6.283); ctx.fill()
    }
    ctx.beginPath(); ctx.arc(LAMP.x, LAMP.y - 2, 22, 0, 6.283)
    ctx.fillStyle = `rgb(${Math.round(60 + (col[0] - 60) * L)},${Math.round(66 + (col[1] - 66) * L)},${Math.round(90 + (col[2] - 90) * L)})`; ctx.fill()
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke()
    ctx.fillStyle = '#8a93b8'; ctx.beginPath(); ctx.roundRect(LAMP.x - 11, LAMP.y + 19, 22, 11, 3); ctx.fill()
    ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillText('ランプ', LAMP.x, LAMP.y + 44)
  }
  // ホタル
  const fa = fireAlpha(S)
  if (fa > 0.02) {
    const bob = Math.sin(t * 3) * 3
    ctx.globalAlpha = fa
    const gl = ctx.createRadialGradient(FIRE.x, FIRE.y + bob, 2, FIRE.x, FIRE.y + bob, 34)
    gl.addColorStop(0, 'rgba(230,255,120,.9)'); gl.addColorStop(1, 'rgba(230,255,120,0)')
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(FIRE.x, FIRE.y + bob, 34, 0, 6.283); ctx.fill()
    ctx.fillStyle = '#3a3320'; ctx.beginPath(); ctx.ellipse(FIRE.x, FIRE.y + bob - 4, 8, 6, 0, 0, 6.283); ctx.fill()
    ctx.fillStyle = '#f4ff7a'; ctx.beginPath(); ctx.ellipse(FIRE.x, FIRE.y + bob + 6, 9, 8, 0, 0, 6.283); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(FIRE.x - 10, FIRE.y + bob - 2, 8, 4, -0.5, 0, 6.283); ctx.ellipse(FIRE.x + 10, FIRE.y + bob - 2, 8, 4, 0.5, 0, 6.283); ctx.fill()
    ctx.globalAlpha = 1
  }
  // ---- チップ ----
  const { x, y, w, h } = CHIP
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip()
  if (led) {
    ctx.fillStyle = '#23407f'; ctx.fillRect(x, y, w / 2, h)
    ctx.fillStyle = '#7d4130'; ctx.fillRect(x + w / 2, y, w / 2, h)
    const jg = ctx.createLinearGradient(JX - 16, 0, JX + 16, 0)
    const a = 0.25 + S.ledLight * 0.6 + S.flash * 0.3
    jg.addColorStop(0, 'rgba(190,230,255,0)'); jg.addColorStop(0.5, `rgba(210,240,255,${a})`); jg.addColorStop(1, 'rgba(190,230,255,0)')
    ctx.fillStyle = jg; ctx.fillRect(JX - 16, y, 32, h)
  } else {
    ctx.fillStyle = '#3a2c28'; ctx.fillRect(x, y, w, h)
    const k = S.bulbLight
    if (k > 0.02) { const og = ctx.createRadialGradient(JX, CY, 5, JX, CY, 110); og.addColorStop(0, `rgba(255,${Math.round(150 + 90 * k)},${Math.round(60 + 90 * k)},${0.15 + k * 0.7})`); og.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = og; ctx.fillRect(x, y, w, h) }
  }
  ctx.restore()
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke()
  // ラベル
  ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.85)'
  if (led) { ctx.fillText('でんしくん（−）', x + w / 4, y + h + 16); ctx.fillText('あなさん（＋）', x + w * 3 / 4, y + h + 16); ctx.fillText('▲ つなぎめ', JX, y - 6) }
  else { ctx.fillText('フィラメント（げんし）', JX, y - 6) }
  // げんし
  if (!led) {
    for (const a of S.atoms) {
      const hot = a.heat
      ctx.beginPath(); ctx.arc(JX, a.y, 11 + a.hit * 3, 0, 6.283)
      ctx.fillStyle = `rgb(${Math.round(120 + 135 * hot)},${Math.round(110 + 80 * hot)},${Math.round(120 - 60 * hot)})`; ctx.fill()
      ctx.lineWidth = 2; ctx.strokeStyle = '#1b2442'; ctx.stroke()
    }
  }
  // でんし・あな
  for (const e of S.e) face(ctx, e.x, e.y + (e.wait ? Math.sin(t * 9 + e.ph) * 1.5 : 0), 9, '#ffe14a', '#a97b00', e.wait)
  if (led) for (const hh of S.h) {
    const yy = hh.y + (hh.wait ? Math.sin(t * 9 + hh.ph) * 1.5 : 0)
    ctx.beginPath(); ctx.arc(hh.x, yy, 9, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill()
    ctx.setLineDash([3, 3]); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.setLineDash([])
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hh.x - 3, yy - 1, 1.5, 0, 6.283); ctx.arc(hh.x + 3, yy - 1, 1.5, 0, 6.283); ctx.fill()
    if (hh.wait) { ctx.beginPath(); ctx.arc(hh.x, yy, 13, 0, 6.283); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.stroke() }
  }
  // ひかりのつぶ
  for (const q of S.ph) { ctx.globalAlpha = clamp(q.life, 0, 1); ctx.fillStyle = q.c === 'bulb' ? '#ffe2a0' : '#d6f0ff'; ctx.shadowColor = q.c === 'bulb' ? '#ffb347' : '#9fd8ff'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0 }
  ctx.globalAlpha = 1
  // かず
  ctx.font = '800 15px sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'
  ctx.fillText(led ? `であった かず  ${Math.min(S.count, GOAL)} / ${GOAL}` : 'ねつが さきに あがるよ', 30, 158)
  // ゲージ（ねつ と ひかり）
  const bar = (yy, label, val, c1, c2) => {
    ctx.font = '800 13px sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(label, 24, yy + 12)
    ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.beginPath(); ctx.roundRect(104, yy, 226, 16, 8); ctx.fill()
    if (val > 0.005) { const gg = ctx.createLinearGradient(104, 0, 330, 0); gg.addColorStop(0, c1); gg.addColorStop(1, c2); ctx.fillStyle = gg; ctx.beginPath(); ctx.roundRect(104, yy, Math.max(10, 226 * val), 16, 8); ctx.fill() }
  }
  bar(345, '🔥 ねつ', S.heat, '#ff9a3a', '#ff4a2a')
  bar(372, '✨ ひかり', S.lamp, led ? '#bfe6ff' : '#fff2b0', led ? '#6fc3ff' : '#ffc94a')
  // でんち
  const bx = 100, by = 540, bw = 160, bh = 60
  ctx.fillStyle = '#2b3a66'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 14); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#9fb4ee'; ctx.stroke()
  ctx.font = '900 26px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('−', bx + 16, by + 38); ctx.fillText('＋', bx + bw - 16, by + 38)
  for (let i = 0; i < 8; i++) { ctx.fillStyle = S.p * 8 > i ? `hsl(${50 - i * 5},95%,58%)` : 'rgba(255,255,255,.18)'; ctx.fillRect(bx + 34 + i * 11.5, by + 14, 8, 22) }
  ctx.font = '800 11px sans-serif'; ctx.fillStyle = '#cfd9ff'; ctx.fillText('ながおし！', bx + bw / 2, by + 52)
}

export default function Bonus({ sound, setSound, onExit, onFinish, onCollected }) {
  const [mode, setMode] = useState('led')
  const [clear, setClear] = useState(false)
  const [memo, setMemo] = useState(false)
  const [found, setFound] = useState(false)
  const [tried, setTried] = useState({ led: true, bulb: false })
  const stageEl = useRef(null)
  const canvasEl = useRef(null)
  const hintEl = useRef(null)
  const S = useRef(makeState('led'))
  const holdIds = useRef(new Set())
  const keyHold = useRef(false)
  const started = useRef(false)
  const soundRef = useRef(sound)
  const clearRef = useRef(false)
  const fireTaken = useRef(false)
  soundRef.current = sound

  useEffect(() => {
    const el = stageEl.current
    const upd = () => {
      const w = el.clientWidth
      el.style.setProperty('--u', `${w / 360}px`)
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      canvasEl.current.width = Math.round(w * dpr); canvasEl.current.height = Math.round((w * 16 / 9) * dpr)
    }
    upd()
    const ro = new ResizeObserver(upd); ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    let raf = 0, last = performance.now(), time = 0
    const sfx = (f, soft) => { if (soundRef.current) tone(f, soft ? 0.05 : 0.09, soft ? 'square' : 'sine', soft ? 0.015 : 0.04) }
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt
      const c = canvasEl.current
      if (c) {
        step(S.current, dt, holdIds.current.size > 0 || keyHold.current, sfx)
        const ctx = c.getContext('2d')
        ctx.setTransform(c.width / W, 0, 0, c.width / W, 0, 0)
        drawScene(ctx, S.current, time)
        if (hintEl.current) hintEl.current.style.display = started.current ? 'none' : 'block'
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const dn = (e) => { if (e.code === 'Space') { keyHold.current = true; started.current = true; unlockAudio(); e.preventDefault() } }
    const up = (e) => { if (e.code === 'Space') keyHold.current = false }
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up) }
  }, [])

  const pick = (m) => {
    if (m === S.current.mode) return
    const keep = S.current
    const n = makeState(m)
    n.count = keep.count; n.progress = keep.progress; n.tried = { led: keep.tried.led || m === 'led', bulb: keep.tried.bulb || m === 'bulb' }
    S.current = n
    setMode(m); setTried(n.tried)
  }

  const toLogical = (e) => {
    const r = stageEl.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }
  const onDown = (e) => {
    if (clearRef.current) return
    unlockAudio()
    const { x, y } = toLogical(e)
    if (y >= 500) {
      try { stageEl.current.setPointerCapture(e.pointerId) } catch { /* noop */ }
      holdIds.current.add(e.pointerId); started.current = true
    } else if (!fireTaken.current && fireAlpha(S.current) > 0.6 && Math.hypot(x - FIRE.x, y - FIRE.y) < 40) {
      fireTaken.current = true
      if (soundRef.current) [660, 830, 990, 1320].forEach((f, i) => tone(f, 0.18, 'triangle', 0.06, i * 0.09))
      try { navigator.vibrate && navigator.vibrate(40) } catch { /* noop */ }
      onCollected && onCollected('firefly')
      setTimeout(() => { clearRef.current = true; setFound(true); setClear(true) }, 700)
    }
  }
  const onUp = (e) => { holdIds.current.delete(e.pointerId) }
  const stop = (e) => e.stopPropagation()
  const muted = !sound

  return (
    <section className="screen active dk-play">
      <div className="dk-stage" ref={stageEl} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={onUp} onContextMenu={(e) => e.preventDefault()}>
        <canvas ref={canvasEl} />
        <div className="dk-hud">
          <div className="dk-pill">ボーナス ✨</div>
          <div className="dk-row">
            <button className="dk-ibtn" aria-label="ホームへもどる" onClick={onExit}>🏠</button>
            <button className="dk-ibtn" aria-label="かりのせってい" onClick={() => setMemo(true)}>ⓘ</button>
            <button className="dk-ibtn" aria-label={sound ? 'おとを けす' : 'おとを だす'} onClick={() => { setSound(!sound); unlockAudio() }}>{muted ? '🔇' : '🔊'}</button>
          </div>
        </div>
        <div className="dk-hint" ref={hintEl} style={{ top: px(498, 640) }}>👉 でんちを ながおし！</div>
        <div className="dk-sel" style={{ top: px(425, 640), gap: 'calc(10*var(--u))' }} onPointerDown={stop}>
          <button className={`dk-fbtn${mode === 'led' ? ' on' : ''}`} style={{ width: 'calc(92*var(--u))' }} onClick={() => pick('led')}>🔵 LED</button>
          <button className={`dk-fbtn${mode === 'bulb' ? ' on' : ''}`} style={{ width: 'calc(112*var(--u))' }} onClick={() => pick('bulb')}>💡 でんきゅう</button>
        </div>

        {found && !clear && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: px(474, 640), textAlign: 'center' }} onPointerDown={stop}>
            <button className="dk-btn" style={{ fontSize: 'calc(15*var(--u))', padding: 'calc(8*var(--u)) calc(22*var(--u))' }} onClick={() => onFinish()}>おわり ▶</button>
          </div>
        )}

        {clear && (
          <div className="dk-ov clear" onPointerDown={stop}>
            <div className="dk-card">
              <div className="dk-big">✨</div>
              <div className="dk-h1">みつけた！ ホタル</div>
              <div className="dk-t">LEDは でんしと あなが<br />つなぎめで であって ひかりに なるよ！</div>
              <div className="dk-sub">{tried.bulb ? 'でんきゅうは ねつが たまってから ひかったね。くらべて みた！ ✓' : 'でんきゅうは どうだったかな？ くらべて みよう！'}</div>
              <button className="dk-btn" onClick={() => onFinish()}>ぜんぶ おわり ▶</button>
              <div><button className="dk-btn ghost" onClick={() => { clearRef.current = false; setClear(false); if (!tried.bulb) pick('bulb') }}>{tried.bulb ? 'もう すこし あそぶ' : 'でんきゅうで くらべる'}</button></div>
            </div>
          </div>
        )}

        {memo && (
          <div className="dk-ov" style={{ zIndex: 5 }} onPointerDown={stop}>
            <div className="dk-card">
              <div className="dk-h1">ⓘ <T text="仮設定《かりせってい》" /></div>
              <ul className="dk-memo">
                <li><T text="でんし・あなの 数《かず》、速《はや》さ、ゲージの 量《りょう》は、ゲームの ための 仮設定《かりせってい》です。" /></li>
                <li><T text="LEDは、電子《でんし》と 正孔《せいこう》が つなぎめで 再結合《さいけつごう》して 光《ひかり》に なる、と 資料《しりょう》で 確認《かくにん》しました。" /></li>
                <li><T text="LEDも 少《すこ》し 熱《あつ》く なります。ゲームでは 熱《ねつ》の ゲージを ひくく して あります（仮設定《かりせってい》）。" /></li>
                <li><T text="でんきゅうは フィラメントが 熱《あつ》く なって 光《ひかり》ます。" /></li>
              </ul>
              <button className="dk-btn" onClick={() => setMemo(false)}>とじる</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
