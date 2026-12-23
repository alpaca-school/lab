import React, { useEffect, useRef, useState } from 'react'
import { tone, unlockAudio } from './sfx.js'
import { T } from './labui.jsx'

/* ボーナス「ひかりの つなぎめ」
   LED：でんし(−)とあな(＋)が つなぎめで であうと、ねつを とおらずに ひかりが できる
   でんきゅう：でんしが げんしに ぶつかって ねつが たまり、そのあとで ひかる
   ※ 数や速さ・ゲージの量は ゲームのための 仮設定 */
const W = 360, H = 640
const CHIP = { x: 30, y: 190, w: 300, h: 130 }
const JX = 180 // つなぎめの中心（でんきゅう面で使う）
// LED面：たかさ＝エネルギー。左（−）の高い台から、右（＋）の低い台の「あな」へ おちる
const BX0 = 44, BX1 = 330, EDGE = 172 // 台の左はし・右はし・だんさの 位置
const TOP = 232, LOW = 300, BASE = 330 // 高い台・低い台・下はし
const EY = TOP - 9, HY = LOW - 9 // でんし・あなの たつ 高さ
const CX = 180, CY = 255
const LAMP = { x: 287, y: 114 } // みぎうえの ちいさな かいろ：ひかりの つぶが とどくと でんきゅうが ひかる
const PH_GAIN = 0.1 // つぶ1つで ふえる あかるさ（仮設定）
const LAMP_DECAY = 0.8
const rnd = (a, b) => a + Math.random() * (b - a)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const px = (v, base) => `${(v / base) * 100}%`

function newE(x) { return { x: x ?? rnd(40, 150), y: rnd(208, 302), k: rnd(0.8, 1.2), wait: false, ph: rnd(0, 6) } }
function newH(x) { return { x: x ?? rnd(210, 320), y: rnd(208, 302), k: rnd(0.8, 1.2), wait: false, ph: rnd(0, 6) } }
function makeState(mode) {
  return {
    mode, p: 0, flash: 0, ledLight: 0, heat: 0, bulbLight: 0, lamp: 0, emit: 0, total: 0, dives: [],
    e: Array.from({ length: mode === 'led' ? 5 : 6 }, (_, i) => newE(mode === 'led' ? 52 + i * 20 + rnd(0, 5) : undefined)),
    h: Array.from({ length: mode === 'led' ? 5 : 6 }, (_, i) => newH(mode === 'led' ? 316 - i * 24 - rnd(0, 5) : undefined)),
    burst: 0, bx: 0, by: 0, flowPos: 0,
    atoms: [208, 245, 282, 306].map((y) => ({ y, heat: 0, hit: 0 })), ph: [], t: 0, fireOn: false,
  }
}

