// サインか？ はんこか？ シズおばぁの 印判屋
// 3D（店先・辞令書がつながる所・図鑑カード）＋ 2D（指でさわる操作）のミックス
// 事実は DESIGN.md の「事実の確認表」にあるものだけを使う
import { createWorld } from './world3d.js'
import { startBgm, setBgmMuted } from './bgm.js'

const core = window.LabCore
// 分かち書き（ことばの間にスペースがある文）は、BudouX が「は|こ」のように ひらがなを分けてしまうため、
// スペースの所だけで折り返す。スペースが無い漢字かな交じりの文だけ BudouX を使う。
const rubyText = (el, text, opts = {}) =>
  core.renderRubyText(el, text, { ...opts, budoux: !!opts.budoux && !/[ \u3000]/.test(text) })
const $ = id => document.getElementById(id)
const SAVE_KEY = 'kaou-monjoya-v1'
const sleep = ms => new Promise(r => setTimeout(r, ms))

// ───────────── しるしの絵（SVG） ─────────────
const KAOU_PATHS = [
  'M14 62 Q30 14 52 48 T92 30 Q108 24 106 58 M24 80 H104',
  'M18 40 Q40 70 60 36 Q72 14 84 40 Q94 62 108 34 M30 78 Q66 70 100 80',
  'M20 70 Q26 26 50 30 Q74 34 64 60 Q56 80 90 50 Q104 38 110 64 M20 84 H100'
]
const svgKaou = i => `<svg viewBox="0 0 120 100" class="mark-svg" aria-hidden="true"><path d="${KAOU_PATHS[i]}" fill="none" stroke="#1f2333" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const svgSeal = (color, round, chars) => {
  const shape = round
    ? `<circle cx="50" cy="50" r="40" fill="none" stroke="${color}" stroke-width="7"/>`
    : `<rect x="12" y="12" width="76" height="76" rx="6" fill="none" stroke="${color}" stroke-width="7"/>`
  const txt = chars.length === 4
    ? `<text x="64" y="46" font-size="26" fill="${color}" text-anchor="middle" font-weight="900">${chars[0]}</text><text x="64" y="76" font-size="26" fill="${color}" text-anchor="middle" font-weight="900">${chars[1]}</text><text x="36" y="46" font-size="26" fill="${color}" text-anchor="middle" font-weight="900">${chars[2]}</text><text x="36" y="76" font-size="26" fill="${color}" text-anchor="middle" font-weight="900">${chars[3]}</text>`
    : `<text x="50" y="64" font-size="44" fill="${color}" text-anchor="middle" font-weight="900">${chars}</text>`
  return `<svg viewBox="0 0 100 100" class="mark-svg" aria-hidden="true">${shape}${txt}</svg>`
}
const SHU = '#b8322a', KURO = '#222'
const svgShuin = () => svgSeal(SHU, false, '印')
const svgKokuin = () => svgSeal(KURO, true, '印')
const svgShuri = () => svgSeal(SHU, false, ['首', '里', '之', '印'])

// ───────────── 図鑑カード ─────────────
const CARDS = [
  { id: 'kaou', title: '花押《かおう》', mark: () => svgKaou(0),
    back: ['ふでで かく、その人《ひと》だけの サイン。', '人《ひと》によって 形《かたち》が かわる ことも あった。'] },
  { id: 'inban', title: '印判状《いんばんじょう》', mark: svgShuin,
    back: ['花押《かおう》の かわりに 印《いん》を おした 文書《ぶんしょ》。', 'たくさんの 文書を 出《だ》す 大名《だいみょう》が つかった。'] },
  { id: 'shukoku', title: '朱印《しゅいん》と 黒印《こくいん》', mark: svgKokuin,
    back: ['江戸《えど》時代《じだい》、朱印は おおやけの 文書《ぶんしょ》に。', '黒印は わたくしの 手紙《てがみ》や かるい ようじに。'] },
  { id: 'shuri', title: '首里之印《しゅりのいん》', mark: svgShuri,
    back: ['琉球《りゅうきゅう》の 王《おう》さまが おした 朱色《しゅいろ》の 印《いん》。', 'はじめと おわりと、紙《かみ》の つぎめに おした。'] },
  { id: 'mine', title: 'わたしの 花押《かおう》', mark: null,
    back: ['しるしは、やくそくの あかし。', 'だいじに つかおうね。'] }
]

function loadSave() {
  try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || { cards: [], mine: null } } catch (e) { return { cards: [], mine: null } }
}
function saveSave(s) { try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)) } catch (e) { /* 保存できなくても遊べる */ } }
let save = loadSave()
const CH_NAMES = ['かく？ おす？', 'いそがしい とのさま', 'えどの きまり', 'しゅりの ごしゅいん', 'じぶんの かおう']
const doneCount = () => Math.min(5, Math.max(0, +save.done || 0))

// ───────────── 画面の部品 ─────────────
let world = null
const stage = () => $('stage')
const controls = () => $('controls')
let hintText = ''

function say(text, hint) {
  rubyText($('bubble-text'), text, { budoux: true })
  hintText = hint || ''
  $('hint-btn').hidden = !hintText
  const b = $('bubble'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop')
}
function setChapter(n, title) {
  $('ch-label').textContent = n + ' / 5'
  rubyText($('ch-title'), title)
}
function wipeStage() { stage().innerHTML = ''; controls().innerHTML = '' } // 紙の 表示（paper-on）は のこす
function clearStage() { stage().innerHTML = ''; controls().innerHTML = ''; stage().className = 'stage' }
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e }
function rubyEl(tag, cls, text) { const e = el(tag, cls); rubyText(e, text, { budoux: text.length >= 14 }); return e }
function sfx(kind) { core.beep(kind) }

// 3D → 2D：カメラが つくえの紙に寄ってから、紙が画面いっぱいになる
let runToken = 0
async function to2D() {
  const tk = runToken
  if (world) { world.setVisible(true); await world.moveCamera('desk', 1000) }
  if (tk !== runToken) return
  stage().classList.add('paper-on')
  // 紙が あらわれおわってから 3Dを とめる（とちゅうで 空いろが 見えないように）
  await sleep(380)
  if (tk !== runToken) return
  if (world && stage().classList.contains('paper-on')) world.setVisible(false)
}
async function to3D(cam = 'room') {
  stage().classList.remove('paper-on')
  if (world) { world.setVisible(true); world.jumpCamera('desk'); await world.moveCamera(cam, 800) }
}

// ───────────── 図鑑カードを わたす ─────────────
function cardCanvas(c) {
  const cv = document.createElement('canvas'); cv.width = 400; cv.height = 560
  const x = cv.getContext('2d')
  x.fillStyle = '#fffdf6'; x.fillRect(0, 0, 400, 560)
  x.strokeStyle = '#e9b949'; x.lineWidth = 22; x.strokeRect(11, 11, 378, 538)
  x.fillStyle = '#2e3a6b'; x.font = '900 40px "Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif'; x.textAlign = 'center'
  x.fillText(c.title.replace(/《[^》]*》/g, ''), 200, 480)
  return cv
}
function drawSvgOn(cv, svg) {
  return new Promise(res => {
    const img = new Image()
    img.onload = () => { cv.getContext('2d').drawImage(img, 80, 110, 240, 240); res() }
    img.onerror = res
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" '))
  })
}
function drawImgOn(cv, src) {
  return new Promise(res => { const img = new Image(); img.onload = () => { cv.getContext('2d').drawImage(img, 80, 110, 240, 240); res() }; img.onerror = res; img.src = src })
}
function markHTML(c) { return c.id === 'mine' ? (save.mine ? `<img class="mark-svg" src="${save.mine}" alt="">` : '') : c.mark() }

async function giveCard(index) {
  const c = CARDS[index]
  if (!save.cards.includes(c.id)) { save.cards.push(c.id); saveSave(save) }
  const cv = cardCanvas(c)
  if (c.id === 'mine' && save.mine) await drawImgOn(cv, save.mine); else if (c.mark) await drawSvgOn(cv, c.mark())
  stage().classList.remove('paper-on')
  if (world) { world.setVisible(true); world.jumpCamera('room') }
  sfx('success')
  if (world) await world.spinCard(cv)
  // 2Dのカード（タップで うらがえす）
  const front = $('zcard-front'), back = $('zcard-back')
  front.innerHTML = ''; back.innerHTML = ''
  front.appendChild(el('span', 'zcard-mark', markHTML(c)))
  front.appendChild(rubyEl('span', 'zcard-title', c.title))
  back.appendChild(rubyEl('span', 'zcard-title small', c.title))
  c.back.forEach(t => back.appendChild(rubyEl('span', 'zcard-line', t)))
  const zc = $('zcard'); zc.classList.remove('flipped')
  $('card-next').hidden = true; $('card-tip').hidden = false
  $('card-overlay').hidden = false
  if (world) world.hideCard()
  await new Promise(res => {
    zc.onclick = () => { zc.classList.toggle('flipped'); sfx('tap'); $('card-next').hidden = false; $('card-tip').hidden = true }
    $('card-next').onclick = () => { $('card-overlay').hidden = true; sfx('tap'); res() }
  })
}

// ───────────── 1章 かく？ おす？ ─────────────
async function chapter1() {
  const tk = runToken
  setChapter(1, 'かく？ おす？')
  clearStage()
  say('いらっしゃい、サラバンジ。ここは 印判屋《いんばんや》。はんこを ほる お店《みせ》だよ。むかしの 手紙《てがみ》には、だれが 出《だ》したか わかる「しるし」を つけたんだよ。')
  await sleep(1600); if (tk !== runToken) return
  await to2D(); if (tk !== runToken) return

  const items = [
    { type: 'kaku', html: svgKaou(0), label: 'ふでの しるし' },
    { type: 'osu', html: svgShuin(), label: '赤《あか》い 印《いん》' },
    { type: 'kaku', html: svgKaou(1), label: 'ふでの しるし' },
    { type: 'osu', html: svgKokuin(), label: '黒《くろ》い 印《いん》' },
    { type: 'kaku', html: svgKaou(2), label: 'ふでの しるし' }
  ]
  const wrap = el('div', 'sort-wrap')
  const count = el('p', 'sort-count')
  const pile = el('div', 'sort-pile')
  const bins = el('div', 'bins')
  const binKaku = el('button', 'bin bin-kaku'); binKaku.type = 'button'; binKaku.dataset.bin = 'kaku'
  binKaku.appendChild(el('b', '', 'かく')); binKaku.appendChild(rubyEl('small', '', 'ふでで 書《か》く'))
  const binOsu = el('button', 'bin bin-osu'); binOsu.type = 'button'; binOsu.dataset.bin = 'osu'
  binOsu.appendChild(el('b', '', 'おす')); binOsu.appendChild(rubyEl('small', '', 'はんこで おす'))
  bins.append(binKaku, binOsu)
  wrap.append(count, pile, bins); stage().appendChild(wrap)

  const done = { kaku: 0, osu: 0 }
  for (let i = 0; i < items.length; i++) {
    if (tk !== runToken) return
    const it = items[i]
    count.textContent = `のこり ${items.length - i} まい`
    pile.innerHTML = ''
    const card = el('div', 'sort-card', it.html)
    card.appendChild(rubyEl('span', 'sort-label', it.label))
    pile.appendChild(card)

    if (i === 0) {
      // おばぁの おてほん
      say('まず おばぁが やってみせるね。ふでで 書《か》いた しるしは「かく」の はこへ。')
      await sleep(1500); if (tk !== runToken) return
      await flyTo(card, binKaku)
      binKaku.classList.add('got'); setTimeout(() => binKaku.classList.remove('got'), 500)
      sfx('success'); done.kaku++
      continue
    }
    say(i === 1 ? 'こんどは サラバンジの ばん。しるしを ゆびで はこへ うごかそう。はこを タップしても いいよ。' : 'この しるしは どっちかな？',
      'ふでで くねくね 書《か》いたのが「かく」。四角《しかく》や まるの わくが あるのが「おす」だよ。')
    const ok = await sortOne(card, it.type, binKaku, binOsu)
    if (tk !== runToken) return
    if (ok) done[it.type]++
  }
  count.textContent = 'ぜんぶ できた！'
  say('じょうず！ ふでで 書《か》く しるしを 花押《かおう》、おす しるしを 印《いん》と いうんだよ。')
  await sleep(1800); if (tk !== runToken) return
  await giveCard(0)
}

function flyTo(card, target) {
  return new Promise(res => {
    const a = card.getBoundingClientRect(), b = target.getBoundingClientRect()
    card.style.transition = 'transform .7s cubic-bezier(.3,.8,.3,1), opacity .7s'
    card.style.transform = `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(.35)`
    card.style.opacity = '.2'
    setTimeout(res, 720)
  })
}

function sortOne(card, type, binKaku, binOsu) {
  return new Promise(res => {
    let finished = false
    const bins = [binKaku, binOsu]
    const tryBin = async bin => {
      if (finished) return
      if (bin.dataset.bin === type) {
        finished = true; cleanup()
        await flyTo(card, bin)
        bin.classList.add('got'); setTimeout(() => bin.classList.remove('got'), 500)
        sfx('success'); res(true)
      } else {
        sfx('error')
        card.style.transition = 'transform .3s'; card.style.transform = ''
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake')
        say(type === 'kaku' ? 'よく見《み》てごらん。わくが ないね。ふでで 書《か》いた しるしだよ。' : 'よく見《み》てごらん。わくが あるね。はんこで おした しるしだよ。', hintText)
      }
    }
    const onBin = e => tryBin(e.currentTarget)
    bins.forEach(b => b.addEventListener('click', onBin))
    // ドラッグ
    let sx = 0, sy = 0, dragging = false
    const down = e => { dragging = true; sx = e.clientX; sy = e.clientY; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; card.classList.add('dragging') }
    const move = e => { if (!dragging) return; card.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px)` }
    const up = e => {
      if (!dragging) return
      dragging = false; card.classList.remove('dragging')
      const hit = bins.find(b => { const r = b.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom })
      if (hit) tryBin(hit)
      else { card.style.transition = 'transform .25s'; card.style.transform = '' }
    }
    card.addEventListener('pointerdown', down); card.addEventListener('pointermove', move)
    card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up)
    function cleanup() { bins.forEach(b => b.removeEventListener('click', onBin)) }
  })
}

