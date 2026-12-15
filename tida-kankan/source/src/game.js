// ゲームの動き（画面とは分けた計算だけの部分）
// 日よけのかげ = 日よけを、たいようの反対がわへ「高さ × cot h」だけ ずらした円。
// （水平な円板のかげは、平らな地面では同じ形のまま ずれるだけ。）
// かげの向き・長さの式は 国立天文台 暦計算室の式（sun.js）をそのまま使う。
import { sunAt, DECL } from "./sun.js";

export const CFG = {
  canopyH: 2, // 日よけの高さ（2 = 1m）
  canopyR: 1.25, // かげの大きさ
  groundR: 6.2, // 歩ける広さ
  playerR: 0.4,
  startHour: 7.5,
  endHour: 16.5,
  daySec: 40, // 1日をなんびょうで遊ぶか
  speed: 2.7, // ガンジューの歩くはやさ
  drain: 19, // ひなたで げんきが へる（1びょうあたり）
  regen: 30, // かげで げんきが もどる
  waterHeal: 12,
  items: 5,
  pickR: 0.8,
  maxShadeLen: 5.2
};

const rad = (d) => (d * Math.PI) / 180;

function mulberry32(a) {
  let t = a >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeItems(seed) {
  const rnd = mulberry32(seed);
  const base = rnd() * Math.PI * 2;
  const list = [];
  for (let i = 0; i < CFG.items; i += 1) {
    const ang = base + (i / CFG.items) * Math.PI * 2 + (rnd() - 0.5) * 0.6;
    const r = 3.2 + rnd() * 2.6;
    list.push({ x: Math.sin(ang) * r, z: -Math.cos(ang) * r, got: false });
  }
  return list;
}

// かげの まんなか。たいようが 出ていない間は null
export function shadeCenter(alt, az) {
  if (alt <= 1.5) return null;
  const a = Math.max(alt, 10);
  const len = Math.min(CFG.maxShadeLen, CFG.canopyH / Math.tan(rad(a)));
  return { x: -Math.sin(rad(az)) * len, z: Math.cos(rad(az)) * len, len };
}

export function newState(seed, lat, season) {
  const { alt, az } = sunAt(lat, DECL[season], CFG.startHour);
  const c = shadeCenter(alt, az);
  return {
    hour: CFG.startHour,
    heat: 100,
    px: c ? c.x : 0,
    pz: c ? c.z : 0.6,
    tx: null,
    tz: null,
    items: makeItems(seed),
    got: 0,
    shaded: true,
    done: null,
    lastHour: Math.floor(CFG.startHour),
    warned: false
  };
}

// dt びょう すすめる。おこったことを配列で返す（音に使う）
export function step(S, dt, lat, season, keys) {
  const ev = [];
  if (S.done) return ev;
  S.hour += (dt * (CFG.endHour - CFG.startHour)) / CFG.daySec;
  if (S.hour >= CFG.endHour) S.hour = CFG.endHour;

  // うごき
  let mx = 0;
  let mz = 0;
  if (keys && (keys.x || keys.z)) {
    const n = Math.hypot(keys.x, keys.z) || 1;
    mx = keys.x / n;
    mz = keys.z / n;
    S.tx = null;
    S.tz = null;
  } else if (S.tx != null) {
    const dx = S.tx - S.px;
    const dz = S.tz - S.pz;
    const d = Math.hypot(dx, dz);
    if (d < 0.08) {
      S.tx = null;
      S.tz = null;
    } else {
      mx = dx / d;
      mz = dz / d;
      const stepLen = Math.min(d, CFG.speed * dt);
      S.px += mx * stepLen;
      S.pz += mz * stepLen;
      mx = 0;
      mz = 0;
    }
  }
  if (mx || mz) {
    S.px += mx * CFG.speed * dt;
    S.pz += mz * CFG.speed * dt;
  }
  const r = Math.hypot(S.px, S.pz);
  if (r > CFG.groundR) {
    S.px *= CFG.groundR / r;
    S.pz *= CFG.groundR / r;
  }

  // かげ・げんき
  const { alt, az } = sunAt(lat, DECL[season], S.hour);
  const c = shadeCenter(alt, az);
  S.shaded = c ? Math.hypot(S.px - c.x, S.pz - c.z) < CFG.canopyR : true;
  if (S.shaded) S.heat = Math.min(100, S.heat + CFG.regen * dt);
  else S.heat = Math.max(0, S.heat - CFG.drain * dt);
  if (S.heat > 45) S.warned = false;
  if (!S.warned && S.heat <= 30) {
    S.warned = true;
    ev.push("ng");
  }

  // 水
  S.items.forEach((it) => {
    if (!it.got && Math.hypot(S.px - it.x, S.pz - it.z) < CFG.pickR) {
      it.got = true;
      S.got += 1;
      S.heat = Math.min(100, S.heat + CFG.waterHeal);
      ev.push("ok");
    }
  });

  const hr = Math.floor(S.hour);
  if (hr !== S.lastHour) {
    S.lastHour = hr;
    ev.push("tick");
  }

  if (S.heat <= 0) {
    S.done = "over";
  } else if (S.hour >= CFG.endHour) {
    S.done = "clear";
  }
  return ev;
}

export function starsOf(got) {
  return got >= 4 ? 3 : got >= 2 ? 2 : 1;
}
