import { loadDefaultJapaneseParser } from 'budoux'
const parser = loadDefaultJapaneseParser()
const RE = /\{([^|}]+)\|([^}]+)\}/g
// {漢字|かな} → ruby。文は 分かち書きなので、空白の ところだけで 行を かえる（「お」と「日さま」が 分かれない）。
// 長い まとまりだけ BudouX の 文節で かえてよい。
function piece(s) {
  const out = []; let c = 0, m; RE.lastIndex = 0
  while ((m = RE.exec(s))) { if (m.index > c) out.push(s.slice(c, m.index)); out.push([m[1], m[2]]); c = RE.lastIndex }
  if (c < s.length) out.push(s.slice(c)); return out
}
const show = (x, k) => typeof x === 'string' ? x : <ruby key={k}>{x[0]}<rt>{x[1]}</rt></ruby>
export function R({ t }) {
  return <span className="jp">{t.split(' ').map((w, i) => {
    const ps = piece(w), n = ps.reduce((a, x) => a + (typeof x === 'string' ? x : x[0]).length, 0)
    const body = n > 11 ? ps.flatMap((x, k) => typeof x === 'string' ? parser.parse(x).flatMap((y, j) => j ? [<wbr key={k + '-' + j} />, y] : [y]) : [show(x, k)]) : ps.map(show)
    return [i ? ' ' : '', n > 11 ? <span key={i}>{body}</span> : <span key={i} className="nb">{body}</span>]
  })}</span>
}