// ───────────── 2章 いそがしい とのさま ─────────────
function samplePath(d, w, h, n = 60) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d)
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.style.cssText = 'position:absolute;width:0;height:0'
  svg.appendChild(p); document.body.appendChild(svg)
  // 1本目のつづき線だけを なぞる（M が2つある場合は さいしょの部分）
  const first = d.split(' M')[0]; p.setAttribute('d', first)
  const L = p.getTotalLength(), pts = []
  for (let i = 0; i <= n; i++) { const q = p.getPointAtLength(L * i / n); pts.push({ x: q.x / 120 * w, y: q.y / 100 * h }) }
  svg.remove(); return pts
}

async function chapter2() {
  const tk = runToken
  setChapter(2, 'いそがしい とのさま')
  clearStage()
  await to3D('room'); if (tk !== runToken) return
  say('とのさまから 手紙《てがみ》が とどいたよ。まずは 花押《かおう》、つぎは はんこで、しるしを つけて みよう。')
  await sleep(2200); if (tk !== runToken) return
  await to2D(); if (tk !== runToken) return

  const ROUND = 3
  const wrap = el('div', 'trace-wrap')
  const top = el('div', 'trace-top')
  const left = el('span', 'trace-left')
  const roundLabel = el('span', 'round-label', '')
  top.append(left, roundLabel)
  const letter = el('div', 'letter')
  const cv = document.createElement('canvas'); cv.className = 'trace-canvas'; cv.setAttribute('aria-label', '点線を ゆびで なぞる ところ')
  const stampTarget = el('div', 'stamp-target'); stampTarget.hidden = true
  const stampMark = el('div', 'stamp-on-letter', svgShuin())
  letter.append(cv, stampTarget, stampMark)
  wrap.append(top, letter); stage().appendChild(wrap)

  const hankoBtn = el('button', 'btn hanko-btn', 'はんこ<br>ポン！'); hankoBtn.type = 'button'; hankoBtn.hidden = true
  hankoBtn.setAttribute('aria-label', 'はんこを おす')
  controls().appendChild(hankoBtn)

  let mode = 'kaou', doneCount = 0, letterBusy = false, tStart = 0, resolveRound = () => {}
  const kaouTimes = []
  const ctx = cv.getContext('2d')
  let W = 0, H = 0, pts = [], prog = 0, pathIdx = 0
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  function sizeCanvas() {
    const r = letter.getBoundingClientRect()
    W = Math.max(200, r.width - 24); H = Math.max(140, Math.min(r.height - 24, W * .7))
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  function newLetter() {
    sizeCanvas()
    stampMark.classList.remove('on')
    left.textContent = `のこり ${ROUND - doneCount} まい`
    if (mode === 'kaou') { pathIdx = doneCount % 3; pts = samplePath(KAOU_PATHS[pathIdx], W, H); prog = 0; tStart = 0 } else { pts = [] }
    draw()
  }
  function draw() {
    ctx.clearRect(0, 0, W, H)
    if (!pts.length) return
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    ctx.setLineDash([3, 12]); ctx.strokeStyle = '#b9a98c'; ctx.lineWidth = 8
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke()
    ctx.setLineDash([]); ctx.strokeStyle = '#1f2333'; ctx.lineWidth = 9
    ctx.beginPath(); for (let i = 0; i <= prog; i++) { const p = pts[i]; i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y) } ctx.stroke()
    // つぎに さわる ところ
    const nx = pts[Math.min(prog + 1, pts.length - 1)]
    ctx.fillStyle = 'rgba(226,114,91,.55)'; ctx.beginPath(); ctx.arc(nx.x, nx.y, 13, 0, Math.PI * 2); ctx.fill()
  }

  async function finishLetter(byHanko) {
    if (letterBusy || doneCount >= ROUND) return
    letterBusy = true
    hankoBtn.disabled = true
    if (!byHanko && tStart) kaouTimes.push((performance.now() - tStart) / 1000)
    if (byHanko) stampMark.classList.add('on')
    sfx('success')
    doneCount++
    letter.classList.remove('slide'); void letter.offsetWidth; letter.classList.add('slide')
    await sleep(byHanko ? 420 : 600)
    if (doneCount >= ROUND) { resolveRound(); return }
    newLetter()
    hankoBtn.disabled = false
    letterBusy = false
  }

  let tracing = false
  const near = (e) => {
    if (mode !== 'kaou' || !pts.length) return
    const r = cv.getBoundingClientRect()
    const samples = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e]
    let moved = false
    for (const sample of samples) {
      const x = sample.clientX - r.left, y = sample.clientY - r.top
      // iPhoneで指が速く動いても、直近の点を少し飛び越えて追いつけるようにする
      let best = prog
      const lookAhead = Math.min(pts.length - 1, prog + 12)
      for (let i = prog + 1; i <= lookAhead; i++) {
        const p = pts[i]
        if (Math.hypot(p.x - x, p.y - y) < 38) best = i
      }
      if (best > prog) { prog = best; moved = true }
    }
    if (moved) {
      if (!tStart) tStart = performance.now()
      draw()
      if (prog >= pts.length - 1) { tracing = false; finishLetter(false) }
    }
  }
  cv.addEventListener('pointerdown', e => { tracing = true; cv.setPointerCapture(e.pointerId); near(e) })
  cv.addEventListener('pointermove', e => { if (tracing) near(e) })
  cv.addEventListener('pointerup', () => { tracing = false })
  cv.addEventListener('pointercancel', () => { tracing = false })
  hankoBtn.addEventListener('click', () => { if (mode === 'hanko' && doneCount < ROUND) finishLetter(true) })
  const onResize = () => { sizeCanvas(); if (mode === 'kaou' && pts.length) { pts = samplePath(KAOU_PATHS[pathIdx], W, H); prog = Math.min(prog, pts.length - 1) } draw() }
  window.addEventListener('resize', onResize)

  async function runRound() {
    doneCount = 0; letterBusy = false
    const done = new Promise(r => { resolveRound = r })
    newLetter()
    await Promise.race([done, waitAbort()])
  }

  // ① 花押：ふでで 書く（時間せいげんは なし）
  roundLabel.textContent = '① ふでで 花押《かおう》'; rubyText(roundLabel, '① ふでで 花押《かおう》')
  say('まずは ふでで 花押《かおう》を 書《か》こう。点線《てんせん》を ゆびで なぞってね。',
    'オレンジの まるから はじめて、点線《てんせん》の 上《うえ》を ゆっくり なぞろう。')
  await runRound()
  if (tk !== runToken) { window.removeEventListener('resize', onResize); return }

  // ② はんこ：ポンと おす
  mode = 'hanko'
  rubyText(roundLabel, '② はんこで ポン！')
  stampTarget.hidden = false; cv.style.visibility = 'hidden'
  hankoBtn.hidden = false; hankoBtn.disabled = false; hankoBtn.classList.add('glow')
  say('こんどは はんこ。下《した》の ボタンを おすと、ポンと しるしが つくよ。',
    '右下《みぎした》の 四角《しかく》に、はんこが おされるよ。')
  await runRound()
  window.removeEventListener('resize', onResize)
  if (tk !== runToken) return

  // くらべて みる
  const avg = kaouTimes.length ? kaouTimes.reduce((a, b) => a + b, 0) / kaouTimes.length : 6
  const n = Math.max(2, Math.round(avg))
  const kaou10 = n * 10, hanko10 = 10
  wipeStage()
  const cmp = el('div', 'cmp-wrap')
  cmp.appendChild(rubyEl('p', 'cmp-title', '手紙《てがみ》が 10まい あったら？'))
  const mkRow = (label, cls, val) => {
    const row = el('div', 'cmp-row')
    row.appendChild(rubyEl('p', 'cmp-label', label))
    const track = el('div', 'cmp-track'); const bar = el('div', 'cmp-bar ' + cls); track.appendChild(bar)
    row.appendChild(track); row.appendChild(rubyEl('p', 'cmp-val', val))
    cmp.appendChild(row); return bar
  }
  const barK = mkRow('花押《かおう》（ふでで 書《か》く）', 'kaou', `${kaou10}びょう くらい`)
  const barH = mkRow('はんこ（ポンと おす）', 'hanko', `${hanko10}びょう くらい`)
  stage().appendChild(cmp)
  left.textContent = ''
  await sleep(300); if (tk !== runToken) return
  barK.style.width = '100%'; barH.style.width = Math.max(8, hanko10 / kaou10 * 100) + '%'
  sfx('success')
  say('はんこなら はやいね！ たくさんの 文書《ぶんしょ》を 出《だ》す 大名《だいみょう》は、花押《かおう》の かわりに 印《いん》を おすように なったんだよ。')
  await sleep(3400); if (tk !== runToken) return
  await giveCard(1)
}

