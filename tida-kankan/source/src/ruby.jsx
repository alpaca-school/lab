import { Fragment } from "react";

// 「漢字《かな》」の書き方を ruby に変える。innerHTML は使わない。
const PATTERN = /([㐀-鿿々〆ヵヶ]+)《([^》\n]+)》/g;

export function R({ t }) {
  const text = String(t ?? "");
  const out = [];
  let cursor = 0;
  let m;
  let i = 0;
  PATTERN.lastIndex = 0;
  while ((m = PATTERN.exec(text)) !== null) {
    if (m.index > cursor) out.push(<Fragment key={"t" + i++}>{text.slice(cursor, m.index)}</Fragment>);
    out.push(
      <ruby key={"r" + i++}>
        {m[1]}
        <rt>{m[2]}</rt>
      </ruby>
    );
    cursor = m.index + m[0].length;
  }
  if (cursor < text.length) out.push(<Fragment key={"t" + i++}>{text.slice(cursor)}</Fragment>);
  return <>{out}</>;
}

// 読み上げ用など、ルビの記法をとった文字
export function plain(t) {
  return String(t ?? "").replace(PATTERN, "$1");
}