function step(S, dt, hold, sfx) {
  S.t += dt
  S.flowPos = (S.flowPos + dt * (0.02 + 0.5 * S.p)) % 1 // どうせんを ながれる でんしの すすみ
  S.p = hold ? Math.min(1, S.p + 0.8 * dt) : Math.max(0, S.p - 0.3 * dt)
  const v = 25 + 160 * S.p
  S.flash = Math.max(0, S.flash - dt * 3)
  if (S.mode === 'led') {
    // でんし：高い台を 右へ すすみ、だんさの ふちで まつ（まつ人は 左へ ならぶ）
    for (const e of S.e) {
      if (e.wait) continue
      e.x += v * e.k * dt
      const lim = Math.max(86, EDGE - 12 - S.e.filter((o) => o.wait).length * 26)
      if (e.x >= lim) { e.x = lim; e.wait = true }
    }
    // あな：低い台を 左へ すすみ、だんさの したで まつ
    for (const h of S.h) {
      if (h.wait) continue
      h.x -= v * h.k * dt
      const lim = Math.min(300, EDGE + 20 + S.h.filter((o) => o.wait).length * 26)
      if (h.x <= lim) { h.x = lim; h.wait = true }
    }
    // であい：まっている でんしが、まっている あなへ おちる
    for (const e of S.e) {
      if (!e.wait) continue
      const best = S.h.find((h) => h.wait)
      if (!best) break
      S.dives.push({ x0: e.x, y0: EY, x1: best.x, y1: HY, t: 0 })
      Object.assign(e, newE(rnd(48, 76))); Object.assign(best, newH(rnd(292, 322)))
    }
    for (const d of S.dives) {
      d.t += dt / 0.36
      if (d.t >= 1 && !d.done) {
        d.done = true
        const y = d.y1
        for (let i = 0; i < 2; i++) S.ph.push({ x: d.x1, y, vx: 0, vy: 0, life: 1, fly: true, c: 'led' })
        for (let i = 0; i < 2; i++) S.ph.push({ x: d.x1, y, vx: rnd(-70, 70), vy: rnd(-110, -30), life: 0.8 })
        S.total += 2
        S.ledLight = Math.min(1, S.ledLight + 0.22); S.flash = 1
        S.burst = 1; S.bx = d.x1; S.by = d.y1
        sfx && sfx(900 + rnd(0, 300))
      }
    }
    S.burst = Math.max(0, S.burst - dt * 3.2)
    S.dives = S.dives.filter((d) => !d.done)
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
        if (a) { a.heat = Math.min(1, a.heat + 0.55); a.hit = 1; sfx && sfx(160 + rnd(0, 40), true) }
      }
      if (e.x > CHIP.x + CHIP.w - 6) Object.assign(e, newE(CHIP.x + 8))
    }
    let m = 0
    for (const a of S.atoms) { a.heat = Math.max(0, a.heat - dt * 0.35); a.hit = Math.max(0, a.hit - dt * 4); m += a.heat }
    const g = clamp((m / S.atoms.length) * 4.2, 0, 1)
    S.heat += (g - S.heat) * Math.min(1, dt * 6)
    S.bulbLight += (S.heat - S.bulbLight) * Math.min(1, dt * 1.4) // ひかりは ねつに おくれてついてくる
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
}


// フィラメントの いろ：つめたい はいいろ → あかぐろい → だいだい → きいろ → しろく かがやく
const RAMP = [[0, [92, 78, 78]], [0.22, [150, 44, 26]], [0.5, [255, 112, 32]], [0.76, [255, 204, 80]], [1, [255, 249, 224]]]
function heatRGB(h) {
  h = clamp(h, 0, 1)
  for (let i = 1; i < RAMP.length; i++) {
    if (h <= RAMP[i][0]) {
      const [h0, c0] = RAMP[i - 1], [h1, c1] = RAMP[i], u = (h - h0) / (h1 - h0)
      return [0, 1, 2].map((k) => Math.round(c0[k] + (c1[k] - c0[k]) * u))
    }
  }
  return RAMP[RAMP.length - 1][1]
}