// ───────────── 3章 えどの きまり ─────────────
const ICON = {
  daimyo: '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M8 52 L16 16 L30 34 L40 6 L50 34 L64 16 L72 52 Z" fill="#e9b949" stroke="#8b5a3c" stroke-width="3"/></svg>',
  small: '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M22 52 L28 28 L36 38 L40 24 L44 38 L52 28 L58 52 Z" fill="#e9b949" stroke="#8b5a3c" stroke-width="3"/></svg>',
  tera: '<svg viewBox="0 0 80 60" aria-hidden="true"><path d="M6 26 Q40 2 74 26 Z" fill="#5d3c27"/><rect x="16" y="26" width="48" height="26" fill="#c79a6b" stroke="#5d3c27" stroke-width="3"/><rect x="34" y="34" width="12" height="18" fill="#5d3c27"/></svg>',
  thanks: '<svg viewBox="0 0 80 60" aria-hidden="true"><rect x="16" y="20" width="48" height="34" rx="4" fill="#e2725b"/><rect x="36" y="20" width="8" height="34" fill="#f8f1e2"/><path d="M40 20 Q26 4 30 18 M40 20 Q54 4 50 18" fill="none" stroke="#f8f1e2" stroke-width="5"/></svg>',
  note: '<svg viewBox="0 0 80 60" aria-hidden="true"><rect x="18" y="8" width="44" height="46" rx="4" fill="#fffdf6" stroke="#8b5a3c" stroke-width="3"/><path d="M27 22 H53 M27 32 H53 M27 42 H44" stroke="#8b5a3c" stroke-width="3"/></svg>',
  noble: '<svg viewBox="0 0 80 60" aria-hidden="true"><rect x="28" y="6" width="24" height="18" rx="4" fill="#2e3a6b"/><circle cx="40" cy="32" r="12" fill="#f1cfb0"/><path d="M14 58 Q40 34 66 58 Z" fill="#6b4c8a"/></svg>'
}
const Q3 = [
  { icon: 'daimyo', text: 'とても 大《おお》きな 大名《だいみょう》へ。「この 土地《とち》は あなたの もの」と いう やくそく。', ans: 'kaou' },
  { icon: 'tera', text: 'おてらへ。「この 土地《とち》を おてらに あげます」と いう 手紙《てがみ》。', ans: 'shu' },
  { icon: 'thanks', text: 'しょうぐんから、おくりものへの「ありがとう」の 手紙《てがみ》。', ans: 'koku' },
  { icon: 'small', text: '小《ちい》さめの 大名《だいみょう》へ。「この 土地《とち》は あなたの もの」と いう やくそく。', ans: 'shu' },
  { icon: 'noble', text: 'くらいが とても 高《たか》い 人《ひと》へ。「この 土地《とち》は あなたの もの」と いう やくそく。', ans: 'kaou' },
  { icon: 'note', text: 'ちょっとした ようじの しらせ。', ans: 'koku' }
]
const WHY = {
  kaou: 'いちばん だいじな あいてには、ふでで 書《か》く 花押《かおう》。いちばん ていねいなんだよ。',
  shu: 'おおやけの 大事《だいじ》な 文書《ぶんしょ》には 朱印《しゅいん》。赤《あか》い 印《いん》だね。',
  koku: 'わたくしの 手紙《てがみ》や かるい ようじには 黒印《こくいん》。'
}

