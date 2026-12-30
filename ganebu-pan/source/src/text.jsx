import React from 'react'
import { Parser } from '../node_modules/budoux/module/parser.js'
import { model } from '../node_modules/budoux/module/data/models/ja.js'
// 記法：{漢字|かな}。短いUI文は T、長い文は Long（BudouXで意味の切れ目だけ改行。第2版 §29）
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g
export const plain = s => String(s).replace(RUBY, '$2')
const tokens = s => {
  const out = []; let i = 0
  for (const m of String(s).matchAll(RUBY)) { if (m.index > i) out.push([s.slice(i, m.index)]); out.push([m[1], m[2]]); i = m.index + m[0].length }
  if (i < s.length) out.push([s.slice(i)])
  return out
}
const R = ({ b, r }) => <ruby>{b}<rt>{r}</rt></ruby>
export const T = ({ t }) => <>{tokens(String(t)).map(([b, r], i) => r ? <R key={i} b={b} r={r} /> : b)}</>
let parser
export function Long({ t }) {
  const tk = tokens(String(t)); let cuts = new Set()
  try {
    parser ||= new Parser(model)
    let n = 0; parser.parse(tk.map(x => x[0]).join('')).forEach(p => { n += p.length; cuts.add(n) })
  } catch { /* 失敗しても本文は そのまま読める */ }
  let pos = 0
  return <>{tk.map(([b, r], i) => {
    const start = pos; pos += b.length
    if (r) return <React.Fragment key={i}><R b={b} r={r} />{cuts.has(pos) ? '\u200b' : ''}</React.Fragment>
    return [...b].map((c, k) => c + (cuts.has(start + k + 1) ? '\u200b' : '')).join('')
  })}</>
}
