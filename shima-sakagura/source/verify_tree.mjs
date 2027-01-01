// 分かれ道の検証：工程データを すべてたどり、17種類に とどくこと と resultOf との一致を 確かめる
import fs from 'fs';
import assert from 'assert/strict';
import { MATERIALS, DRINKS, resultOf } from './src/data.js';
import { TREE, REACHABLE, GIN_FROM } from './src/tree.js';

// tree.js とは別に、遊ぶ画面の next() と同じ進み方で 全ルートを たどる
const routes = [];
for (const m of MATERIALS) (function play(list, n, c, picks) {
  if (n >= list.length) { routes.push({ mat: m.id, picks, id: resultOf(m.id, c) }); return; }
  const s = list[n];
  if (s.t !== 'fork') return play(list, n + 1, c, picks);
  s.options.forEach((o, i) => play([...list.slice(0, n + 1), ...o.then()], n + 1, { ...c, ...o.set }, [...picks, i]));
})(m.steps(), 0, {}, []);

const treeRoutes = [];
for (const t of TREE) (function go(node, picks) {
  if (node.options) node.options.forEach((o, i) => go(o.node, [...picks, i]));
  else treeRoutes.push({ mat: t.mat.id, picks, id: node.id });
})(t.root, []);

assert.deepEqual(treeRoutes, routes, '樹形図と 遊ぶ画面の 分かれ道が ちがう');
assert.equal(DRINKS.length, 17);
assert.deepEqual([...REACHABLE].sort(), DRINKS.map(d => d.id).sort(), '17種類すべてには とどかない');
for (const t of TREE) for (const id of t.ids) { const d = DRINKS.find(x => x.id === id); assert.ok(d.mat === t.mat.id || d.mat === 'any', `${id} の材料が ちがう`); }
assert.deepEqual(GIN_FROM.map(m => m.id), ['rice', 'cane', 'barley', 'grape', 'pine']);
// 画面の「あまくする やり方」が 工程データと 合うこと
const view = fs.readFileSync('src/TreeView.jsx', 'utf8');
for (const m of MATERIALS) {
  const types = treeTypes(m);
  const line = view.match(new RegExp(`${m.id}: '([^']*)'`))[1];
  if (types.has('koji')) assert.match(line, /こうじ/);
  if (types.has('sprout')) assert.match(line, /芽/);
  if (types.has('skip')) assert.match(line, /はじめから あまい/);
}
function treeTypes(m) { const out = new Set(); (function walk(list) { for (const s of list) { out.add(s.t); if (s.t === 'fork') s.options.forEach(o => walk(o.then())); } })(m.steps()); return out; }

console.log(`全 ${routes.length} ルート → ${REACHABLE.length} 種類（樹形図と一致）`);
for (const d of DRINKS) console.log(d.id.padEnd(11), routes.filter(r => r.id === d.id).map(r => `${r.mat}[${r.picks}]`).join(' '));