async function chapter3() {
  const tk = runToken
  setChapter(3, 'えどの きまり')
  clearStage()
  await to3D('room'); if (tk !== runToken) return
  say('江戸《えど》時代《じだい》の しょうぐんは、あいてや ようじで しるしを つかいわけたんだよ。')
  await sleep(2000); if (tk !== runToken) return
  await to2D(); if (tk !== runToken) return

  const wrap = el('div', 'q-wrap')
  const prog = el('p', 'q-prog')
  const letter = el('div', 'q-letter')
  const icon = el('div', 'q-icon')
  const text = el('p', 'q-text')
  const placed = el('div', 'q-placed')
  letter.append(icon, text, placed)
  const legend = el('div', 'q-legend')
  legend.appendChild(rubyEl('span', '', 'ていねい：花押《かおう》 ＞ 朱印《しゅいん》 ＞ 黒印《こくいん》'))
  wrap.append(prog, letter, legend); stage().appendChild(wrap)

  const choices = [
    { id: 'kaou', label: '花押《かおう》', mark: svgKaou(0), cls: 'c-kaou' },
    { id: 'shu', label: '朱印《しゅいん》', mark: svgShuin(), cls: 'c-shu' },
    { id: 'koku', label: '黒印《こくいん》', mark: svgKokuin(), cls: 'c-koku' }
  ]
  const row = el('div', 'choice-row')
  const btns = choices.map(c => {
    const b = el('button', 'choice ' + c.cls); b.type = 'button'
    b.appendChild(el('span', 'choice-mark', c.mark)); b.appendChild(rubyEl('span', 'choice-label', c.label))
    row.appendChild(b); return b
  })
  controls().appendChild(row)

  for (let i = 0; i < Q3.length; i++) {
    if (tk !== runToken) return
    const q = Q3[i]
    prog.textContent = `${i + 1} / ${Q3.length}`
    icon.innerHTML = ICON[q.icon]; rubyText(text, q.text, { budoux: true }); placed.innerHTML = ''
    letter.classList.remove('slide'); void letter.offsetWidth; letter.classList.add('slide')
    say(i === 0 ? 'この 手紙《てがみ》には どの しるしを つける？ 下《した》から えらんでね。' : 'つぎの 手紙《てがみ》だよ。だれへの 手紙かな？',
      'だいじな あいてほど ていねいな しるし。いちばん ていねいなのは ふでで 書《か》く 花押《かおう》だよ。')
    await new Promise(res => {
      btns.forEach((b, k) => {
        b.onclick = async () => {
          const c = choices[k]
          if (c.id === q.ans) {
            btns.forEach(x => { x.onclick = null })
            placed.innerHTML = c.mark; placed.classList.remove('stamp'); void placed.offsetWidth; placed.classList.add('stamp')
            sfx('success'); say('せいかい！ ' + WHY[q.ans])
            await sleep(2300); res()
          } else {
            sfx('error'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake')
            say('うーん、もう いちど。' + (q.ans === 'kaou' ? 'とても だいじな あいてだよ。' : q.ans === 'shu' ? 'おおやけの 大事《だいじ》な 文書《ぶんしょ》だよ。' : 'かるい ようじや わたくしの 手紙《てがみ》だよ。'), hintText)
          }
        }
      })
    })
  }
  say('ぜんぶ できたね。でも、はじめの ころは きまりどおりで ない ことも あったんだって。')
  await sleep(2400); if (tk !== runToken) return
  await giveCard(2)
}

// ───────────── 4章 しゅりの ごしゅいん ─────────────
async function chapter4() {
  const tk = runToken
  setChapter(4, 'しゅりの ごしゅいん')
  clearStage()
  if (world) { world.resetPapers(); world.setVisible(true) }
  await to3D('room'); if (tk !== runToken) return
  say('こんどは 琉球《りゅうきゅう》の 王《おう》さまの 文書《ぶんしょ》だよ。3まいの 紙《かみ》を つないで 長《なが》い 文書に するよ。')
  if (world) { await world.moveCamera('papers', 1300); if (tk !== runToken) return; await world.joinPapers(1900) }
  await sleep(500); if (tk !== runToken) return
  say('つながった！ 王《おう》さまの 朱色《しゅいろ》の 印《いん》は、はじめと おわりと、紙《かみ》の つぎめにも おすんだよ。')
  await sleep(1800); if (tk !== runToken) return
  await to2D(); if (tk !== runToken) return

  const wrap = el('div', 'jirei-wrap')
  const left = el('p', 'jirei-left')
  const doc = el('div', 'jirei')
  // たて書きなので 右が はじめ
  for (let i = 0; i < 3; i++) {
    const sheet = el('div', 'jirei-sheet')
    if (i === 2) sheet.appendChild(el('span', 'jirei-head', 'しよりの御ミ事'))
    else sheet.appendChild(el('span', 'jirei-lines', ''))
    doc.appendChild(sheet)
  }
  const spots = [
    { label: 'おわり', x: 9 },
    { label: 'つぎめ', x: 33.33 },
    { label: 'つぎめ', x: 66.66 },
    { label: 'はじめ', x: 91 }
  ]
  const spotEls = spots.map(s => {
    const b = el('button', 'jirei-spot'); b.type = 'button'; b.style.left = s.x + '%'
    b.setAttribute('aria-label', s.label + 'に 印を おす')
    b.appendChild(el('span', 'spot-label', s.label))
    doc.appendChild(b); return b
  })
  const cap = rubyEl('p', 'jirei-cap', '右《みぎ》はしの 文字《もじ》は、むかしの 辞令書《じれいしょ》の はじめの ことば。')
  wrap.append(left, doc, cap); stage().appendChild(wrap)

  let n = 0
  left.textContent = 'あと 4つ'
  say('点線《てんせん》の わくを タップして、首里之印《しゅりのいん》を おそう。', 'はじめ・おわり・2つの つぎめ。ぜんぶで 4つだよ。')
  await new Promise(res => {
    spotEls.forEach(b => {
      b.onclick = () => {
        if (b.classList.contains('done')) return
        b.classList.add('done'); b.innerHTML = svgShuri(); sfx('success'); n++
        left.textContent = n < 4 ? `あと ${4 - n}つ` : '辞令書《じれいしょ》の できあがり！'
        if (n >= 4) rubyText(left, '辞令書《じれいしょ》の できあがり！')
        if (n >= 4) res()
      }
    })
  })
  if (tk !== runToken) return
  say('りっぱな 辞令書《じれいしょ》が できたね。本物《ほんもの》は「御朱印《ごしゅいん》」「御印判《ごいんばん》」と よばれて、いまも 大切《たいせつ》に のこって いるよ。')
  await sleep(2800); if (tk !== runToken) return
  await giveCard(3)
}

// ───────────── 5章 じぶんの かおう ─────────────
async function chapter5() {
  const tk = runToken
  setChapter(5, 'じぶんの かおう')
  clearStage()
  await to3D('room'); if (tk !== runToken) return
  say('さいごは、サラバンジだけの しるしを つくろう。')
  await sleep(1600); if (tk !== runToken) return
  await to2D(); if (tk !== runToken) return

  const wrap = el('div', 'mine-wrap')
  const pickTitle = rubyEl('p', 'mine-pick-title', 'もとに する 1文字《もじ》を えらんでね')
  const grid = el('div', 'kana-grid')
  const KANA = ['あ', 'か', 'さ', 'た', 'な', 'は', 'ま', 'や', 'ら', 'わ']
  let chosen = ''
  const pad = el('div', 'mine-pad')
  const cv = document.createElement('canvas'); cv.className = 'mine-canvas'; cv.setAttribute('aria-label', 'じぶんの 花押を かく ところ')
  pad.appendChild(cv)
  wrap.append(pickTitle, grid, pad); stage().appendChild(wrap)

  const clearBtn = el('button', 'btn btn-secondary', 'けす'); clearBtn.type = 'button'
  const doneBtn = el('button', 'btn btn-primary', 'できた！'); doneBtn.type = 'button'; doneBtn.disabled = true
  controls().append(clearBtn, doneBtn)

  const SIZE = 260, dpr = Math.min(window.devicePixelRatio || 1, 2)
  cv.width = SIZE * dpr; cv.height = SIZE * dpr
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  let strokes = 0
  function base() {
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = '#fffdf6'; ctx.fillRect(0, 0, SIZE, SIZE)
    if (chosen) { ctx.fillStyle = '#efe5d2'; ctx.font = '900 210px "Hiragino Maru Gothic ProN","Zen Maru Gothic",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(chosen, SIZE / 2, SIZE / 2 + 10) }
  }
  base()
  KANA.concat(['なし']).forEach(k => {
    const b = el('button', 'kana', k); b.type = 'button'
    b.onclick = () => { chosen = k === 'なし' ? '' : k; grid.querySelectorAll('.kana').forEach(x => x.classList.toggle('on', x === b)); strokes = 0; doneBtn.disabled = true; base(); sfx('tap'); say('うすい 文字《もじ》を ヒントに、ゆびで じゆうに 書《か》いてみよう。くねっと まげたり、下《した》に 線《せん》を ひいたり。') }
    grid.appendChild(b)
  })
  say('名前《なまえ》の 1文字《もじ》を もとに、形《かたち》を くずして つくって みよう。えらばなくても いいよ。')

  let drawing = false, lx = 0, ly = 0
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * SIZE, (e.clientY - r.top) / r.height * SIZE] }
  cv.addEventListener('pointerdown', e => { drawing = true; cv.setPointerCapture(e.pointerId); [lx, ly] = pos(e) })
  cv.addEventListener('pointermove', e => {
    if (!drawing) return
    const [x, y] = pos(e)
    ctx.strokeStyle = '#1f2333'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke(); lx = x; ly = y
  })
  const end = () => { if (drawing) { drawing = false; strokes++; if (strokes >= 1) doneBtn.disabled = false } }
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end)
  clearBtn.onclick = () => { strokes = 0; doneBtn.disabled = true; base(); sfx('tap') }

  await new Promise(res => { doneBtn.onclick = res; waitAbort().then(res) })
  if (tk !== runToken) return
  // 下じの文字を けして 線だけを のこす
  const out = document.createElement('canvas'); out.width = SIZE; out.height = SIZE
  const o = out.getContext('2d'); o.drawImage(cv, 0, 0, SIZE, SIZE)
  const img = o.getImageData(0, 0, SIZE, SIZE), d = img.data
  for (let i = 0; i < d.length; i += 4) { const dark = d[i] < 120 && d[i + 1] < 120; if (!dark) d[i + 3] = 0 }
  o.putImageData(img, 0, 0)
  save.mine = out.toDataURL('image/png'); saveSave(save)
  say('すてきな しるしが できたね。しるしは、やくそくの あかし。だいじに つかってね。')
  await sleep(2000); if (tk !== runToken) return
  await modernHanko(tk); if (tk !== runToken) return
  await giveCard(4)
}

