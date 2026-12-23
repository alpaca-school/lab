import React, { useEffect, useMemo, useRef, useState } from 'react';
import { sfx, setMuted, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';

export const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

// 紙吹雪
export const Confetti = ({ n = 46 }) => {
  const ps = useMemo(() => Array.from({ length: n }, (_, i) => ({ l: Math.random() * 100, d: Math.random() * 0.9, t: 1.8 + Math.random() * 1.6, c: ['#ffe066', '#ff8fb3', '#6ee7a8', '#7ab8ff', '#ffb04d'][i % 5], r: Math.random() * 360, w: 1.6 + Math.random() * 1.6 })), []);
  return <div className="confetti">{ps.map((p, i) => <i key={i} style={{ left: p.l + '%', animationDelay: p.d + 's', animationDuration: p.t + 's', background: p.c, transform: `rotate(${p.r}deg)`, width: p.w + 'cqw', height: p.w * 1.6 + 'cqw' }} />)}</div>;
};

// タップのキラキラ：x,y は 360x640 の座標
export const useBursts = () => {
  const [list, setList] = useState([]); const id = useRef(0);
  const add = (x, y, color = '#ffe066', n = 8) => {
    const k = ++id.current; setList(l => [...l.slice(-8), { k, x, y, color, n }]);
    setTimeout(() => setList(l => l.filter(b => b.k !== k)), 800);
  };
  const node = list.map(b => (
    <div key={b.k} className="burst" style={{ left: b.x / 3.6 + '%', top: b.y / 6.4 + '%' }}>
      {Array.from({ length: b.n }, (_, i) => <i key={i} style={{ '--a': (360 / b.n * i) + 'deg', background: b.color }} />)}
    </div>
  ));
  return [add, node];
};

export const useShake = () => {
  const [s, set] = useState(0);
  return [s ? 'shake' : '', () => { set(1); setTimeout(() => set(0), 500); }];
};

// 指ガイド（タップ／ドラッグ）：x,y は 360x640 座標
export const Finger = ({ x, y, drag, dx = 120 }) => (
  <div className={'finger' + (drag ? ' fdrag' : '')} style={{ left: x / 3.6 + '%', top: y / 6.4 + '%', '--dx': dx / 3.6 + 'cqw' }}>
    <span className="fring" /><span className="fhand">👆</span>
  </div>
);

// ステージの見出し
export const StageTitle = ({ n, text }) => {
  useEffect(() => { sfx.zone(); }, []);
  return <div className="stitle"><div className="sbadge">{n}</div><div className="stext"><K s={text} /></div></div>;
};

// 発見のファンファーレ
export const Reveal = ({ title, sub, n = 3, ms = 1900, onDone }) => {
  useEffect(() => {
    sfx.found(n); vib([40, 30, 40, 30, 120]); bgm.intensity(0.4 + 0.2 * n);
    const t = setTimeout(onDone, ms);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="reveal" onClick={onDone}>
      <div className="rv-flash" /><div className="rv-rays" /><Confetti n={40} />
      <div className="rv-gem"><Gem size={105} /></div>
      <div className="rv-t">{title}</div>
      {sub && <div className="rv-n">{sub}</div>}
    </div>
  );
};

export const Arrive = ({ title, text, note, onDone }) => {
  useEffect(() => { sfx.arrive(); bgm.intensity(1); const t = setTimeout(onDone, 6500); return () => clearTimeout(t); }, []);
  return (
    <div className="arrive" onClick={onDone}>
      <Confetti n={30} />
      <div className="arrive-box">
        <div className="arrive-t"><K s={title} /></div>
        <div className="arrive-s"><K s={text} /></div>
        {note && <div className="arrive-n"><K s={note} /></div>}
        <div className="arrive-go">タップで すすむ</div>
      </div>
    </div>
  );
};

export const Ending = ({ title, lines, onAgain, onMore }) => (
  <div className="gscreen ending">
    <Confetti n={50} />
    <div className="e-title"><K s={title} /></div>
    <div className="e-jade"><Gem size={76} className="gdance" /></div>
    <div className="e-card">{lines.map((l, i) => <div className="e-line" key={i}><span>{l[0]}</span><K s={l[1]} /></div>)}</div>
    <div className="row"><button className="gbtn" onClick={onAgain}>もういちど</button><button className="gbtn sub" onClick={onMore}>もっと しる ▶</button></div>
  </div>
);

export const Shell = ({ name, shellName, children }) => {
  const [on, setOn] = useState(false);
  const [run, setRun] = useState(0);
  const [mute, setMute] = useState(false);
  useEffect(() => { setMuted(mute); }, [mute]);
  const start = () => { setRun(r => r + 1); setOn(true); bgm.start(); };
  const stop = () => { bgm.stop(); setOn(false); };
  useEffect(() => { window[name] = { start, stop }; });
  const home = () => { stop(); window[shellName] && window[shellName].home(); };
  const more = () => { stop(); window[shellName] && window[shellName].finish(); };
  if (!on) return null;
  return (
    <div className="stage"><div className="frame">
      <div className="fade" key={run}>{children({ run, again: start, more })}</div>
      <button className="mute" onClick={() => setMute(m => !m)} aria-label={mute ? 'おとを だす' : 'おとを けす'}>{mute ? '🔇' : '🔊'}</button>
      <button className="homebtn" onClick={home} aria-label="タイトルへもどる">🏠</button>
    </div></div>
  );
};

// ガイド：ヒスイのつぶが話す
export const Hint = ({ s }) => (
  <div className="guide"><Gem size={46} className="gbounce" /><div className="gbub"><K s={s} /></div></div>
);
export const Cap = () => <div className="figcap">ゲームの え だよ</div>;
