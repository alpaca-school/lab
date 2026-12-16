import * as D from './src/data.js'
import fs from 'node:fs'
const K = /[㐀-鿿々〆ヶ]+/g
const skip = new Set(['ADULT', 'SOURCES'])
let bad = 0; const used = new Set()
function walk(v, path) {
  if (typeof v === 'string') {
    if (/^[a-z0-9_-]+$/i.test(v)) return
    let m; K.lastIndex = 0
    while ((m = K.exec(v))) { const after = v[m.index + m[0].length]; if (after !== '《') { bad++; console.log('NO RUBY:', path, JSON.stringify(m[0]), '…', v.slice(Math.max(0, m.index - 8), m.index + 10)) } else for (const ch of m[0]) used.add(ch) }
    // 《》の対応
    const o = (v.match(/《/g) || []).length, c = (v.match(/》/g) || []).length; if (o !== c) { bad++; console.log('BRACKET:', path) }
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, path + '[' + i + ']'))
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['pos', 'look', 'start', 'door', 'wants', 'color'].includes(k)) walk(x, path + '.' + k)
}
for (const [k, v] of Object.entries(D)) if (!skip.has(k)) walk(v, k)
// App.jsx の文字列
const app = fs.readFileSync('src/App.jsx', 'utf8').split('\n')
app.forEach((line, i) => {
  if (/^\s*\/\//.test(line) || /aria-label|title=/.test(line) && false) return
  const code = line.replace(/\/\/.*$/, '')
  for (const m of code.matchAll(/(['"`>])([^'"`<>]*[㐀-鿿][^'"`<>]*)/g)) {
    const str = m[2]; let mm; K.lastIndex = 0
    while ((mm = K.exec(str))) { if (str[mm.index + mm[0].length] !== '《') console.log('APP', i + 1, JSON.stringify(mm[0]), '…', str.slice(Math.max(0, mm.index - 6), mm.index + 8)); else for (const ch of mm[0]) used.add(ch) }
  }
})
console.log('bad data:', bad); console.log('kanji used:', [...used].join(''))
