import React, { Fragment } from 'react'
import { loadDefaultJapaneseParser } from 'budoux'
const parser = loadDefaultJapaneseParser()
// 「漢字《かんじ》」をルビにし、BudouXの区切りにだけ改行候補(wbr)を入れる
export function T({ children }) {
  const src = String(children)
  const parts = []; const re = /([\u3400-\u9fff々]+)《([^》]+)》/g
  let last = 0, m
  while ((m = re.exec(src))) {
    if (m.index > last) parts.push({ base: src.slice(last, m.index) })
    parts.push({ base: m[1], rt: m[2] }); last = re.lastIndex
  }
  if (last < src.length) parts.push({ base: src.slice(last) })
  const breaks = new Set(); let n = 0
  parser.parse(parts.map(p => p.base).join('')).forEach(c => { n += c.length; breaks.add(n) })
  let pos = 0
  return parts.map((p, i) => {
    const start = pos; pos += p.base.length
    if (p.rt) return <Fragment key={i}><ruby>{p.base}<rt>{p.rt}</rt></ruby>{breaks.has(pos) && <wbr />}</Fragment>
    const out = []; let s = 0
    for (let k = 1; k <= p.base.length; k++) if (breaks.has(start + k) || k === p.base.length) {
      out.push(p.base.slice(s, k)); if (breaks.has(start + k)) out.push(<wbr key={k} />); s = k
    }
    return <Fragment key={i}>{out}</Fragment>
  })
}