// ───────────── 5章の さいご：いまの はんこ ─────────────

// へんそうした（していない）サラバンジの 2D イラスト：5章の「しらない人」用
function sarabanjiSvg(mode, item = 'paper') {
  const villain = mode === 'villain', friend = mode === 'friend'
  const face = villain
    ? `<rect x="42" y="31" width="15" height="10" rx="4" fill="#111"/><rect x="63" y="31" width="15" height="10" rx="4" fill="#111"/><path d="M57 35 H63" stroke="#111" stroke-width="2.5"/>`
    : `<circle cx="50" cy="36" r="3.4" fill="#1e1410"/><circle cx="70" cy="36" r="3.4" fill="#1e1410"/>`
  const hat = villain
    ? `<ellipse cx="60" cy="19" rx="31" ry="6.5" fill="#1f2333"/><path d="M45 19 Q45 3 60 3 Q75 3 75 19 Z" fill="#2c3350"/><rect x="45" y="13" width="30" height="4" fill="#c8473c"/>`
    : friend
      ? `<path d="M41 22 Q41 4 60 4 Q79 4 79 22 Z" fill="#3a7bd5"/><path d="M62 21 Q86 21 90 26 L62 26 Z" fill="#2c5fa8"/><circle cx="60" cy="5" r="3" fill="#2c5fa8"/>`
      : `<ellipse cx="60" cy="17" rx="19" ry="9" fill="#f8f1e0"/>`
  const mouth = villain
    ? `<path d="M49 52 Q60 47 71 52 Q60 56 49 52 Z" fill="#2a1a14"/><path d="M51 58 Q60 65 69 58" fill="none" stroke="#2a1a14" stroke-width="2.4" stroke-linecap="round"/>`
    : friend
      ? `<path d="M50 56 Q60 68 70 56 Z" fill="#8f2520"/>`
      : `<path d="M54 57 Q60 62 66 57" fill="none" stroke="#2a1a14" stroke-width="2.4" stroke-linecap="round"/>`
  const scarf = villain ? `<path d="M46 66 Q60 74 74 66 L76 76 Q60 84 44 76 Z" fill="#6b4c8a"/>` : ''
  const held = item === 'hanko'
    ? `<g transform="rotate(8 104 56)"><rect x="98" y="30" width="16" height="30" rx="4" fill="#c79a6b" stroke="#8b5a3c" stroke-width="2.4"/><rect x="95" y="58" width="22" height="14" rx="3" fill="#c8473c" stroke="#8f2520" stroke-width="2.4"/><path d="M99 65 H113" stroke="#f8f1e0" stroke-width="2"/></g>`
    : `<g transform="rotate(8 104 56)"><rect x="86" y="34" width="34" height="42" rx="3" fill="#fffdf6" stroke="#8b5a3c" stroke-width="2.4"/>
      <path d="M92 44 H114 M92 52 H114" stroke="#8b5a3c" stroke-width="2.4"/><rect x="95" y="58" width="16" height="12" rx="2" fill="none" stroke="#c8473c" stroke-width="2.4" stroke-dasharray="3 2.5"/></g>`
  return `<svg viewBox="0 0 130 92" aria-hidden="true">
    <rect x="50" y="56" width="20" height="36" rx="8" fill="#efe4cd" stroke="#8b7a5e" stroke-width="2"/>
    <ellipse cx="45" cy="14" rx="5" ry="12" fill="#dfd2b7" stroke="#8b7a5e" stroke-width="2" transform="rotate(-14 45 14)"/>
    <ellipse cx="75" cy="14" rx="5" ry="12" fill="#dfd2b7" stroke="#8b7a5e" stroke-width="2" transform="rotate(14 75 14)"/>
    <ellipse cx="60" cy="38" rx="22" ry="24" fill="#efe4cd" stroke="#8b7a5e" stroke-width="2"/>
    <ellipse cx="60" cy="50" rx="12" ry="9" fill="#cdbb9b"/><ellipse cx="60" cy="46" rx="3.5" ry="2.4" fill="#4a3a30"/>
    <ellipse cx="41" cy="46" rx="4.5" ry="2.6" fill="#f7a9a8" opacity=".75"/><ellipse cx="79" cy="46" rx="4.5" ry="2.6" fill="#f7a9a8" opacity=".75"/>
    ${hat}${face}${mouth}${scarf}
    ${held}
    <circle cx="86" cy="66" r="5.5" fill="#efe4cd" stroke="#8b7a5e" stroke-width="2"/>
  </svg>`
}
const Q5 = [
  { art: 'villain', item: 'paper', text: 'へんな かっこうの 人《ひと》が「ここに はんこを ポンと おして」と 紙《かみ》を もってきたよ。どうする？',
    good: 'おさずに もちかえって、おとなに そうだんする', bad: 'その場《ば》で ポンと おす',
    yes: 'そのとおり！ はんこを おすと「ぜんぶ みとめた」と いう しるしに なるんだよ。よく わからない うちは おさない。おとなに そうだんしようね。……じつは へんそうした サラバンジでした！',
    no: 'うーん。おすと「ぜんぶ みとめた」ことに なっちゃうよ。よく 読《よ》んで わかってからに しよう。もう いちど えらんでみてね。' },
  { art: 'friend', item: 'hanko', text: 'ともだちが「じつ印《いん》を かして」と いうよ。じつ印は とても だいじな はんこ。どうする？',
    good: 'かさない', bad: 'ちょっとだけ かす',
    yes: 'そのとおり！ じつ印《いん》は、役所《やくしょ》に とどけた とくべつな はんこ。だいじな やくそくに つかうから、人《ひと》に かさないよ。……この ともだちも、じつは へんそうした サラバンジでした！',
    no: 'じつ印《いん》を かすと、かってに だいじな やくそくに つかわれるかも しれないよ。もう いちど えらんでみてね。' }
]
async function modernHanko(tk) {
  setChapter(5, 'いまの はんこ')
  wipeStage()
  say('しるしは、むかしだけの 話《はなし》じゃないよ。いまの はんこでも、だいじな ことを 2つ おぼえようね。')
  await sleep(2200); if (tk !== runToken) return
  const wrap = el('div', 'q-wrap')
  const prog = el('p', 'q-prog')
  const letter = el('div', 'q-letter modern')
  const icon = el('div', 'q-icon', ICON.note)
  const text = el('p', 'q-text')
  letter.append(icon, text)
  wrap.append(prog, letter); stage().appendChild(wrap)
  const row = el('div', 'choice-row two')
  const bGood = el('button', 'choice'); bGood.type = 'button'
  const bBad = el('button', 'choice'); bBad.type = 'button'
  controls().appendChild(row)
  for (let i = 0; i < Q5.length; i++) {
    if (tk !== runToken) return
    const q = Q5[i]
    prog.textContent = `${i + 1} / ${Q5.length}`
    rubyText(text, q.text, { budoux: true })
    say(i === 0 ? 'よく 見《み》て、どうするか えらんでね。まちがえても だいじょうぶ。' : 'つぎの もんだいだよ。')
    icon.innerHTML = q.art ? sarabanjiSvg(q.art, q.item) : ICON.note; icon.classList.toggle('big', !!q.art)
    letter.classList.remove('slide'); void letter.offsetWidth; letter.classList.add('slide')
    // 正しい ほうが いつも 同じ 場所に ならないように
    const order = i % 2 === 0 ? [bBad, bGood] : [bGood, bBad]
    row.innerHTML = ''
    bGood.innerHTML = ''; bBad.innerHTML = ''
    bGood.appendChild(rubyEl('span', 'choice-label', q.good)); bBad.appendChild(rubyEl('span', 'choice-label', q.bad))
    order.forEach(b => row.appendChild(b))
    bGood.classList.remove('shake'); bBad.classList.remove('shake')
    await new Promise(res => {
      bBad.onclick = () => { sfx('error'); bBad.classList.remove('shake'); void bBad.offsetWidth; bBad.classList.add('shake'); say(q.no) }
      bGood.onclick = async () => { bGood.onclick = null; bBad.onclick = null; sfx('success'); if (q.art) icon.innerHTML = sarabanjiSvg('plain', q.item); say(q.yes); await sleep(4200); res() }
      waitAbort().then(res)
    })
  }
  if (tk !== runToken) return
  row.remove()
  say('こまった ときは、おうちの 人《ひと》や 先生《せんせい》に そうだん。「消費者《しょうひしゃ》ホットライン」の 188（いちはちはち）でも、そうだんできるよ。')
  await sleep(3600); if (tk !== runToken) return
}

