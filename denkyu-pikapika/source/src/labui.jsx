import React from 'react';

/* ルビ付きテキスト：漢字《かな》 → <ruby>。LabCore.renderRubyText 経由（innerHTMLは使わない） */
export function T({ text, tag, className, budoux }) {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    if (window.LabCore) window.LabCore.renderRubyText(ref.current, text, { budoux: !!budoux });
    else if (ref.current) ref.current.textContent = String(text).replace(/《[^》]*》/g, '');
  }, [text, budoux]);
  return React.createElement(tag || 'span', { ref, className });
}

/* 「つづきが あるよ」の合図：読む画面で下に文章が残るときだけ出す（見切れ防止） */
export function MoreCue() {
  const ref = React.useRef(null);
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const sc = ref.current && ref.current.previousElementSibling;
    if (!sc) return;
    const upd = () => setOn(sc.scrollHeight - (sc.scrollTop + sc.clientHeight) > 1);
    upd();
    sc.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    const t = setInterval(upd, 400);
    return () => { sc.removeEventListener('scroll', upd); window.removeEventListener('resize', upd); clearInterval(t); };
  }, []);
  return <div ref={ref} className={'more' + (on ? ' show' : '')}>▼ したに つづきが あるよ</div>;
}

export function Scroll({ children }) {
  return (<>
    <div className="reading-scroll" data-reading-scroll="true">{children}</div>
    <MoreCue />
  </>);
}

export function Screen({ cls, children }) {
  return <section className={'screen active ' + (cls || '')}><div className="safe-top" />{children}</section>;
}
