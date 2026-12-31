// 使い方: npm i react@18.3.1 react-dom@18.3.1 budoux@0.8.4 esbuild && node source/build.mjs
import * as esbuild from 'esbuild'
import fs from 'node:fs'
const dir = new URL('.', import.meta.url).pathname
const out = await esbuild.build({ entryPoints: [dir + 'src/App.jsx'], bundle: true, minify: true, write: false, jsx: 'automatic',
  loader: { '.svg': 'dataurl' }, define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'inline',
  nodePaths: [process.env.NODE_PATH || dir + '../../node_modules'] })
const js = out.outputFiles[0].text.replace(/<\/script/g, '<\\/script')
const css = fs.readFileSync(dir + 'src/style.css', 'utf8')
fs.writeFileSync(dir + '../index.html', `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#fff6e3">
<title>ぎゅっ！ポン！しまエンジン</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>
`)
