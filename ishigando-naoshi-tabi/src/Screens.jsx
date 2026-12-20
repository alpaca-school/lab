import { useEffect, useState } from 'react';
import { ENDING_CARDS, STAGES, TAG_COLOR } from './data.js';
import { Gan, MajiArt, Mina, Scene } from './Art.jsx';
import { sfx } from './sfx.js';

const Ruby = () => (
  <ruby>
    石敢當<rt>いしがんとう</rt>
  </ruby>
);

export function Title({ onStart, muted, onMute }) {
  return (
    <div className="screen title">
      <Scene stage={0} fixed={0} total={STAGES.length} />
      <button className="mute abs" onClick={() => onMute(!muted)} aria-label="おと">
        {muted ? '🔇' : '🔊'}
      </button>
      <div className="title-maji">
        <div className="maji tm0"><div className="maji-body"><MajiArt kind="gorogoro" /></div></div>
        <div className="maji tm1"><div className="maji-body"><MajiArt kind="bonyari" /></div></div>
        <div className="maji tm2"><div className="maji-body"><MajiArt kind="machigai" /></div></div>
      </div>
      <div className="title-box">
        <div className="title-small">マジムンが たまる T字路を なおして まわろう</div>
        <h1>
          <Ruby />
          <br />
          なおし旅
        </h1>
        <div className="title-gan">
          <Gan size={74} cheer />
        </div>
        <button className="big-btn" onClick={onStart}>
          はじめる
        </button>
        <div className="title-note">しさくばん ・ ゆびで あそぶよ</div>
      </div>
    </div>
  );
}

export function CardScreen({ stageIndex, onNext }) {
  const c = STAGES[stageIndex].card;
  return (
    <div className="screen cardscreen">
      <Scene stage={stageIndex} fixed={stageIndex + 1} total={STAGES.length} />
      <div className="dim" />
      <div className="card pop">
        <div className="card-head">
          <Gan size={46} cheer />
          <div className="card-h1">ひとことカード</div>
        </div>
        <span className="tag" style={{ background: TAG_COLOR[c.tag] }}>
          {c.tag}
        </span>
        <h2>{c.title}</h2>
        <p>{c.body}</p>
        <button className="big-btn" onClick={() => { sfx.tap(); onNext(); }}>
          つぎへ
        </button>
      </div>
    </div>
  );
}

const POS = [
  [90, 486],
  [266, 400],
  [96, 314],
  [262, 228],
  [98, 142],
  [246, 62],
];
const NODES = POS.map(([x, y], i) => ({ x, y, label: i < STAGES.length ? STAGES[i].name : 'むらの ひろば' }));
const N = STAGES.length;