// ───────────── ながれ ─────────────
let abortResolvers = []
function waitAbort() { return new Promise(r => abortResolvers.push(r)) }

async function runGame(from = 1) {
  runToken++
  const tk = runToken
  abortResolvers.forEach(r => r()); abortResolvers = []
  core.showScreen('screen-play')
  if (world) { world.setVisible(true); world.jumpCamera('title'); world.moveCamera('room', 1100) }
  const chapters = [chapter1, chapter2, chapter3, chapter4, chapter5]
  for (let i = Math.max(1, Math.min(5, from)) - 1; i < chapters.length; i++) {
    if (tk !== runToken) return
    await chapters[i]()
    if (tk !== runToken) return
    // 終わった章を おぼえる（とちゅうから あそべるように）
    if (i + 1 > doneCount()) { save.done = i + 1; saveSave(save) }
  }
  if (tk !== runToken) return
  renderStory()
  if (world) world.setVisible(false)
  core.showScreen('screen-story')
}

function refreshTitle() {
  const d = doneCount(), r = $('resume-btn')
  if (!r) return
  r.hidden = !(d >= 1 && d < 5)
  if (!r.hidden) r.textContent = `つづきから（${d + 1}しょうから）`
}
function showChapters() {
  const list = $('chapter-list'); list.innerHTML = ''
  const d = doneCount()
  CH_NAMES.forEach((name, i) => {
    const b = el('button', 'btn btn-secondary chapter-item'); b.type = 'button'
    b.appendChild(el('span', 'chapter-no', String(i + 1)))
    b.appendChild(el('span', 'chapter-name', name))
    if (i < d) b.appendChild(el('span', 'chapter-done', '✓ できた'))
    b.addEventListener('click', () => { startBgm(); core.beep('start'); runGame(i + 1) })
    list.appendChild(b)
  })
  if (world) world.setVisible(false)
  core.showScreen('screen-chapters')
}
function goTitle() {
  refreshTitle()
  runToken++; abortResolvers.forEach(r => r()); abortResolvers = []
  $('card-overlay').hidden = true
  clearStage()
  if (world) { world.hideCard(); world.resetPapers(); world.setVisible(true); world.moveCamera('title', 700) }
  core.showScreen('screen-title')
}

