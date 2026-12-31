import React, { useEffect, useRef, useState } from 'react'
import { T } from './text.jsx'
import { se } from './audio.js'
import { createScene2 } from './scene2.js'

export const NEED = 8                       // 島に つくまでの 成功の回数
const TAU = Math.PI * 2, BASE = TAU / 2.8, MAX = TAU / 1.6   // まわる速さ（ラジアン/秒）
const WINDOW = 1.9                          // 上を すぎてから 火が つけられる はば

export default function Engine({ onClear, onDiscover }) {
  const [count, setCount] = useState(0)
  const [msg, setMsg] = useState('上《うえ》から 下《さ》がる とき、ポン！')
  const [flat, setFlat] = useState(false)
  const r = useRef({ angle: Math.PI, speed: 1, omega: BASE, spin: 0, boat: 0, shown: 0, kind: '', at: -1e9, used: false, count: 0, done: false })
  const host = useRef(null)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    let view = null, id, prev = performance.now()
    try { view = createScene2(host.current, r) } catch { setFlat(true) }
    const loop = now => {
      const dt = Math.min(.05, (now - prev) / 1000); prev = now
      const s = r.current, before = s.angle
      s.omega += (BASE - s.omega) * dt * .25
      s.angle = (s.angle + s.omega * dt) % TAU
      s.speed = s.omega / BASE; s.spin += s.omega * dt * 4
      if (before < Math.PI && s.angle >= Math.PI) s.used = false   // 下を すぎたら 次《つぎ》の 1回
      const ready = !s.used && !s.done && s.angle < WINDOW
      if (host.current) host.current.dataset.now = ready ? '1' : '0'
      view?.draw(now)
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); view?.dispose() }
  }, [])

  const tap = () => {
    const s = r.current
    if (s.used || s.done) return
    s.used = true; s.at = performance.now()
    if (s.angle < WINDOW) {
      s.kind = 'good'; s.omega = Math.min(MAX, s.omega + .55)
      s.count += 1; s.boat = s.count / NEED; setCount(s.count); se('fire'); onDiscover('good')
      setMsg(s.count >= NEED ? '島《しま》に 着《つ》いた！' : ['ポン！ ぐるん！', 'いいね！ 船《ふね》が 進《すす》む！', 'その 調子《ちょうし》！'][s.count % 3])
      if (s.count >= NEED) { s.done = true; se('ok'); timer.current = setTimeout(onClear, 2200) }
    } else {
      se('puff')
      if (s.angle > Math.PI) { s.kind = 'early'; s.omega = Math.max(BASE * .7, s.omega - .6); onDiscover('early'); setMsg('ガクッ！ 早《はや》すぎ。上《うえ》に 来《き》てから！') }
      else { s.kind = 'late'; onDiscover('late'); setMsg('ぷすん。おそかった。次《つぎ》は いける！') }
    }
  }

  return (
    <>
      <p className="bubble" role="status"><T>{msg}</T></p>
      <div ref={host} className="stage stage3d engine" role="button" tabIndex="0" aria-label="エンジン。ピストンが下がりはじめたら タップ" data-now="0"
        onPointerDown={tap} onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); tap() } }}>
        <span className="way long" aria-hidden="true"><span><i style={{ left: count / NEED * 100 + '%' }}>⛵</i></span><b><T>島《しま》</T></b></span>
        <span className="now" aria-hidden="true"><T>今《いま》！</T></span>
        {flat && <p className="note flat"><T>このスマホでは 3Dが 動《うご》きません。「今《いま》！」が 出《で》たら タップしてね。</T></p>}
      </div>
      <p className="count boats" aria-label={`すすんだ ${count}かい / ${NEED}かい`}>{Array.from({ length: NEED }, (_, i) => <span key={i}>{i < count ? '🔥' : '⚪️'}</span>)}</p>
    </>
  )
}
