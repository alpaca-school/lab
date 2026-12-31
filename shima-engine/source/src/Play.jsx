import React, { useEffect, useRef, useState } from 'react'
import { T } from './text.jsx'
import { se } from './audio.js'
import { createScene } from './scene.js'

export const GOALS = ['かまど', 'ランタン', '港《みなと》の かがり火《び》']
const TAU = 0.25   // 熱がにげる速さ

export default function Play({ onClear, onDiscover }) {
  const [p, setP] = useState(0)          // おしこんだ量 0..1
  const [heat, setHeat] = useState(0)    // 熱さ 0..100
  const [lit, setLit] = useState(0)
  const [phase, setPhase] = useState('ready')  // ready | fire | puff
  const [msg, setMsg] = useState('下《した》へ 勢《いきお》いよく シュッ！')
  const r = useRef({ p: 0, heat: 0, t: 0, drag: null, peak: 0, miss: 0, lock: false, lit: 0, phase: 'ready' })
  const host = useRef(null), view = useRef(null)
  const [flat, setFlat] = useState(false)   // 3Dが使えない端末用
  r.current.phase = phase
  useEffect(() => {
    try { view.current = createScene(host.current, r) } catch { setFlat(true); return }
    return () => view.current.dispose()
  }, [])
  const timers = useRef([])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // 熱は時間がたつと まわりに にげる
  useEffect(() => {
    let id, prev = performance.now()
    const loop = now => {
      const dt = Math.min(0.1, (now - prev) / 1000); prev = now
      const s = r.current
      if (!s.lock) {
        if (!s.drag && s.p > 0) { s.p = Math.max(0, s.p - dt * 3); setP(s.p) }
        if (now - s.t > 30 && s.heat > 0.5) { s.heat *= Math.exp(-dt / TAU); setHeat(s.heat) }
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [])

  const push = (np, now) => {
    const s = r.current
    if (s.lock) return
    const dp = np - s.p
    const dt = Math.max(0.016, (now - s.t) / 1000)
    s.heat *= Math.exp(-dt / TAU)
    // 1回の移動が大きいときも、移動中ににげる熱を考える
    s.heat = Math.max(0, Math.min(100, s.heat + dp * 120 * (dp > 0 ? (TAU / dt) * (1 - Math.exp(-dt / TAU)) : 1)))
    s.p = np; s.t = now; s.peak = Math.max(s.peak, s.heat)
    setP(np); setHeat(s.heat)
    const need = s.miss >= 3 ? 52 : 64   // 3回続けてつかないときは、少しつきやすくする
    if (np >= 0.85 && s.heat >= need) ignite()
  }

  const ignite = () => {
    const s = r.current
    s.lock = true; s.drag = null; s.miss = 0
    setPhase('fire'); setHeat(100); se('fire'); onDiscover('fire')
    setMsg('ポッ！ 火《ひ》が ついた！')
    later(() => {
      s.lit += 1; setLit(s.lit); se('ok')
      setMsg(GOALS[s.lit - 1] + 'に 明《あ》かりが ともった！')
    }, 900)
    later(() => {
      if (s.lit >= GOALS.length) return onClear()
      s.lock = false; s.p = 0; s.heat = 0; s.peak = 0
      setP(0); setHeat(0); setPhase('ready')
      setMsg('次《つぎ》は ' + GOALS[s.lit] + '！')
    }, 2400)
  }

  const release = () => {
    const s = r.current
    if (!s.drag) return
    s.drag = null
    if (s.lock) return
    if (s.p < 0.2) return
    s.miss += 1; setPhase('puff'); se('puff')
    if (s.p < 0.85) { setMsg('ぷすん。下《した》まで ぐっと！'); onDiscover('half') }
    else { setMsg('ぷすん。もっと 速《はや》く シュッ！'); onDiscover('slow') }
    s.peak = 0
    later(() => setPhase(ph => (ph === 'puff' ? 'ready' : ph)), 700)
  }

  const down = e => {
    const s = r.current
    if (s.lock) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    s.drag = { y: e.clientY, p: s.p, travel: view.current?.travel() || host.current.clientHeight * .33 }; s.t = e.timeStamp; setPhase('ready'); se('push')
  }
  const move = e => {
    const s = r.current
    if (!s.drag) return
    const np = Math.max(0, Math.min(1, s.drag.p + (e.clientY - s.drag.y) / s.drag.travel))
    push(np, e.timeStamp)
  }
  const key = e => {   // キーボード用：スペースで シュッ
    if ((e.key === ' ' || e.key === 'Enter') && !r.current.lock) {
      e.preventDefault(); r.current.drag = {}; r.current.t = e.timeStamp - 80; push(1, e.timeStamp)
    }
  }

  const h = heat / 100
  const color = `rgb(${Math.round(120 + 135 * h)},${Math.round(195 - 105 * h)},${Math.round(245 - 210 * h)})`

  return (
    <>
      <p className="bubble" role="status"><T>{msg}</T></p>
      <div ref={host} className="stage stage3d" role="button" tabIndex="0" aria-label="ファイヤーピストン。下へ すばやく ひっぱる"
        onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={release} onKeyDown={key} data-qa-target>
        <span className="say3d">{phase === 'fire' ? 'はっ！' : phase === 'puff' ? 'むにゃ？' : 'ぐう…'}</span>
        <span className="meter" aria-hidden="true"><i style={{ height: heat + '%', background: color }} /><b /></span>
        <span className="meterName" aria-hidden="true"><T>熱《ねつ》</T></span>
        {phase === 'ready' && lit === 0 && p < .05 && <span className="guide3d" aria-hidden="true">👇</span>}
        {flat && <p className="note flat"><T>このスマホでは 3Dが 動《うご》きません。ここを 下《した》へ 素早《すばや》く なぞってね。</T></p>}
      </div>
      <p className="count" aria-label={`あかり ${lit}こ`}>{GOALS.map((g, i) => <span key={g}>{lit > i ? '🔥' : '⚪️'}</span>)}</p>
    </>
  )
}
