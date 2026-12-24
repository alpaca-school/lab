import { build } from 'esbuild'
import fs from 'node:fs'
const r = await build({ entryPoints: ['src/app.jsx'], bundle: true, minify: true, write: false, jsx: 'automatic', loader: { '.svg': 'text' }, define: { 'process.env.NODE_ENV': '"production"' } })
const lab = process.env.LAB === '1'
// アーティファクト版はラボ共通CSSが無いので、同じ「一覧ボタン非表示」をここで入れる
const css = fs.readFileSync('src/style.css', 'utf8') + (lab ? '' : 'a[href="https://lab.alpaca-school.okinawa/"]{display:none!important}')
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script')
fs.writeFileSync(lab ? 'lab.html' : 'index.html', `<!doctype html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${lab ? '' : '<meta name="robots" content="noindex">'}<meta name="theme-color" content="#0c1236"><title>ほしあかり合唱団</title><meta name="claude:search" content="夜の島で指で光をなぞり、眠る仲間を起こすと合唱が育つ、子ども向けのスマホ用パズルゲーム。4人の仲間が起きるごとに楽器の音がふえていく。クリア後に平和を考える短いお話がある。"><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`)