function renderStory() {
  rubyText($('story-text'),
    'むかしの 文書《ぶんしょ》には、だれが 出《だ》したかを しめす しるしを つけました。ふでで 書《か》く サインが 花押《かおう》です。戦国《せんごく》時代《じだい》、たくさんの 文書を 出す 大名《だいみょう》は、花押を 書く 手間《てま》を はぶくため、花押の かわりに 印《いん》を おした 印判状《いんばんじょう》を つかうように なりました。\n江戸《えど》時代《じだい》の しょうぐんは、とても 大きな 大名などへの 土地《とち》の やくそくには 花押、それより 小さめの 大名や おてらには 朱印《しゅいん》、わたくしの 手紙《てがみ》や かるい ようじには 黒印《こくいん》と、つかいわけました。\n琉球《りゅうきゅう》の 王《おう》さまも、役人《やくにん》を きめる ときなどに 文書を 出し、はじめと おわりと 紙《かみ》の つぎめに「首里之印《しゅりのいん》」という 朱色《しゅいろ》の 印を おしました。この 文書は「御朱印《ごしゅいん》」「御印判《ごいんばん》」と よばれ、いまは「辞令書《じれいしょ》」とも よばれて います。',
    { budoux: true })
  rubyText($('story-note'),
    '江戸《えど》時代《じだい》の はじめの ころは、きまりどおりで ない ことも 多《おお》かったと いわれます。戦国《せんごく》時代《じだい》の 朱印《しゅいん》と 黒印《こくいん》の つかいわけは、大名《だいみょう》の 家《いえ》ごとに ちがい、はっきり わかって いません。',
    { budoux: true })
  const g = $('zukan-grid'); g.innerHTML = ''
  CARDS.forEach(c => {
    const has = save.cards.includes(c.id)
    const item = el('div', 'zukan-item' + (has ? '' : ' locked'))
    item.appendChild(el('span', 'zukan-mark', has ? markHTML(c) : '？'))
    item.appendChild(rubyEl('span', 'zukan-name', has ? c.title : 'まだ'))
    g.appendChild(item)
  })
}

