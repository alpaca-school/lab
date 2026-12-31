import React, { useEffect, useRef, useState } from 'react'
import { T } from './text.jsx'
import { se } from './audio.js'
import { createScene4 } from './scene4.js'

const NEED = 6, HAND = 2                       // 回りだしてからの ドンの数／手で動かす回数
const PI = Math.PI, TAU = PI * 2
const STEPS = ['すう', 'ぎゅー', 'ドン', 'はく']
const HINT = ['下《した》へ ひいて、空気《くうき》を すう', '上《うえ》へ おして、ぎゅーっ！', '真《ま》っ赤《か》だ！ タップで 燃料《ねんりょう》を プシュ', '上《うえ》へ おして、はく']
const inWindow = a => a > TAU - 1.1 && a < TAU + .4   // ぎゅーの おわり

export default function Diesel({ onClear, onDiscover }) {
  const [ui, setUi] = useState({ auto: false, stroke: 0, count: 0, msg: HINT[0] })
  const [flat, setFlat] = useState(false)
  // angle：4行程を ぜんぶで 2回転（0〜4π）
  const r = useRef({ auto: false, angle: 0, turn: 0, p: 0, stroke: 0, burn: false, spent: false, sprayAt: -1e9, count: 0, need: NEED, shown: 0, hand: 0, omega: 2.2, fuel: false, tried: false, drag: null, anim: null, done: false, msg: HINT[0] })
  const host = useRef(null), view = useRef(null), timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const sync = () => { const s = r.current; setUi({ auto: s.auto, stroke: s.stroke, count: s.count, msg: s.msg }) }
  const step = (n, msg) => { const s = r.current; s.stroke = n; s.msg = msg || HINT[n]; s.drag = null; sync() }

  useEffect(() => {
    try { view.current = createScene4(host.current, r) } catch { setFlat(true) }
    let id, prev = performance.now()
    const loop = now => {
      const dt = Math.min(.05, (now - prev) / 1000); prev = now
      const s = r.current
      if (s.auto) {
        let a = s.angle + s.omega * dt
        if (s.fuel && !s.burn && a >= TAU && a < 3 * PI) {   // 熱い空気に 燃料 → 火
          s.fuel = false; s.burn = true; s.spent = true; s.count += 1; s.omega = Math.min(3.6, s.omega + .25)
          se('pon'); onDiscover('don')
          s.msg = s.count >= NEED ? '出港《しゅっこう》だ！' : ['ドン！', 'ドドン！ いい 力《ちから》！', '熱《あつ》い 空気《くうき》で 火《ひ》が ついた！'][s.count % 3]
          if (s.count >= NEED) { s.done = true; se('ok'); timer.current = setTimeout(onClear, 2600) }
          sync()
        }
        if (a >= 3 * PI) s.burn = false
        if (a >= 4 * PI) { a -= 4 * PI; s.tried = false; s.spent = false; s.fuel = false }
        s.angle = a; s.turn = a % TAU; s.p = (1 - Math.cos(a)) / 2
        const n = Math.min(3, Math.floor(a / PI))
        if (n !== s.stroke) { s.stroke = n; sync() }
      } else {
        if (s.anim != null) {   // ドンの 力で ピストンが 下がる
          s.anim = Math.min(1, s.anim + dt * 1.4); s.p = s.anim
          if (s.anim >= 1) { s.anim = null; s.burn = false; step(3) }
        }
        const half = Math.acos(1 - 2 * s.p)
        s.turn = s.stroke === 0 || s.stroke === 2 ? half : TAU - half
      }
      if (host.current) { host.current.dataset.now = s.auto && !s.done && !s.tried && inWindow(s.angle) ? '1' : '0'; host.current.dataset.mode = s.auto ? 'auto' : 'hand' + s.stroke }
      view.current?.draw(now)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); view.current?.dispose(); view.current = null }
  }, [])

  const moveTo = np => {   // 手で ピストンを 動かす
    const s = r.current
    s.p = Math.max(0, Math.min(1, np))
    if (s.stroke === 0 && s.p >= .93) { s.p = 1; se('ok'); step(1) }
    else if (s.stroke === 1 && s.p <= .08) { s.p = 0; se('fire'); onDiscover('heat'); step(2) }
    else if (s.stroke === 3 && s.p <= .08) {
      s.p = 0; s.hand += 1; s.spent = false
      if (s.hand >= HAND) { s.auto = true; s.angle = 0; s.tried = false; se('ok'); step(0, '回《まわ》りだした！「ぎゅー」の おわりに タップ') }
      else { se('ok'); step(0, 'もう 1回《かい》！ 下《した》へ ひいて すう') }
    }
  }
  const tap = () => {
    const s = r.current
    if (s.done) return
    if (s.auto) {
      if (s.tried) return
      if (inWindow(s.angle)) { s.tried = true; s.fuel = true; s.sprayAt = performance.now(); se('push'); s.msg = 'プシュ！' }
      else { se('puff'); s.msg = '今《いま》は「' + STEPS[s.stroke] + '」。「ぎゅー」の おわりに！'; onDiscover('wait') }
      return sync()
    }
    if (s.stroke === 2 && s.anim == null) { s.sprayAt = performance.now(); s.burn = true; s.spent = true; s.anim = 0; se('pon'); onDiscover('don'); s.msg = 'ドン！ ピストンが おされた！'; sync() }
    else if (s.stroke === 1) { s.sprayAt = performance.now(); se('puff'); s.msg = 'まだ 熱《あつ》くない。上《うえ》まで ぎゅーっ！'; sync() }
  }
  const down = e => {
    const s = r.current
    if (s.done) return
    if (s.auto || s.stroke === 2) return tap()
    if (s.anim != null) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    s.drag = { y: e.clientY, p: s.p, travel: view.current?.travel() || 150, moved: false }
  }
  const move = e => {
    const s = r.current
    if (!s.drag || s.auto) return
    if (Math.abs(e.clientY - s.drag.y) > 10) s.drag.moved = true
    moveTo(s.drag.p + (e.clientY - s.drag.y) / s.drag.travel)
  }
  const up = () => { const s = r.current; if (s.drag && !s.drag.moved && s.stroke === 1) tap(); s.drag = null }
  const key = e => {   // キーボード用
    if ((e.key !== ' ' && e.key !== 'Enter') || e.repeat) return
    e.preventDefault()
    const s = r.current
    if (s.auto || s.stroke === 2) tap(); else if (s.anim == null) moveTo(s.stroke === 0 ? 1 : 0)
  }

  return (
    <>
      <p className="bubble" role="status"><T>{ui.msg}</T></p>
      <ol className="strokes">{STEPS.map((n, i) => <li key={n} aria-current={ui.stroke === i ? 'step' : undefined}>{n}</li>)}</ol>
      <div ref={host} className="stage stage3d engine" role="button" tabIndex="0" aria-label="ディーゼルエンジン" data-now="0" data-mode="hand0"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
        <span className="way long" aria-hidden="true"><span><i style={{ left: ui.count / NEED * 100 + '%' }}>🚢</i></span><b><T>島《しま》</T></b></span>
        {ui.auto && <span className="now" aria-hidden="true">プシュ！</span>}
        {!ui.auto && <span className="arrow" aria-hidden="true">{['👇', '👆', '💥', '👆'][ui.stroke]}</span>}
        {flat && <p className="note flat"><T>このスマホでは 3Dが 動《うご》きません。言葉《ことば》の 案内《あんない》に 合《あ》わせてね。</T></p>}
      </div>
      <p className="count boats" aria-label={`ドン ${ui.count}かい / ${NEED}かい`}>{Array.from({ length: NEED }, (_, i) => <span key={i}>{i < ui.count ? '💥' : '⚪️'}</span>)}</p>
    </>
  )
}
