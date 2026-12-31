import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['src/app.jsx'], bundle: true, minify: true, write: false, format: 'iife', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', charset: 'utf8', loader: { '.svg': 'dataurl' } });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
const css = fs.readFileSync('src/style.css', 'utf8');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', `<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#2f4f8a"><title>しまのさけぐら</title><link rel="stylesheet" href="../lab-common/lab-common.css?v=20261204"><meta name="claude:search" content="泡盛・日本酒・ラム・ジン・ウイスキー・テキーラの作り方の流れを、指で操作して学ぶ3Dの学習ゲームです。工程のちがいを比べ、島の未来を選びます。飲酒ではなく仕事と文化を扱います。"><link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏺</text></svg>"><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log((fs.statSync('dist/index.html').size / 1024 | 0) + 'KB');
