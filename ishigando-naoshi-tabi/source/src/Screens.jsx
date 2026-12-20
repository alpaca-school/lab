import { useEffect, useRef, useState } from 'react';
import { ADULT, ENDING_CARDS, INTRO, SOURCES, STAGES, TAG_COLOR } from './data.js';
import { MajiArt, Scene } from './Art.jsx';
import { Pair, Saraba, Shizu } from './Chars.jsx';
import { sfx } from './sfx.js';
import { T, plain } from './ruby.jsx';

const LAB_URL = 'https://lab.alpaca-school.okinawa/';

export const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
    <path d="M12 3.2 3 10.5v10.3h6v-6h6v6h6V10.5L12 3.2Zm7 15.6h-2v-6h-10v6H5v-7.3l7-5.7 7 5.7v7.3Z" />
  </svg>
);

export function MuteBtn({ muted, onMute, className = 'mute' }) {
  return (
    <button
      type="button"
      className={className}
      aria-pressed={muted}
      aria-label={muted ? 'おとを だす' : 'おとを けす'}
      onClick={() => onMute(!muted)}
    >
      <span aria-hidden="true">{muted ? '🔇' : '🔊'}</span>
    </button>
  );
}

export function Title({ onStart, onAdult, muted, onMute }) {
  return (
    <div className="screen title">
      <Scene stage={0} fixed={0} total={STAGES.length} />
      <a className="lab-home-link lab-home" href={LAB_URL}>
        ← 🔬 ラボ一覧{/* kanji-ok：標準の表示名（第2版 §3.1） */}
      </a>
      <MuteBtn muted={muted} onMute={onMute} className="mute abs" />
      <div className="title-maji">
        <div className="maji tm0"><div className="maji-body"><MajiArt kind="gorogoro" /></div></div>
        <div className="maji tm1"><div className="maji-body"><MajiArt kind="bonyari" /></div></div>
        <div className="maji tm2"><div className="maji-body"><MajiArt kind="machigai" /></div></div>
      </div>
      <div className="title-box">
        <div className="title-small"><T>{'マジムンが たまる T字路《じろ》を なおして まわろう'}</T></div>
        <h1>
          <T>{'石敢當《いしがんとう》'}</T>
          <br />
          <T>{'なおし旅《たび》'}</T>
        </h1>
        <div className="title-gan">
          <Pair size={64} cheer />
        </div>
        <button className="big-btn" onClick={onStart}>
          はじめる
        </button>
        <button className="sub-btn" onClick={onAdult}>
          <T>{'👪 おとなの方《かた》へ'}</T>
        </button>
        <div className="title-note"><T>{'試作版《しさくばん》 ・ 指《ゆび》で あそぶよ'}</T></div>
      </div>
    </div>
  );
}

// 読み物の画面（お話・おとなの方へ・出典）。見出し／本文スクロール／下部ナビの3層。
// 長い画面の「▼ つづき」合図（第2版 §13.2）。場所を取る行にして、下の操作と重ならないようにする
function useCue(slack = 6) {
  const ref = useRef(null);
  const [st, setSt] = useState({ can: false, more: false });
  const measure = () => {
    const el = ref.current;
    if (!el) return;
    const can = el.scrollHeight > el.clientHeight + 1;
    const more = el.scrollHeight - el.clientHeight - el.scrollTop > slack;
    setSt((o) => (o.can === can && o.more === more ? o : { can, more }));
  };
  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = 0; // 画面が変わったら先頭へ（§8）
    measure();
    const ts = [120, 500].map((ms) => setTimeout(measure, ms));
    window.addEventListener('resize', measure);
    return () => { ts.forEach(clearTimeout); window.removeEventListener('resize', measure); };
  }, []);
  return [ref, st, measure];
}

function Cue({ target, st, float, collapse }) {
  if (!st.can || (collapse && !st.more)) return null;
  return (
    <button
      type="button"
      className={float ? 'more show float' : 'more show'}
      style={{ visibility: st.more ? 'visible' : 'hidden' }}
      aria-hidden={!st.more}
      tabIndex={st.more ? 0 : -1}
      aria-label="したに つづきが あります。おすと すすみます"
      onClick={() => {
        sfx.tap();
        const el = target.current;
        if (el) el.scrollBy({ top: Math.max(120, el.clientHeight * 0.7), behavior: 'smooth' });
      }}
    >
      ▼ つづき
    </button>
  );
}

function Reading({ eyebrow, title, children, nav }) {
  const [ref, st, measure] = useCue();
  return (
    <div className="screen reading">
      <div className="reading-wrap">
        <div className="reading-scroll" ref={ref} onScroll={measure}>
          <article className="reading-card">
            <p className="eyebrow">{eyebrow}</p>
            <h2>{title}</h2>
            {children}
          </article>
        </div>
        <Cue target={ref} st={st} />
      </div>
      <nav className="reading-nav">{nav}</nav>
    </div>
  );
}

export function Intro({ onBack, onGo }) {
  return (
    <Reading
      eyebrow="はじめに"
      title="📖 このゲームの おはなし"
      nav={
        <>
          <button className="nav-btn" onClick={() => { sfx.tap(); onBack(); }}>◀ もどる</button>
          <button className="nav-btn primary" onClick={onGo}>はじめる ▶</button>
        </>
      }
    >
      <p className="story"><T>{INTRO.lead}</T></p>
      <div className="oba-say">
        <Shizu size={52} />
        <p><T>{INTRO.oba}</T></p>
      </div>
      <ol className="steps">
        {INTRO.steps.map((s, i) => (
          <li key={i}><T>{s}</T></li>
        ))}
      </ol>
      <p className="story"><T>{INTRO.safe}</T></p>
    </Reading>
  );
}

