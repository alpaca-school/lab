import React from 'react';

// {漢字|よみ} → ruby
export const K = ({ s }) => {
  const parts = []; const re = /\{([^|}]+)\|([^}]+)\}/g; let i = 0, m, k = 0;
  while ((m = re.exec(s))) {
    if (m.index > i) parts.push(s.slice(i, m.index));
    parts.push(<ruby key={k++}>{m[1]}<rt>{m[2]}</rt></ruby>);
    i = m.index + m[0].length;
  }
  if (i < s.length) parts.push(s.slice(i));
  return <>{parts}</>;
};

export const Gem = ({ size = 80, style, className }) => (
  <svg viewBox="-22 -24 44 48" width={size} height={size * 48 / 44} style={style} className={className}>
    <defs>
      <linearGradient id="gemg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d4ffe0" /><stop offset=".5" stopColor="#4fd18b" /><stop offset="1" stopColor="#1d8f5c" />
      </linearGradient>
    </defs>
    <path d="M0-18L15-8V8L0 18L-15 8V-8Z" fill="url(#gemg)" stroke="#0e5a3a" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M-15-8L0-2L15-8M0-2V18" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.3" />
    <ellipse cx="-7" cy="-9" rx="3.2" ry="1.8" transform="rotate(-28 -7 -9)" fill="rgba(255,255,255,.75)" />
    <ellipse cx="-5.5" cy="3" rx="2.2" ry="3" fill="#103a28" /><ellipse cx="5.5" cy="3" rx="2.2" ry="3" fill="#103a28" />
    <circle cx="-9.5" cy="8" r="2.2" fill="#ff9aa8" opacity=".6" /><circle cx="9.5" cy="8" r="2.2" fill="#ff9aa8" opacity=".6" />
    <path d="M-3.4 8.2Q0 11.6 3.4 8.2" fill="none" stroke="#103a28" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const Harly = ({ size = 70, style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={style}>
    <circle cx="25" cy="30" r="12" fill="#e8b97c" /><circle cx="75" cy="30" r="12" fill="#e8b97c" />
    <circle cx="25" cy="30" r="6.5" fill="#f6a9a0" /><circle cx="75" cy="30" r="6.5" fill="#f6a9a0" />
    <ellipse cx="50" cy="60" rx="38" ry="33" fill="#f2cf9a" />
    <ellipse cx="50" cy="68" rx="24" ry="19" fill="#fbe8c6" />
    <circle cx="36" cy="52" r="4.6" fill="#3a2a1a" /><circle cx="64" cy="52" r="4.6" fill="#3a2a1a" />
    <circle cx="37.5" cy="50.5" r="1.5" fill="#fff" /><circle cx="65.5" cy="50.5" r="1.5" fill="#fff" />
    <ellipse cx="50" cy="60" rx="4.2" ry="3" fill="#d46a6a" />
    <path d="M50 63Q44 70 39 66M50 63Q56 70 61 66" fill="none" stroke="#7a4a2a" strokeWidth="2" strokeLinecap="round" />
    <circle cx="26" cy="63" r="6" fill="#f4a39a" opacity=".55" /><circle cx="74" cy="63" r="6" fill="#f4a39a" opacity=".55" />
  </svg>
);

export const Magatama = ({ size = 60, color = '#4fd18b', hi = '#d4ffe0', dim }) => (
  <svg viewBox="0 0 60 60" width={size} height={size} style={{ opacity: dim ? 0.25 : 1 }}>
    <path d="M38 8C20 4 8 18 12 34c3 11 14 18 24 14 8-3 8-11 2-12-5-1-8-5-6-10 2-5 10-4 12-9 1-4-2-8-6-9z" fill={color} stroke="rgba(0,0,0,.35)" strokeWidth="2" />
    <ellipse cx="24" cy="20" rx="6" ry="3" transform="rotate(-35 24 20)" fill={hi} opacity=".8" />
    <circle cx="40" cy="14" r="2.2" fill="rgba(0,0,0,.45)" />
  </svg>
);

export const SpeechBubble = ({ children, style, who = true }) => (
  <div className="speech" style={style}>
    {who && <Harly size={0} />}
    <div className="bubble">{children}</div>
  </div>
);
