import { build } from 'esbuild';
import fs from 'fs';
// ゲーム本体(React)を game.js に、ゲームのCSSを game.css に出力する（どちらもGitに入れる）
const r = await build({ entryPoints: ['src/main.jsx'], bundle: true, write: false, format: 'iife', jsx: 'automatic', minify: true, define: { 'process.env.NODE_ENV': '"production"' }, target: ['es2020'] });
fs.writeFileSync('game.js', r.outputFiles[0].text);
fs.copyFileSync('src/style.css', 'game.css');
console.log('built', fs.statSync('game.js').size);
