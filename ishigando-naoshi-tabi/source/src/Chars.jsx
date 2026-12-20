// 共有のキャラ部品集（lab/shared/characters/2d）の顔を、そのまま取り込んだもの。形・色は変えない。
// 出典：shared/characters/2d/sarabanji.svg, shizu.svg
const SARABA_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-hidden="true"><defs><clipPath id="clip-SARABA"><circle cx="128" cy="128" r="124"/></clipPath></defs><g clip-path="url(#clip-SARABA)"><circle cx="128" cy="128" r="124" fill="#fde7b8"/><g stroke="#5a4636" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M92 196 Q88 238 80 256 L176 256 Q168 238 164 196 Z" fill="#efe4cd"/><ellipse cx="80" cy="58" rx="15" ry="32" fill="#dfd2b7" transform="rotate(-24 80 70)"/><ellipse cx="176" cy="58" rx="15" ry="32" fill="#dfd2b7" transform="rotate(24 176 70)"/><ellipse cx="128" cy="140" rx="64" ry="66" fill="#efe4cd"/><path d="M70 112 Q62 82 88 74 Q96 52 120 60 Q136 44 154 62 Q180 58 182 84 Q200 98 186 116 Q160 104 128 108 Q96 104 70 112 Z" fill="#f8f1e0"/></g><ellipse cx="84" cy="160" rx="14" ry="9" fill="#f7a9a8" opacity=".8"/><ellipse cx="172" cy="160" rx="14" ry="9" fill="#f7a9a8" opacity=".8"/><g fill="#1e1410"><ellipse cx="100" cy="138" rx="11" ry="13"/><ellipse cx="156" cy="138" rx="11" ry="13"/></g><g fill="#fff"><circle cx="104" cy="133" r="4"/><circle cx="160" cy="133" r="4"/><circle cx="97" cy="143" r="2"/><circle cx="153" cy="143" r="2"/></g><ellipse cx="128" cy="172" rx="30" ry="22" fill="#cdbb9b" stroke="#5a4636" stroke-width="5"/><path d="M120 164 Q128 170 136 164" fill="none" stroke="#4a3a30" stroke-width="5" stroke-linecap="round"/><path d="M128 168 L128 176 M118 180 Q128 188 138 180" fill="none" stroke="#4a3a30" stroke-width="4" stroke-linecap="round"/></g><circle cx="128" cy="128" r="124" fill="none" stroke="#5a4636" stroke-width="5"/></svg>`;
const SHIZU_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" aria-hidden="true"><defs><clipPath id="clip-SHIZU"><circle cx="128" cy="128" r="124"/></clipPath></defs><g clip-path="url(#clip-SHIZU)"><circle cx="128" cy="128" r="124" fill="#e3e6f6"/><g stroke="#5a4636" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M40 256 Q46 204 92 196 L164 196 Q210 204 216 256 Z" fill="#2f4f8a"/><path d="M96 196 L128 238 L160 196" fill="none" stroke="#fff" stroke-width="7"/><path d="M96 196 L128 238 L160 196" fill="none"/><circle cx="128" cy="44" r="24" fill="#e8e4de"/><ellipse cx="128" cy="128" rx="66" ry="70" fill="#f1c9a5"/><path d="M62 124 Q58 60 128 58 Q198 60 194 124 Q186 96 160 90 Q140 100 128 86 Q116 100 96 90 Q70 96 62 124 Z" fill="#e8e4de"/></g><g fill="#fff" opacity=".85"><path d="M62 236 l6 -6 l6 6 l-6 6z"/><path d="M188 236 l6 -6 l6 6 l-6 6z"/><path d="M76 216 l5 -5 l5 5 l-5 5z"/><path d="M176 216 l5 -5 l5 5 l-5 5z"/></g><ellipse cx="88" cy="150" rx="14" ry="9" fill="#f3a0a0" opacity=".8"/><ellipse cx="168" cy="150" rx="14" ry="9" fill="#f3a0a0" opacity=".8"/><g fill="none" stroke="#2a1a14" stroke-width="6" stroke-linecap="round"><path d="M92 130 Q102 120 112 130"/><path d="M144 130 Q154 120 164 130"/></g><g fill="none" stroke="#c98d6e" stroke-width="3" stroke-linecap="round"><path d="M86 140 q-6 2 -8 6"/><path d="M170 140 q6 2 8 6"/></g><path d="M112 164 Q128 178 144 164" fill="#e2756f" stroke="#5a4636" stroke-width="4" stroke-linecap="round"/><g transform="translate(182 76)"><ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="#5a4636" stroke-width="3" transform="rotate(0)"/><ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="#5a4636" stroke-width="3" transform="rotate(72)"/><ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="#5a4636" stroke-width="3" transform="rotate(144)"/><ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="#5a4636" stroke-width="3" transform="rotate(216)"/><ellipse cx="0" cy="-14" rx="10" ry="14" fill="#e3242b" stroke="#5a4636" stroke-width="3" transform="rotate(288)"/><circle r="6" fill="#ffd84a" stroke="#5a4636" stroke-width="3"/></g></g><circle cx="128" cy="128" r="124" fill="none" stroke="#5a4636" stroke-width="5"/></svg>`;

function Face({ svg, label, size, cheer, className = '' }) {
  return (
    <span
      className={'face gan' + (cheer ? ' cheer' : '') + (className ? ' ' + className : '')}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export function Saraba({ size = 56, cheer = false }) {
  return <Face svg={SARABA_SVG} label="サラバンジ" size={size} cheer={cheer} />;
}

export function Shizu({ size = 56, cheer = false }) {
  return <Face svg={SHIZU_SVG} label="シズおばぁ" size={size} cheer={cheer} />;
}

// 2人そろって（アルパカ＋オバー）
export function Pair({ size = 64, cheer = false }) {
  return (
    <span className="pair">
      <Saraba size={size} cheer={cheer} />
      <Shizu size={size} cheer={cheer} />
    </span>
  );
}

// 地図用：foreignObject は iPhone(Safari)で CSS の移動と合わないため、入れ子の <svg> で描く
const inner = (svg) => svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
export function SvgFace({ who, x = 0, y = 0, size = 36 }) {
  const svg = who === 'shizu' ? SHIZU_SVG : SARABA_SVG;
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox="0 0 256 256"
      overflow="hidden"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner(svg) }}
    />
  );
}
