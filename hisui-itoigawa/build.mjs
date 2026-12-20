import { build } from 'esbuild';
import fs from 'fs';
const css = fs.readFileSync('src/style.css', 'utf8');
const meta = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no"><title>ひすいのつぶ、ちじょうへ！ — 糸魚川ヒスイの旅（試作）</title>
<meta name="claude:search" content="スマホ縦画面で遊ぶ、ヒスイの小さな粒が主役の短いアクションゲームの試作。深い海の底から蛇紋岩の道をのぼり、フォッサマグナの溝をジャンプで越え、姫川の河原でヒスイを石ひろいで見つける。糸魚川のヒスイ・蛇紋岩・フォッサマグナを遊びながら知る、子ども向けの学習ゲーム。">`;
const common = { entryPoints: ['src/main.jsx'], bundle: true, write: false, format: 'iife', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, target: ['es2020'] };
fs.mkdirSync('dist', { recursive: true });
// A: multi-file (unminified) for publishing
const a = await build({ ...common, minify: false });
fs.writeFileSync('dist/game.js', a.outputFiles[0].text);
fs.writeFileSync('dist/style.css', css);
fs.writeFileSync('dist/index.html', `<!DOCTYPE html>\n<html lang="ja"><head>${meta}<link rel="stylesheet" href="style.css"></head><body><div id="root"></div><script src="game.js"></script></body></html>\n`);
// B: single-file (minified) for offline play
const b = await build({ ...common, minify: true });
const js = b.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
fs.writeFileSync('dist/single.html', `<!DOCTYPE html>\n<html lang="ja"><head>${meta}<style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log('built', fs.statSync('dist/game.js').size, fs.statSync('dist/single.html').size);
