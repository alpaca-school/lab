import React, { useEffect, useRef, useState } from 'react'
import { T } from './text.jsx'
import { se } from './audio.js'
import { createScene3 } from './scene3.js'

const NEED = 8, TAU = Math.PI * 2, IDLE = TAU / 3, MAX = TAU / 1.8
const near = a => Math.abs(a - Math.PI) < 1   // ピストンが 下のほう
const HINT = { heat: '焼玉《やきだま》を 長《なが》おしで 温《あたた》めて！', crank: '車輪《しゃりん》を シュッと はじこう！（3回《かい》）', run: 'ピストンが 下《した》に 来《き》たら、プシュで 燃料《ねんりょう》！' }

// 焼玉の 上に 出す ひとこと（いま 何を しているか）
const TAG = {
  heat: '焼玉《やきだま》＝マッチの かわり',
  crank: '熱《あつ》い 玉《たま》！',
  run: '熱《あつ》い 玉《たま》が 待《ま》ってる',
  fuel: '燃料《ねんりょう》の きりが 玉《たま》へ…',
  pon: '玉《たま》の 熱《ねつ》で 火《ひ》が ついた！',
}

export default function Boat({ onClear, onDiscover }) {
  const [ui, setUi] = useState({ phase: 'heat', heat: 0, count: 0, msg: HINT.heat })
  const [flat, setFlat] = useState(false)
  const r = useRef({ phase: 'heat', heat: 0, hold: false, angle: 1, omega: 0, flicks: 0, fuel: false, count: 0, need: NEED, dist: 0, shown: 0, ponAt: -1e9, drag: null, done: false, msg: HINT.heat })
  const host = useRef(null), tagEl = useRef(null), timer = useRef(0)
  const [tag, setTag] = useState('heat')
  useEffect(() => () => clearTimeout(timer.current), [])
  const sync = () => { const s = r.current; setUi({ phase: s.phase, heat: Math.round(s.heat), count: s.count, msg: s.msg }) }
  const phase = (p, msg) => { const s = r.current; s.phase = p; s.msg = msg || HINT[p]; s.hold = false; s.fuel = false; s.flicks = 0; sync() }

  useEffect(() => {
    let view = null, id, prev = performance.now(), painted = 0
    try { view = createScene3(host.current, r) } catch { setFlat(true) }
    const loop = now => {
      const dt = Math.min(.05, (now - prev) / 1000); prev = now
      const s = r.current, before = s.angle
      if (s.phase === 'heat') {
        s.omega *= Math.exp(-dt * 2)
        if (s.hold) s.heat = Math.min(100, s.heat + dt * 45)
        if (s.heat >= 100) { se('ok'); onDiscover('heat'); phase('crank') }
      } else if (s.phase === 'crank') {
        s.omega *= Math.exp(-dt * .6)
      } else {
        s.omega += (IDLE - s.omega) * dt * .5
        if (!s.done) s.heat = Math.max(0, s.heat - dt * 5)   // 火が つかないと ひえる
        s.dist += dt * s.omega / TAU * (s.count ? .6 : 0)
      }
      s.angle = (s.angle + s.omega * dt) % TAU
      // 上に きたとき、きりが あれば 焼玉の 熱で「ポン！」
      if (s.angle < before && s.fuel) {
        s.fuel = false; s.ponAt = now; s.count += 1; s.omega = Math.min(MAX, s.omega + .7); s.heat = Math.min(100, s.heat + 14)
        se('pon'); onDiscover('pon')
        s.msg = s.count >= NEED ? '港《みなと》に 着《つ》いた！' : ['ポン！', 'ポンポン！', '玉《たま》の 熱《ねつ》で 火《ひ》が ついた！'][s.count % 3]
        if (s.count >= NEED) { s.done = true; se('ok'); timer.current = setTimeout(onClear, 2400) }
        sync()
      }
      if (s.phase === 'run' && !s.done && s.heat < 30) { se('puff'); onDiscover('cold'); phase('heat', '冷《ひ》えちゃった。もう一度《いちど》 温《あたた》めよう') }
      if (now - painted > 100) { painted = now; sync() }
      if (host.current) { host.current.dataset.now = s.phase === 'run' && !s.done && !s.fuel && near(s.angle) ? '1' : '0'; host.current.dataset.phase = s.phase }
      view?.draw(now)
      setTag(now - s.ponAt < 900 ? 'pon' : s.fuel ? 'fuel' : s.phase)
      if (view && tagEl.current) tagEl.current.style.top = Math.max(tagEl.current.offsetHeight + 4, view.ballTop() / 100 * host.current.clientHeight) + 'px'
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); view?.dispose() }
  }, [])

  const flick = () => {
    const s = r.current
    s.flicks += 1; s.omega += TAU / 6; se('push')
    if (s.flicks >= 3) { s.omega = IDLE * 1.4; phase('run') }
    else { s.msg = 'ぐるん！ あと ' + (3 - s.flicks) + '回《かい》'; sync() }
  }
  const down = e => {
    const s = r.current
    if (s.done) return
    if (s.phase === 'heat') { s.hold = true; e.currentTarget.setPointerCapture?.(e.pointerId) }
    else if (s.phase === 'crank') { s.drag = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture?.(e.pointerId) }
    else if (!s.fuel) {
      if (near(s.angle)) { s.fuel = true; se('push'); s.msg = 'プシュ！ 上《うえ》まで 待《ま》って…' }
      else { se('puff'); s.msg = 'まだだよ。下《した》に 来《き》たら プシュ！' }
      sync()
    }
  }
  const move = e => {
    const s = r.current
    if (s.phase === 'crank' && s.drag && Math.hypot(e.clientX - s.drag.x, e.clientY - s.drag.y) > 50) { s.drag = null; flick() }
  }
  const up = () => { r.current.hold = false; r.current.drag = null }
  const keyDown = e => {
    if (e.key !== ' ' && e.key !== 'Enter') return
    e.preventDefault()
    if (e.repeat) return
    if (r.current.phase === 'crank') flick(); else down({ currentTarget: {} })
  }

  return (
    <>
      <p className="bubble" role="status"><T>{ui.msg}</T></p>
      <div ref={host} className="stage stage3d engine" role="button" tabIndex="0" aria-label="焼玉エンジン" data-now="0" data-phase="heat"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keyDown} onKeyUp={up} onContextMenu={e => e.preventDefault()}>
        <span ref={tagEl} className={'tag ' + tag} aria-hidden="true"><T>{TAG[tag]}</T></span>
        {ui.phase === 'run' && <span className="now" aria-hidden="true">プシュ！</span>}
        <span className="way" aria-hidden="true"><span><i style={{ left: ui.count / NEED * 100 + '%' }}>⛵</i></span><b><T>港《みなと》</T></b></span>
        <span className="meter" aria-hidden="true"><i style={{ height: ui.heat + '%', background: '#ff5a22' }} /><b style={{ bottom: '30%', background: '#9fd4ff' }} /></span>
        <span className="meterName" aria-hidden="true"><T>玉《たま》の 熱《ねつ》</T></span>
        {flat && <p className="note flat"><T>このスマホでは 3Dが 動《うご》きません。言葉《ことば》の 案内《あんない》に 合《あ》わせてね。</T></p>}
      </div>
      <p className="count boats" aria-label={`ポン ${ui.count}かい / ${NEED}かい`}>{Array.from({ length: NEED }, (_, i) => <span key={i}>{i < ui.count ? '💨' : '⚪️'}</span>)}</p>
    </>
  )
}
