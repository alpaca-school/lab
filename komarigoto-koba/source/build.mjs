// npm install && npm run build → ../index.html（1ファイル）
import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const dir = fileURLToPath(new URL('.', import.meta.url))
const r = await build({ entryPoints: [dir + 'src/main.jsx'], bundle: true, minify: true, format: 'iife', target: 'safari15', write: false,
  nodePaths: [process.env.NODE_PATH || dir + 'node_modules'], define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'eof' })
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const css = readFileSync(dir + 'src/style.css', 'utf8')
writeFileSync(dir + '../index.html', `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>こまりごと はつめい工場（仮題）</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
<link rel="stylesheet" href="../lab-common/lab-common.css?v=20261204"><link rel="icon" href="icon.svg"><style>${css}</style></head>
<body><div id="root"></div><noscript>このゲームは JavaScript を オンにして あそんでね。</noscript><script>${js}</script></body></html>`)
