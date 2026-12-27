import { loadDefaultJapaneseParser } from 'budoux'
const parser = loadDefaultJapaneseParser()
// 分かち書きの 空白で 折り返す。空白のない 長い ところだけ BudouX で 区切る（「さが/そう」のような 切れ方を ふせぐ）
const br = (s, k) => s.split(/( )/).flatMap((w, j) => w.length < 9 ? [w] : parser.parse(w).flatMap((p, i) => i ? [<wbr key={k + 'w' + j + '-' + i} />, p] : [p]))
// {漢字|かな} → ruby
export function R({ t }) {
  const out = []; const re = /\{([^|}]+)\|([^}]+)\}/g; let c = 0, m
  while ((m = re.exec(t))) {
    if (m.index > c) out.push(...br(t.slice(c, m.index), c))
    out.push(<ruby key={m.index}>{m[1]}<rt>{m[2]}</rt></ruby>); c = re.lastIndex
  }
  if (c < t.length) out.push(...br(t.slice(c), c))
  return <span className="jp">{out}</span>
}