export function Adult({ onBack, onSources }) {
  return (
    <Reading
      eyebrow="ほごしゃ・せんせい・まわりの おとなへ"
      title={<T>{'👪 おとなの方《かた》へ'}</T>}
      nav={
        <>
          <button className="nav-btn" onClick={() => { sfx.tap(); onSources(); }}>
            <T>{'📚 出典《しゅってん》'}</T>
          </button>
          <button className="nav-btn primary" onClick={() => { sfx.tap(); onBack(); }}>◀ もどる</button>
        </>
      }
    >
      {['origin', 'learn', 'talk', 'note'].map((k) => (
        <p className="story" key={k}><T>{ADULT[k]}</T></p>
      ))}
    </Reading>
  );
}

export function Sources({ onBack }) {
  return (
    <Reading
      eyebrow="しらべた もとの しりょう"
      title="📚 出典・参考文献" /* kanji-ok：標準の見出し（第2版 §17） */
      nav={<button className="nav-btn primary" onClick={() => { sfx.tap(); onBack(); }}>◀ もどる</button>}
    >
      <p className="story small">
        <T>{'この ゲームの「つたえ」の カードは、下《した》の しりょうで たしかめました。ゲームの そうさくは、しりょうに ありません。'}</T>
      </p>
      <ul className="sources">
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
            <div className="use"><T>{s.use}</T></div>
          </li>
        ))}
      </ul>
    </Reading>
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
          <Shizu size={52} cheer />
          <div className="card-h1">シズおばぁの ひとことカード</div>
        </div>
        <span className="tag" style={{ background: TAG_COLOR[c.tag] }}>
          {c.tag}
        </span>
        <h2><T>{c.title}</T></h2>
        <p><T>{c.body}</T></p>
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
              <text x="0" y="3" textAnchor="middle" fontSize="20" fontWeight="900" fill={ok ? '#2b2723' : '#6b665a'} fontFamily="serif">石{/* kanji-ok：地図の石の絵 */}</text>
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
          <foreignObject x="22" y="-10" width="34" height="34">
            <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: 34, height: 34 }}>
              <Shizu size={34} />
            </div>
          </foreignObject>
          <text x="0" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2b2140" stroke="#fff" strokeWidth="3" paintOrder="stroke">{NODES[N].label}</text>
        </g>
        <g style={{ transform: `translate(${n.x}px, ${n.y - 6}px)`, transition: 'transform 1.9s ease-in-out' }}>
          <g className={arrived ? '' : 'walk'}>
            <ellipse cx="0" cy="16" rx="13" ry="4" fill="rgba(0,0,0,.25)" />
            <foreignObject x="-19" y="-24" width="38" height="38">
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: 38, height: 38 }}>
                <Saraba size={38} />
              </div>
            </foreignObject>
          </g>
        </g>
      </svg>
      <div className="map-bottom">
        {arrived ? (
          <button className="big-btn" onClick={() => { sfx.tap(); onNext(); }}>
            {to >= N ? 'むらを みわたす' : 'つぎの いしへ！'}
          </button>
        ) : (
          <div className="walking" role="status">あるいてるよ…</div>
        )}
      </div>
    </div>
  );
}

export function Ending({ stars, onAgain, onSources, onAdult }) {
  const total = stars.reduce((a, b) => a + b, 0);
  const avg = Math.max(1, Math.round(total / stars.length));
  const [ref, st, measure] = useCue();
  return (
    <div className="screen ending">
      <Scene stage={1} fixed={N} total={N} />
      <div className="end-scroll" ref={ref} onScroll={measure}>
      <div className="end-inner">
      <div className="end-maji">
        {['gorogoro', 'bonyari', 'machigai'].map((k, i) => (
          <div key={k} className={`maji em${i}`}>
            <div className="maji-body"><MajiArt kind={k} /></div>
            <div className="word">ばいばーい！</div>
          </div>
        ))}
      </div>
        <div className="end-top">
          <Pair size={46} cheer />
          <div>
            <div className="end-h"><T>{'むらが 平和《へいわ》に なったよ！'}</T></div>
            <div className="end-stars" aria-label={`ほし ${avg}こ`}>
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
            <h2><T>{c.title}</T></h2>
            <p><T>{c.body}</T></p>
          </div>
        ))}
        <div className="title-note dark"><T>{'試作版《しさくばん》 ・ 外部《がいぶ》公開《こうかい》・課金《かきん》は ありません'}</T></div>
        <div className="end-nav" role="group" aria-label="さいごの そうさ">
        <button className="eb primary" onClick={() => { sfx.tap(); onAgain(); }}>
          もういちど あそぶ
        </button>
        <button className="eb" onClick={() => { sfx.tap(); onSources(); }}>
          <T>{'📚 出典《しゅってん》'}</T>
        </button>
        <button className="eb" onClick={() => { sfx.tap(); onAdult(); }}>
          <T>{'👪 おとなの方《かた》へ'}</T>
        </button>
        <a className="eb lab-home-link" href={LAB_URL}>
          ← 🔬 ラボ一覧{/* kanji-ok：標準の表示名（第2版 §3.1） */}
        </a>
      </div>
      </div>
      </div>
      <Cue target={ref} st={st} collapse />
    </div>
  );
}
