// ふりがな：「漢字《かな》」の書き方を <ruby> に変える（LabCore.renderRubyText と同じ記法）。
// innerHTML は使わず、React の要素だけを作る。
import { Fragment } from 'react';

const RE = /([\u4e00-\u9fff々]+)《([^》]+)》/g; // kanji-ok：正規表現（画面の字ではない）

export function rubyNodes(text) {
  const out = [];
  let last = 0;
  let m;
  let k = 0;
  RE.lastIndex = 0;
  while ((m = RE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <ruby key={k++}>
        {m[1]}
        <rt>{m[2]}</rt>
      </ruby>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out.map((n, i) => (typeof n === 'string' ? <Fragment key={`t${i}`}>{n}</Fragment> : n));
}

// <T>文《ぶん》</T> の形で使う
export function T({ children }) {
  return <>{rubyNodes(String(children ?? ''))}</>;
}

// 読み上げ・aria-label 用に、ルビ記法を外した文字列を返す
export const plain = (text) => String(text ?? '').replace(RE, '$1');
