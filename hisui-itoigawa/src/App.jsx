import React, { useEffect, useState } from 'react';
import { sfx, setMuted } from './audio.js';
import { K, Gem, Harly, Magatama } from './ui.jsx';
import { Climb, Rift } from './canvas.jsx';
import { Riverbank } from './bank.jsx';

const Notes = ({ onClose }) => (
  <div className="notes" onClick={onClose}>
    <div className="notes-box" onClick={e => e.stopPropagation()}>
      <div className="notes-t">かりせってい（かくにん ちゅう）</div>
      <ul>
        <li>「ふかさ 60km」は ふんいき用の かりの すうじ。</li>
        <li>ヒスイの うまれ方と、じゃもんがんが おしあげる はなしは、こども向けに かんたんに しているよ。</li>
        <li>フォッサマグナは「ほんしゅうを ひがしと にしに わける おおきな みぞ」と だけ せつめい。のぼる・とびこえる は えんしゅつ です。</li>
        <li>いしの いろ・おもさ・つやは、あそびやすく わかりやすく した もの。ほんものの いしは、みた だけでは むずかしいよ。</li>
        <li>おきなわの きたの ほうにも じゃもんがんが あるらしい／むかし ヒスイが うみの みちで おきなわまで とどいたかも…は <b>まだ かくにん できていません</b>。</li>
        <li>ほんものの かわらで いしを ひろうときは、ひろっていい ばしょや ルールが あるよ。かならず おとなと かくにんしてね。</li>
      </ul>
      <button className="btn sub" onClick={onClose}>とじる</button>
    </div>
  </div>
);

function Title({ onStart, onNotes }) {
  return (
    <div className="screen title">
      <div className="bgdots">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ left: `${(i * 29) % 100}%`, animationDelay: `${(i % 7) * 0.6}s`, width: `${1.5 + (i % 4)}cqw`, height: `${1.5 + (i % 4)}cqw` }} />)}</div>
      <div className="t-sub"><K s="{糸魚川|いといがわ}の ヒスイの たび" /></div>
      <div className="t-main">ひすいの<br />つぶ、<br />ちじょうへ！</div>
      <div className="t-gem"><Gem size={170} /></div>
      <div className="t-guide"><Harly size={64} /><div className="bubble">いっしょに のぼろう！</div></div>
      <button className="btn t-start" onClick={() => { sfx.tap(); onStart(); }}>はじめる</button>
      <button className="link" onClick={onNotes}>かりせってい</button>
    </div>
  );
}

function River({ onDone }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const ts = [setTimeout(() => setStep(1), 1800), setTimeout(() => setStep(2), 3600), setTimeout(() => onDone(), 6200)];
    return () => ts.forEach(clearTimeout);
  }, []);
  const lines = ['{姫川|ひめかわ}に ながされて…', 'ごろごろ ごろごろ…', 'つるつるの いしに なったよ！'];
  return (
    <div className="screen river" onClick={() => { sfx.tap(); onDone(); }}>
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

function Ending({ stats, onAgain, onNotes }) {
  const stars = stats.sparks >= 30 ? 3 : stats.sparks >= 15 ? 2 : 1;
  return (
    <div className="screen ending">
      <div className="e-title">ヒスイの たび<br />おしまい！</div>
      <div className="e-jade"><Magatama size={84} color="#e2ede0" /><Magatama size={84} /><Magatama size={84} color="#bfa9dc" hi="#f4edff" /></div>
      <div className="e-card">
        <div className="e-line"><span>🌊</span><K s="うみの ふかい ところで うまれて" /></div>
        <div className="e-line"><span>🪨</span><K s="{蛇紋岩|じゃもんがん}に おしあげられ" /></div>
        <div className="e-line"><span>⚡</span><K s="フォッサマグナの そばの {姫川|ひめかわ}へ！" /></div>
      </div>
      <div className="e-card okinawa"><K s="{沖縄|おきなわ}の しまの したにも、うみの いたが しずみこむ {琉球海溝|りゅうきゅうかいこう}が あるよ。おなじ ちきゅうの はなしだね！" /></div>
      <div className="e-stats">{'⭐'.repeat(stars)}<small>✨ {stats.sparks}　｜　みぞ おち {stats.falls}かい　｜　しらべた {stats.checked + 3}こ</small></div>
      <div className="row"><button className="btn" onClick={onAgain}>もういちど</button><button className="btn sub" onClick={onNotes}>かりせってい</button></div>
    </div>
  );
}

export default function App() {
  const init = { '#s1': 'climb', '#s2': 'rift', '#s3': 'bank', '#s4': 'end', '#river': 'river' }[location.hash] || 'title';
  const [scr, setScr] = useState(init);
  const [run, setRun] = useState(0);
  const [stats, setStats] = useState({ sparks: 0, bumps: 0, falls: 0, checked: 0 });
  const [notes, setNotes] = useState(false);
  const [mute, setMute] = useState(false);
  useEffect(() => { setMuted(mute); }, [mute]);
  const go = (s) => { setScr(s); };
  return (
    <div className="stage">
      <div className="frame">
        <div className="fade" key={scr + run}>
          {scr === 'title' && <Title onStart={() => { setStats({ sparks: 0, bumps: 0, falls: 0, checked: 0 }); go('climb'); }} onNotes={() => setNotes(true)} />}
          {scr === 'climb' && <Climb key={run} onDone={(r) => { setStats(s => ({ ...s, sparks: r.sparks, bumps: r.bumps })); go('rift'); }} />}
          {scr === 'rift' && <Rift key={run} onDone={(r) => { setStats(s => ({ ...s, falls: r.falls })); go('river'); }} />}
          {scr === 'river' && <River onDone={() => go('bank')} />}
          {scr === 'bank' && <Riverbank key={run} onDone={(r) => { setStats(s => ({ ...s, checked: r.checked })); go('end'); }} />}
          {scr === 'end' && <Ending stats={stats} onAgain={() => { setRun(r => r + 1); go('title'); }} onNotes={() => setNotes(true)} />}
        </div>
        <button className="mute" onClick={() => setMute(m => !m)} aria-label="おと">{mute ? '🔇' : '🔊'}</button>
        {notes && <Notes onClose={() => setNotes(false)} />}
      </div>
    </div>
  );
}