// みぎうえの ちいさな かいろ（でんち→でんきゅう）。ひかりの つぶが とどくと でんきゅうが ひかる
function drawLampCircuit(ctx, S, led, t) {
  const L = S.lamp
  const col = led ? [190, 228, 255] : [255, 214, 120]
  ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.roundRect(226, 90, 124, 90, 12); ctx.fill()
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.stroke()
  const XL = 244, XR = 332, YT = LAMP.y, YB = 154
  const wc = `rgb(${Math.round(127 + (col[0] - 127) * L)},${Math.round(139 + (col[1] - 139) * L)},${Math.round(184 + (col[2] - 184) * L)})`
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = wc; ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(XL, 130); ctx.lineTo(XL, YT); ctx.lineTo(LAMP.x - 14, YT)
  ctx.moveTo(LAMP.x + 14, YT); ctx.lineTo(XR, YT); ctx.lineTo(XR, YB); ctx.lineTo(XL, YB); ctx.lineTo(XL, 140)
  ctx.stroke()
  // でんち（ながい線＝＋、みじかい 太い線＝−）
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(XL - 9, 130); ctx.lineTo(XL + 9, 130); ctx.stroke()
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(XL - 5, 140); ctx.lineTo(XL + 5, 140); ctx.stroke()
  // でんきゅうの ひかり
  if (L > 0.02) {
    const R = 24 + L * 80
    const gg = ctx.createRadialGradient(LAMP.x, LAMP.y, 4, LAMP.x, LAMP.y, R)
    gg.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${0.25 + L * 0.65})`); gg.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`)
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(LAMP.x, LAMP.y, R, 0, 6.283); ctx.fill()
  }
  ctx.beginPath(); ctx.arc(LAMP.x, LAMP.y, 14, 0, 6.283)
  ctx.fillStyle = `rgb(${Math.round(46 + (col[0] - 46) * L)},${Math.round(52 + (col[1] - 52) * L)},${Math.round(78 + (col[2] - 78) * L)})`; ctx.fill()
  ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.stroke()
  // フィラメント（ちいさな ぐるぐる）
  ctx.lineWidth = 2; ctx.strokeStyle = L > 0.05 ? `rgb(255,${Math.round(190 + 60 * L)},${Math.round(90 + 140 * L)})` : '#8a93b8'
  ctx.beginPath(); ctx.moveTo(LAMP.x - 9, LAMP.y)
  for (let i = 1; i <= 6; i++) ctx.lineTo(LAMP.x - 9 + i * 3, LAMP.y + (i % 2 ? -5 : 5))
  ctx.lineTo(LAMP.x + 9, LAMP.y); ctx.stroke()
  if (S.pulse > 0.05) { ctx.beginPath(); ctx.arc(LAMP.x, LAMP.y, 14 + (1 - S.pulse) * 12, 0, 6.283); ctx.strokeStyle = `rgba(255,255,255,${S.pulse * 0.7})`; ctx.lineWidth = 2; ctx.stroke() }
  // かいろを ながれる でんし（ひかるほど はやい）
  if (L > 0.04) {
    const pts = [[XL, 130], [XL, YT], [LAMP.x - 14, YT], [LAMP.x + 14, YT], [XR, YT], [XR, YB], [XL, YB], [XL, 140]]
    const seg = []; let tot = 0
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l }
    S.lampFlow = ((S.lampFlow || 0) + (0.03 + 0.5 * L) * (1 / 60)) % 1
    for (let k = 0; k < 9; k++) {
      let d = (((k / 9) + S.lampFlow) % 1) * tot, i = 0
      while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++ }
      const u = seg[i] ? d / seg[i] : 0
      ctx.beginPath(); ctx.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, 2.6, 0, 6.283); ctx.fillStyle = '#ffe14a'; ctx.fill()
    }
  }
  ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText('あかり', LAMP.x, 173)
}