document.addEventListener('DOMContentLoaded', () => {
  if (!core) return
  core.init()
  try { world = createWorld($('world')) } catch (e) { console.warn('3Dを ひょうじ できませんでした', e); world = null; $('world').classList.add('is-hidden') }

  const INTRO = {
    text: 'サラバンジは、首里《しゅり》の 印判屋《いんばんや》で はたらく 見習《みなら》い。印判屋は、はんこを ほる 職人《しょくにん》の お店《みせ》。シズおばぁと いっしょに、むかしの 手紙《てがみ》に つける「しるし」を まなぼう。',
    steps: ['ふでで 書《か》く しるしと、おす しるしを 見《み》わける', 'とのさまや 王《おう》さまの 文書《ぶんしょ》に しるしを つける', 'じぶんだけの しるしを つくって、いまの はんこの 大切《たいせつ》な ことも まなぶ'],
    safe: 'まちがえても だいじょうぶ。おばぁが ヒントを くれるよ。'
  }
  const ADULT = {
    origin: 'このゲームは、むかしの 文書《ぶんしょ》に つける しるし（花押《かおう》・朱印《しゅいん》・黒印《こくいん》）と、琉球《りゅうきゅう》国王《こくおう》が 出《だ》した 朱印状《しゅいんじょう》（辞令書《じれいしょ》）を もとに 作《つく》りました。江戸《えど》時代《じだい》には、江戸《えど》などの 町《まち》に 印判師《いんばんし》（はんこを ほる 職人《しょくにん》）が いたことが、古文書《こもんじょ》から わかっています。琉球《りゅうきゅう》に 町《まち》の 印判屋《いんばんや》が あったかどうかは、はっきり しないため、お店《みせ》・人物《じんぶつ》・せりふは 創作《そうさく》です。',
    learn: '学《まな》べること：社会《しゃかい》（歴史《れきし》）。戦国《せんごく》〜江戸《えど》時代《じだい》の 文書《ぶんしょ》の しるしの ちがいと、琉球《りゅうきゅう》王国《おうこく》の 文書。花押《かおう》が いちばん ていねいで、朱印《しゅいん》は おおやけ、黒印《こくいん》は わたくしや かるい ようじ という 江戸時代の 目安《めやす》を あつかいます。',
    talk: '遊《あそ》んだ あとに「じぶんの 名前《なまえ》を 書《か》くのは どんな とき？」「はんこを おす ところを 見《み》たことある？」と 話《はな》してみてください。5章《しょう》の さいごでは、いまの はんこ（実印《じついん》）の 大切《たいせつ》さも あつかいます。契約《けいやく》や はんこの こまりごとは、消費者《しょうひしゃ》ホットライン（188）にも 相談《そうだん》できます。',
    note: '※ 江戸《えど》時代《じだい》の つかいわけは、はじめの ころには れいがいも 多《おお》かったと されます。戦国《せんごく》時代《じだい》の 朱印《しゅいん》・黒印《こくいん》の つかいわけは はっきりしないため、ゲームでは あつかっていません。5章《しょう》で 書《か》いた しるしは この 端末《たんまつ》の 中《なか》だけに 保存《ほぞん》され、外《そと》には 送《おく》られません。'
  }
  const put = (id, t) => rubyText($(id), t, { budoux: true })
  put('intro-text', INTRO.text)
  INTRO.steps.forEach((t, i) => put('intro-step' + (i + 1), t))
  put('intro-safe', INTRO.safe)
  ;['origin', 'learn', 'talk', 'note'].forEach(k => put('adult-' + k, ADULT[k]))
  rubyText($('final-text'),
    '琉球《りゅうきゅう》国王《こくおう》の 朱印状《しゅいんじょう》（辞令書《じれいしょ》）には、国《くに》の 重要《じゅうよう》文化財《ぶんかざい》に なって、沖縄県立《おきなわけんりつ》博物館《はくぶつかん》・美術館《びじゅつかん》が 大切《たいせつ》に あずかって いる ものが あります。戦争《せんそう》で たくさんの 資料《しりょう》が なくなった 沖縄では、とても 貴重《きちょう》な 文字《もじ》の 資料です。',
    { budoux: true })

  refreshTitle()
  $('resume-btn').addEventListener('click', () => { startBgm(); core.beep('start'); runGame(doneCount() + 1) })
  $('chapters-btn').addEventListener('click', () => { core.beep('tap'); showChapters() })
  $('start-btn').addEventListener('click', () => { startBgm(); core.beep('start'); core.showScreen('screen-intro') })
  $('intro-go').addEventListener('click', () => { startBgm(); core.beep('start'); runGame() })
  $('again-btn').addEventListener('click', () => { startBgm(); runGame() })
  $('home-btn').addEventListener('click', goTitle)
  $('hint-btn').addEventListener('click', () => { if (hintText) { rubyText($('bubble-text'), hintText, { budoux: true }); sfx('tap') } })
  $('sound-btn').addEventListener('click', e => { core.toggleMute(e.currentTarget); startBgm(); setBgmMuted(e.currentTarget.getAttribute('aria-pressed') === 'true') })
  document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.go === 'screen-title') goTitle(); else core.showScreen(b.dataset.go)
    if (world) world.setVisible(b.dataset.go === 'screen-title')
  }))
})
