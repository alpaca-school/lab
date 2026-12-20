import React, { useEffect, useRef, useState } from 'react';
import { sfx, bgm } from './audio.js';
import { K, Harly } from './ui.jsx';

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };

function useGameCanvas(setup) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; const ctx = cv.getContext('2d');
    let raf, last = performance.now(), alive = true;
    const fit = () => { const r = cv.getBoundingClientRect(); const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.max(2, Math.round(r.width * d)); cv.height = Math.max(2, Math.round(r.height * d)); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(cv);
    const api = setup(cv);
    const loop = (now) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      api.update(dt);
      ctx.setTransform(cv.width / 360, 0, 0, cv.height / 640, 0, 0);
      api.draw(ctx);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); api.dispose && api.dispose(); };
  }, []);
  return ref;
}

export function drawGem(c, x, y, s, rot = 0, blink = 0, mood = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const g = c.createLinearGradient(-16, -20, 16, 20);
  g.addColorStop(0, '#d4ffe0'); g.addColorStop(0.5, '#4fd18b'); g.addColorStop(1, '#1d8f5c');
  c.fillStyle = g; c.strokeStyle = '#0e5a3a'; c.lineWidth = 2.2; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(0, -18); c.lineTo(15, -8); c.lineTo(15, 8); c.lineTo(0, 18); c.lineTo(-15, 8); c.lineTo(-15, -8); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.3;
  c.beginPath(); c.moveTo(-15, -8); c.lineTo(0, -2); c.lineTo(15, -8); c.moveTo(0, -2); c.lineTo(0, 18); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(-7, -9, 3.2, 1.8, -0.5, 0, 7); c.fill();
  c.fillStyle = '#103a28'; c.beginPath(); c.ellipse(-5.5, 3, 2.2, blink ? 0.5 : 3, 0, 0, 7); c.ellipse(5.5, 3, 2.2, blink ? 0.5 : 3, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,120,150,.55)'; c.beginPath(); c.arc(-9.5, 8, 2.2, 0, 7); c.arc(9.5, 8, 2.2, 0, 7); c.fill();
  c.strokeStyle = '#103a28'; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath();
  if (mood < 0) c.arc(0, 11.5, 3, Math.PI * 1.15, Math.PI * 1.85); else c.arc(0, 6.6, 3.6, 0.12 * Math.PI, 0.88 * Math.PI);
  c.stroke(); c.restore();
}
function drawStar(c, x, y, r, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath();
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, rr = i % 2 ? r * 0.38 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  c.closePath(); c.fill(); c.restore();
}
function drawRock(c, x, y, r, a) {
  c.save(); c.translate(x, y); c.rotate(a); c.beginPath();
  const n = 9;
  for (let i = 0; i < n; i++) { const ang = i / n * Math.PI * 2, rr = r * (i % 2 ? 0.8 : 1.08); const px = Math.cos(ang) * rr, py = Math.sin(ang) * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.closePath();
  const g = c.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#b5bbc4'); g.addColorStop(1, '#4f555f');
  c.fillStyle = g; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#262a31'; c.lineJoin = 'round'; c.stroke();
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-r * 0.4, -r * 0.2); c.lineTo(-r * 0.05, r * 0.15); c.lineTo(r * 0.3, -r * 0.1); c.stroke();
  c.restore();
}

const SKY = [
  { f: 0, top: '#06122e', bot: '#0f3358' },
  { f: 0.28, top: '#0c2b3a', bot: '#14573f' },
  { f: 0.6, top: '#16503a', bot: '#2f8d5a' },
  { f: 0.85, top: '#2f8d5a', bot: '#6cc9a0' },
  { f: 1, top: '#9fe3f0', bot: '#e8f8ff' },
];
function bgColors(f) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const a = SKY[i], b = SKY[i + 1];
    if (f <= b.f) { const t = (f - a.f) / (b.f - a.f); return [mix(a.top, b.top, t), mix(a.bot, b.bot, t)]; }
  }
  return [SKY[4].top, SKY[4].bot];
}

