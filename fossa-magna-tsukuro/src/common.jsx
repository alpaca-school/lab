import React, { useEffect, useState } from 'react';
import { sfx, setMuted, bgm } from './audio.js';
import { K, Gem } from './ui.jsx';

export const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

// 発見のファンファーレ（前作と同じ：光・Gem・上がるアルペジオ）
export const Reveal = ({ title, sub, n = 3, ms = 1900, onDone }) => {
  useEffect(() => {
    sfx.found(n); vib([40, 30, 40, 30, 120]); bgm.intensity(0.4 + 0.2 * n);
    const t = setTimeout(onDone, ms);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="reveal" onClick={onDone}>
      <div className="rv-flash" /><div className="rv-rays" />
      <div className="rv-gem"><Gem size={105} /></div>
      <div className="rv-t">{title}</div>
      {sub && <div className="rv-n">{sub}</div>}
    </div>
  );
};

export const Arrive = ({ title, text, note, onDone }) => {
  useEffect(() => { sfx.arrive(); bgm.intensity(1); const t = setTimeout(onDone, 6000); return () => clearTimeout(t); }, []);
  return (
    <div className="arrive" onClick={onDone}>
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
    <div className="e-title"><K s={title} /></div>
    <div className="e-jade"><Gem size={70} /></div>
    <div className="e-card">{lines.map((l, i) => <div className="e-line" key={i}><span>{l[0]}</span><K s={l[1]} /></div>)}</div>
    <div className="row"><button className="gbtn" onClick={onAgain}>もういちど</button><button className="gbtn sub" onClick={onMore}>もっと しる ▶</button></div>
  </div>
);

// ゲーム全体の枠：start/stop を window.<name> に公開
export const Shell = ({ name, shellName, children, initial }) => {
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

export const Hint = ({ s }) => <div className="hintbar"><K s={s} /></div>;
export const Cap = () => <div className="figcap">ゲームの え だよ</div>;
