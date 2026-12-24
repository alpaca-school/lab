import { STAGES, PARTS, ORION, ORION_LINES } from './stages.js'
import shizu from './shizu.svg'
import sarabanji from './sarabanji.svg'
import kagi from './kagi.svg'
import ganjuu from './ganjuu.svg'
import { chime, setParts, setSong, takeHeard } from './music.js'

const img = s => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); return i }
const FACES = { shizu: img(shizu), sarabanji: img(sarabanji), kagi: img(kagi), ganjuu: img(ganjuu) }

export function createGame(canvas, index, free, on) {
  const st = STAGES[index], ctx = canvas.getContext('2d')
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let W = 0, H = 0, raf, t = 0, last = performance.now()
  const nodes = [st.start, ...st.friends].map(([id, x, y], i) => ({ id, x, y, lit: free || i === 0, rest: false, at: 0, beat: -9, part: PARTS[i][0], label: PARTS[i][1] }))
  const stars = st.stars.map(([x, y]) => ({ x, y, got: free }))
  const lines = [], rings = [], sparks = [], notes = []
  let path = [], from = 0, drag = false, down = null, done = free ? st.friends.length : 0, hint = 0, finished = free
  const sync = () => setParts(nodes.filter(n => n.lit && !n.rest).map(n => n.part))

  const size = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1)
    W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0)
  }
  const ro = new ResizeObserver(size); ro.observe(canvas); size()
  const P = o => ({ x: o.x * W, y: o.y * H })
  const nodeR = () => Math.max(24, Math.min(W * 0.085, H * 0.062))
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)
  const pos = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const head = () => path.length ? { x: path[path.length - 1][0] * W, y: path[path.length - 1][1] * H } : P(nodes[from])
  const burst = (p, n, c) => { for (let i = 0; i < (calm ? 4 : n); i++) { const a = Math.random() * 6.28, v = 30 + Math.random() * 90; sparks.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, c }) } }

  // えんそう会：タップで お休み ↔ また演奏
  function toggle(n) {
    n.rest = !n.rest; n.at = t; sync()
    rings.push({ ...P(n), r: 10, max: W * 0.22, life: 0.8 })
    const word = n.label.split(' ')[1]
    on.say(n.rest ? word + 'が お{休|やす}み。{音|おと}は どう かわった？' : word + 'が もどってきた！')
  }
  function wake(i) {
    const n = nodes[i]; n.lit = true; n.at = t; done++
    lines.push({ pts: [[nodes[from].x, nodes[from].y], ...path, [n.x, n.y]] })
    path = []; from = i; drag = false; hint = 0; sync()
    burst(P(n), 30, '#ffe27a'); rings.push({ ...P(n), r: 10, max: W * 0.3, life: 1 }); chime()
    navigator.vibrate?.(20)
    const total = st.friends.length, word = n.label.split(' ')[1]
    on.progress(done)
    if (done === total) { finished = true; on.say('みんな そろった！ {友|とも}だちを タップして {音|おと}を くらべてね。'); on.concert() }
    else on.say(word + 'が ふえた！ よく {聞|き}いてみて。あと ' + (total - done) + 'にん。')
  }
  function onDown(e) {
    e.preventDefault(); const p = pos(e), r = nodeR()
    const hit = nodes.findIndex(n => n.lit && dist(p, P(n)) < r * 1.35)
    down = { p, hit, moved: false }
    if (finished) return
    if (hit >= 0 || dist(p, head()) < Math.max(30, r * 1.2)) { drag = true; canvas.setPointerCapture?.(e.pointerId) }
    else {
      burst(p, 8, '#bfe3ff')
      if (nodes.some(n => !n.lit && dist(p, P(n)) < r * 1.4)) on.say('ぐうぐう…。{光|ひかり}を ここまで のばしてね。')
    }
  }
  function onMove(e) {
    if (!drag || finished) return
    const p = pos(e)
    if (down && !down.moved) {
      if (dist(p, down.p) < 10) return
      down.moved = true
      if (down.hit >= 0 && down.hit !== from) { from = down.hit; path = [] }
      else if (down.hit >= 0 && dist(down.p, head()) > nodeR() * 1.35) path = []
    }
    // 速い指でも友だちや星を飛びこさないよう、こまかく進める
    let h = head(); const steps = Math.ceil(dist(h, p) / 6)
    for (let k = 1; k <= steps; k++) {
      const q = { x: h.x + (p.x - h.x) * k / steps, y: h.y + (p.y - h.y) * k / steps }
      path.push([q.x / W, q.y / H]); if (path.length > 900) path.shift()
      stars.forEach(s => { if (!s.got && dist(q, P(s)) < 26) { s.got = true; burst(P(s), 16, '#fff6b0'); chime(); on.stars(stars.filter(s => s.got).length) } })
      const i = nodes.findIndex(n => !n.lit && dist(q, P(n)) < nodeR() * 1.05)
      if (i >= 0) { wake(i); return }
    }
  }
  function onUp() {
    if (down && !down.moved && down.hit >= 0) {
      if (finished) toggle(nodes[down.hit])
      else { nodes[down.hit].at = t; on.say(nodes[down.hit].label.split(' ')[1] + 'の {友|とも}だちだよ。ここから {光|ひかり}を のばそう。') }
    }
    drag = false; down = null
  }
  canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointercancel', onUp)

  const bg = Array.from({ length: 70 }, (_, i) => [(i * 137.5 % 100) / 100, (i * 61.8 % 100) / 100 * 0.55, 0.6 + (i % 3) * 0.5])
  const circle = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fill() }
  const glow = (x, y, r, c) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,220,130,0)'); circle(x, y, r, g) }
  function star5(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -1.5708 + i * 0.6283, q = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) } ctx.closePath(); ctx.fill() }
  function child(x, y, r, kind, awake) {
    const k = kind === 'umi' ? ['#8d5a3b', '#2b1a12', '#3f9bd8'] : ['#f6d2b0', '#c9772f', '#57a773']
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fillStyle = k[2]; ctx.fill(); ctx.clip()
    circle(x, y - r * 0.2, r * 0.72, k[1]); circle(x, y + r * 0.08, r * 0.6, k[0]); ctx.restore()
    ctx.strokeStyle = '#2a1a14'; ctx.lineWidth = 2; ctx.lineCap = 'round'
    for (const s of [-1, 1]) { ctx.beginPath(); if (awake) ctx.arc(x + s * r * 0.23, y + r * 0.08, 2.5, 0, 6.29); else { ctx.moveTo(x + s * r * 0.35, y + r * 0.08); ctx.lineTo(x + s * r * 0.13, y + r * 0.08) } ctx.stroke() }
    ctx.beginPath(); ctx.arc(x, y + r * 0.3, r * 0.14, 0.2, 2.9); ctx.stroke()
    ctx.strokeStyle = '#5a4636'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.stroke()
  }
  function strokePath(pts, w, c) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x * W, y * H) : ctx.moveTo(x * W, y * H)); ctx.stroke() }
  const light = pts => { strokePath(pts, 14, 'rgba(255,205,90,.22)'); strokePath(pts, 6, '#ffd666'); strokePath(pts, 2, '#fffbe6') }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt
    const dawn = finished && !free && index === 2 ? Math.min(1, (t - (nodes.reduce((m, n) => Math.max(m, n.at), 0))) / 3) : 0
    const sky = ctx.createLinearGradient(0, 0, 0, H)
    const mix = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * dawn))})`
    sky.addColorStop(0, mix([12, 18, 54], [92, 130, 205])); sky.addColorStop(0.6, mix([31, 44, 100], [255, 188, 150])); sky.addColorStop(1, mix([38, 62, 116], [255, 225, 170]))
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H)
    bg.forEach(([x, y, r], i) => { ctx.globalAlpha = (0.45 + 0.4 * Math.sin(t * 1.7 + i)) * (1 - dawn); circle(x * W, y * H, r, '#fff') }); ctx.globalAlpha = 1
    // オリオンざ：仲間が起きるほど星がともる
    const box = { x: W * 0.33, y: H * 0.015, w: W * 0.34, h: H * 0.19 }
    const op = ORION.map(([x, y]) => [box.x + x * box.w, box.y + y * box.h])
    const shown = Math.min(7, Math.round(st.sky * done / st.friends.length))
    op.forEach(([x, y], i) => { const on = i < shown; if (on) glow(x, y, 12, 'rgba(255,240,180,.8)'); circle(x, y, on ? 3.4 : 1.6, on ? '#fffbe0' : 'rgba(255,255,255,.4)') })
    if (finished && index === 2) { ctx.strokeStyle = 'rgba(255,245,190,.85)'; ctx.lineWidth = 1.5; ORION_LINES.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(...op[a]); ctx.lineTo(...op[b]); ctx.stroke() }) }
    // 海と島
    ctx.fillStyle = mix([20, 52, 96], [70, 160, 185]); ctx.fillRect(0, H * 0.21, W, H * 0.79)
    ctx.strokeStyle = 'rgba(180,220,255,.25)'; ctx.lineWidth = 2
    for (let i = 0; i < 9; i++) { const y = H * (0.23 + i * 0.09), x = ((i * 83 + (calm ? 0 : t * 12)) % (W + 80)) - 40; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14, y - 5, x + 28, y); ctx.stroke() }
    const island = (s, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(W / 2, H * 0.6, W * 0.52 * s, H * 0.37 * s, 0, 0, 6.29); ctx.fill() }
    island(1, mix([134, 118, 120], [240, 216, 160])); island(0.93, mix([38, 92, 84], [112, 178, 108]))
    for (const [x, y] of [[0.09, 0.66], [0.9, 0.76], [0.66, 0.9]]) { const px = x * W, py = y * H; ctx.strokeStyle = '#6b4a35'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 3, py - 30); ctx.stroke(); for (let i = 0; i < 5; i++) { const a = -3.14 + i * 0.78 + (calm ? 0 : Math.sin(t * 1.3 + x * 9) * 0.08); ctx.strokeStyle = '#2f7d55'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px + 3, py - 30); ctx.quadraticCurveTo(px + Math.cos(a) * 16, py - 46, px + Math.cos(a) * 26, py - 26 + Math.sin(a) * 6); ctx.stroke() } }
    lines.forEach(l => light(l.pts))
    if (path.length) light([[nodes[from].x, nodes[from].y], ...path])
    stars.forEach((s, i) => { if (s.got) return; const p = P(s); glow(p.x, p.y, 18, 'rgba(255,240,160,.5)'); star5(p.x, p.y, 9 + Math.sin(t * 3 + i) * 1.5, '#ffe66b') })
    takeHeard().forEach(part => nodes.forEach(n => {
      if (n.part !== part || !n.lit || n.rest) return
      if (t - n.beat > 0.12) notes.push({ x: n.x * W + (Math.random() - 0.5) * 30, y: n.y * H - nodeR(), life: 0.8 })
      n.beat = t
    }))
    const R = nodeR()
    nodes.forEach((n, i) => {
      const p = P(n), on = n.lit && !n.rest, k = Math.max(0, 1 - (t - n.beat) / 0.3)
      const hop = on && !calm ? k * 11 : 0
      if (on) glow(p.x, p.y, R * (2 + k * 0.7), 'rgba(255,214,110,.55)')
      else if (!n.lit) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.setLineDash([4, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, R * 1.25, 0, 6.29); ctx.stroke(); ctx.setLineDash([]) }
      ctx.globalAlpha = on ? 1 : 0.6
      const f = FACES[n.id]
      if (f) ctx.drawImage(f, p.x - R, p.y - R - hop, R * 2, R * 2); else child(p.x, p.y - hop, R, n.id, on)
      ctx.globalAlpha = 1
      ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'
      if (!on) { ctx.fillStyle = '#fff'; ctx.fillText('z z', p.x + R, p.y - R - 4 - Math.sin(t * 2 + i) * 3) }
      const w = ctx.measureText(n.label).width + 14
      ctx.fillStyle = on ? '#fff3b0' : 'rgba(255,255,255,.6)'; ctx.fillRect(p.x - w / 2, p.y + R + 3, w, 19)
      ctx.fillStyle = '#26346e'; ctx.fillText(n.label, p.x, p.y + R + 17)
    })
    // いまの光の先
    if (!finished) { const h = head(), pulse = 1 + 0.2 * Math.sin(t * 6); glow(h.x, h.y + (path.length ? 0 : R * 1.15), 22 * pulse, 'rgba(255,240,170,.95)'); circle(h.x, h.y + (path.length ? 0 : R * 1.15), 6, '#fffbe6') }
    if (hint > 0) { hint -= dt; const i = nodes.findIndex(n => !n.lit); if (i > 0) { const a = head(), b = P(nodes[i]); ctx.setLineDash([3, 10]); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]) } }
    for (let i = rings.length - 1; i >= 0; i--) { const g = rings[i]; g.r += (g.max - g.r) * dt * 4; g.life -= dt; ctx.strokeStyle = `rgba(255,240,180,${Math.max(0, g.life)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 6.29); ctx.stroke(); if (g.life <= 0) rings.splice(i, 1) }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.4; ctx.globalAlpha = Math.max(0, s.life); circle(s.x, s.y, 3, s.c); if (s.life <= 0) sparks.splice(i, 1) }
    ctx.globalAlpha = 1
    for (let i = notes.length - 1; i >= 0; i--) { const n = notes[i]; n.life -= dt; n.y -= 28 * dt; ctx.fillStyle = '#fff3b0'; ctx.font = 'bold 26px sans-serif'; ctx.fillText('♪', n.x, n.y); if (n.life <= 0) notes.splice(i, 1) }
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  setSong(index); sync()
  on.say(free ? '{友|とも}だちを タップすると お{休|やす}み。もう{一度|いちど}で もどるよ。' : 'シズおばぁの {歌|うた}が きこえる。{光|ひかり}を なぞって {仲間|なかま}を ふやそう。')
  return {
    hint() { hint = 2.5; on.say('{点線|てんせん}の {先|さき}の {友|とも}だちまで なぞってね。') },
    song(n) { setSong(n) },
    state: () => ({ w: W, h: H, nodes: nodes.map(n => ({ x: n.x * W, y: n.y * H, lit: n.lit, rest: n.rest, part: n.part })), done, finished }),
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp) },
  }
}
