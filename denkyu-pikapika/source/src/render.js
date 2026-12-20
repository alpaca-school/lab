// 描画(Canvas 2D)。論理座標 360x640
import { W, H, BULB, F0, F1, FILAMENTS, ITEMS, lightRadius, pointAt } from './engine.js'

const STOPS = [
  [0, [125, 133, 148]],
  [0.25, [168, 68, 50]],
  [0.5, [255, 90, 31]],
  [0.75, [255, 176, 46]],
  [1, [255, 246, 200]],
]
export function heatColor(t, a = 1) {
  t = Math.max(0, Math.min(1, t))
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, c0] = STOPS[i - 1], [t1, c1] = STOPS[i]
      const k = (t - t0) / (t1 - t0)
      const c = c0.map((v, j) => Math.round(v + (c1[j] - v) * k))
      return `rgba(${c[0]},${c[1]},${c[2]},${a})`
    }
  }
  return 'rgb(255,246,200)'
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

const WARM = { tint: [255, 190, 90], in: [255, 236, 160], mid: [255, 190, 80], out: [255, 170, 60] }
const COOL = { tint: [170, 215, 255], in: [240, 248, 255], mid: [170, 212, 255], out: [120, 180, 255] }
const palette = (eng) => (eng.type === 'led' ? COOL : WARM)

function drawRoom(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#8a6a46')
  g.addColorStop(1, '#5a3d27')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  // 板かべ
  ctx.strokeStyle = 'rgba(40,24,10,.35)'
  ctx.lineWidth = 1.5
  for (let x = 0; x <= W; x += 36) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 480); ctx.stroke()
  }
  // 梁
  ctx.fillStyle = '#3d2814'
  ctx.fillRect(0, 225, W, 6)
  // ゆか
  ctx.fillStyle = '#3b2616'
  ctx.fillRect(0, 480, W, H - 480)
  ctx.strokeStyle = 'rgba(0,0,0,.35)'
  for (let y = 495; y < 540; y += 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
  // 窓(台風の雨)
  ctx.fillStyle = '#243455'
  roundRect(ctx, 228, 238, 74, 62, 6); ctx.fill()
  ctx.strokeStyle = '#2b1a0c'; ctx.lineWidth = 4; ctx.stroke()
  ctx.beginPath(); ctx.moveTo(265, 238); ctx.lineTo(265, 300); ctx.moveTo(228, 269); ctx.lineTo(302, 269); ctx.stroke()
  ctx.strokeStyle = 'rgba(190,220,255,.55)'; ctx.lineWidth = 1.2
  for (let i = 0; i < 9; i++) {
    const x = 234 + ((i * 17 + time * 90) % 64)
    const y = 242 + ((i * 29 + time * 160) % 52)
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 8); ctx.stroke()
  }
  // たな
  ctx.fillStyle = '#3d2814'
  ctx.fillRect(60, 258, 100, 5)
}

function drawItems(ctx, view, time) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const it of ITEMS) {
    if (view.collected.has(it.id)) continue
    if (it.id !== view.targetId) continue
    const a = view.alphaOf(it)
    if (a <= 0.01) continue
    ctx.globalAlpha = a
    const wob = it.id === 'gecko' ? Math.sin(time * 3) * 2 : Math.sin(time * 2) * 1.5
    ctx.font = '38px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif'
    ctx.fillText(it.emoji, it.x + wob, it.y)
    if (a > 0.6) {
      const r = 26 + Math.sin(time * 6) * 3
      ctx.strokeStyle = 'rgba(255,240,150,.9)'
      ctx.lineWidth = 2.5
      ctx.setLineDash([5, 5])
      ctx.beginPath(); ctx.arc(it.x, it.y, r, 0, Math.PI * 2); ctx.stroke()
      ctx.setLineDash([])
    }
    ctx.globalAlpha = 1
  }
}

function drawDark(ctx, L, pal) {
  const R = lightRadius(L)
  const g = ctx.createRadialGradient(BULB.x, BULB.y, R * 0.15, BULB.x, BULB.y, R)
  g.addColorStop(0, 'rgba(8,10,28,0)')
  g.addColorStop(0.6, 'rgba(8,10,28,0.25)')
  g.addColorStop(1, 'rgba(8,10,28,0.93)')
  ctx.fillStyle = g // R より外側は最後の色(まっくら)でぬられる
  ctx.fillRect(0, 0, W, H)
  if (L > 0.02) {
    ctx.globalCompositeOperation = 'lighter'
    const w = ctx.createRadialGradient(BULB.x, BULB.y, 0, BULB.x, BULB.y, R)
    w.addColorStop(0, `rgba(${pal.tint.join(',')},${0.28 * L})`)
    w.addColorStop(1, `rgba(${pal.tint.join(',')},0)`)
    ctx.fillStyle = w
    ctx.fillRect(0, 0, W, H)
    ctx.globalCompositeOperation = 'source-over'
  }
}

