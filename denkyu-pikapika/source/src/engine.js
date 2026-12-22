// でんしくんの ピカピカ大作戦 — 計算部分(描画と無関係。ノードでも動く)
// 論理座標は 360 x 640。数値は「わかりやすさ優先の仮設定」。

export const W = 360
export const H = 640
export const BULB = { x: 180, y: 115, r: 62 }

// 電子が回る一周のみち(電池の − → 左の線 → 電球 → 右の線 → 電池の +)
export const F0 = { x: 146, y: 135 }
export const F1 = { x: 214, y: 135 }

const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function filamentPoints(type) {
  if (type === 'coil') {
    const pts = [{ ...F0 }]
    const teeth = 6
    for (let i = 1; i <= teeth; i++) {
      const x = lerp(F0.x, F1.x, i / teeth)
      const y = i % 2 === 1 ? 108 : 142
      pts.push({ x, y })
    }
    pts[pts.length - 1] = { ...F1 }
    return pts
  }
  return [{ ...F0 }, { ...F1 }]
}

function buildLoop(type) {
  const fil = filamentPoints(type)
  const pts = [
    { x: 90, y: 565 }, { x: 40, y: 565 }, { x: 40, y: 205 },
    { x: 168, y: 205 }, { x: 168, y: 180 },
    ...fil,
    { x: 192, y: 180 }, { x: 192, y: 205 }, { x: 320, y: 205 },
    { x: 320, y: 565 }, { x: 270, y: 565 }, { x: 90, y: 565 },
  ]
  const segs = []
  let total = 0
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1]
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    segs.push({ a, b, len, start: total })
    total += len
  }
  // フィラメント区間(s の範囲)
  const fi = 5 // fil の最初の点の index
  const fStart = segs[fi - 1].start + segs[fi - 1].len
  const fLast = fi + fil.length - 1
  const fEnd = segs[fLast - 1].start + segs[fLast - 1].len
  return { pts, segs, total, fStart, fEnd, fil }
}

export const FILAMENTS = {
  thick: { name: 'ふとい', width: 12, rows: 2, spacing: 11, cool: 1.2, hitR: 5, gainMul: 0.6, lightMul: 1 },
  thin: { name: 'ほそい', width: 3, rows: 1, spacing: 11, cool: 1.2, hitR: 7, gainMul: 1, lightMul: 1 },
  coil: { name: 'ぐるぐる', width: 3, rows: 1, spacing: 9, cool: 1.5, hitR: 7, gainMul: 0.9, lightMul: 2.2 },
  led: { name: 'LED', width: 3, led: true },
}

// ---- 乱数(再現できるように) ----
export function makeRng(seed = 1) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const TUNE = {
  vmax: 170, // px/s
  rise: 0.45, // 長押しで つよさ が上がる速さ(1秒あたり)
  fall: 0.12, // はなすと下がる速さ
  gainBase: 0.072,
  gainSpeed: 0.186,
  conduct: 3.0, // となりのつぶへ熱がうつる速さ
  glowFrom: 0.2,
  lightK: 2.6,
  burnAt: 0.85,
  burnTime: 0.5,
  electrons: 46,
  drainBulb: 0.05, // でんち のへりかた(1秒・つよさ1あたり)
  drainLed: 0.012,
  ledAdd: 0.048,
  ledDecay: 1.2,
  ledK: 18,
}

export function pointAt(loop, s) {
  s = ((s % loop.total) + loop.total) % loop.total
  // 二分探索でもよいが本数が少ないので線形で十分
  for (let i = 0; i < loop.segs.length; i++) {
    const g = loop.segs[i]
    if (s <= g.start + g.len || i === loop.segs.length - 1) {
      const t = clamp((s - g.start) / g.len, 0, 1)
      const dx = (g.b.x - g.a.x) / g.len
      const dy = (g.b.y - g.a.y) / g.len
      return { x: lerp(g.a.x, g.b.x, t), y: lerp(g.a.y, g.b.y, t), nx: -dy, ny: dx }
    }
  }
  return { x: 0, y: 0, nx: 0, ny: 1 }
}

