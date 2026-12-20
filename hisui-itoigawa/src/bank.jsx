import React, { useEffect, useMemo, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Harly, Gem, Magatama } from './ui.jsx';
import { mulberry32 } from './canvas.jsx';

export const TYPES = {
  jw: { jade: true, w: 5, shine: 1, base: '#e9f1e5', vein: '#5fb277', name: 'ヒスイ', fact: 'しろに みどりの すじ。ずっしり おもくて、ぬらすと つやつや！' },
  jg: { jade: true, w: 5, shine: 1, base: '#3f9a62', vein: '#a5e6b8', name: 'ヒスイ', fact: 'こい みどりの ヒスイ。ずっしり おもい！' },
  jl: { jade: true, w: 5, shine: 1, base: '#bfa9dc', vein: '#f4edff', name: 'ヒスイ', fact: 'むらさきいろの ヒスイも あるんだよ。ずっしり おもい！' },
  sp: { w: 2, shine: 0.35, base: '#34603f', vein: '#7fae7c', name: '蛇紋岩《じゃもんがん》', fact: 'ヒスイと いっしょに ちじょうへ あがってきた いわ。' },
  li: { w: 1, shine: 0, base: '#efece0', vein: '#b9b3a0', name: '石灰岩《せっかいがん》', fact: 'しろっぽくて かるい いし。' },
  ba: { w: 3, shine: 0, base: '#30333b', vein: '#6c7280', name: '流紋岩《りゅうもんがん》', fact: 'かたい いし。' },
  gr: { w: 3, shine: 0, base: '#bfaea8', vein: '#6e5a58', name: '花崗岩《かこうがん》', fact: 'つぶつぶ もようの いし。' },
  sa: { w: 2, shine: 0, base: '#a98f6b', vein: '#7d6644', name: '砂岩《さがん》', fact: 'すなが かたまった いし。' },
};
const ORDER = ['jw', 'jg', 'jl', 'sp', 'sp', 'li', 'li', 'ba', 'ba', 'gr', 'gr', 'sa'];

function blobPath(rnd, r) {
  const n = 10, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const rr = r * (0.84 + rnd() * 0.26); pts.push([Math.cos(a) * rr * 1.08, Math.sin(a) * rr * 0.86]); }
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    d += i === 0 ? `M${((pts[n - 1][0] + p[0]) / 2).toFixed(1)} ${((pts[n - 1][1] + p[1]) / 2).toFixed(1)}` : '';
    d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return d + 'Z';
}
function makeStones(seed) {
  const rnd = mulberry32(seed);
  const order = [...ORDER].sort(() => rnd() - 0.5);
  const cols = [72, 180, 288], rows = 4;
  return order.map((k, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    return {
      id: i, k, t: TYPES[k], x: cols[col] + (rnd() - 0.5) * 14, y: 168 + row * 92 + (rnd() - 0.5) * 16,
      r: 30 + rnd() * 8, rot: (rnd() - 0.5) * 60, path: blobPath(rnd, 30 + rnd() * 6), spots: Array.from({ length: 7 }, () => [(rnd() - 0.5) * 40, (rnd() - 0.5) * 30, 2 + rnd() * 5]),
    };
  });
}

function StoneArt({ s, wet, sid }) {
  const t = s.t; const cp = `cp-${sid}-${s.id}`;
  return (
    <g>
      <defs><clipPath id={cp}><path d={s.path} /></clipPath></defs>
      <path d={s.path} fill="rgba(0,0,0,.22)" transform="translate(3 5)" />
      <path d={s.path} fill={t.base} />
      <g clipPath={`url(#${cp})`}>
        {s.k === 'jw' && s.spots.slice(0, 5).map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 1.7} ry={p[2]} fill={t.vein} opacity=".85" transform={`rotate(${i * 40} ${p[0]} ${p[1]})`} />)}
        {s.k === 'jg' && s.spots.slice(0, 4).map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 2} ry={p[2] * 0.6} fill={t.vein} opacity=".55" transform={`rotate(${i * 30} 0 0)`} />)}
        {s.k === 'jl' && s.spots.slice(0, 5).map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 1.5} ry={p[2]} fill={t.vein} opacity=".8" />)}
        {s.k === 'sp' && [0, 1, 2].map(i => <path key={i} d={`M-40 ${-12 + i * 12}Q0 ${-22 + i * 12} 40 ${-8 + i * 12}`} stroke={t.vein} strokeWidth="2.2" fill="none" opacity=".7" />)}
        {s.k === 'li' && s.spots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.3} fill={t.vein} opacity=".5" />)}
        {s.k === 'ba' && s.spots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.25} fill={t.vein} opacity=".7" />)}
        {s.k === 'gr' && s.spots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2] * 0.4} fill={t.vein} opacity=".75" />)}
        {s.k === 'sa' && [0, 1, 2, 3].map(i => <path key={i} d={`M-40 ${-16 + i * 10}H40`} stroke={t.vein} strokeWidth="2" opacity=".5" />)}
        {!wet && <rect x="-50" y="-50" width="100" height="100" fill="#fff" opacity={t.jade ? 0.34 : 0.2} />}
        {wet && <rect x="-50" y="-50" width="100" height="100" fill="#06283a" opacity=".05" />}
        {wet && t.shine > 0 && <ellipse cx="-8" cy="-9" rx="15" ry="6" fill="#fff" opacity={0.85 * t.shine} transform="rotate(-24 -8 -9)" />}
        {wet && t.shine >= 1 && <ellipse cx="9" cy="7" rx="6" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-24 9 7)" />}
      </g>
      <path d={s.path} fill="none" stroke="rgba(0,0,0,.4)" strokeWidth="2" />
    </g>
  );
}