function drawWires(ctx, eng) {
  const { loop } = eng
  const n = loop.fil.length
  const draw = (color, width) => {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    loop.segs.forEach((g, i) => {
      if (i >= 5 && i < 5 + n - 1) return
      ctx.moveTo(g.a.x, g.a.y)
      ctx.lineTo(g.b.x, g.b.y)
    })
    ctx.stroke()
  }
  draw('#2a1a0c', 13)
  draw('#c9843a', 9)
  draw('rgba(255,220,160,.55)', 2.5)
}

function drawBulb(ctx, eng, view, time) {
  const { L } = eng
  const { x, y, r } = BULB
  // 光のかさ
  if (L > 0.01) {
    ctx.globalCompositeOperation = 'lighter'
    const R = 50 + L * 190
    const g = ctx.createRadialGradient(x, y, 5, x, y, R)
    const pal = palette(eng)
    g.addColorStop(0, `rgba(${pal.in.join(',')},${0.75 * L})`)
    g.addColorStop(0.45, `rgba(${pal.mid.join(',')},${0.35 * L})`)
    g.addColorStop(1, `rgba(${pal.out.join(',')},0)`)
    ctx.fillStyle = g
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill()
    ctx.globalCompositeOperation = 'source-over'
  }
  // ソケット
  ctx.fillStyle = '#7b8190'
  roundRect(ctx, 160, 172, 40, 26, 5); ctx.fill()
  ctx.strokeStyle = '#4b505c'; ctx.lineWidth = 2
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(160, 178 + i * 7); ctx.lineTo(200, 178 + i * 7); ctx.stroke() }
  // ガラス
  const gl = ctx.createRadialGradient(x - 18, y - 22, 6, x, y, r)
  gl.addColorStop(0, `rgba(255,255,255,${0.22 + 0.4 * L})`)
  gl.addColorStop(1, `rgba(200,225,255,${0.1 + 0.3 * L})`)
  ctx.fillStyle = gl
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
  ctx.strokeStyle = `rgba(230,240,255,${0.55 + 0.3 * L})`
  ctx.lineWidth = 2.5
  ctx.stroke()
  const type = eng.type
  // 左右の足
  ctx.strokeStyle = '#b9bcc8'
  ctx.lineWidth = 2.5
  ctx.beginPath(); ctx.moveTo(F0.x, F0.y); ctx.lineTo(168, 180); ctx.moveTo(F1.x, F1.y); ctx.lineTo(192, 180); ctx.stroke()
  if (type === 'led') {
    drawLedChip(ctx, eng, time)
  } else {
  const T = eng.meanT
  const pts = eng.loop.fil
  const col = eng.burned ? 'rgba(60,60,66,1)' : heatColor(T * 1.05)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (type === 'thick') {
    ctx.strokeStyle = col
    ctx.lineWidth = 22
    ctx.globalAlpha = 0.9
  } else {
    ctx.strokeStyle = col
    ctx.lineWidth = 4
  }
  ctx.beginPath()
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
  if (eng.burned) {
    // 切れた!
    ctx.stroke()
  } else ctx.stroke()
  ctx.globalAlpha = 1
  // つぶ(原子)
  const rA = type === 'thick' ? 4.6 : 5
  for (const a of eng.atoms) {
    const j = a.shake * 1.8
    const ax = a.hx + Math.sin(time * 55 + a.idx * 3) * j
    const ay = a.hy + Math.cos(time * 47 + a.idx * 5) * j
    ctx.fillStyle = eng.burned ? '#45464e' : heatColor(a.t * 1.05)
    ctx.beginPath(); ctx.arc(ax, ay, rA, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = 'rgba(30,20,10,.55)'; ctx.lineWidth = 1; ctx.stroke()
    ctx.fillStyle = 'rgba(20,12,6,.85)'
    if (a.shake > 0.3) {
      ctx.fillRect(ax - 2.8, ay - 1.2, 2, 0.9); ctx.fillRect(ax + 0.8, ay - 1.2, 2, 0.9)
    } else {
      ctx.beginPath(); ctx.arc(ax - 1.7, ay - 0.6, 0.8, 0, 7); ctx.arc(ax + 1.7, ay - 0.6, 0.8, 0, 7); ctx.fill()
    }
  }
  }
  if (eng.burned) {
    // けむり
    ctx.fillStyle = 'rgba(60,60,70,.35)'
    for (let i = 0; i < 4; i++) {
      const k = (time * 0.6 + i * 0.25) % 1
      ctx.beginPath(); ctx.arc(180 + Math.sin(i * 2 + time) * 8, 120 - k * 50, 5 + k * 9, 0, 7); ctx.fill()
    }
  }
}