export function MapScreen({ from, to, stars, onNext }) {
  const [pos, setPos] = useState(from);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setPos(to), 350);
    const t2 = setTimeout(() => setArrived(true), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [from, to]);
  const n = NODES[pos];
  const d = NODES.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const fixedCount = to; // to=1 → 1こ なおした
  return (
    <div className="screen mapscreen">
      <svg className="scene" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={fixedCount >= N ? '#9fdcf5' : '#7a6fb8'} style={{ transition: 'stop-color 1s' }} />
            <stop offset="1" stopColor={fixedCount >= N ? '#c9efc0' : '#e9a47a'} />
          </linearGradient>
        </defs>
        <rect width="360" height="640" fill="url(#mg)" />
        <path d="M0 120 Q120 60 240 110 T360 90 V640 H0Z" fill="#6aa361" />
        <path d={d} stroke="#6b5a3c" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".5" />
        <path d={d} stroke="#ecd7a8" strokeWidth="26" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke="#c9ae80" strokeWidth="3" strokeDasharray="2 12" fill="none" strokeLinecap="round" />
        {[[40, 580], [320, 560], [40, 330], [320, 250], [60, 150], [300, 40]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect x="-4" y="0" width="8" height="26" fill="#6a4a2e" />
            <circle cx="0" cy="-4" r="20" fill={i % 2 ? '#4b8a4f' : '#3f7a45'} />
          </g>
        ))}
        {NODES.slice(0, N).map((p, i) => {
          const ok = i < to;
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              {ok && <circle r="30" fill="#ffd966" opacity=".55" className="glow" />}
              <rect x="-17" y="-26" width="34" height="46" rx="10" fill={ok ? '#e8e2d2' : '#9d978a'} stroke="#5e594e" strokeWidth="3" />
              <text x="0" y="3" textAnchor="middle" fontSize="20" fontWeight="900" fill={ok ? '#2b2723' : '#6b665a'} fontFamily="serif">石</text>
              <text x="0" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2b2140" stroke="#fff" strokeWidth="3" paintOrder="stroke">{p.label}</text>
              {ok ? (
                <text x="0" y="-32" textAnchor="middle" fontSize="13" fill="#d98a00" stroke="#fff" strokeWidth="2.5" paintOrder="stroke">{'★'.repeat(stars[i] || 0)}</text>
              ) : (
                <g transform="translate(24 -26) scale(.34)">
                  <foreignObject x="-50" y="-50" width="100" height="100">
                    <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: 100, height: 100 }}>
                      <MajiArt kind={STAGES[i].maji[0]} />
                    </div>
                  </foreignObject>
                </g>
              )}
            </g>
          );
        })}
        <g transform={`translate(${NODES[N].x} ${NODES[N].y})`}>
          <circle r="32" fill="#fff" opacity=".5" />
          <text x="0" y="8" textAnchor="middle" fontSize="30">🏡</text>
          <text x="0" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2b2140" stroke="#fff" strokeWidth="3" paintOrder="stroke">{NODES[N].label}</text>
        </g>
        <g style={{ transform: `translate(${n.x}px, ${n.y - 6}px)`, transition: 'transform 1.9s ease-in-out' }}>
          <g className={arrived ? '' : 'walk'}>
            <Mina />
          </g>
        </g>
      </svg>
      <div className="map-bottom">
        {arrived ? (
          <button className="big-btn" onClick={() => { sfx.tap(); onNext(); }}>
            {to >= N ? 'むらを みわたす' : 'つぎの つじへ！'}
          </button>
        ) : (
          <div className="walking">あるいてるよ…</div>
        )}
      </div>
    </div>
  );
}

export function Ending({ stars, onAgain }) {
  const total = stars.reduce((a, b) => a + b, 0);
  const avg = Math.max(1, Math.round(total / stars.length));
  return (
    <div className="screen ending">
      <Scene stage={1} fixed={N} total={N} />
      <div className="end-maji">
        {['gorogoro', 'bonyari', 'machigai'].map((k, i) => (
          <div key={k} className={`maji em${i}`}>
            <div className="maji-body"><MajiArt kind={k} /></div>
            <div className="word">ばいばーい！</div>
          </div>
        ))}
      </div>
      <div className="end-scroll">
        <div className="end-top">
          <Gan size={64} cheer />
          <div>
            <div className="end-h">むらが へいわに なったよ！</div>
            <div className="end-stars">
              {'★'.repeat(avg)}
              {'☆'.repeat(3 - avg)} <small>（{total}/{stars.length * 3}）</small>
            </div>
          </div>
        </div>
        {ENDING_CARDS.map((c) => (
          <div className="card flat" key={c.title}>
            <span className="tag" style={{ background: TAG_COLOR[c.tag] }}>
              {c.tag}
            </span>
            <h2>{c.title}</h2>
            <p>{c.body}</p>
          </div>
        ))}
        <button className="big-btn" onClick={() => { sfx.tap(); onAgain(); }}>
          もういちど あそぶ
        </button>
        <div className="title-note dark">しさくばん ・ がいぶこうかい・かきんは ありません</div>
      </div>
    </div>
  );
}