/* ===== ステージ1：蛇紋岩をのぼる ===== */
export function Climb({ onDone }) {
  const [banner, setBanner] = useState({ id: 1, a: 'うまれたよ！', b: 'ちきゅうの ふかい ところ' });
  const [hud, setHud] = useState({ f: 0, n: 0 });
  const [hint, setHint] = useState(true);
  useEffect(() => { const t = setTimeout(() => setHint(false), 6000); return () => clearTimeout(t); }, []);
  const ref = useGameCanvas((cv) => {
    const TOTAL = 4600, PY = 480;
    const rnd = mulberry32((Date.now() % 100000) | 0);
    const R = (a, b) => a + (b - a) * rnd();
    const rocks = [], sparks = [], slips = [], veins = [], bubbles = [];
    for (let y = 430; y < TOTAL - 320; y += R(105, 150)) {
      const x1 = R(45, 315);
      rocks.push({ x: x1, y, r: R(17, 25), a: rnd() * 6 });
      if (rnd() < 0.3) { let x2 = R(45, 315); if (Math.abs(x2 - x1) < 130) x2 = x1 + (x1 < 180 ? 140 : -140); rocks.push({ x: x2, y: y + R(-30, 30), r: R(15, 21), a: rnd() * 6 }); }
    }
    for (let y = 320; y < TOTAL - 230; y += R(170, 240)) {
      const cx = R(70, 290);
      for (let i = 0; i < 3; i++) { const sx = cx + (i - 1) * 32, sy = y - Math.abs(i - 1) * 14; if (!rocks.some(r => Math.hypot(r.x - sx, r.y - sy) < r.r + 26)) sparks.push({ x: sx, y: sy, got: false, p: rnd() * 6 }); }
    }
    for (let y = 1300; y < TOTAL * 0.84; y += R(280, 380)) slips.push({ x: R(70, 290), y, rx: 46, ry: 105 });
    for (let i = 0; i < 28; i++) veins.push({ x: R(-20, 380), y: R(0, 1300), len: R(70, 170), ang: R(-0.5, 0.5) });
    for (let i = 0; i < 30; i++) bubbles.push({ x: R(0, 360), y: R(0, 760), r: R(2, 6) });
    let pos = 0, v = 0, x = 180, tx = 180, inv = 0, shake = 0, t = 0, endT = -1, doneCalled = false, hudT = 0, n = 0, bumps = 0, zone = 0, bid = 1, wasSlip = false;
    const parts = [];
    const burst = (px, py, col, k = 8, sp = 90) => { for (let i = 0; i < k; i++) { const a = rnd() * 6.28; parts.push({ x: px, y: py, vx: Math.cos(a) * sp * rnd(), vy: Math.sin(a) * sp * rnd(), life: 0.6 + rnd() * 0.3, col }); } };
    const move = (e) => { const r = cv.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width * 360, 24, 336); setHint(false); };
    const down = (e) => { try { cv.setPointerCapture(e.pointerId); } catch (_) {} move(e); sfx.tap(); };
    const keys = {};
    const kd = (e) => { keys[e.key] = true; }, ku = (e) => { keys[e.key] = false; };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move);
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    window.__dbg = { get: () => ({ pos, v, x, n, bumps }), setPos: (p) => { pos = p; }, setTx: (a) => { tx = a; } };

    const update = (dt) => {
      t += dt;
      if (keys.ArrowLeft) tx = clamp(tx - 260 * dt, 24, 336);
      if (keys.ArrowRight) tx = clamp(tx + 260 * dt, 24, 336);
      const f = pos / TOTAL;
      if (endT >= 0) {
        endT += dt; v = 380; pos += v * dt; x += (180 - x) * dt * 3;
        if (endT > 1.1 && !doneCalled) { doneCalled = true; onDone({ sparks: n, bumps }); }
      } else {
        let target = f > 0.86 ? 135 : 125;
        const slip = slips.some(s => Math.abs(x - s.x) < s.rx * 0.95 && Math.abs(pos - s.y) < s.ry);
        if (slip) { target = 280; if (!wasSlip) sfx.boost(); }
        wasSlip = slip;
        v += (target - v) * Math.min(1, dt * (v < target ? 3 : 2.2));
        pos += v * dt; if (pos < 0) pos = 0;
        x += (tx - x) * Math.min(1, dt * 11);
        inv = Math.max(0, inv - dt);
        if (inv <= 0) {
          for (const r of rocks) {
            const dx = x - r.x, dy = pos - r.y;
            if (Math.abs(dy) < 60 && Math.hypot(dx, dy) < r.r + 12) {
              pos = r.y - r.r - 22; v = -90; inv = 0.7; shake = 0.35; bumps++; sfx.bump();
              const dir = dx >= 0 ? 1 : -1; tx = clamp(x + dir * 70, 24, 336); x += dir * 14;
              burst(x, PY, '#c9ced6', 10, 130); break;
            }
          }
        }
        for (const s of sparks) if (!s.got && Math.abs(s.y - pos) < 40 && Math.hypot(s.x - x, s.y - pos) < 25) { s.got = true; n++; sfx.spark(n); burst(x, PY - (s.y - pos), '#fff3a0', 6, 70); }
        if (f > 0.28 && zone < 1) { zone = 1; setBanner({ id: ++bid, a: 'じゃもんがんの みち', b: 'ぬるぬるに のると ぐ〜んと はやい！' }); sfx.zone(); }
        if (f > 0.85 && zone < 2) { zone = 2; setBanner({ id: ++bid, a: 'もうすぐ ちじょう！', b: 'あと すこし！' }); sfx.zone(); }
        if (pos >= TOTAL) { endT = 0; sfx.arrive(); burst(x, PY, '#ffffff', 24, 200); }
      }
      shake = Math.max(0, shake - dt);
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; }
      for (let i = parts.length - 1; i >= 0; i--) if (parts[i].life <= 0) parts.splice(i, 1);
      if (Math.random() < 0.6 && endT < 0) parts.push({ x: x + (Math.random() - 0.5) * 8, y: PY + 14, vx: (Math.random() - 0.5) * 20, vy: 40 + v * 0.3, life: 0.4, col: 'rgba(160,255,200,.7)' });
      hudT += dt; if (hudT > 0.12) { hudT = 0; const ff = clamp(pos / TOTAL, 0, 1); setHud({ f: ff, n }); bgm.intensity(ff); }
    };

    const draw = (c) => {
      const f = clamp(pos / TOTAL, 0, 1);
      const [top, bot] = bgColors(f);
      c.save();
      if (shake > 0) c.translate((Math.random() - 0.5) * 8 * shake / 0.35, (Math.random() - 0.5) * 8 * shake / 0.35);
      const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, top); g.addColorStop(1, bot);
      c.fillStyle = g; c.fillRect(-10, -10, 380, 660);
      // veins (蛇紋岩のすじ)
      c.lineCap = 'round';
      for (const vn of veins) {
        const sy = ((vn.y - pos * 0.7) % 1300 + 1300) % 1300 - 330;
        c.strokeStyle = `rgba(255,255,255,${f < 0.28 ? 0.05 : 0.14})`; c.lineWidth = 3;
        c.beginPath(); c.moveTo(vn.x, sy); c.lineTo(vn.x + Math.sin(vn.ang) * vn.len, sy + Math.cos(vn.ang) * vn.len); c.stroke();
      }
      // bubbles
      c.fillStyle = 'rgba(200,240,255,.18)';
      for (const b of bubbles) { const by = 700 - (((b.y + pos * 0.4) % 760 + 760) % 760); c.beginPath(); c.arc(b.x + Math.sin(t + b.y) * 4, by, b.r, 0, 7); c.fill(); }
      // slips
      for (const s of slips) {
        const sy = PY - (s.y - pos); if (sy < -140 || sy > 780) continue;
        const sg = c.createRadialGradient(s.x, sy, 4, s.x, sy, s.ry);
        sg.addColorStop(0, 'rgba(190,255,200,.95)'); sg.addColorStop(0.6, 'rgba(90,200,130,.7)'); sg.addColorStop(1, 'rgba(60,160,100,0)');
        c.fillStyle = sg; c.beginPath(); c.ellipse(s.x, sy, s.rx, s.ry, 0, 0, 7); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.lineCap = 'round';
        for (let i = 0; i < 3; i++) { const o = ((t * 70 + i * 40) % 120) - 60; c.beginPath(); c.moveTo(s.x - 14, sy - o + 14); c.lineTo(s.x, sy - o); c.lineTo(s.x + 14, sy - o + 14); c.stroke(); }
      }
      // sparkles
      c.fillStyle = '#fff3a0';
      for (const s of sparks) { if (s.got) continue; const sy = PY - (s.y - pos); if (sy < -20 || sy > 660) continue; drawStar(c, s.x, sy, 9 + Math.sin(t * 5 + s.p) * 2, t + s.p); }
      // rocks
      for (const r of rocks) { const ry = PY - (r.y - pos); if (ry < -50 || ry > 690) continue; drawRock(c, r.x, ry, r.r, r.a); }
      // particles
      for (const p of parts) { c.globalAlpha = clamp(p.life * 2, 0, 1); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, 3, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      // surface glow
      if (f > 0.85) { const a = clamp((f - 0.85) / 0.15, 0, 1); const lg = c.createLinearGradient(0, 0, 0, 260); lg.addColorStop(0, `rgba(255,255,255,${0.75 * a})`); lg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = lg; c.fillRect(0, 0, 360, 260); }
      // player
      const blink = (t % 3.2) < 0.12 ? 1 : 0;
      if (inv > 0 && Math.floor(t * 20) % 2) c.globalAlpha = 0.4;
      drawGem(c, x, PY, 1.25 + (endT >= 0 ? endT * 0.4 : 0), Math.sin(t * 6) * 0.06 + (x - tx) * -0.004, blink, inv > 0 ? -1 : 0);
      c.globalAlpha = 1;
      if (endT >= 0) { c.fillStyle = `rgba(255,255,255,${clamp(endT / 0.9, 0, 1)})`; c.fillRect(-10, -10, 380, 660); }
      c.restore();
    };
    return { update, draw, dispose: () => { cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); } };
  });
  return (
    <div className="gscreen">
      <canvas ref={ref} className="cv" />
      <div className="ghud">
        <div className="chip">ちじょうまで <b>{Math.round(hud.f * 100)}</b>%</div>
        <div style={{ flex: 1 }} />
        <div className="chip">✨ <b>{hud.n}</b></div>
      </div>
      <div className="gauge"><div className="gauge-fill" style={{ height: `${hud.f * 100}%` }} /><div className="gauge-gem" style={{ bottom: `calc(${hud.f * 100}% - 3cqw)` }} /></div>
      <div className="banner" key={banner.id}><div className="b1">{banner.a}</div><div className="b2">{banner.b}</div></div>
      {hint && <div className="finger-hint"><div className="finger" /><div className="hint-text">ゆびを よこに うごかそう</div></div>}
    </div>
  );
}

