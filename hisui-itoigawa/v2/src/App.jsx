import React, { useEffect, useState } from 'react';
import { sfx, setMuted, bgm } from './audio.js';
import { K, Gem, Harly, Magatama } from './ui.jsx';
import { Climb, Rift } from './canvas.jsx';
import { Riverbank } from './bank.jsx';

function River({ onDone }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const ts = [setTimeout(() => setStep(1), 1800), setTimeout(() => setStep(2), 3600), setTimeout(() => onDone(), 6200)];
    return () => ts.forEach(clearTimeout);
  }, []);
  const lines = ['姫川《ひめかわ》に ながされて…', 'ごろごろ ごろごろ…', 'つるつるの いしに なったよ！'];
  return (
    <div className="gscreen river" onClick={() => { sfx.tap(); onDone(); }}>
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fe3f0" /><stop offset="1" stopColor="#3aa7c8" /></linearGradient></defs>
        <rect width="360" height="640" fill="url(#rv)" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} className="rwave" style={{ animationDelay: `${i * -0.5}s` }} d={`M-20 ${60 + i * 66}q20 -12 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`} stroke="#fff" strokeWidth="3.5" fill="none" opacity=".6" />)}
        {[[60, 120], [290, 260], [90, 420], [270, 540]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="26" ry="14" fill="#6f7f86" opacity=".55" className="rock-r" style={{ animationDelay: `${i * -1.3}s` }} />)}
      </svg>
      <div className="river-gem"><div className={'rgem' + (step >= 2 ? ' round' : '')}><Gem size={110} /></div></div>
      <div className="river-text"><div className="bubble big"><K s={lines[step]} /></div></div>
      <div className="skip">タップで すすむ</div>
    </div>
  );
}

function Ending({ stats, onAgain, onMore }) {
  const stars = stats.sparks >= 30 ? 3 : stats.sparks >= 15 ? 2 : 1;
  return (
    <div className="gscreen ending">
      <div className="e-title">ヒスイの たび<br />おしまい！</div>
      <div className="e-jade"><Magatama size={64} color="#e2ede0" /><Magatama size={64} /><Magatama size={64} color="#bfa9dc" hi="#f4edff" /></div>
      <div className="e-card">
        <div className="e-line"><span>🌊</span><K s="ちきゅうの ふかい ところで うまれて" /></div>
        <div className="e-line"><span>🪨</span><K s="蛇紋岩《じゃもんがん》と いっしょに あがり" /></div>
        <div className="e-line"><span>🏞️</span><K s="姫川《ひめかわ》から うみへ ながれたよ！" /></div>
      </div>
      <div className="e-stats">{'⭐'.repeat(stars)}<small>✨ {stats.sparks}　｜　みぞ おち {stats.falls}かい　｜　しらべた {stats.checked + 3}こ</small></div>
      <div className="row"><button className="gbtn" onClick={onAgain}>もういちど</button><button className="gbtn sub" onClick={onMore}>もっと しる ▶</button></div>
    </div>
  );
}

export default function App() {
  const init = { '#s1': 'climb', '#s2': 'rift', '#s3': 'bank', '#s4': 'end', '#river': 'river' }[location.hash] || 'idle';
  const [scr, setScr] = useState(init);
  const [run, setRun] = useState(0);
  const [stats, setStats] = useState({ sparks: 0, bumps: 0, falls: 0, checked: 0 });
  const [mute, setMute] = useState(false);
  useEffect(() => { setMuted(mute); }, [mute]);
  const start = () => { setStats({ sparks: 0, bumps: 0, falls: 0, checked: 0 }); setRun(r => r + 1); setScr('climb'); bgm.start(); };
  const stop = () => { bgm.stop(); setScr('idle'); };
  useEffect(() => { window.HisuiGame = { start, stop }; });
  const home = () => { stop(); window.HisuiShell && window.HisuiShell.home(); };
  const more = () => { stop(); window.HisuiShell && window.HisuiShell.finish(stats); };
  if (scr === 'idle') return null;
  return (
    <div className="stage">
      <div className="frame">
        <div className="fade" key={scr + run}>
          {scr === 'climb' && <Climb key={run} onDone={(r) => { setStats(s => ({ ...s, sparks: r.sparks, bumps: r.bumps })); setScr('rift'); }} />}
          {scr === 'rift' && <Rift key={run} onDone={(r) => { setStats(s => ({ ...s, falls: r.falls })); setScr('river'); }} />}
          {scr === 'river' && <River onDone={() => setScr('bank')} />}
          {scr === 'bank' && <Riverbank key={run} onDone={(r) => { setStats(s => ({ ...s, checked: r.checked })); setScr('end'); }} />}
          {scr === 'end' && <Ending stats={stats} onAgain={start} onMore={more} />}
        </div>
        <button className="mute" onClick={() => setMute(m => !m)} aria-label={mute ? 'おとを だす' : 'おとを けす'}>{mute ? '🔇' : '🔊'}</button>
        <button className="homebtn" onClick={home} aria-label="タイトルへもどる">🏠</button>
      </div>
    </div>
  );
}
