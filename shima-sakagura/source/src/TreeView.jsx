import React, { useState } from 'react';
import { DRINKS } from './data.js';
import { TREE, GIN_FROM, ALL } from './tree.js';

const byId = Object.fromEntries(DRINKS.map(d => [d.id, d]));
// あまくする やり方（材料ごとの ちがい）。tools の検証で 工程データと てらし合わせる
export const SWEET = { rice: 'こうじで あまくする', barley: '{芽|め}の {力|ちから}で あまくする', cane: 'はじめから あまい', grape: 'はじめから あまい', pine: 'はじめから あまい', agave: 'しるは はじめから あまい／しんは むす' };

export default function TreeView({ made, R, onMake, tap }) {
  const [open, setOpen] = useState(() => matchMedia('(min-width: 900px)').matches ? TREE.map(t => t.mat.id) : []);
  const [names, setNames] = useState(false);
  const [sel, setSel] = useState(null);
  const all = open.length === TREE.length;
  const has = id => made.includes(id);
  const flip = id => { tap(); setSel(null); setOpen(open.includes(id) ? open.filter(x => x !== id) : [...open, id]); };

  const leaf = (node, mat, key) => {
    const d = byId[node.id], found = has(node.id), on = sel === key;
    return <div>
      <button type="button" className={'leaf ' + (found ? 'got' : 'yet')} data-drink={node.id} aria-expanded={on} onClick={() => { tap(); setSel(on ? null : key); }}>
        <span className="mark" style={found ? { background: d.color } : null} aria-hidden="true">{found ? '✓' : '？'}</span>
        <span className="nm">{found || names ? <R t={d.name} /> : '？？？'}{!found && <small><R t="{未発見|みはっけん}" /></small>}</span>
      </button>
      {on && <div className="leaf-note">
        <p><R t={found ? d.point : node.id === 'gin' ? 'まだ {見|み}つけていないよ。じょうりゅうした あとの {道|みち}を ためそう。' : 'まだ {見|み}つけていないよ。この {道|みち}を たどって {作|つく}ろう。'} /></p>
        <button type="button" className="btn sub" onClick={() => onMake(mat.id)}><span>{mat.icon} <R t={`${mat.name}から {作|つく}る`} /></span></button>
      </div>}
    </div>;
  };
  const draw = (node, mat, key) => <>
    {node.chips.length > 0 && <div className="chips">{node.chips.map(([t, k], i) => <span key={i} className={'chip k' + k}><R t={t} /></span>)}</div>}
    {node.options
      ? <><p className="ask">🔀 <R t={node.ask} /></p>
        <ul className="branch">{node.options.map((o, i) => <li key={i}><p className="way"><R t={o.label} /></p>{draw(o.node, mat, key + '.' + i)}</li>)}</ul></>
      : leaf(node, mat, key)}
  </>;

  return <div className="tree">
    <p className="tally" role="status"><R t="{見|み}つけた お{酒|さけ}" /> <b>{ALL.filter(has).length}/{ALL.length}</b></p>
    <div className="common"><R t="どの {道|みち}も 「はっこう」を とおるよ。ちがうのは、あまくする やり{方|かた}と、その あとの {道|みち}。" /></div>
    <div className="row">
      <button type="button" className="btn sub" onClick={() => { tap(); setSel(null); setOpen(all ? [] : TREE.map(t => t.mat.id)); }}><span>{all ? 'ぜんぶ とじる' : 'ぜんぶ ひらく'}</span></button>
      <button type="button" className="btn sub" aria-pressed={names} onClick={() => { tap(); setNames(!names); }}><span>{names ? <R t="{名前|なまえ}を かくす" /> : <R t="まだの {名前|なまえ}も {見|み}る" />}</span></button>
    </div>
    {TREE.map(({ mat, root, ids }) => {
      const on = open.includes(mat.id);
      return <section key={mat.id} className="trunk" style={{ borderColor: mat.color }} data-mat={mat.id}>
        <button type="button" className="trunk-head" aria-expanded={on} onClick={() => flip(mat.id)}>
          <span className="ic" aria-hidden="true">{mat.icon}</span>
          <span className="ti"><b><R t={mat.name} /></b><small><R t={SWEET[mat.id]} /></small>
            <span className="dots" aria-label={`${ids.filter(has).length}/${ids.length}`}>{ids.map(id => <i key={id} className={has(id) ? 'got' : 'yet'} style={has(id) ? { background: byId[id].color } : null}>{has(id) ? '✓' : '？'}</i>)}</span>
          </span>
          <span className="arrow" aria-hidden="true">{on ? '▲' : '▼'}</span>
        </button>
        {on && <div className="trunk-body">{draw(root, mat, mat.id)}</div>}
      </section>;
    })}
    <div className="entry gin"><b>ジン</b><p><R t="1つの {材料|ざいりょう}だけの お{酒|さけ}では ないよ。じょうりゅうした お{酒|さけ}に {香|かお}りを つけると ジン。" /></p>
      <p className="from">{GIN_FROM.map(m => <span key={m.id} className="chip"><span aria-hidden="true">{m.icon}</span> <R t={m.name} /></span>)}</p></div>
  </div>;
}