// でんきゅうの フィラメント（ぐるぐる）。ねつで いろが かわり、ひかりが ひろがる
function drawFilament(ctx, S, t) {
  const y0 = 204, y1 = 312, k = S.bulbLight
  const coil = () => {
    ctx.beginPath()
    const n = 14
    for (let i = 0; i <= n; i++) {
      const yy = y0 + (y1 - y0) * (i / n), xx = JX + (i % 2 ? 15 : -15)
      i ? ctx.lineTo(xx, yy) : ctx.moveTo(JX, yy)
    }
    ctx.lineTo(JX, y1)
  }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  // ひろい あかり（へやに ひろがる）
  if (k > 0.02) {
    const c = heatRGB(0.45 + k * 0.55)
    const og = ctx.createRadialGradient(JX, CY, 6, JX, CY, 150)
    og.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.25 + k * 0.6})`); og.addColorStop(0.45, `rgba(${c[0]},${Math.round(c[1] * 0.8)},${Math.round(c[2] * 0.5)},${k * 0.3})`); og.addColorStop(1, 'rgba(255,120,30,0)')
    ctx.fillStyle = og; ctx.fillRect(CHIP.x, CHIP.y, CHIP.w, CHIP.h)
  }
  // ぐるぐるの 線：ひかるほど ふとい ひかりの そうが かさなる
  ctx.save(); ctx.globalCompositeOperation = 'lighter'
  const base = heatRGB(k)
  if (k > 0.05) {
    for (const [lw, a] of [[30, 0.1], [20, 0.18], [12, 0.3]]) { ctx.lineWidth = lw * (0.5 + k); ctx.strokeStyle = `rgba(${base[0]},${base[1]},${base[2]},${a * k * 1.4})`; coil(); ctx.stroke() }
  }
  ctx.restore()
  ctx.lineWidth = 6 + k * 3; ctx.strokeStyle = `rgb(${base[0]},${base[1]},${base[2]})`
  if (k > 0.1) { ctx.shadowColor = `rgb(${base[0]},${base[1]},${base[2]})`; ctx.shadowBlur = 8 + 26 * k }
  coil(); ctx.stroke(); ctx.shadowBlur = 0
  if (k > 0.5) { ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(255,255,240,${(k - 0.5) * 2})`; coil(); ctx.stroke() } // しろく ひかる しん
  // げんし（ぶつかった ところは いっしゅん あかるく）
  for (const a of S.atoms) {
    const h = clamp(k * 0.85 + a.heat * 0.5, 0, 1), c = heatRGB(h)
    if (h > 0.3) { const g2 = ctx.createRadialGradient(JX, a.y, 3, JX, a.y, 26 + 14 * h); g2.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},${0.5 * h})`); g2.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(JX, a.y, 40, 0, 6.283); ctx.fill() }
    ctx.beginPath(); ctx.arc(JX, a.y, 10 + a.hit * 3, 0, 6.283); ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; ctx.fill()
    ctx.lineWidth = 2; ctx.strokeStyle = h > 0.5 ? 'rgba(255,255,255,.7)' : '#1b2442'; ctx.stroke()
  }
}

function roomRadius(S) { return 40 + S.lamp * 300 } // ランプが あかるいほど へやも あかるい

function face(ctx, x, y, r, wait) {
  // ステージの でんしくんと おなじ 真顔
  ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fillStyle = '#ffe14a'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = '#d29a00'; ctx.stroke()
  ctx.fillStyle = '#4a2c10'
  ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.22, r * 0.15, 0, 7); ctx.arc(x + r * 0.35, y - r * 0.22, r * 0.15, 0, 7); ctx.fill()
  ctx.fillRect(x - r * 0.29, y + r * 0.27, r * 0.58, Math.max(1, r * 0.16))
  if (wait) { ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 6.283); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.stroke() }
}

function drawEnergy(ctx, S, t) {
  // たかさ ＝ エネルギー。左(−)の高い台 → 右(＋)の低い台。でんしが あなへ おちると ひかる
  const glow = 0.1 + S.ledLight * 0.4 + S.flash * 0.3
  // 高い台（でんし側）
  ctx.fillStyle = '#23407f'; ctx.beginPath(); ctx.roundRect(BX0, TOP, EDGE - BX0, BASE - TOP, [14, 0, 0, 14]); ctx.fill()
  ctx.fillStyle = '#5b88e6'; ctx.fillRect(BX0 + 8, TOP, EDGE - BX0 - 8, 4)
  // 低い台（あな側）
  ctx.fillStyle = '#7d4130'; ctx.beginPath(); ctx.roundRect(EDGE, LOW, BX1 - EDGE, BASE - LOW, [0, 14, 14, 0]); ctx.fill()
  ctx.fillStyle = '#e08a68'; ctx.fillRect(EDGE, LOW, BX1 - EDGE - 8, 4)
  // つなぎめの ひかり
  const gg = ctx.createRadialGradient(EDGE + 16, LOW - 8, 4, EDGE + 16, LOW - 8, 56)
  gg.addColorStop(0, `rgba(215,242,255,${glow})`); gg.addColorStop(1, 'rgba(215,242,255,0)')
  ctx.fillStyle = gg; ctx.fillRect(EDGE - 50, TOP - 10, 130, 110)
  // たかさの やじるし
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2
  ctx.beginPath(); ctx.moveTo(24, LOW - 8); ctx.lineTo(24, TOP + 4); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(24, TOP - 2); ctx.lineTo(18, TOP + 9); ctx.lineTo(30, TOP + 9); ctx.closePath(); ctx.fill()
  ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center'
  ctx.fillText('たかい', 24, TOP - 8); ctx.fillText('ひくい', 24, LOW + 6)
  // ラベル
  ctx.font = '700 12px sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.textAlign = 'left'
  ctx.fillText('たかい ところ ほど エネルギーが おおい', BX0, 184)
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.textAlign = 'center'
  ctx.fillText('でんしくん（−）', (BX0 + EDGE) / 2, TOP - 30)
  ctx.fillText('あなさん（＋）', 251, LOW - 34)
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillText('▼ つなぎめ', EDGE + 38, TOP - 8)
  // あな（低い台の上）
  for (const hh of S.h) {
    const yy = HY + (hh.wait ? Math.sin(t * 9 + hh.ph) * 1.5 : 0)
    holeAt(ctx, hh.x, yy, hh.wait)
  }
  // でんし（高い台の上）
  for (const e of S.e) {
    const gl = ctx.createRadialGradient(e.x, EY, 3, e.x, EY, 17); gl.addColorStop(0, 'rgba(255,214,90,.6)'); gl.addColorStop(1, 'rgba(255,214,90,0)')
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(e.x, EY, 17, 0, 6.283); ctx.fill()
    const bob = e.wait ? Math.sin(t * 9 + e.ph) * 1.5 : -Math.abs(Math.sin(t * 10 + e.ph)) * 3 * S.p
    face(ctx, e.x, EY + bob, 9, e.wait)
  }
  // おちる でんし：エネルギーを もって したへ
  for (const d of S.dives) {
    const k = clamp(d.t, 0, 1)
    const ex = d.x0 + (d.x1 - d.x0) * k, ey = d.y0 + (d.y1 - d.y0) * k * k
    holeAt(ctx, d.x1, d.y1, false)
    const gl = ctx.createRadialGradient(ex, ey, 3, ex, ey, 24); gl.addColorStop(0, 'rgba(255,224,110,.85)'); gl.addColorStop(1, 'rgba(255,224,110,0)')
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(ex, ey, 24, 0, 6.283); ctx.fill()
    face(ctx, ex, ey, 9, false)
  }
  // おちた しゅんかん
  if (S.burst > 0.02) {
    ctx.strokeStyle = `rgba(255,255,255,${S.burst})`; ctx.lineWidth = 3
    ctx.beginPath(); ctx.arc(S.bx, S.by, 10 + (1 - S.burst) * 30, 0, 6.283); ctx.stroke()
  }
}

function holeAt(ctx, x, y, wait) {
  ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.283); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fill()
  ctx.setLineDash([3, 3]); ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.setLineDash([])
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - 3.2, y - 2, 1.4, 0, 6.283); ctx.arc(x + 3.2, y - 2, 1.4, 0, 6.283); ctx.fill(); ctx.fillRect(x - 2.6, y + 2.4, 5.2, 1.4)
  if (wait) { ctx.beginPath(); ctx.arc(x, y, 13, 0, 6.283); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.5; ctx.stroke() }
}

// でんちと チップを つなぐ どうせん（でんしが ながれる みち）
function wirePath(led) {
  const y = led ? 318 : 255, xl = led ? 48 : CHIP.x, xr = led ? 326 : CHIP.x + CHIP.w
  return {
    left: [[100, 570], [16, 570], [16, y], [xl, y]], // −から チップの でんしがわへ
    right: [[xr, y], [344, y], [344, 570], [260, 570]], // チップの＋がわから でんちの＋へ もどる
  }
}
function drawWire(ctx, pts, color, S, t) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  ctx.strokeStyle = 'rgba(8,12,30,.9)'; ctx.lineWidth = 9
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke()
  ctx.strokeStyle = color; ctx.lineWidth = 5
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke()
  // ながれる でんし（ながおしの つよさで はやく なる）
  const seg = []; let tot = 0
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l }
  const n = 7
  for (let k = 0; k < n; k++) {
    let d = (((k / n) + S.flowPos) % 1) * tot, i = 0
    while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++ }
    const u = seg[i] ? d / seg[i] : 0
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.283); ctx.fillStyle = '#ffe14a'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = '#d29a00'; ctx.stroke()
  }
}

function drawScene(ctx, S, t) {
  const led = S.mode === 'led'
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101a3a'); g.addColorStop(1, '#0a1022')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  // へやのかげ（ひかりで見える）
  ctx.fillStyle = '#2a3560'; ctx.fillRect(30, 360, 120, 12); ctx.fillRect(40, 372, 8, 60); ctx.fillRect(132, 372, 8, 60)
  // くらやみ
  const r = roomRadius(S)
  const dg = ctx.createRadialGradient(CX, CY, r * 0.25, CX, CY, r)
  dg.addColorStop(0, 'rgba(4,7,18,0)'); dg.addColorStop(1, 'rgba(4,7,18,0.93)')
  ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H)
  drawLampCircuit(ctx, S, led, t)
  // ---- どうせん（でんち ⇄ チップ）----
  {
    const w = wirePath(led)
    drawWire(ctx, w.left, led ? '#6f9bf0' : '#9fb4ee', S, t)
    drawWire(ctx, w.right, led ? '#e08a68' : '#9fb4ee', S, t)
  }
  // ---- チップ ----
  if (led) {
    drawEnergy(ctx, S, t)
  } else {
    const { x, y, w, h } = CHIP
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip()
    ctx.fillStyle = '#3a2c28'; ctx.fillRect(x, y, w, h)
    drawFilament(ctx, S, t)
    ctx.restore()
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke()
    ctx.font = '700 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,.85)'
    ctx.fillText('フィラメント（げんし）', JX, y - 6)
    for (const e of S.e) face(ctx, e.x, e.y + (e.wait ? Math.sin(t * 9 + e.ph) * 1.5 : 0), 9, e.wait)
  }
  // ひかりのつぶ
  for (const q of S.ph) { ctx.globalAlpha = clamp(q.life, 0, 1); ctx.fillStyle = q.c === 'bulb' ? '#ffe2a0' : '#d6f0ff'; ctx.shadowColor = q.c === 'bulb' ? '#ffb347' : '#9fd8ff'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(q.x, q.y, 4, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0 }
  ctx.globalAlpha = 1
  // ひとこと（かずは だしません）
  ctx.font = '800 15px sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'
  ctx.fillText(led ? 'あなに おちると ひかる！' : 'ぶつかると あつくなる！', 30, 158)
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
  const [memo, setMemo] = useState(false)
  const [found, setFound] = useState(false)
  const stageEl = useRef(null)
  const canvasEl = useRef(null)
  const hintEl = useRef(null)
  const S = useRef(makeState('led'))
  const holdIds = useRef(new Set())
  const keyHold = useRef(false)
  const started = useRef(false)
  const soundRef = useRef(sound)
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
    const dn = (e) => { if (e.code === 'Space') { keyHold.current = true; started.current = true; setFound(true); unlockAudio(); e.preventDefault() } }
    const up = (e) => { if (e.code === 'Space') keyHold.current = false }
    window.addEventListener('keydown', dn); window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', dn); window.removeEventListener('keyup', up) }
  }, [])

  const pick = (m) => {
    if (m === S.current.mode) return
    const keep = S.current
    const n = makeState(m)
    n.lamp = keep.lamp // ランプの あかるさは そのまま
    S.current = n
    setMode(m)
  }

  const toLogical = (e) => {
    const r = stageEl.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }
  }
  const onDown = (e) => {
    unlockAudio()
    const { x, y } = toLogical(e)
    if (y >= 500) {
      try { stageEl.current.setPointerCapture(e.pointerId) } catch { /* noop */ }
      holdIds.current.add(e.pointerId); started.current = true; setFound(true)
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
          <button className={`dk-fbtn${mode === 'led' ? ' on' : ''}`} style={{ width: 'calc(92*var(--u))', justifyContent: 'center' }} onClick={() => pick('led')}>🔵 LED</button>
          <button className={`dk-fbtn${mode === 'bulb' ? ' on' : ''}`} style={{ width: 'calc(112*var(--u))', justifyContent: 'center' }} onClick={() => pick('bulb')}>💡 でんきゅう</button>
          {found && <button className="dk-fbtn go" style={{ width: 'calc(86*var(--u))', justifyContent: 'center' }} onClick={() => onFinish()}>おわり ▶</button>}
        </div>

        {memo && (
          <div className="dk-ov" style={{ zIndex: 5 }} onPointerDown={stop}>
            <div className="dk-card">
              <div className="dk-h1">ⓘ <T text="仮設定《かりせってい》" /></div>
              <ul className="dk-memo">
                <li><T text="でんし・あなの 数《かず》、速《はや》さ、ゲージの 量《りょう》は、ゲームの ための 仮設定《かりせってい》です。" /></li>
                <li><T text="高《たか》さは エネルギーの 大《おお》きさを あらわす、かんたんな 図《ず》です（仮設定《かりせってい》）。" /></li>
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