/* ===== ステージ2：フォッサマグナをとびこえる ===== */
export function Rift({ onDone }) {
  const [passed, setPassed] = useState(0);
  const [hint, setHint] = useState(true);
  const [oops, setOops] = useState(0);
  const [arrive, setArrive] = useState(false);
  const finRef = useRef(false);
  const finish = () => { if (finRef.current) return; finRef.current = true; onDone({ falls: oops }); };
  useEffect(() => { if (!arrive) return; const t = setTimeout(finish, 4000); return () => clearTimeout(t); }, [arrive]);
  useEffect(() => { const t = setTimeout(() => setHint(false), 7000); return () => clearTimeout(t); }, []);
  const ref = useGameCanvas((cv) => {
    const GY = 470, SPEED = 170, END = 2650, PX = 100;
    const cracks = [{ x: 560, w: 56 }, { x: 1010, w: 66 }, { x: 1500, w: 76 }, { x: 2040, w: 86 }];
    let wx = 0, py = GY, vy = 0, ground = true, coyote = 0, buf = 0, falling = false, blinkT = 0, t = 0, falls = 0, done = false, sp = 0, pass = 0, rot = 0, landSfx = false;
    const parts = [];
    const puff = (x, y, k = 6) => { for (let i = 0; i < k; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 60, vy: -Math.random() * 40, life: 0.5 }); };
    const jump = () => { buf = 0.13; };
    const down = () => { jump(); };
    const kd = (e) => { if (e.key === ' ' || e.key === 'ArrowUp') jump(); };
    cv.addEventListener('pointerdown', down); window.addEventListener('keydown', kd);
    window.__dbg = { get: () => ({ wx, py, falls, pass }), setWx: (v) => { wx = v; } };
    const gapAt = (px) => cracks.some(c => px > c.x + 10 && px < c.x + c.w - 10);
    const update = (dt) => {
      t += dt; blinkT = Math.max(0, blinkT - dt); buf = Math.max(0, buf - dt); coyote = Math.max(0, coyote - dt);
      sp = falling || blinkT > 0 || done ? 0 : Math.min(SPEED, sp + 260 * dt);
      wx += sp * dt;
      const px = wx + PX;
      if (buf > 0 && (ground || coyote > 0) && !falling) { vy = -570; ground = false; coyote = 0; buf = 0; sfx.jump(); puff(PX, GY + 14, 4); }
      vy += 1500 * dt; py += vy * dt;
      if (!falling) {
        const over = gapAt(px);
        if (py >= GY && vy >= 0) {
          if (!over) {
            if (!ground && vy > 150) { sfx.land(); puff(PX, GY + 14, 6); }
            py = GY; vy = 0; ground = true; coyote = 0.1;
          } else {
            ground = false;
            if (py > GY + 10 && coyote <= 0) { falling = true; falls++; setOops(falls); sfx.fall(); }
          }
        }
      } else {
        if (py > 700) {
          const prev = [...cracks].reverse().find(c => c.x < px) || cracks[0];
          wx = prev.x - 210; py = GY; vy = 0; ground = true; falling = false; blinkT = 0.7; sp = 0;
        }
      }
      rot += (ground ? 0 : 6) * dt;
      const np = cracks.filter(c => px > c.x + c.w).length;
      if (np !== pass) { pass = np; setPassed(np); sfx.good(); puff(PX, GY, 10); }
      if (!done && px > END) { done = true; sfx.arrive(); bgm.intensity(1); setArrive(true); }
      for (const p of parts) { p.x += p.vx * dt - sp * dt; p.y += p.vy * dt; p.life -= dt; }
      for (let i = parts.length - 1; i >= 0; i--) if (parts[i].life <= 0) parts.splice(i, 1);
    };
    const mount = (c, par, base, amp, f1, f2, col) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(-5, 640);
      for (let sx = -5; sx <= 365; sx += 10) { const wxx = sx + wx * par; c.lineTo(sx, base - amp * (0.55 + 0.3 * Math.sin(wxx * f1) + 0.25 * Math.sin(wxx * f2 + 1.3))); }
      c.lineTo(365, 640); c.closePath(); c.fill();
    };
    const board = (c, wxp, y, w, h, l1, l2) => {
      const sx = wxp - wx; if (sx < -w - 20 || sx > 380) return;
      c.fillStyle = '#6b4a2b'; c.fillRect(sx + w / 2 - 4, y + h, 8, GY - y - h);
      c.fillStyle = '#f3e2b5'; c.strokeStyle = '#6b4a2b'; c.lineWidth = 4; c.beginPath(); c.roundRect(sx, y, w, h, 8); c.fill(); c.stroke();
      c.fillStyle = '#3a2a1a'; c.textAlign = 'center'; c.font = '800 17px "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif'; c.fillText(l1, sx + w / 2, y + 26);
      if (l2) { c.font = '700 12px "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif'; c.fillText(l2, sx + w / 2, y + 46); }
    };
    const draw = (c) => {
      const g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#7cc7f2'); g.addColorStop(1, '#eaf7ff');
      c.fillStyle = g; c.fillRect(0, 0, 360, 640);
      // clouds
      c.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 4; i++) { const cx = ((i * 190 - wx * 0.12) % 760 + 760) % 760 - 120, cy = 70 + (i % 2) * 70; c.beginPath(); c.ellipse(cx, cy, 44, 15, 0, 0, 7); c.ellipse(cx + 24, cy - 10, 28, 14, 0, 0, 7); c.ellipse(cx - 24, cy - 6, 24, 11, 0, 0, 7); c.fill(); }
      mount(c, 0.15, 360, 150, 0.011, 0.027, '#a8c6e6');
      mount(c, 0.35, 420, 110, 0.016, 0.041, '#7fb48e');
      // ground
      c.fillStyle = '#80583a'; c.fillRect(0, GY + 12, 360, 200);
      c.fillStyle = '#6dbb5e'; c.fillRect(0, GY + 12, 360, 10);
      c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 3;
      for (let i = 0; i < 4; i++) { const yy = GY + 44 + i * 26; c.beginPath(); for (let sx = 0; sx <= 360; sx += 20) { const yo = Math.sin((sx + wx) * 0.05 + i) * 3; sx ? c.lineTo(sx, yy + yo) : c.moveTo(sx, yy + yo); } c.stroke(); }
      // cracks
      for (const k of cracks) {
        const sx = k.x - wx; if (sx < -120 || sx > 380) continue;
        const cg = c.createLinearGradient(0, GY + 10, 0, 640); cg.addColorStop(0, '#2a1810'); cg.addColorStop(0.7, '#5a1f10'); cg.addColorStop(1, '#ff7a2e');
        c.fillStyle = cg; c.fillRect(sx, GY + 10, k.w, 640 - GY);
        c.fillStyle = '#6dbb5e'; c.fillRect(sx - 2, GY + 12, 4, 10); c.fillRect(sx + k.w - 2, GY + 12, 4, 10);
        c.fillStyle = '#4b2f1c'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(sx, GY + 30 + i * 36); c.lineTo(sx + 10, GY + 40 + i * 36); c.lineTo(sx, GY + 50 + i * 36); c.fill(); c.beginPath(); c.moveTo(sx + k.w, GY + 40 + i * 36); c.lineTo(sx + k.w - 10, GY + 50 + i * 36); c.lineTo(sx + k.w, GY + 60 + i * 36); c.fill(); }
        c.fillStyle = 'rgba(255,200,120,.85)'; c.font = '800 13px "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif'; c.textAlign = 'center'; c.fillText('ここ！', sx + k.w / 2, GY - 8 + Math.sin(t * 6) * 2 - 70);
        c.beginPath(); c.moveTo(sx + k.w / 2 - 7, GY - 66 + Math.sin(t * 6) * 2); c.lineTo(sx + k.w / 2 + 7, GY - 66 + Math.sin(t * 6) * 2); c.lineTo(sx + k.w / 2, GY - 54 + Math.sin(t * 6) * 2); c.fillStyle = '#ff9d3d'; c.fill();
      }
      board(c, 230, 250, 250, 62, 'フォッサマグナ', 'ラテンごで「おおきな みぞ」');
      board(c, END - 150, 250, 190, 62, 'いといがわ →', 'ひめかわが ちかいよ！');
      // particles
      for (const p of parts) { c.globalAlpha = clamp(p.life * 2, 0, 1); c.fillStyle = '#e8dcc0'; c.beginPath(); c.arc(p.x, p.y, 3.5, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      // player
      if (blinkT > 0 && Math.floor(t * 18) % 2) c.globalAlpha = 0.35;
      c.fillStyle = 'rgba(0,0,0,.18)'; if (!falling) { c.beginPath(); c.ellipse(PX, GY + 17, 15 * clamp(1 - (GY - py) / 220, 0.4, 1), 4, 0, 0, 7); c.fill(); }
      drawGem(c, PX, py - 4, 1.2, ground ? Math.sin(t * 12) * 0.05 : rot * 0.4, (t % 3) < 0.1 ? 1 : 0, falling ? -1 : 0);
      c.globalAlpha = 1;
    };
    return { update, draw, dispose: () => { cv.removeEventListener('pointerdown', down); window.removeEventListener('keydown', kd); } };
  });
  return (
    <div className="gscreen">
      <canvas ref={ref} className="cv" />
      <div className="ghud dark">
        <div className="chip dark">みぞを こえよう</div>
        <div style={{ flex: 1 }} />
        <div className="chip dark">{[0, 1, 2, 3].map(i => <span key={i} className={'dot' + (i < passed ? ' on' : '')} />)}</div>
      </div>
      {hint && <div className="tap-hint"><Harly size={56} /><div className="bubble">タップで ジャンプ！<br />みぞの てまえで ポン！</div></div>}
      {oops > 0 && !arrive && <div className="oops" key={oops}>だいじょうぶ！ もういちど！</div>}
      {arrive && (
        <div className="arrive" onClick={finish}>
          <div className="arrive-box">
            <div className="arrive-t"><K s="にしの ふちに ついた！" /></div>
            <div className="arrive-s"><K s="ここは フォッサマグナの にしの ふち。 糸魚川《いといがわ》—静岡《しずおか》 構造線《こうぞうせん》 と いうよ。" /></div>
            <div className="arrive-n">（みぞを とびこえるのは ゲームの えんしゅつだよ）</div>
            <div className="arrive-go">タップで すすむ</div>
          </div>
        </div>
      )}
    </div>
  );
}
