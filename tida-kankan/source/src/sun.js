// 太陽の高度・方位の計算。
// 出典：国立天文台 暦計算室「太陽の高度,方位角および影の位置の概略値の求め方」
//   sin h = sinφ sinδ + cosφ cosδ cosH
//   cos h sinA = −cosδ sinH
//   cos h cosA = cosφ sinδ − sinφ cosδ cosH
//   影の長さ = 物の高さ × cot h
// δ（太陽の赤緯）は、夏至ごろ +23°26′、春分・秋分ごろ 0°、冬至ごろ −23°26′ とする。
// H（時角）は、ゲーム用に「いちばん高い時＝12時」とした簡略の時間から (hour−12)×15° とする。

export const PLACES = {
  naha: { id: "naha", label: "那覇《なは》", lat: 26.2167 },       // 国立天文台 暦計算室 日の出入り（那覇）
  tokyo: { id: "tokyo", label: "東京《とうきょう》", lat: 35.65 }, // 北緯35°39′（国立天文台の計算例）
  tropic: { id: "tropic", label: "北回帰線《きたかいきせん》", lat: 23.4333 } // 北緯23°26′
};

export const DECL = { summer: 23.4333, equinox: 0, winter: -23.4333 };

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

export function sunAt(latDeg, declDeg, hour) {
  const H = rad((hour - 12) * 15);
  const phi = rad(latDeg);
  const d = rad(declDeg);
  const sinh = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(H);
  const h = Math.asin(Math.max(-1, Math.min(1, sinh)));
  let A = 0;
  if (Math.cos(h) > 1e-6) {
    const y = -Math.cos(d) * Math.sin(H);
    const x = Math.cos(phi) * Math.sin(d) - Math.sin(phi) * Math.cos(d) * Math.cos(H);
    A = Math.atan2(y, x);
  }
  return { alt: deg(h), az: (deg(A) + 360) % 360 };
}

// 1mの棒のかげの長さ（cm）。太陽が地平線の近くなら null
export function shadowCm(altDeg) {
  if (altDeg < 3) return null;
  return 100 / Math.tan(rad(altDeg));
}

export function formatClock(hour) {
  const h = Math.floor(hour + 1e-6);
  const m = Math.round((hour - h) * 60);
  const ampm = h < 12 ? "午前《ごぜん》" : "午後《ごご》";
  return { ampm, text: `${h}:${String(m).padStart(2, "0")}` };
}