export function createEngine(type = 'thin', seed = 7, opts = {}) {
  const rng = makeRng(seed)
  const eng = {
    type: 'thin',
    rng,
    p: 0, // つよさ 0..1
    holding: false,
    atoms: [],
    electrons: [],
    sparks: [],
    loop: null,
    L: 0, // 明るさ 0..1
    meanT: 0,
    burnTimer: 0,
    burned: false,
    burnEnabled: opts.burnEnabled ?? true,
    hits: 0,
    flow: 0,
    useCharge: opts.useCharge ?? false,
    chargeStart: opts.chargeStart ?? 1,
    charge: opts.chargeStart ?? 1,
    empty: false,
    ledG: 0,
  }
  setFilament(eng, type)
  return eng
}

export function setFilament(eng, type) {
  eng.type = type
  eng.loop = buildLoop(type)
  const cfg = FILAMENTS[type]
  const { loop } = eng
  // つぶ(原子)を並べる
  const atoms = []
  const filLen = loop.fEnd - loop.fStart
  const count = cfg.led ? 0 : Math.max(2, Math.round(filLen / cfg.spacing))
  eng.ledMid = (loop.fStart + loop.fEnd) / 2
  eng.ledG = 0
  for (let r = 0; r < (cfg.led ? 0 : cfg.rows); r++) {
    for (let i = 0; i < count; i++) {
      const s = loop.fStart + ((i + 0.5) / count) * filLen
      const pt = pointAt(loop, s)
      const off = cfg.rows === 1 ? 0 : (r - (cfg.rows - 1) / 2) * 11
      atoms.push({
        hx: pt.x + pt.nx * off, hy: pt.y + pt.ny * off,
        t: 0, shake: 0, idx: i + r * count, row: r, col: i, count,
      })
    }
  }
  eng.atoms = atoms
  eng.atomCols = count
  // 電子を一周に等間隔で並べる(線は最初から電子でいっぱい!)
  const n = TUNE.electrons
  eng.electrons = []
  for (let i = 0; i < n; i++) {
    eng.electrons.push({
      s: (i / n) * loop.total,
      o: (eng.rng() * 2 - 1) * cfg.width,
      cool: 0,
      flash: 0,
    })
  }
  eng.burned = false
  eng.burnTimer = 0
  eng.L = 0
  eng.meanT = 0
}

export function resetHeat(eng, keepCharge = false) {
  for (const a of eng.atoms) { a.t = 0; a.shake = 0 }
  eng.ledG = 0
  eng.empty = false
  if (!keepCharge) eng.charge = eng.chargeStart
  eng.burned = false
  eng.burnTimer = 0
  eng.L = 0
  eng.meanT = 0
  eng.p = 0
}

function glow(t) {
  return clamp((t - TUNE.glowFrom) / (1 - TUNE.glowFrom), 0, 1)
}