function drawLedChip(ctx, eng, time) {
  const L = eng.L
  const mx = (F0.x + F1.x) / 2
  const y0 = F0.y - 17, CH = 34
  const xl = F0.x - 14, xr = F1.x + 14
  ctx.lineWidth = 1.5
  ctx.strokeStyle = '#1d2a4a'
  ctx.fillStyle = '#4a7bd8'
  roundRect(ctx, xl, y0, mx - xl - 1, CH, 4); ctx.fill(); ctx.stroke()
  ctx.fillStyle = '#e0663f'
  roundRect(ctx, mx + 1, y0, xr - mx - 1, CH, 4); ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(255,255,255,.85)'
  ctx.font = '900 15px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText('−', xl + 9, F0.y)
  ctx.fillText('+', xr - 9, F0.y)
  ctx.font = '800 10px sans-serif'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,30,60,.75)'; ctx.fillStyle = '#fff'
  ctx.strokeText('でんし', (xl + mx) / 2, y0 - 7); ctx.fillText('でんし', (xl + mx) / 2, y0 - 7)
  ctx.strokeText('あな', (xr + mx) / 2, y0 - 7); ctx.fillText('あな', (xr + mx) / 2, y0 - 7)
  // ひかる つなぎめ
  ctx.globalCompositeOperation = 'lighter'
  const g = ctx.createRadialGradient(mx, F0.y, 1, mx, F0.y, 26 + 10 * L)
  g.addColorStop(0, `rgba(235,246,255,${0.12 + 0.4 * L})`)
  g.addColorStop(1, 'rgba(120,180,255,0)')
  ctx.fillStyle = g
  ctx.beginPath(); ctx.arc(mx, F0.y, 26 + 10 * L, 0, Math.PI * 2); ctx.fill()
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * L})`
  ctx.fillRect(mx - 1, y0 - 1, 2, CH + 2)
  if (eng.midFlash > 0.02) {
    const mf = eng.midFlash
    ctx.globalCompositeOperation = 'lighter'
    const g2 = ctx.createRadialGradient(mx, F0.y, 0, mx, F0.y, 14 + 10 * mf)
    g2.addColorStop(0, `rgba(255,255,255,${0.9 * mf})`); g2.addColorStop(1, 'rgba(160,210,255,0)')
    ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(mx, F0.y, 14 + 10 * mf, 0, Math.PI * 2); ctx.fill()
    ctx.globalCompositeOperation = 'source-over'
  }
  void time
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
function drawElectrons(ctx, eng) {
  const { loop } = eng
  for (const e of eng.electrons) {
    const pt = pointAt(loop, e.s)
    const k = e.k || 0
    const x = pt.x + pt.nx * e.o * k
    let y = pt.y + pt.ny * e.o * k
    const r = 6.2 + e.flash * 1.6
    if (eng.type === 'led') {
      // LEDの中: でんしは 左(−がわ)から まんなかへ。あなは 右(＋がわ)の ふちから まんなかへ。
      // あなは「でんしが ぬけた あとの あき」。どうせんや あしには でない。
      const mxx = (F0.x + F1.x) / 2
      const inBand = Math.abs(y - F0.y) < 18 && x > F0.x - 3 && x < F1.x + 14
      const landX = mxx + 9
      if (inBand && x >= landX) continue // あなに とびこんで きえた あと
      if (inBand) {
        // あな：右(＋がわ)の ふちから、とびこみ場所(まんなか すこし右)へ
        const u = clamp((x - (F0.x - 3)) / ((mxx - 10) - (F0.x - 3)), 0, 1)
        const hx = (F1.x + 8) - u * ((F1.x + 8) - landX)
        const hy = F0.y + Math.sin(e.s * 0.37) * 6
        ctx.beginPath(); ctx.arc(hx, hy, 6.2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fill()
        ctx.setLineDash([2.5, 2]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([])
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(hx - 2.2, hy - 1.4, 0.95, 0, 7); ctx.arc(hx + 2.2, hy - 1.4, 0.95, 0, 7); ctx.fill()
        ctx.fillRect(hx - 1.8, hy + 1.7, 3.6, 1)
        // でんしくんは エネルギーを もっている（きいろい かがやき）。まんなかで ジャンプ
        const tj = clamp((x - (mxx - 10)) / 19, 0, 1)
        const gl = ctx.createRadialGradient(x, y, 2, x, y, 12); gl.addColorStop(0, 'rgba(255,220,90,.6)'); gl.addColorStop(1, 'rgba(255,220,90,0)')
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y - Math.sin(Math.PI * tj) * 9, 12, 0, Math.PI * 2); ctx.fill()
        y -= Math.sin(Math.PI * tj) * 9
      }
    }
    ctx.fillStyle = e.flash > 0.4 ? '#fff6b0' : '#ffe14a'
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
    ctx.strokeStyle = '#d29a00'; ctx.lineWidth = 1.2; ctx.stroke()
    ctx.fillStyle = '#4a2c10'
    ctx.beginPath(); ctx.arc(x - 2.2, y - 1.4, 0.95, 0, 7); ctx.arc(x + 2.2, y - 1.4, 0.95, 0, 7); ctx.fill()
    ctx.fillRect(x - 1.8, y + 1.7, 3.6, 1)
  }
  for (const s of eng.sparks) {
    const a = Math.min(1, s.life * 3)
    if (s.photon) {
      ctx.fillStyle = `rgba(225,242,255,${a})`
      ctx.beginPath(); ctx.arc(s.x, s.y, 2.6, 0, 7); ctx.fill()
      ctx.strokeStyle = `rgba(225,242,255,${a})`; ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(s.x - 5, s.y); ctx.lineTo(s.x + 5, s.y); ctx.moveTo(s.x, s.y - 5); ctx.lineTo(s.x, s.y + 5); ctx.stroke()
    } else {
      ctx.fillStyle = `rgba(255,240,150,${a})`
      ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, 7); ctx.fill()
    }
  }
}

function drawBattery(ctx, eng, view, time) {
  const p = eng.p
  const squish = view.holding ? 0.96 : 1
  ctx.save()
  ctx.translate(180, 565)
  ctx.scale(1, squish)
  ctx.translate(-180, -565)
  // 本体
  const g = ctx.createLinearGradient(0, 530, 0, 600)
  g.addColorStop(0, '#ffb43a'); g.addColorStop(1, '#e8780a')
  ctx.fillStyle = g
  roundRect(ctx, 84, 530, 192, 70, 14); ctx.fill()
  ctx.strokeStyle = '#7a3f00'; ctx.lineWidth = 3; ctx.stroke()
  // −と+
  ctx.fillStyle = '#5a2f00'
  roundRect(ctx, 84, 530, 34, 70, 14); ctx.fill()
  roundRect(ctx, 242, 530, 34, 70, 14); ctx.fill()
  ctx.fillStyle = '#ffe9a8'
  ctx.font = '900 30px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText('−', 101, 566)
  ctx.fillText('+', 259, 566)
  // つよさメーター
  const n = 8
  for (let i = 0; i < n; i++) {
    const on = p > (i + 0.2) / n
    const t = i / (n - 1)
    ctx.fillStyle = on ? `hsl(${120 - t * 120},90%,${55}%)` : 'rgba(60,30,0,.45)'
    roundRect(ctx, 126 + i * 15.5, 540, 11, 22, 3); ctx.fill()
  }
  ctx.fillStyle = '#5a2f00'
  ctx.font = '900 15px sans-serif'
  if (eng.useCharge) {
    ctx.font = '900 12px sans-serif'
    ctx.fillText(view.holding ? 'ぎゅーっ！' : 'ながおし！', 180, 576)
    const c = Math.max(0, Math.min(1, eng.charge / eng.chargeStart))
    ctx.fillStyle = 'rgba(60,30,0,.5)'
    roundRect(ctx, 118, 585, 124, 8, 4); ctx.fill()
    const blink = c < 0.25 && Math.floor(time * 6) % 2 === 0
    ctx.fillStyle = blink ? '#ffffff' : `hsl(${c * 120},90%,50%)`
    if (c > 0.01) { roundRect(ctx, 118, 585, 124 * c, 8, 4); ctx.fill() }
    ctx.fillStyle = '#ffe9a8'
    ctx.font = '900 9px sans-serif'; ctx.textAlign = 'left'
    ctx.fillText('でんち', 88, 589)
  } else {
    ctx.fillText(view.holding ? 'ぎゅーっ！' : 'ながおし！', 180, 582)
  }
  ctx.restore()
}

export function draw(ctx, eng, view, time) {
  ctx.clearRect(0, 0, W, H)
  drawRoom(ctx, time)
  drawItems(ctx, view, time)
  drawDark(ctx, eng.L, palette(eng))
  drawWires(ctx, eng)
  drawBulb(ctx, eng, view, time)
  drawElectrons(ctx, eng)
  drawBattery(ctx, eng, view, time)
  // パーティクル(みつけた)
  for (const f of view.bursts) {
    ctx.globalAlpha = Math.max(0, f.life)
    ctx.font = '18px sans-serif'; ctx.textAlign = 'center'
    ctx.fillText('✨', f.x, f.y)
    ctx.globalAlpha = 1
  }
}
