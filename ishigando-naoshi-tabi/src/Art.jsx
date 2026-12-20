// キャラクター・背景のSVG（すべてオリジナル）

export function Gan({ size = 56, cheer = false }) {
  return (
    <svg viewBox="0 0 80 100" width={size} height={size * 1.25} className={'gan' + (cheer ? ' cheer' : '')} aria-hidden>
      <defs>
        <linearGradient id="ganG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dcd7ca" />
          <stop offset="1" stopColor="#9e988a" />
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="95" rx="28" ry="4.5" fill="rgba(0,0,0,.22)" />
      <path d="M14 90 V28 Q14 8 40 8 Q66 8 66 28 V90 Q66 94 62 94 H18 Q14 94 14 90Z" fill="url(#ganG)" stroke="#6e695f" strokeWidth="3" />
      <path d="M40 8 Q34 -2 26 2 Q32 10 40 8Z" fill="#6aa84f" stroke="#3f7a32" strokeWidth="2" />
      <circle cx="30" cy="46" r="4.6" fill="#2a2622" />
      <circle cx="50" cy="46" r="4.6" fill="#2a2622" />
      <circle cx="31.6" cy="44.4" r="1.6" fill="#fff" />
      <circle cx="51.6" cy="44.4" r="1.6" fill="#fff" />
      <ellipse cx="21" cy="58" rx="5" ry="3" fill="#f2a29a" opacity=".85" />
      <ellipse cx="59" cy="58" rx="5" ry="3" fill="#f2a29a" opacity=".85" />
      <path d="M32 60 Q40 70 48 60" stroke="#2a2622" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M26 28 H54 M30 33 H50" stroke="#7d776a" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

// ごろごろマジ（どろんこ）／ぼんやりマジ（うすむらさき）／まちがいマジ（ちぐはぐ）
export function MajiArt({ kind }) {
  if (kind === 'gorogoro') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden>
        <ellipse cx="50" cy="94" rx="30" ry="5" fill="rgba(0,0,0,.2)" />
        <path d="M14 70 Q8 34 36 26 Q50 20 64 26 Q92 34 86 70 Q84 90 50 90 Q16 90 14 70Z" fill="#7a5a38" stroke="#4a3520" strokeWidth="3" />
        <circle cx="30" cy="48" r="6" fill="#6a4c2e" />
        <circle cx="70" cy="62" r="7" fill="#6a4c2e" />
        <path d="M38 26 Q34 10 44 12 Q46 20 48 26Z M52 26 Q56 8 66 14 Q62 22 60 27Z" fill="#6aa84f" stroke="#3f7a32" strokeWidth="2" />
        <path d="M30 52 Q36 46 42 52 M58 52 Q64 46 70 52" stroke="#2a1d10" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <ellipse cx="50" cy="68" rx="9" ry="6" fill="#3a2514" />
        <ellipse cx="50" cy="70" rx="5" ry="3" fill="#e8806f" />
      </svg>
    );
  }
  if (kind === 'bonyari') {
    return (
      <svg viewBox="0 0 100 100" aria-hidden>
        <path d="M22 80 Q10 40 34 24 Q50 14 66 24 Q90 40 78 80 Q72 70 66 84 Q58 72 50 86 Q42 72 34 84 Q28 70 22 80Z" fill="#d9d2f2" stroke="#8a7fc0" strokeWidth="3" />
        <g fill="none" stroke="#5b4fa0" strokeWidth="2.6" strokeLinecap="round">
          <path d="M36 46 Q40 40 44 46 Q40 52 36 46 Q36 44 38 44" />
          <path d="M58 46 Q62 40 66 46 Q62 52 58 46 Q58 44 60 44" />
        </g>
        <ellipse cx="51" cy="64" rx="6" ry="4" fill="#7a6cb8" />
        <circle cx="30" cy="58" r="4" fill="#f5b0c8" opacity=".7" />
        <circle cx="72" cy="58" r="4" fill="#f5b0c8" opacity=".7" />
      </svg>
    );
  }
  if (kind === 'ufu') {
    // ウフマジ（ボス）：大きくて、ちょっと間の抜けた顔
    return (
      <svg viewBox="0 0 100 100" aria-hidden>
        <ellipse cx="50" cy="95" rx="40" ry="5" fill="rgba(0,0,0,.22)" />
        <path d="M8 66 Q4 26 36 18 Q50 14 64 18 Q96 26 92 66 Q90 92 50 92 Q10 92 8 66Z" fill="#4a4a8c" stroke="#26265a" strokeWidth="3.4" />
        <path d="M24 24 L16 4 L36 16Z M76 24 L84 4 L64 16Z" fill="#f4ead0" stroke="#8a7a50" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M24 38 L42 44 M76 38 L58 44" stroke="#1a1a40" strokeWidth="5" strokeLinecap="round" />
        <circle cx="34" cy="52" r="10" fill="#fff" stroke="#26265a" strokeWidth="2.4" />
        <circle cx="66" cy="52" r="10" fill="#fff" stroke="#26265a" strokeWidth="2.4" />
        <circle cx="37" cy="54" r="4.4" fill="#1a1a40" />
        <circle cx="63" cy="54" r="4.4" fill="#1a1a40" />
        <path d="M30 72 Q50 90 70 72 Q50 78 30 72Z" fill="#1a1a40" stroke="#1a1a40" strokeWidth="2" strokeLinejoin="round" />
        <path d="M40 74 L43 82 L47 76 Z M60 74 L57 82 L53 76 Z" fill="#fff" />
        <text x="50" y="40" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffd45e">ウフ</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <ellipse cx="50" cy="94" rx="28" ry="5" fill="rgba(0,0,0,.2)" />
      <path d="M18 84 V34 Q18 20 34 20 H66 Q82 20 82 34 V84 Q82 90 76 90 H24 Q18 90 18 84Z" fill="#a47ad6" stroke="#5e3b94" strokeWidth="3" />
      <circle cx="38" cy="46" r="11" fill="#fff" stroke="#5e3b94" strokeWidth="2.4" />
      <circle cx="40" cy="48" r="5" fill="#2a1a40" />
      <circle cx="64" cy="50" r="6" fill="#fff" stroke="#5e3b94" strokeWidth="2.4" />
      <circle cx="65" cy="51" r="2.6" fill="#2a1a40" />
      <path d="M30 70 Q40 64 50 72 Q60 80 72 68" stroke="#2a1a40" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <text x="50" y="16" textAnchor="middle" fontSize="22" fontWeight="900" fill="#ffd45e" stroke="#7a4e00" strokeWidth="1">？</text>
    </svg>
  );
}

const SKY = [
  ['#3a2d6e', '#f08a5d'],
  ['#5b4d96', '#f3a273'],
  ['#8a86c9', '#f8c58c'],
  ['#7cc8f0', '#fff1c4'],
];

function House({ x, y, w }) {
  const lines = [];
  for (let i = 1; i < 6; i++) lines.push(<line key={i} x1={x + 8 + (i * (w - 16)) / 6} y1={y + 4} x2={x + (i * (w + 16)) / 6 - 8} y2={y + 44} stroke="#8e3a26" strokeWidth="2" opacity=".6" />);
  return (
    <g>
      <rect x={x} y={y + 42} width={w} height={54} fill="#f1e3c3" />
      <rect x={x + w * 0.38} y={y + 58} width={w * 0.24} height={38} fill="#5b3b27" rx="2" />
      <polygon points={`${x - 10},${y + 46} ${x + w + 10},${y + 46} ${x + w - 12},${y} ${x + 12},${y}`} fill="#c8553d" stroke="#8e3a26" strokeWidth="2.5" />
      {lines}
      <rect x={x + 10} y={y - 5} width={w - 20} height="8" rx="4" fill="#a8432e" />
    </g>
  );
}

function Fukugi({ x, y, s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-6" y="0" width="12" height="60" fill="#6a4a2e" />
      <g className="sway" style={{ animationDelay: `${delay}s`, transformOrigin: '0px 40px' }}>
        <circle cx="-22" cy="-6" r="26" fill="#3f7a45" />
        <circle cx="20" cy="-10" r="28" fill="#4b8a4f" />
        <circle cx="0" cy="-30" r="30" fill="#58985a" />
      </g>
    </g>
  );
}

export function Scene({ stage = 0, fixed = 0, total = 3 }) {
  const f = Math.min(3, Math.round((fixed / total) * 3));
  const [a, b] = SKY[f];
  const dx = [0, -16, 12, -8, 6][stage] ?? 0;
  const wall = [];
  for (let r = 0; r < 3; r++) {
    let x = -10 - (r % 2) * 18;
    let k = 0;
    while (x < 370) {
      const w = 34 + ((k * 7 + r * 13) % 5) * 4;
      wall.push(<rect key={`${r}-${k}`} x={x} y={470 + r * 26} width={w - 3} height={23} rx="9" fill={['#a9a395', '#98927f', '#b6b0a1'][(k + r) % 3]} stroke="#6f6a5c" strokeWidth="1.6" />);
      x += w;
      k++;
    }
  }
  return (
    <svg className="scene" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: a, transition: 'stop-color 1.6s' }} />
          <stop offset="1" style={{ stopColor: b, transition: 'stop-color 1.6s' }} />
        </linearGradient>
      </defs>
      <rect width="360" height="640" fill="url(#sk)" />
      <circle cx={292 - f * 10} cy={120 - f * 14} r="26" fill={f < 2 ? '#fff3c0' : '#fff8d8'} opacity=".95" style={{ transition: 'all 1.6s' }} />
      <g className="cloud" fill="#fff" opacity=".55">
        <ellipse cx="70" cy="90" rx="38" ry="12" />
        <ellipse cx="96" cy="82" rx="26" ry="11" />
      </g>
      <g className="cloud slow" fill="#fff" opacity=".4">
        <ellipse cx="240" cy="170" rx="34" ry="10" />
        <ellipse cx="262" cy="163" rx="22" ry="9" />
      </g>
      <path d="M0 330 Q90 270 180 320 T360 300 V500 H0Z" fill="#4d7d55" />
      <path d="M0 380 Q110 330 220 372 T360 350 V500 H0Z" fill="#3f6b49" />
      <Fukugi x={36 + dx} y={330} s={0.9} />
      <Fukugi x={330 + dx} y={340} s={0.8} delay={0.7} />
      <House x={14 + dx} y={348} w={108} />
      <House x={236 + dx} y={356} w={110} />
      <rect x="0" y="456" width="360" height="100" fill="#8b866f" />
      {wall}
      <rect x="0" y="548" width="360" height="92" fill="#e2cba2" />
      <rect x="0" y="548" width="360" height="10" fill="#c9ae80" opacity=".6" />
      <polygon points="0,596 112,596 36,640 0,640" fill="#5e8f50" />
      <polygon points="360,596 248,596 324,640 360,640" fill="#5e8f50" />
      <rect width="360" height="640" fill="#1c1240" opacity={Math.max(0, 0.3 - f * 0.1)} style={{ transition: 'opacity 1.6s' }} />
    </svg>
  );
}

export function Mina({ size = 40 }) {
  return (
    <g>
      <ellipse cx="0" cy="18" rx="12" ry="4" fill="rgba(0,0,0,.25)" />
      <rect x="-9" y="2" width="18" height="16" rx="6" fill="#e0533f" />
      <circle cx="0" cy="-6" r="11" fill="#f4cfa4" stroke="#7a4a2a" strokeWidth="2" />
      <path d="M-11 -8 Q-10 -20 0 -19 Q11 -20 11 -8 Q4 -14 -11 -8Z" fill="#2a1d14" />
      <circle cx="-4" cy="-5" r="1.8" fill="#2a1d14" />
      <circle cx="4" cy="-5" r="1.8" fill="#2a1d14" />
      <path d="M-3 0 Q0 3 3 0" stroke="#7a3a2a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <rect x="10" y="4" width="9" height="11" rx="2" fill="#8a6a3a" stroke="#5a4020" strokeWidth="1.6" />
    </g>
  );
}
