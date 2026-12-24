import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as A from './audio.js'
import { plain } from './data.js'
export const game = { stage: null } // 3Dの 舞台。WebGLが つかえない ときは null の まま（ボタンだけで あそべる）
export const S = f => { if (game.stage) return f(game.stage) }

// ルビつきの 文。文は 分かち書きなので、空白で 改行する（BudouX は「は/こぼう」の ように 切れたため つかわない）
export function T({ s, long, as: Tag = 'span', ...p }) {
  const r = useRef(null)
  useLayoutEffect(() => { window.LabCore.renderRubyText(r.current, s.replace(/\{([^|}]+)\|([^}]+)\}/g, '\u2060$1《$2》'), {}) }, [s, long])
  return <Tag ref={r} {...p} />
}
export const Btn = ({ s, go, className = '', children, onClick, quiet, ...p }) => <button type="button" data-go={go} className={'btn ' + className} onClick={e => { A.unlock(); if (!quiet) A.sfx('tap'); onClick?.(e) }} {...p}>{children}{s && <T s={s} />}</button>

/* 絵文字に たよらない 線画の アイコン */
const P = {
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z', sound: 'M4 9v6h4l5 4V5L8 9zM16 9q2 3 0 6M18.5 6.5q4 5.5 0 11', mute: 'M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6',
  talk: 'M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5', back: 'M14 5l-7 7 7 7', people: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16.5 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M2.5 20q0-7 5.5-7t5.5 7zM15 20q0-3-1-5 6-2 7.500 5z', book: 'M4 5q4-2 8 1 4-3 8-1v14q-4-2-8 1-4-3-8-1zM12 6v14',
  umi: 'M3 9q3-3 6 0t6 0 6 0M3 15q3-3 6 0t6 0 6 0', kotoba: 'M4 5h16v11h-9l-4 4v-4H4zM9 10.500h.01M12 10.500h.01M15 10.500h.01', matsuri: 'M5 8q7-4 14 0v8q-7 4-14 0zM5 8q7 4 14 0M8 9.500v8M16 9.500v8M12 10v8', mori: 'M12 3 6 11h3l-4 6h14l-4-6h3zM12 17v4', yui: 'M3 12l4-4 5 3 5-3 4 4-6 6-3 2-3-2z', heiwa: 'M4 14q5 1 7-4 2-6 8-6-1 3-3 4 0 8-7 9l-3 3v-3q-2-1-2-3z',
  nami: 'M3 9q3-3 6 0t6 0 6 0M3 15q3-3 6 0t6 0 6 0', hana: 'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6M12 9q-3-6 0-6t0 6M15 11q6-3 6 0t-6 2M13.500 14.500q5 5 2 6t-4-5M10 14.500q-5 5-2 6t4-5M9 11q-6-3-6 0t6 2', tori: 'M4 14q5 1 7-4 2-6 8-6-1 3-3 4 0 8-7 9l-3 3v-3q-2-1-2-3z', niji: 'M3 18a9 9 0 0 1 18 0M7 18a5 5 0 0 1 10 0M11 18a1 1 0 0 1 2 0',
  tsuki: 'M15 4a8.500 8.500 0 1 0 5 12A8 8 0 0 1 15 4z', taiyo: 'M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', hoshi: 'M12 3l2.700 6 6.300.700-4.700 4.300 1.300 6.500-5.600-3.200-5.600 3.200 1.300-6.500L3 9.700 9.300 9z', check: 'M5 13l5 5 9-11',
}
export const Ic = ({ n, s = 24 }) => <svg className="ic" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>
export const Stamp = ({ on, i }) => <svg className={'chimaki' + (on ? ' on' : '')} viewBox="0 0 64 64" aria-hidden="true"><path className="leaf" d="M32 4Q48 26 40 58 32 64 24 58 16 26 32 4z" /><path className="leaf2" d="M32 6q-3 26-2 52M32 6q7 24 5 52" />{[24, 32, 40, 48].map(y => <path key={y} className="tie" d={`M21 ${y}q11 5 22 0`} />)}<circle className="red" cx="32" cy="15" r="6" /></svg>