function Pips({ n, on }) {
  return <div className="pips">{[1, 2, 3, 4, 5].map(i => <span key={i} className={'pip' + (on && i <= n ? ' on' : '')} style={{ transitionDelay: `${i * 90}ms` }} />)}</div>;
}

export function Riverbank({ onDone }) {
  const seed = useMemo(() => (Date.now() % 100000) | 0, []);
  const stones = useMemo(() => makeStones(seed), [seed]);
  const [found, setFound] = useState([]);       // stone ids
  const [checked, setChecked] = useState([]);   // stone ids
  const [sel, setSel] = useState(null);
  const [wet, setWet] = useState(false);
  const [lift, setLift] = useState(0);          // 0 = not lifted, n = lift count
  const [msg, setMsg] = useState('');
  const [phase, setPhase] = useState('inspect'); // inspect | solved
  const [shake, setShake] = useState(0);
  const [all, setAll] = useState(false);
  const [reveal, setReveal] = useState(0);
  const fin = useRef(false);

  useEffect(() => { window.__bank = { stones, found, checked }; });

  const open = (s) => {
    if (found.includes(s.id)) return;
    sfx.tap(); setSel(s.id); setWet(false); setLift(0); setPhase(checked.includes(s.id) ? 'solved' : 'inspect');
    setMsg(checked.includes(s.id) ? `これは ${s.t.name}。${s.t.fact}` : 'ぬらして、もって、しらべよう！');
  };
  const cur = sel != null ? stones[sel] : null;
  const doWet = () => { setWet(true); sfx.wet(); setMsg(cur.t.shine >= 1 ? 'きらっ！ つやつや ひかった！' : cur.t.shine > 0 ? 'ぬるっ…。ちょっと つやが でた。' : 'あんまり かわらない みたい。'); };
  const doLift = () => {
    setLift(l => l + 1); const w = cur.t.w;
    if (w >= 5) { sfx.heavy(); navigator.vibrate && navigator.vibrate([60, 30, 90]); setMsg('ず、ずっしり！！ すごく おもい！'); }
    else if (w >= 3) { sfx.light(); setMsg('ふつうの おもさ。'); }
    else { sfx.light(); setMsg('かるい！'); }
  };
  const decide = (guessJade) => {
    const s = cur;
    if (guessJade) {
      if (s.t.jade) {
        const nf = found.length + 1;
        sfx.found(nf); navigator.vibrate && navigator.vibrate([40, 30, 40, 30, 120]); bgm.intensity(0.4 + 0.2 * nf);
        setReveal(nf); setTimeout(() => setReveal(0), 1700);
        setFound(f => [...f, s.id]); setPhase('solved'); setMsg(`ヒスイ みつけた！ ${s.t.fact}`);
        if (nf >= 3 && !fin.current) { fin.current = true; setTimeout(() => setAll(true), 1900); setTimeout(() => onDone({ checked: checked.length }), 6000); }
      } else { sfx.no(); setShake(x => x + 1); setMsg(`あれれ、これは ${'__N__'}。${s.t.w <= 2 ? 'もったら かるかったよ。' : 'ヒスイほど おもくないよ。'}`.replace('__N__', s.t.name)); }
    } else {
      if (!s.t.jade) { sfx.good(); setChecked(c => c.includes(s.id) ? c : [...c, s.id]); setPhase('solved'); setMsg(`せいかい！ これは ${s.t.name}。${s.t.fact}`); }
      else { sfx.no(); setShake(x => x + 1); setMsg('あれ？ ヒスイかも！ ぬらして、もって、もういちど しらべよう。'); }
    }
  };
  const close = () => { sfx.tap(); setSel(null); };

  return (
    <div className="gscreen bank">
      <svg className="cv" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4ec1d8" /><stop offset="1" stopColor="#8be0e8" /></linearGradient>
          <linearGradient id="grav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9cfbc" /><stop offset="1" stopColor="#b8ab94" /></linearGradient>
        </defs>
        <rect width="360" height="640" fill="url(#grav)" />
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 53) % 360} cy={120 + ((i * 97) % 520)} r={1.5 + (i % 4)} fill={i % 3 ? '#c4b8a0' : '#e6ddc9'} opacity=".7" />)}
        <rect width="360" height="92" fill="url(#wat)" />
        {[0, 1, 2].map(i => <path key={i} className={'wave w' + i} d={`M-40 ${24 + i * 22}q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0`} stroke="#fff" strokeWidth="3" fill="none" opacity=".55" />)}
        <path d="M0 92Q60 78 120 92T240 92T360 92V104H0Z" fill="#e9e3d2" />
        <text x="180" y="66" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" stroke="#2b8aa0" strokeWidth="3" paintOrder="stroke">ひめかわの かわら</text>
        {stones.map(s => {
          const isF = found.includes(s.id), isC = checked.includes(s.id);
          return (
            <g key={s.id} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`} className={'stone' + (isF ? ' gone' : '') + (isC ? ' done' : '')} onClick={() => open(s)}>
              <g transform="scale(1.05)"><StoneArt s={s} wet={false} sid="g" /></g>
              <circle r="42" fill="transparent" />
              {isC && <text textAnchor="middle" y="8" fontSize="26" fill="#2e7d4f" stroke="#fff" strokeWidth="4" paintOrder="stroke" transform={`rotate(${-s.rot})`}>✓</text>}
            </g>
          );
        })}
      </svg>
      <div className="ghud">
        <div className="chip slots">{[0, 1, 2].map(i => <span key={i} className="slot">{found[i] != null ? <Gem size={26} /> : <i />}</span>)}<span style={{ marginLeft: '1.5cqw' }}>ヒスイ {found.length}/3</span></div>
        <div style={{ flex: 1 }} />
        <div className="chip">しらべた <b>{checked.length + found.length}</b>/12</div>
      </div>
      {sel == null && !all && (
        <div className="bank-help"><Harly size={50} /><div className="bubble"><K s={found.length === 0 && checked.length === 0 ? 'いしを タッチ！ ずっしり おもくて、ぬらすと つやつや なら ヒスイ！' : found.length < 3 ? `のこりの ヒスイは ${3 - found.length}こ。どれかな？` : ''} /></div></div>
      )}
      {cur && (
        <div className="sheet-wrap">
          <div className="sheet">
            <button className="x" aria-label="とじる" onClick={close}>×</button>
            <div className={'stone-big' + (shake ? ' sh' : '')} key={shake}>
              <svg viewBox="-60 -60 120 120" width="100%" height="100%">
                <g style={{ transform: `translateY(${lift ? Math.min(cur.t.w, 5) * 3 : 0}px)`, transition: 'transform .4s cubic-bezier(.3,1.6,.5,1)' }} className={lift ? 'lifted' : ''} key={lift}>
                  <g transform="scale(1.32)"><StoneArt s={cur} wet={wet} sid="s" /></g>
                </g>
                {wet && cur.t.jade && <g className="twinkle">{[[-38, -34], [40, -10], [10, 40]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 7}L${x + 2} ${y - 2}L${x + 7} ${y}L${x + 2} ${y + 2}L${x} ${y + 7}L${x - 2} ${y + 2}L${x - 7} ${y}L${x - 2} ${y - 2}Z`} fill="#fff7b0" style={{ animationDelay: `${i * 0.25}s` }} />)}</g>}
              </svg>
            </div>
            <div className="meter">
              <div className="mrow"><span>つや</span><div className="shinebar"><i style={{ width: wet ? `${cur.t.shine * 100}%` : '0%' }} /></div></div>
              <div className="mrow"><span>おもさ</span><Pips n={cur.t.w} on={lift > 0} /></div>
            </div>
            <div className="msgbox"><Harly size={46} /><div className="bubble"><K s={msg} /></div></div>
            {phase === 'inspect' ? (
              <>
                <div className="row">
                  <button className="gbtn sub" onClick={doWet}>💧 みずで ぬらす</button>
                  <button className="gbtn sub" onClick={doLift}>✋ もってみる</button>
                </div>
                <div className="row">
                  <button className="gbtn" onClick={() => decide(true)}>ヒスイだ！</button>
                  <button className="gbtn warn" onClick={() => decide(false)}>ちがう</button>
                </div>
              </>
            ) : (
              <div className="row"><button className="gbtn" onClick={close}>つぎの いしへ</button></div>
            )}
          </div>
        </div>
      )}
      {reveal > 0 && (
        <div className="reveal" key={reveal}>
          <div className="rv-flash" /><div className="rv-rays" />
          <div className="rv-gem"><Gem size={105} /></div>
          <div className="rv-t">ヒスイだ！！</div>
          <div className="rv-n">{reveal}こめ！</div>
        </div>
      )}
      {all && (
        <div className="celebrate">
          <div className="confetti">{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.12}s`, background: ['#4fd18b', '#ffe066', '#7cc7f2', '#f6a9a0', '#bfa9dc'][i % 5] }} />)}</div>
          <div className="cel-box"><div className="cel-t">ぜんぶ みつけた！</div><div style={{ display: 'flex', justifyContent: 'center', gap: '3cqw' }}><Magatama size={90} color="#e2ede0" /><Magatama size={90} /><Magatama size={90} color="#bfa9dc" hi="#f4edff" /></div><div className="cel-s"><K s="糸魚川《いといがわ》の ヒスイは、 約《やく》5億年《おくねん》 まえに できた 「世界《せかい》さいこ」の ヒスイと いわれているよ。" /></div></div>
        </div>
      )}
    </div>
  );
}
