#!/bin/sh
# 使い方（リポジトリ直下で）: NODE_PATH=<node_modules の場所> sh mirai-yamahoko-opus/build.sh [1ファイル版の出力先]
# 必要: react@18.3.1 react-dom@18.3.1 three@0.160.1 esbuild
set -e
"${NODE_PATH:-node_modules}/.bin/esbuild" mirai-yamahoko-opus/src/main.jsx --bundle --minify --format=iife --target=safari15 --legal-comments=eof '--define:process.env.NODE_ENV="production"' --outfile=mirai-yamahoko-opus/game.js
[ -z "$1" ] || node - "$1" <<'JS'
const fs = require('fs'), d = 'mirai-yamahoko-opus/', r = f => fs.readFileSync(f, 'utf8'), uri = f => 'data:image/svg+xml;base64,' + fs.readFileSync(d + f).toString('base64')
const js = r(d + 'game.js').split('./sarabanji.svg').join(uri('sarabanji.svg')).replace(/<\/script/gi, '<\\/script'), core = r(d + 'lab-core.js').replace(/<\/script/gi, '<\\/script')
fs.writeFileSync(process.argv[2], `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>ひけ！みらいの やまほこ（Opus版・見くらべ用）</title>
<meta name="claude:search" content="京都の山鉾を組んで、飾って、みんなでひき、辻回しをする3Dの子ども向け学習ゲーム。最後に沖縄の町で、未来に残したいものをのせた「みらい鉾」を走らせる。スマホの指1本で遊ぶ。見くらべ用の試作版。">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#2b3f7a"><link rel="icon" href="${uri('icon.svg')}">
<style>${r('lab-common/lab-common.css')}\n${r(d + 'game.css')}</style></head><body><div id="game-root"></div><noscript>このゲームは JavaScript を オンにして あそんでね。</noscript>
<script>${core}</script><script>${js}</script></body></html>`)
JS