// 3Dの 上の さわれる 面。HUDと 下の 板の あいだ だけ
export function Touch({ label, onDown, onMove, onUp, children }) {
  const on = useRef(false), app = document.querySelector('.app')
  return createPortal(<div className="touch" role="application" aria-label={label}
    onPointerDown={e => { A.unlock(); on.current = true; try { e.currentTarget.setPointerCapture(e.pointerId) } catch {} onDown?.(e.clientX, e.clientY) }}
    onPointerMove={e => { if (on.current) onMove?.(e.clientX, e.clientY) }}
    onPointerUp={e => { if (on.current) { on.current = false; onUp?.(e.clientX, e.clientY) } }} onPointerCancel={() => { on.current = false; onUp?.(null) }}>{children}</div>, app)
}
// 3Dの 場所に ついて うごく 目じるし
export function Pin3({ at, className = '', children, edge = 8, ...p }) {
  const r = useRef(null), f = useRef(at); f.current = at
  useEffect(() => S(st => st.onFrame(() => { const el = r.current; if (!el) return; const v = f.current(st); if (!v) { el.style.visibility = 'hidden'; el.style.transform = 'none'; return } const [x, y, ok] = st.project(v); const w = el.offsetWidth / 2 + edge, W = st.canvas.clientWidth; const inb = ok && x > -20 && x < W + 20 && y > -20 && y < st.canvas.clientHeight && (!className.includes('label') || y > 100); el.style.visibility = inb ? '' : 'hidden'; el.style.pointerEvents = inb ? '' : 'none'; el.style.transform = !inb ? 'none' : `translate(${Math.max(w, Math.min(W - w, x))}px,${y}px) translate(-50%,-50%)` })), [])
  return createPortal(<div ref={r} className={'pin3 ' + className} {...p}>{children}</div>, document.querySelector('.app'))
}
export const near = (st, v, x, y, d) => { const [a, b] = st.project(v), r = st.canvas.getBoundingClientRect(); return Math.hypot(a + r.left - x, b + r.top - y) < d }
export const Hand = ({ kind }) => <svg className={'hand ' + kind} viewBox="0 0 48 56" aria-hidden="true"><path d="M17 30V9a5 5 0 0 1 10 0v15l12 4q5 2 4 8l-2 10q-1 7-8 7H22q-5 0-8-5L6 34q-1-5 4-5 3 0 7 5z" /></svg>

// 下の 板。高さを カメラへ つたえる
export function Panel({ children, say, className = '' }) {
  const r = useRef(null), sc = useRef(null), [more, setMore] = useState(false)
  useLayoutEffect(() => {
    const el = r.current, app = el.closest('.app')
    const f = () => { app.style.setProperty('--panel', el.offsetHeight + 'px'); S(st => st.insets(app.querySelector('.hud')?.offsetHeight || 56, el.offsetHeight)); const b = sc.current; setMore(b.scrollHeight - b.clientHeight - b.scrollTop > 6) }
    f(); const ro = new ResizeObserver(f); ro.observe(el); ro.observe(sc.current.firstChild); return () => ro.disconnect()
  })
  useEffect(() => { sc.current.scrollTop = 0; window.__say = say }, [say])
  return <section className={'panel ' + className} ref={r}><div className="pbody" ref={sc} onScroll={e => setMore(e.currentTarget.scrollHeight - e.currentTarget.clientHeight - e.currentTarget.scrollTop > 6)}><div className="pin">{say && <T as="p" className="say" s={say} long aria-live="polite" />}{children}</div></div>
    {more && <button type="button" className="more show" onClick={() => sc.current.scrollBy({ top: 160, behavior: 'smooth' })}>▼ つづき</button>}</section>
}
// 読む ページ
export function Page({ title, children, foot, className = '' }) {
  const r = useRef(null), [more, setMore] = useState(false)
  const f = () => { const b = r.current; if (b) setMore(b.scrollHeight - b.clientHeight - b.scrollTop > 6) }
  useLayoutEffect(() => { f(); const ro = new ResizeObserver(f); ro.observe(r.current); ro.observe(r.current.firstChild); return () => ro.disconnect() }, [])
  return <main className={'page ' + className}><div className="read" ref={r} onScroll={f}><div className="inner">{title && <T as="h2" s={title} tabIndex={-1} />}{children}</div></div>
    {more && <button type="button" className="more show" onClick={() => r.current.scrollBy({ top: r.current.clientHeight * .7, behavior: 'smooth' })}>▼ <T s="{下|した}に つづきが あるよ" /></button>}
    <footer>{foot}</footer></main>
}
export const Meter = ({ v, n }) => <div className="meter" role="img" aria-label={`${v} / ${n}`}>{Array.from({ length: n }, (_, i) => <i key={i} className={i < v ? 'on' : ''} />)}</div>
export { plain }
