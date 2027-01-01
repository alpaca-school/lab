// 「酒造りの分かれ道」のデータ。遊ぶ画面と同じ MATERIALS の工程と resultOf から組み立てる（別の表は持たない）
import { MATERIALS, DRINKS, resultOf } from './data.js';

// 工程を みじかい ことばに。あつめる・びんづめは どれも 同じなので ぶらさげない
function chip(s) {
  if (s.t === 'steam') return ['むす', 0];
  if (s.t === 'koji') return [s.kind === 'kuro' ? '{黒|くろ}こうじで あまく' : '{黄|き}こうじで あまく', 1];
  if (s.t === 'sprout') return ['{芽|め}を {出|だ}して あまく', 1];
  if (s.t === 'skip') return ['はじめから あまい', 1];
  if (s.t === 'stir') return ['はっこう', 2];
  if (s.t === 'distill') return ['じょうりゅう', 3];
  if (s.t === 'age') return ['ねかせる', 4];
  if (s.t === 'aroma') return ['{香|かお}りを つける', 4];
  if (s.t === 'press' && s.mode !== 'bottle') return [s.mode === 'sap' ? 'しるを くむ' : 'しぼる', 4];
  return null;
}

function walk(mat, list, choices) {
  const chips = [];
  for (const s of list) {
    if (s.t === 'fork') return { chips, ask: s.say, options: s.options.map(o => ({ label: o.label, node: walk(mat, o.then(), { ...choices, ...o.set }) })) };
    const c = chip(s); if (c) chips.push(c);
  }
  return { chips, id: resultOf(mat, choices) };
}

export const leaves = node => node.options ? node.options.flatMap(o => leaves(o.node)) : [node.id];
export const TREE = MATERIALS.map(m => {
  const root = walk(m.id, m.steps(), {});
  return { mat: m, root, ids: [...new Set(leaves(root))] };
});
export const REACHABLE = [...new Set(TREE.flatMap(t => t.ids))];
export const GIN_FROM = TREE.filter(t => t.ids.includes('gin')).map(t => t.mat);
export const ALL = DRINKS.map(d => d.id);