// 1コマすすめる。events に {hit, burn} などを返す
export function step(eng, dt, events = {}) {
  const T = TUNE
  const cfg = FILAMENTS[eng.type]
  const { loop, atoms } = eng
  events.hit = 0
  events.burn = false
  events.empty = false

  // つよさ
  if (eng.burned || eng.empty) eng.holding = false
  if (eng.holding) eng.p = clamp(eng.p + T.rise * dt, 0, 1)
  else eng.p = clamp(eng.p - T.fall * dt, 0, 1)

  const v = eng.burned || eng.empty ? 0 : eng.p * T.vmax
  eng.flow = v
  const fl = loop.fEnd - loop.fStart

  // でんち
  if (eng.useCharge && !eng.empty && !eng.burned) {
    eng.charge -= (cfg.led ? T.drainLed : T.drainBulb) * eng.p * dt
    if (eng.charge <= 0) { eng.charge = 0; eng.empty = true; eng.p = 0; events.empty = true }
  }
  let photons = 0

  for (const e of eng.electrons) {
    const prevS = e.s
    e.s = (e.s + v * dt) % loop.total
    if (cfg.led && v > 0 && prevS < eng.ledMid && e.s >= eng.ledMid && e.s - prevS < 40) {
      photons++
      e.flash = 1
      eng.midFlash = 1
      if (eng.sparks.length < 40) {
        eng.sparks.push({ x: (F0.x + F1.x) / 2 + (eng.rng() - 0.5) * 6, y: F0.y, vx: (eng.rng() - 0.5) * 50, vy: -40 - eng.rng() * 50, life: 0.6, photon: true })
      }
    }
    e.cool = Math.max(0, e.cool - dt)
    e.flash = Math.max(0, e.flash - dt * 4)
    // フィラメントの中だけ はばを使う
    const inF = e.s > loop.fStart - 6 && e.s < loop.fEnd + 6
    e.k = inF ? clamp(Math.min(e.s - (loop.fStart - 6), loop.fEnd + 6 - e.s) / 6, 0, 1) : 0
    if (!inF || v <= 0) continue
    const pt = pointAt(loop, e.s)
    const ex = pt.x + pt.nx * e.o * e.k
    const ey = pt.y + pt.ny * e.o * e.k
    for (const a of atoms) {
      const dx = ex - a.hx, dy = ey - a.hy
      const d2 = dx * dx + dy * dy
      if (e.seen && e.seen.includes(a)) {
        // ぶつかったつぶには、はなれるまで もう一度ぶつからない
        if (d2 > (cfg.hitR + 3) * (cfg.hitR + 3)) e.seen = e.seen.filter((q) => q !== a)
        continue
      }
      if (d2 < cfg.hitR * cfg.hitR) {
        e.seen = e.seen || []
        e.seen.push(a)
        const sp = eng.p
        a.t += (T.gainBase + T.gainSpeed * sp) * cfg.gainMul
        a.shake = 1
        e.cool = 0
        e.flash = 1
        e.o = (eng.rng() * 2 - 1) * cfg.width
        events.hit++
        eng.hits++
        if (eng.sparks.length < 40) {
          eng.sparks.push({ x: ex, y: ey, vx: (eng.rng() - 0.5) * 60, vy: (eng.rng() - 0.5) * 60, life: 0.35 })
        }
        break
      }
    }
  }

  if (cfg.led) {
    // LED: ぶつからずに、まんなかで ひかりに かわる
    eng.ledG = (eng.ledG + photons * T.ledAdd) * Math.exp(-T.ledDecay * dt)
    eng.L = 1 - Math.exp(-T.ledK * eng.ledG)
    eng.meanT = 0.1 * eng.L
    events.hit = 0
    events.cross = photons // でんしが つなぎめを とおった かず（おと用）
    eng.midFlash = Math.max(0, (eng.midFlash || 0) - dt * 5)
    for (const sp of eng.sparks) { sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt }
    eng.sparks = eng.sparks.filter((sp) => sp.life > 0)
    return events
  }

  // 熱: となりへ伝わる + さめる
  const cols = eng.atomCols
  const next = atoms.map((a) => a.t)
  for (const a of atoms) {
    const nb = []
    if (a.col > 0) nb.push(atoms[a.idx - 1].t)
    if (a.col < cols - 1) nb.push(atoms[a.idx + 1].t)
    for (const b of atoms) if (b !== a && b.col === a.col && b.row !== a.row) nb.push(b.t)
    if (nb.length) {
      const m = nb.reduce((x, y) => x + y, 0) / nb.length
      next[a.idx] += (m - a.t) * clamp(T.conduct * dt, 0, 1)
    }
    next[a.idx] -= cfg.cool * a.t * dt
  }
  atoms.forEach((a, i) => {
    a.t = clamp(next[i], 0, 1.6)
    a.shake = Math.max(0, a.shake - dt * 5)
  })

  // 明るさ
  const meanT = atoms.reduce((x, a) => x + a.t, 0) / atoms.length
  const meanGlow = atoms.reduce((x, a) => x + glow(a.t), 0) / atoms.length
  eng.meanT = meanT
  eng.L = 1 - Math.exp(-T.lightK * meanGlow * cfg.lightMul)

  // 切れる
  if (eng.burnEnabled && !eng.burned) {
    if (meanT > T.burnAt) eng.burnTimer += dt
    else eng.burnTimer = Math.max(0, eng.burnTimer - dt)
    if (eng.burnTimer > T.burnTime) {
      eng.burned = true
      events.burn = true
    }
  }

  for (const sp of eng.sparks) { sp.x += sp.vx * dt; sp.y += sp.vy * dt; sp.life -= dt }
  eng.sparks = eng.sparks.filter((sp) => sp.life > 0)
  return events
}

// あかり のとどくはんい(論理座標)
export function lightRadius(L) {
  return 30 + L * 360
}

export const ITEMS = [
  { id: 'gecko', emoji: '🦎', name: 'ヤモリ', x: 110, y: 235 },
  { id: 'shell', emoji: '🐚', name: 'かいがら', x: 255, y: 330 },
  { id: 'shisa', emoji: '🦁', name: 'シーサー', x: 200, y: 380 },
  { id: 'crab', emoji: '🦀', name: 'カニ', x: 280, y: 372 },
]
