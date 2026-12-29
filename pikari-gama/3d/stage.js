// ちぢむ！ぴかり窯：3Dの こうぼう。app.js から import して使う。
// キャラは アルパカすく〜るラボの 共有部品（chars3d.js、形は そのまま）。
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
import { makeCharacter, animateRig } from './chars3d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .85, ...o });
const basic = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });
const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };
const TOP = 0;                 // ろくろの 上の 高さ
const radius = w => w / 200;   // ゲームの大きさ → 3Dの半径

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const seeded = s => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const glowTex = () => canvasTex(128, 128, (x) => {
  const g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
});
let GLOW;
function glow(color, size, opacity = 1) {
  GLOW = GLOW || glowTex();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(size); return s;
}

/* ---------- 器の形（ろくろで作る まるい形） ---------- */
function profile(kind, R, thick) {
  const t = Math.max(.03, .028 * thick) * Math.min(1, Math.max(.6, R));
  const P = (a) => a.map(([x, y]) => new THREE.Vector2(x, y));
  const curve = (p0, p1, p2, p3, n) => new THREE.CubicBezierCurve(...P([p0, p1, p2, p3])).getPoints(n);
  if (kind === 'plate') {
    const H = R * .3, f = R * .55;
    return {
      H, t,
      outer: [...P([[0, .03], [f - .07, .03], [f - .05, 0], [f + .02, 0]]), ...curve([f + .02, .07], [R * .82, H * .35], [R * .93, H * .72], [R, H], 14)],
      inner: [...curve([R - t, H], [R * .86, H * .66], [R * .72, H * .4], [R * .6, H * .36], 10), ...P([[R * .4, H * .33], [R * .2, H * .32], [0, H * .32]])],
    };
  }
  const H = R * .98, f = R * .44;
  return {
    H, t,
    outer: [...P([[0, .05], [f - .09, .05], [f - .07, 0], [f + .02, 0], [f, .12]]), ...curve([f + .06, .13], [R * .84, H * .2], [R * .98, H * .55], [R, H], 18)],
    inner: curve([R - t, H], [R * .98 - t, H * .58], [R * .8 - t, H * .24], [0, .16 + t], 22),
  };
}
const lathe = (pts, seg = 56) => new THREE.LatheGeometry(pts, seg, Math.PI, Math.PI * 2);
// さらの内がわは 上から見た形で 絵をはる（絵が ゆがまない）
function planarUV(geo, R) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / (2 * R), .5 - p.getZ(i) / (2 * R));
  uv.needsUpdate = true;
}

const LOOK = {
  clay: { c: '#b9ad9c', paint: '#2b4370', rough: .95, coat: 0 },
  pottery: { c: '#d9c29c', paint: '#3a4a58', rough: .35, coat: .6, foot: '#cfa574' },
  porcelain: { c: '#f3f8fd', paint: '#0d3fae', rough: .1, coat: 1, foot: '#f2f1ec' },
  bisque: { c: '#f0ddc4', paint: '#24447f', rough: .9, coat: 0 },
  glaze: { c: '#eceeea', paint: '#5573a0', rough: .65, coat: 0 },
  ok: { c: '#f6faff', paint: '#0d3fae', rough: .1, coat: 1 },
  weak: { c: '#ddd3bd', paint: '#44567a', rough: .55, coat: .2 },
  hot: { c: '#e9e3d2', paint: '#1b2f5c', rough: .2, coat: .8 },
};

/* 器1こ。paint（絵）と 光の すけ方を もつ */
class Vessel {
  constructor() {
    this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body);
    this.mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    this.paintMat = this.mat.clone();
    this.footMat = std(0xffffff, { side: THREE.DoubleSide });
    this.outer = mesh(new THREE.BufferGeometry(), this.mat);
    this.inner = mesh(new THREE.BufferGeometry(), this.mat);
    this.rim = mesh(new THREE.BufferGeometry(), this.mat);
    this.foot = mesh(new THREE.BufferGeometry(), this.footMat);
    [this.outer, this.inner, this.rim, this.foot].forEach(m => { m.castShadow = true; m.receiveShadow = false; this.body.add(m); });
    this.canvas = document.createElement('canvas');
    this.tex = null; this.key = ''; this.pkey = ''; this.thin = canvasTex(4, 128, (x) => {
      const g = x.createLinearGradient(0, 0, 0, 128);   // ふちほど うすくて よく すける
      g.addColorStop(0, '#fff'); g.addColorStop(.45, '#c9c9c9'); g.addColorStop(1, '#333');
      x.fillStyle = g; x.fillRect(0, 0, 4, 128);
    });
    this.thin.colorSpace = THREE.NoColorSpace;
    this.mat.emissiveMap = this.thin; this.paintMat.emissiveMap = this.thin;
  }
  shape(kind, w, thick, warp) {
    const key = [kind, w.toFixed(1), thick, warp].join();
    if (key === this.key) return;
    this.key = key; this.kind = kind;
    const R = radius(w), p = profile(kind, R, thick); this.R = R; this.H = p.H; this.p = p;
    const set = (m, g) => { m.geometry.dispose(); m.geometry = g; };
    const outer = lathe(p.outer), inner = lathe(p.inner);
    if (kind === 'plate') planarUV(inner, R);
    const rim = new THREE.TorusGeometry(R - p.t / 2, p.t / 2, 8, 64); rim.rotateX(Math.PI / 2); rim.translate(0, p.H, 0);
    const foot = new THREE.TorusGeometry((kind === 'plate' ? R * .55 : R * .44) - .03, .035, 8, 48); foot.rotateX(Math.PI / 2); foot.translate(0, .012, 0);
    if (warp) [outer, inner, rim].forEach(g => {           // 焼きすぎ・うすすぎは ぐにゃり
      const a = g.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = Math.pow(Math.max(0, y / p.H), 2), th = Math.atan2(x, z);
        a.setXYZ(i, x * (1 + .09 * k * Math.sin(th * 3)) + .22 * k * R, y * (1 - .16 * k * (1 + Math.sin(th * 2 + 1)) / 2), z * (1 + .09 * k * Math.sin(th * 3)));
      }
      g.computeVertexNormals();
    });
    set(this.outer, outer); set(this.inner, inner); set(this.rim, rim); set(this.foot, foot);
    this.outer.material = kind === 'bowl' ? this.paintMat : this.mat;
    this.inner.material = kind === 'plate' ? this.paintMat : this.mat;
    this.pkey = '';
  }
  paint(look, strokes) {
    const L = LOOK[look];
    // 絵の面の たてよこ比に 合わせた キャンバス（線が つぶれない）
    let cw = 1024, ch = 1024;
    if (this.kind === 'bowl') {
      let len = 0; const o = this.p.outer; for (let i = 1; i < o.length; i++) len += o[i].distanceTo(o[i - 1]);
      ch = Math.max(128, Math.min(1024, Math.round(1024 * len / (2 * Math.PI * this.R * .85))));
    }
    const key = look + '|' + cw + 'x' + ch + '|' + JSON.stringify(strokes);
    if (key === this.pkey) return;
    this.pkey = key;
    const c = this.canvas;
    if (c.width !== cw || c.height !== ch || !this.tex) {
      c.width = cw; c.height = ch; this.tex?.dispose();
      this.tex = new THREE.CanvasTexture(c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
      this.paintMat.map = this.tex; this.paintMat.needsUpdate = true;
    }
    const x = c.getContext('2d'), rnd = seeded(7);
    x.fillStyle = L.c; x.fillRect(0, 0, cw, ch);
    if (look === 'pottery' || look === 'clay' || look === 'bisque') {   // 土の つぶ
      x.fillStyle = look === 'pottery' ? 'rgba(105,70,40,.45)' : 'rgba(120,100,80,.22)';
      for (let i = 0; i < 900; i++) x.fillRect(rnd() * cw, rnd() * ch, 3, 3);
    }
    x.strokeStyle = L.paint; x.lineCap = x.lineJoin = 'round'; x.lineWidth = this.kind === 'plate' ? 26 : Math.max(9, ch * .05);
    strokes.forEach(s => {
      x.beginPath(); s.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo'](u * cw, (1 - v) * ch)); x.stroke();
    });
    this.tex.needsUpdate = true;
    for (const m of [this.mat, this.paintMat]) {
      m.roughness = L.rough; m.clearcoat = L.coat; m.clearcoatRoughness = .08;
    }
    this.mat.color.set(L.c); this.paintMat.color.set('#ffffff');
    this.footMat.color.set(L.foot || L.c);
  }
  /* 光：すける量 0〜1（磁器だけ） */
  through(a) {
    for (const m of [this.mat, this.paintMat]) { m.emissive.set('#ffab45'); m.emissiveIntensity = a; }
  }
  heat(a) {
    for (const m of [this.mat, this.paintMat]) { m.emissive.set('#ff5a14'); m.emissiveIntensity = a; }
  }
  /* お手本の さかな（uvの 点の列で かえす） */
  fish() {
    const unit = [[-.2, 0], [-.1, .16], [.06, .16], [.16, 0], [.06, -.16], [-.1, -.16], [-.2, 0], [-.3, .16], [-.3, -.16], [-.2, 0]];
    const eye = [[.07, .04], [.075, .04]];
    let du, dv, v0;
    if (this.kind === 'plate') { du = dv = .72; v0 = .5; }
    else {
      const c = this.canvas; du = 1.6 * this.R / (2 * Math.PI * this.R * .85); dv = du * c.width / c.height * .85; v0 = .6;
    }
    const map = l => l.map(([x, y]) => [.5 + (x + .07) * du, v0 + y * dv]);
    return [map(unit), map(eye)];
  }
}

/* 点線の お手本（ちゅうもんの大きさ） */
function makeGuide(color, dash) {
  const g = new THREE.Group();
  const mat = new THREE.LineDashedMaterial({ color, dashSize: dash[0], gapSize: dash[1], depthTest: false, transparent: true });
  const a = new THREE.Line(new THREE.BufferGeometry(), mat), b = new THREE.Line(new THREE.BufferGeometry(), mat);
  a.renderOrder = b.renderOrder = 10; g.add(a, b); g.visible = false;
  g.userData.set = (kind, w) => {
    const R = radius(w), p = profile(kind, R, 3), side = p.outer.slice(3);
    const pts = [...side.slice().reverse().map(v => V3(-v.x, v.y, 0)), ...side.map(v => V3(v.x, v.y, 0))];
    a.geometry.dispose(); a.geometry = new THREE.BufferGeometry().setFromPoints(pts); a.computeLineDistances();
    const ring = []; for (let i = 0; i <= 72; i++) { const th = i / 72 * Math.PI * 2; ring.push(V3(Math.sin(th) * R, p.H, Math.cos(th) * R)); }
    b.geometry.dispose(); b.geometry = new THREE.BufferGeometry().setFromPoints(ring); b.computeLineDistances();
  };
  return g;
}

/* ---------- こうぼう ---------- */
function room() {
  const g = new THREE.Group(), rnd = seeded(3);
  const wood = canvasTex(512, 512, (x) => {
    x.fillStyle = '#9a6540'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 8; i++) {
      x.fillStyle = ['#a56e47', '#946039', '#9f6942'][i % 3]; x.fillRect(0, i * 64, 512, 62);
      x.strokeStyle = 'rgba(70,35,15,.35)'; x.lineWidth = 2;
      for (let k = 0; k < 6; k++) { const y = i * 64 + 6 + rnd() * 52; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(150, y + 8 * rnd(), 330, y - 8 * rnd(), 512, y); x.stroke(); }
    }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(2, 2);
  const floor = mesh(new THREE.PlaneGeometry(24, 14), std(0xffffff, { map: wood, roughness: .7 }), 0, -.5, 0);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const wall = mesh(new THREE.PlaneGeometry(24, 12), std(0x6c5a8c, { roughness: 1 }), 0, 4, -3.6); g.add(wall);
  // まるい まど：夜の 海と 月
  const sky = canvasTex(512, 512, (x) => {
    const s = x.createLinearGradient(0, 0, 0, 512); s.addColorStop(0, '#0b1440'); s.addColorStop(.62, '#3c4f9c'); s.addColorStop(.63, '#16306b'); s.addColorStop(1, '#0b1a44');
    x.fillStyle = s; x.fillRect(0, 0, 512, 512);
    x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) x.fillRect(rnd() * 512, rnd() * 290, 3, 3);
    x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(360, 120, 46, 0, 7); x.fill();
    x.strokeStyle = 'rgba(255,233,168,.55)'; x.lineWidth = 7;
    for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(330 - rnd() * 40, 340 + i * 18); x.lineTo(380 + rnd() * 40, 340 + i * 18); x.stroke(); }
  });
  g.add(mesh(new THREE.CircleGeometry(1.25, 48), basic(0xffffff, { map: sky }), 0, 2.5, -3.58));
  g.add(mesh(new THREE.TorusGeometry(1.28, .11, 10, 56), std(0x5b3522), 0, 2.5, -3.55));
  g.add(mesh(new THREE.BoxGeometry(2.5, .07, .06), std(0x5b3522), 0, 2.5, -3.53), mesh(new THREE.BoxGeometry(.07, 2.5, .06), std(0x5b3522), 0, 2.5, -3.53));
  // たなと 器
  const colors = [0xf2f6fb, 0x2f5aa8, 0xc9835a, 0xf2f6fb, 0x3f8f7a, 0x8a5136];
  [-2.55, 2.55].forEach((sx, si) => [1.05, 2.35].forEach((y, yi) => {
    g.add(mesh(new THREE.BoxGeometry(1.9, .1, .55), std(0x6e442a), sx, y, -3.3));
    for (let i = 0; i < 3; i++) {
      const k = (si * 2 + yi + i) % colors.length, h = .26 + rnd() * .34, r = .16 + rnd() * .1;
      const pts = [[0, 0], [r * .6, 0], [r, h * .35], [r * .85, h * .7], [r * .42, h * .86], [r * .55, h]].map(([a, b]) => new THREE.Vector2(a, b));
      g.add(mesh(new THREE.LatheGeometry(pts, 24), new THREE.MeshPhysicalMaterial({ color: colors[k], roughness: .25, clearcoat: 1, side: THREE.DoubleSide }), sx - .6 + i * .6, y + .05, -3.3));
    }
  }));
  // 赤がわらの のき（しっくいの 白い線）
  const tile = new THREE.InstancedMesh(new THREE.CylinderGeometry(.16, .16, 1.1, 18), std(0xc4553a, { roughness: .55 }), 30);
  const m4 = new THREE.Matrix4(), tq = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + .42, 0, 0));
  for (let i = 0; i < 30; i++) { m4.compose(V3(-5.2 + i * .36, 4.3, -3.15), tq, V3(1, 1, 1)); tile.setMatrixAt(i, m4); }
  g.add(tile, mesh(new THREE.BoxGeometry(12, .09, .1), std(0xf4ead9), 0, 3.93, -2.66), mesh(new THREE.BoxGeometry(12, .5, .1), std(0xa8462f), 0, 4.62, -3.3));
  // シーサー（まど の 上）
  const s = new THREE.Group(), or = std(0xd5763f, { roughness: .6 }), dk = std(0x8a3d22), wh = basic(0xfff6e8), bk = basic(0x1e1410);
  const ball = (r, mat, x, y, z, sc) => { const m = mesh(new THREE.SphereGeometry(r, 16, 12), mat, x, y, z); if (sc) m.scale.set(...sc); s.add(m); };
  ball(.24, or, 0, .2, 0, [1, .9, 1.1]); ball(.22, or, 0, .48, .14);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; ball(.09, dk, Math.cos(a) * .22, .48 + Math.sin(a) * .22, .08); }
  [-.08, .08].forEach(x => { ball(.055, wh, x, .53, .33); ball(.028, bk, x, .53, .38); ball(.07, or, x * 1.8, .06, .2); });
  ball(.08, or, 0, .42, .34, [1.3, .8, 1]); ball(.035, bk, 0, .45, .42);
  s.position.set(-1.75, 2.4, -3.1); g.add(s);
  // ちょうちん
  const lan = new THREE.Group();
  lan.add(mesh(new THREE.SphereGeometry(.28, 20, 14), basic(0xffc267)), mesh(new THREE.CylinderGeometry(.14, .14, .09, 14), std(0x3a2418), 0, .28, 0), mesh(new THREE.CylinderGeometry(.14, .14, .09, 14), std(0x3a2418), 0, -.28, 0));
  lan.children[0].scale.set(1, 1.15, 1); const halo = glow(0xffa84a, 1.9, .65); lan.add(halo);
  lan.position.set(1.72, 3.1, -2.7); g.add(lan); g.userData.halo = halo;
  return g;
}

function wheel() {
  const g = new THREE.Group(), disk = new THREE.Group();
  const top = mesh(new THREE.CylinderGeometry(1.05, 1.05, .13, 48), std(0x71798c, { roughness: .4, metalness: .35 }), 0, TOP - .065, 0); top.receiveShadow = true;
  disk.add(top);
  [.45, .8].forEach(r => { const t = mesh(new THREE.TorusGeometry(r, .012, 6, 64), std(0xaab3c6, { metalness: .5, roughness: .3 }), 0, TOP + .002, 0); t.rotation.x = Math.PI / 2; disk.add(t); });
  for (let i = 0; i < 6; i++) disk.add(mesh(new THREE.SphereGeometry(.028, 8, 6), std(0xf0c674), Math.sin(i * 1.047) * .95, TOP, Math.cos(i * 1.047) * .95));
  g.add(disk, mesh(new THREE.CylinderGeometry(.22, .34, .38, 24), std(0x444a5a, { metalness: .3, roughness: .5 }), 0, -.32, 0));
  g.userData.disk = disk; return g;
}

function kiln() {
  const g = new THREE.Group(), rnd = seeded(11);
  const brick = new THREE.InstancedMesh(new THREE.BoxGeometry(.4, .2, .3), std(0xffffff, { roughness: .9 }), 240);
  const m4 = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion();
  let n = 0;
  for (let row = 0; row < 11; row++) {
    const y = -.4 + row * .21, k = row / 11, r = 1.55 * Math.sqrt(1 - k * k * .72), cnt = Math.round(r * 16);
    for (let i = 0; i < cnt; i++) {
      const th = (i + (row % 2) * .5) / cnt * Math.PI * 2, x = Math.sin(th) * r, z = Math.cos(th) * r;
      if (z > 0 && Math.abs(x) < .72 && y < .95 - x * x * .7) continue;      // 口
      q.setFromAxisAngle(V3(0, 1, 0), th); m4.compose(V3(x, y, z), q, V3(1, 1, 1)); brick.setMatrixAt(n, m4);
      brick.setColorAt(n, col.setHSL(.035 + rnd() * .025, .52, .38 + rnd() * .12)); n++;
    }
  }
  brick.count = n; brick.castShadow = true; g.add(brick);
  g.add(mesh(new THREE.CylinderGeometry(.78, .95, .16, 32), std(0x8d4a33), 0, 1.9, 0));
  g.add(mesh(new THREE.CylinderGeometry(.22, .27, 1.0, 18), std(0x9b5137), 0, 2.4, -.15), mesh(new THREE.CylinderGeometry(.27, .27, .12, 18), std(0x5e2c1f), 0, 2.93, -.15));
  const inside = mesh(new THREE.PlaneGeometry(1.5, 1.5), basic(0x1a0c09), 0, .2, .4); g.add(inside);
  const arch = mesh(new THREE.TorusGeometry(.74, .1, 8, 40, Math.PI), std(0x5e2c1f), 0, .3, 1.5); g.add(arch);
  [-.74, .74].forEach(x => g.add(mesh(new THREE.BoxGeometry(.2, .78, .2), std(0x5e2c1f), x, -.1, 1.5)));
  const flames = new THREE.Group(); g.add(flames);
  const flameMat = [0xff4a14, 0xff8a1e, 0xffd24a].map(c => basic(c, { transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false }));
  [[-.36, .9, .22, 0], [.34, .85, .22, 0], [0, 1.15, .28, 0], [-.18, .72, .2, 1], [.2, .75, .2, 1], [0, .55, .16, 2]].forEach(([x, h, r, c], i) => {
    const f = new THREE.Group(), c1 = mesh(new THREE.ConeGeometry(r, h, 14), flameMat[c], 0, h / 2 + r * .5, 0), c2 = mesh(new THREE.SphereGeometry(r, 14, 10), flameMat[c], 0, r * .5, 0);
    f.add(c1, c2); f.position.set(x, -.34, .9 + c * .05); f.userData.i = i; flames.add(f);
  });
  // まき：くべるたびに 1本 とびこんで、山に なって 燃える
  const SLOTS = [[-.26, -.42, 1.42, .35], [.27, -.42, 1.4, -.3], [-.2, -.42, 1.16, -.15], [.22, -.42, 1.18, .2], [0, -.28, 1.32, .08],
    [-.18, -.27, 1.22, -.6], [.2, -.27, 1.3, .55], [-.05, -.13, 1.26, .25], [.08, -.14, 1.36, -.4]];
  const bark = new THREE.CylinderGeometry(.095, .105, .6, 10), wood = 0x8a5531, coal = new THREE.Color(0x1d1310);
  const logList = SLOTS.map(slot => {
    const grp = new THREE.Group(), side = std(wood, { roughness: .95, emissive: 0xff5a14, emissiveIntensity: 0 }), cap = std(0xe0b57a, { emissive: 0xff7a1a, emissiveIntensity: 0 });
    const stick = mesh(bark, [side, cap, cap]); stick.rotation.z = Math.PI / 2; grp.add(stick);
    const fire = [-.13, .12].map((x, i) => {
      const f = mesh(new THREE.ConeGeometry(.055, .24, 9), basic(i ? 0xffd24a : 0xff7a1e, { transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false }), x, .16, .05);
      grp.add(f); return f;
    });
    grp.visible = false; g.add(grp);
    return { slot, grp, side, cap, fire, born: -99, landed: true };
  });
  let placed = 0, poof = -9; const poofAt = V3(0, -.3, 1.4);
  const pops = Array.from({ length: 14 }, () => { const s = glow(0xffd27a, .14, 0); g.add(s); return s; });
  const light = new THREE.PointLight(0xff7a22, 0, 8, 1.6); light.position.set(0, .4, 2); g.add(light);
  const halo = glow(0xff7a22, 3.2, 0); halo.position.set(0, .2, 1.6); g.add(halo);
  const sparks = [], smoke = [];
  for (let i = 0; i < 22; i++) { const s = glow(0xffc04a, .09, 0); g.add(s); sparks.push({ s, o: rnd() }); }
  for (let i = 0; i < 7; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0xd8d2e8, transparent: true, opacity: 0, depthWrite: false })); g.add(s); smoke.push({ s, o: i / 7 }); }
  // ふた：火を たく間は 横に 立てかけ、焼けたら しめる。あける時は ゆっくり 横へ
  const door = new THREE.Group(), slab = std(0x8a5540, { roughness: .9 }), iron = std(0x3b2a22, { metalness: .5, roughness: .5 });
  const shape = new THREE.Shape(); shape.moveTo(-.78, -.82); shape.lineTo(.78, -.82); shape.lineTo(.78, 0); shape.absarc(0, 0, .78, 0, Math.PI, false); shape.lineTo(-.78, -.82);
  const plate = mesh(new THREE.ExtrudeGeometry(shape, { depth: .14, bevelEnabled: false, curveSegments: 28 }), slab, 0, 0, -.07); plate.castShadow = true;
  door.add(plate, mesh(new THREE.BoxGeometry(1.52, .09, .05), iron, 0, -.5, .09), mesh(new THREE.BoxGeometry(1.52, .09, .05), iron, 0, .22, .09),
    mesh(new THREE.TorusGeometry(.17, .045, 8, 24), std(0xd9b25c, { metalness: .6, roughness: .3 }), 0, -.13, .14));
  g.add(door);
  let cur = 0, shut = 0;
  g.userData.step = (t, dt, o) => {
    const { heat, lit, calm, feeds, side } = o;
    // ふたの 場所（0＝横、1＝しまっている）
    shut = o.shutAt != null ? o.shutAt : calm ? (o.shut ? 1 : 0) : Math.max(0, Math.min(1, shut + (o.shut ? dt : -dt) / .8));
    const k = shut * shut * (3 - 2 * shut);
    door.position.set(side * 1.12 * (1 - k), -.22 * (1 - k) + .3 * k + Math.sin(k * Math.PI) * .45, 1.95 - .25 * k);
    door.rotation.set(0, -side * .55 * (1 - k), side * .14 * (1 - k)); door.scale.setScalar(.56 + .44 * k);
    door.visible = o.door;
    // まきを ふやす・へらす
    if (feeds < placed) { placed = 0; logList.forEach(l => { l.grp.visible = false; }); }
    while (placed < feeds) {
      const l = logList[placed % logList.length];
      l.born = calm ? t - .5 : t; l.landed = calm; l.grp.visible = true; placed++;
    }
    logList.forEach((l, i) => {
      if (!l.grp.visible) return;
      const age = t - l.born, fly = Math.min(1, age / .42), [x, y, z, ry] = l.slot;
      l.grp.position.set(x * fly, y * fly + .5 * (1 - fly) + Math.sin(fly * Math.PI) * .45, z * fly + 3 * (1 - fly));
      l.grp.rotation.set((1 - fly) * 5, ry + (1 - fly) * 2, 0);
      if (fly >= 1 && !l.landed) { l.landed = true; poof = t; poofAt.set(x, y + .1, z + .2); }
      const char = Math.max(0, Math.min(1, (age - 1) / 7)), pulse = calm ? 1 : .8 + Math.sin(t * 7 + i * 2) * .2;
      l.side.color.set(wood).lerp(coal, lit ? char : 0);
      l.side.emissiveIntensity = lit && fly >= 1 ? (.04 + .22 * char) * pulse : 0;
      l.cap.emissiveIntensity = lit && fly >= 1 ? (.08 + .5 * char) * pulse : 0;
      l.grp.scale.setScalar(1 - .14 * (lit ? char : 0));
      l.fire.forEach((f, j) => {
        f.visible = lit && fly >= 1 && shut < .9;
        const w = calm ? 1 : 1 + Math.sin(t * (11 + i + j * 3) + i) * .28, born = Math.min(1, (age - .42) * 3);
        f.scale.set(born, born * w * (1.15 - .4 * char), born); f.position.y = .1 + .1 * w;
      });
    });
    pops.forEach((s, i) => {
      const q = (t - poof) / .5, a = i / pops.length * Math.PI * 2;
      s.material.opacity = q < 1 && !calm ? 1 - q : 0;
      s.position.set(poofAt.x + Math.cos(a) * q * (.35 + (i % 3) * .12), poofAt.y + Math.abs(Math.sin(a)) * q * .7, poofAt.z + .25);
    });
    cur += ((lit ? heat : 0) - cur) * Math.min(1, dt * 8);
    const h = cur / 100;
    flames.visible = h > .03;
    flames.children.forEach(f => {
      const w = calm ? 1 : 1 + Math.sin(t * (9 + f.userData.i) + f.userData.i * 2) * .14;
      f.scale.set(.55 + h * .55, (.3 + h * .95) * w, .7);
    });
    flameMat[0].color.set(h > .8 ? 0x9fc4ff : h >= .55 ? 0xff6a14 : 0xd8361f);
    flameMat[1].color.set(h > .8 ? 0xe8f2ff : h >= .55 ? 0xffa21e : 0xe85a1e);
    flameMat[2].color.set(h > .8 ? 0xffffff : h >= .55 ? 0xffe27a : 0xff9a3a);
    light.intensity = h * 9 * (calm ? 1 : 1 + Math.sin(t * 17) * .08); light.color.set(h > .8 ? 0xd8e8ff : 0xff7a22);
    halo.material.opacity = h * (.34 - .22 * shut); halo.material.color.copy(light.color);
    if (o.shutAt != null) { halo.material.opacity = .45 * (1 - shut) + .08; light.intensity = 5 * (1 - shut) + 1; }
    sparks.forEach(({ s, o }, i) => {
      const k = (t * (.5 + o * .7) + o * 9) % 1;
      s.position.set(Math.sin(i * 7.3 + t * 2) * (.15 + k * .5), -.1 + k * 2.1, 1.65);
      s.material.opacity = calm || shut > .5 ? 0 : h * (1 - k);
    });
    smoke.forEach(({ s, o }) => {
      const k = (t * .22 + o) % 1;
      s.position.set(Math.sin(o * 20 + t * .6) * .18 + k * .4, 3 + k * 1.5, -.15); s.scale.setScalar(.35 + k * .9);
      s.material.opacity = calm ? 0 : h * .5 * (1 - k);
    });
  };
  return g;
}

function rock(color, r, seed, flat = .75) {
  const g = new THREE.IcosahedronGeometry(r, 2), a = g.attributes.position, v = V3(0, 0, 0);
  for (let i = 0; i < a.count; i++) {
    v.fromBufferAttribute(a, i);
    const n = Math.sin(v.x * 9 + seed) * Math.cos(v.y * 11 + seed * 2) * Math.sin(v.z * 8 + seed * 3);
    v.multiplyScalar(1 + n * .28); a.setXYZ(i, v.x, v.y * flat, v.z);
  }
  g.computeVertexNormals();
  const m = mesh(g, std(color, { flatShading: true, roughness: .8 })); m.castShadow = true; return m;
}

/* ---------- 舞台 ---------- */
export function createStage(canvas, on) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x1d2747);
  const camera = new THREE.PerspectiveCamera(26, 1, .1, 80);
  // つや のための まわりの あかり
  const env = new THREE.Scene(); env.background = new THREE.Color(0x3a3560);
  const panel = (c, s, x, y, z, k = 1) => { const m = mesh(new THREE.PlaneGeometry(s, s), basic(new THREE.Color(c).multiplyScalar(k), { side: THREE.DoubleSide }), x, y, z); m.lookAt(0, 0, 0); env.add(m); };
  panel(0xffffff, 3, -4, 4, 3, 2.2); panel(0xffd9a0, 3, 5, 2, 1, 1.5); panel(0x8fb4ff, 5, 0, 3, -6, 1); panel(0x6a4a3a, 9, 0, -4, 0, 1);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .04).texture; pm.dispose();
  scene.add(new THREE.HemisphereLight(0xcfd9ff, 0x8a5c40, .75));
  const key = new THREE.DirectionalLight(0xfff0da, 1.9); key.position.set(-3, 6, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); key.shadow.bias = -.002;
  scene.add(key);
  const lamp = new THREE.PointLight(0xffc873, 7, 12, 1.5); lamp.position.set(1.6, 3, -1.4); scene.add(lamp);

  const shop = room(), wh = wheel(), kl = kiln();
  scene.add(shop, wh, kl);
  const ves = new Vessel(); scene.add(ves.group);
  const guide = makeGuide(0x7dffa0, [.16, .09]), before = makeGuide(0xffffff, [.05, .09]);
  scene.add(guide, before);

  // 石と ねんど
  const stones = new THREE.Group(); scene.add(stones);
  const stone = rock(0xf3f0e8, .62, 1); stone.position.set(-.62, .45, 0);
  const clod = rock(0x9c6b45, .55, 4, .6); clod.position.set(.72, .32, .15);
  const pieces = [[-.45, .25, .2], [.4, .2, .3], [-.15, .35, -.3], [.2, .5, .1], [0, .15, .45]].map(([x, y, z], i) => { const p = rock(0xf3f0e8, .25, i + 6); p.position.set(x, y, z); return p; });
  const lump = rock(0xd8d2c6, .7, 2, .55); lump.position.set(0, .34, 0); lump.material.flatShading = false;
  stones.add(stone, clod, lump, ...pieces);
  const burst = []; for (let i = 0; i < 16; i++) { const s = glow(0xffffff, .14, 0); scene.add(s); burst.push(s); }
  let burstAt = -9, burstPos = V3(0, .6, .6);

  // うわぐすりの おけ
  const tub = new THREE.Group(); scene.add(tub);
  const wall = mesh(new THREE.CylinderGeometry(1.45, 1.25, .66, 48, 1, true), std(0x6f86a0, { side: THREE.DoubleSide, roughness: .5, transparent: true, opacity: .93 }), 0, -.17, 0);
  const liquid = mesh(new THREE.CircleGeometry(1.42, 48), new THREE.MeshPhysicalMaterial({ color: 0xe6ece9, roughness: .15, clearcoat: 1, transparent: true, opacity: .93 }), 0, .1, 0); liquid.rotation.x = -Math.PI / 2;
  const lip = mesh(new THREE.TorusGeometry(1.45, .05, 8, 56), std(0x3f5269), 0, .16, 0); lip.rotation.x = Math.PI / 2;
  tub.add(wall, liquid, lip);

  // 光と 音の わ
  const sun = glow(0xffd27a, 4.2, 0); sun.position.set(0, .7, -1.2); scene.add(sun);
  const back = new THREE.PointLight(0xffc25a, 0, 6, 1.5); back.position.set(0, .8, -1.3); scene.add(back);
  const rays = new THREE.Group(); scene.add(rays);
  for (let i = 0; i < 12; i++) { const r = mesh(new THREE.PlaneGeometry(.045, .7), basic(0xffe27a, { transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending }), 0, 0, 0); const a = i / 12 * Math.PI * 2; r.position.set(Math.cos(a) * 2, Math.sin(a) * 2, 0); r.rotation.z = a - Math.PI / 2; rays.add(r); }
  rays.position.set(0, .8, -1.4);
  const waves = [0, 1, 2].map(() => { const w = mesh(new THREE.TorusGeometry(1, .02, 8, 72), basic(0xffe9a8, { transparent: true, opacity: 0 })); w.rotation.x = Math.PI / 2; scene.add(w); return w; });
  let rangAt = -9;

  // くらべっこの 2こ
  const pair = [new Vessel(), new Vessel()]; pair.forEach((v, i) => { v.group.position.set(i ? .95 : -.95, TOP, .2); scene.add(v.group); });
  const table = mesh(new THREE.BoxGeometry(3.9, .16, 1.9), std(0x8b5a37, { roughness: .55 }), 0, TOP - .08, .2); table.receiveShadow = true; scene.add(table);
  const drops = [0, 1].map(i => { const d = mesh(new THREE.SphereGeometry(.13, 18, 14), new THREE.MeshPhysicalMaterial({ color: 0x8ccfff, roughness: .02, transparent: true, opacity: .85, clearcoat: 1 })); scene.add(d); return d; });
  const stains = [0, 1].map(() => { const d = mesh(new THREE.CircleGeometry(.3, 36), basic(0x4a2c17, { transparent: true, opacity: 0, depthWrite: false })); d.rotation.x = -Math.PI / 2; scene.add(d); return d; });
  const pairFoot = [0, 1].map(() => { const d = mesh(new THREE.CircleGeometry(1, 40), std(0xffffff)); d.rotation.x = -Math.PI / 2; scene.add(d); return d; });

  // キャラ（みんな 同じ 高さに そろえる）
  const cast = {};
  const actor = (id, height) => {
    const k = id + height;
    if (!cast[k]) {
      const r = makeCharacter(id), box = new THREE.Box3().setFromObject(r.g), holder = new THREE.Group();
      const s = height / (box.max.y - box.min.y);
      r.g.scale.multiplyScalar(s); r.g.position.y = -box.min.y * s; holder.add(r.g); holder.visible = false; scene.add(holder);
      holder.traverse(o => { if (o.isMesh) o.castShadow = true; });
      cast[k] = { r, holder };
    }
    return cast[k];
  };

  let S = { mode: 'title' }, size = { w: 1, h: 1 }, modeAt = 0, last = 0, raf = 0, dead = false;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OPEN = calm ? 0 : 1.9;   // 窯を あける 見せ場の 長さ（秒）
  const clock = () => performance.now() / 1000;
  const cam = { pos: V3(0, 3, 9), at: V3(0, .7, 0), ready: false };

  function frame() {
    const a = size.w / size.h, m = S.mode;
    // [見せたい よこ幅の半分, たての半分, 注目の高さ, 見下ろす角度]
    let hw = 1.95, hh = 1.45, y = .75, el = .3, x = 0;
    if (m === 'shape' || m === 'bisque') { hw = Math.max(1.6, radius((S.target || 200) / .8) * 1.12); hh = 1.2; y = .55; el = S.kind === 'plate' ? .66 : .34; }
    if (m === 'paint') { const R = radius(S.w || 200); hw = Math.max(1, R * 1.18); hh = Math.max(.75, R * .82); y = R * (S.kind === 'plate' ? .1 : .48); el = S.kind === 'plate' ? 1.05 : .22; }
    if (m === 'glaze' || m === 'dipping') { hw = 1.75; hh = 1.5; y = .75; el = .48; }
    if (m === 'fire') { hw = 1.85; hh = 1.95; y = .8; el = .17; }
    if (m === 'title') { hw = 2.5; hh = 1.9; y = 1.15; el = .15; }
    if (m === 'crush') { hw = 1.75; hh = 1.3; y = .6; el = .38; }
    if (m === 'open' || m === 'deliver' || m === 'fail') { hw = Math.max(1.7, radius(S.target || 200) * 1.55); hh = 1.4; y = .7; el = S.kind === 'plate' ? .55 : .3; }
    if (m === 'compare') { hw = 1.85; hh = 1.05; y = .38; el = S.flip ? .72 : .42; }
    if (m === 'open' && clock() - modeAt < OPEN) { hw = 1.6; hh = 1.45; y = .42; el = .14; }
    const tan = Math.tan(camera.fov * Math.PI / 360);
    const d = Math.max(hw / (tan * a), hh / tan) + .6;
    return { pos: V3(x, y + Math.sin(el) * d, Math.cos(el) * d), at: V3(x, y, 0) };
  }

  function apply(t, dt) {
    const m = S.mode, since = t - modeAt;
    const opening = m === 'open' && since < OPEN;
    const atKiln = m === 'fire' || m === 'bisquing' || m === 'title' || opening;
    const onWheel = ['shape', 'bisque', 'paint', 'open', 'deliver', 'fail'].includes(m) && !opening;
    wh.visible = onWheel; kl.visible = atKiln; tub.visible = m === 'glaze' || m === 'dipping';
    stones.visible = m === 'crush'; table.visible = m === 'compare';
    const inKiln = m === 'fire' || opening;
    ves.group.visible = onWheel || tub.visible || inKiln;
    pair.forEach(v => { v.group.visible = m === 'compare'; });
    drops.forEach(d => { d.visible = false; }); stains.forEach(d => { d.visible = false; }); pairFoot.forEach(d => { d.visible = false; });

    kl.userData.step(t, dt, {
      heat: m === 'bisquing' ? 42 : m === 'title' ? 68 : opening ? 24 : S.heat || 0,
      lit: m === 'bisquing' || m === 'title' || opening || !!S.lit, calm,
      feeds: m === 'fire' || m === 'open' ? S.feeds || 0 : 4,
      door: m === 'fire' || opening, shut: m === 'fire' && !!S.closed,
      shutAt: opening ? 1 - Math.max(0, Math.min(1, (since - .25) / 1.2)) : null,
      side: S.teacher ? -1 : 1,
    });

    if (m === 'crush') {
      const h = S.hits || 0, pick = S.picking;
      stone.visible = h === 0; clod.visible = !!pick; lump.visible = h >= 3;
      stone.position.x = pick ? -.72 : 0; stone.rotation.y = pick && !calm ? Math.sin(t) * .25 : 0;
      clod.rotation.y = calm ? 0 : Math.sin(t + 2) * .25;
      pieces.forEach((p, i) => {
        p.visible = h > 0 && h < 3; const sp = h === 1 ? .75 : 1.6;
        p.position.set([-.45, .4, -.15, .2, 0][i] * sp, [.25, .2, .35, .5, .15][i] * (h === 1 ? 1.2 : .75), [.2, .3, -.3, .1, .45][i] * sp);
      });
      lump.scale.setScalar(h >= 3 ? Math.min(1, .6 + since) : 1);
    }

    if (tub.visible) {
      const k = m === 'dipping' ? Math.min(1, since / 1.3) : 0, down = Math.sin(Math.min(1, k) * Math.PI);
      const sc = Math.min(1, 1.2 / Math.max(.01, ves.R));
      ves.group.position.set(0, .62 - down * .95, 0); ves.group.scale.setScalar(sc); ves.group.rotation.y = 0;
    } else if (inKiln) {
      ves.group.position.set(0, -.04, .9); ves.group.scale.setScalar(Math.min(.62, .5 / Math.max(.01, ves.R))); ves.group.rotation.set(0, 0, 0);
    } else if (ves.group.visible) {
      ves.group.position.set(0, TOP, 0); ves.group.scale.setScalar(1);
      if (m === 'shape' && !calm) ves.group.rotation.y += dt * 2.4;
      else if (m === 'paint' || m === 'bisque') ves.group.rotation.y = 0;
      else if (m === 'deliver' && !calm) ves.group.rotation.y = Math.sin(t * .8) * .35;
      else ves.group.rotation.y = 0;
      const ring = t - rangAt;
      ves.group.rotation.z = ring < .9 && !calm ? Math.sin(ring * 40) * .035 * (1 - ring / .9) : 0;
    }
    if (m === 'shape' && !calm) wh.userData.disk.rotation.y = ves.group.rotation.y;

    const lightOn = (m === 'deliver' && S.lit) || (m === 'fail' && S.half);
    if (inKiln) ves.heat(opening ? .2 : Math.min(.7, (S.heat || 0) / 130));
    else if (m === 'open') ves.heat(Math.max(0, 1 - (since - OPEN) / 1.6) * .85);
    else if (lightOn) ves.through((m === 'fail' ? .2 : .7) + (calm ? 0 : Math.sin(t * 3) * .05));
    else ves.through(0);
    const flash = m === 'deliver' && S.lit;
    const cmpLight = m === 'compare' && S.test === 'light';
    sun.material.opacity += ((flash || cmpLight ? .85 : (m === 'fail' && S.half) ? .3 : 0) - sun.material.opacity) * Math.min(1, dt * 6);
    back.intensity = sun.material.opacity * 12;
    rays.visible = flash; rays.rotation.z = calm ? 0 : t * .25;
    lamp.intensity = flash || cmpLight ? 2 : 7;
    key.intensity = flash || cmpLight ? .8 : m === 'fire' ? 1.2 : 1.9;
    shop.userData.halo.material.opacity = .6 + (calm ? 0 : Math.sin(t * 2.3) * .08);
    waves.forEach((w, i) => {
      const k = (t - rangAt - i * .18) / .9;
      w.visible = m === 'deliver' && k > 0 && k < 1;
      if (w.visible) { w.scale.setScalar((ves.R || 1) * (1 + k * 1.1)); w.position.y = (ves.H || 1) + k * .3; w.material.opacity = 1 - k; }
    });

    if (m === 'compare') {
      const test = S.test, k = t - modeAt;
      pair.forEach((v, i) => {
        const porcelain = S.kinds[i] === 'porcelain';
        v.through(test === 'light' && porcelain ? .75 : 0);
        const ringing = test === 'sound' ? t - S.testAt - i * .9 : 9;
        v.group.rotation.z = ringing > 0 && ringing < .8 && !calm ? Math.sin(ringing * (porcelain ? 48 : 22)) * .06 * (1 - ringing / .8) : 0;
        v.group.position.y = TOP + (ringing > 0 && ringing < .3 && !calm ? Math.sin(ringing / .3 * Math.PI) * .18 : 0);
        v.body.rotation.x = S.flip ? Math.PI : 0; v.body.position.y = S.flip ? v.H : 0;
        v.group.rotation.y = !S.flip && !calm ? Math.sin(k * .7 + i * 2) * .25 : 0;
        if (S.flip) {
          const x = v.group.position.x, top = v.H + .012, f = pairFoot[i];
          f.visible = true; f.scale.setScalar(v.R * .44 - .045); f.position.set(x, TOP + v.H - .03, .2); f.material.color.set(porcelain ? '#eeede8' : '#cfa574');
          const since2 = t - S.testAt, fall = Math.min(1, since2 / .5), d = drops[i];
          d.visible = test === 'water';
          if (d.visible) {
            if (fall < 1) { d.position.set(x, top + 1.2 * (1 - fall * fall) + .1, .2); d.scale.set(.8, 1.2, .8); }
            else {
              const soak = porcelain ? 0 : Math.min(1, (since2 - .5) / 1.4);
              d.position.set(x, top + .07 * (1 - soak), .2); d.scale.set(1 + soak, .65 * (1 - soak) + .02, 1 + soak);
              d.visible = porcelain || soak < 1;
              const st = stains[i]; st.visible = !porcelain; st.position.set(x, top - .02, .2);
              st.material.opacity = soak * .85; st.scale.setScalar(Math.min(v.R * .44 - .05, .12 + soak * .22) / .3);
            }
          }
        }
      });
    }

    // キャラの 立つ 場所
    Object.values(cast).forEach(c => { c.holder.visible = false; });
    const place = (id, height, x, y, z, ry, hop = 0) => {
      const c = actor(id, height);
      c.holder.visible = true; c.holder.position.set(x, y + hop, z); c.holder.rotation.y = ry;
      animateRig(c.r, calm ? 0 : t, hop > 0, id.length);
    };
    const hop = (S.happy && !calm) ? Math.abs(Math.sin(t * 6)) * .22 : 0;
    const narrow = size.w / size.h < 1.15;
    if (m === 'title') { place('harly', 1.7, -1.75, -.5, 1.5, .55); place('shizu', 1.45, 1.85, -.5, 1.1, -.55); }
    if (m === 'fire') { if (S.teacher) place('shizu', 1.28, 1.34, -.5, 1.3, -.6); else place('harly', 1.42, -1.36, -.5, 1.3, .7); }
    if (m === 'crush') place('harly', 1.6, -1.3, -.5, -1.4, .45);
    if (m === 'shape' || m === 'glaze' || m === 'dipping') place('harly', 1.6, -1.5, -.5, -2.3, .45);
    if ((m === 'open' && !opening) || m === 'deliver' || m === 'fail') place(S.cust, 1.75, narrow ? 1.3 : 1.9, -.5, -1.35, -.4, m === 'deliver' ? hop : 0);

    // めやすの 点線
    guide.visible = !!S.target && ['shape', 'open', 'deliver', 'fail'].includes(m) && !opening;
    before.visible = !!S.before && ['shape', 'fail'].includes(m);

    burst.forEach((s, i) => {
      const k = (t - burstAt) / .55;
      s.material.opacity = k < 1 ? 1 - k : 0;
      const a = i / burst.length * Math.PI * 2;
      s.position.set(burstPos.x + Math.cos(a) * k * (1 + (i % 3) * .3), burstPos.y + Math.sin(a) * k * .9 + k * .3, burstPos.z);
    });
  }

  const tmp = V3(0, 0, 0);
  const toScreen = (x, y, z) => { tmp.set(x, y, z).project(camera); return [(tmp.x + 1) / 2 * size.w, (1 - tmp.y) / 2 * size.h]; };
  function labels() {
    const m = S.mode, out = {};
    if (m === 'shape') {
      const R = ves.R, H = ves.H;
      out.left = toScreen(-R, H, 0); out.right = toScreen(R, H, 0);
    }
    if (guide.visible && (m === 'shape' || m === 'fail' || m === 'open')) {
      const p = profile(S.kind, radius(S.target), 3); out.order = toScreen(0, p.H, -radius(S.target));
    }
    if (m === 'crush' && S.picking) { out.sL = toScreen(stone.position.x, -.3, .55); out.sR = toScreen(clod.position.x, -.3, .55); }
    on.labels?.(out);
  }

  function loop() {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden) return;
    const t = clock(), dt = Math.min(.05, t - last || .016); last = t;
    apply(t, dt);
    const goal = frame(), k = cam.ready && !calm ? Math.min(1, dt * 5) : 1;
    cam.pos.lerp(goal.pos, k); cam.at.lerp(goal.at, k); cam.ready = true;
    camera.position.copy(cam.pos); camera.lookAt(cam.at);
    renderer.render(scene, camera);
    labels();
  }

  const ro = new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    size = { w, h }; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  });
  ro.observe(canvas);

  /* ---- 指の そうさ ---- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const aim = e => {
    const b = canvas.getBoundingClientRect();
    ndc.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2);
    ray.setFromCamera(ndc, camera);
  };
  let drag = null;
  const widthAt = e => {
    aim(e);
    const hit = ray.ray.intersectPlane(new THREE.Plane(V3(0, 0, 1), 0), V3(0, 0, 0));
    return hit ? Math.abs(hit.x) * 200 : null;
  };
  const uvAt = e => {
    aim(e);
    const mesh_ = ves.kind === 'plate' ? ves.inner : ves.outer;
    const h = ray.intersectObject(mesh_, false)[0];
    return h && h.uv ? [h.uv.x, h.uv.y] : null;
  };
  canvas.addEventListener('pointerdown', e => {
    const m = S.mode;
    if (m === 'shape') { drag = 'shape'; const w = widthAt(e); if (w) on.width?.(w); }
    else if (m === 'paint') { const p = uvAt(e); if (p) { drag = 'paint'; on.stroke?.(p, true); } }
    else if (m === 'crush') {
      // くだく時は どこを たたいても OK。えらぶ時は 石や 土（と その 名札）の 近くなら OK
      if (!S.picking) on.tap?.('stone');
      else {
        const b = canvas.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top;
        const near = o => Math.hypot(px - toScreen(o.position.x, o.position.y, o.position.z)[0], (py - toScreen(o.position.x, o.position.y, o.position.z)[1]) * .7);
        const l = near(stone), r = near(clod);
        if (Math.min(l, r) < 95) on.tap?.(l < r ? 'stone' : 'clay');
      }
    } else if (m === 'glaze') on.tap?.('dip');
    else if (m === 'deliver') on.tap?.('vessel');
    if (drag) try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* 古い端末 */ }
  });
  canvas.addEventListener('pointermove', e => {
    if (drag === 'shape') { const w = widthAt(e); if (w) on.width?.(w); }
    if (drag === 'paint') { const p = uvAt(e); if (p) on.stroke?.(p, false); }
  });
  const end = () => { if (drag === 'shape') on.widthEnd?.(); drag = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);

  return {
    update(n) {
      const t = clock();
      if (n.mode !== S.mode || n.test !== S.test) modeAt = t;
      if (n.test !== S.test || n.testN !== S.testN) n.testAt = t; else n.testAt = S.testAt;
      if (n.rang > (S.rang || 0)) rangAt = t;
      if (n.mode === 'crush' && (n.hits || 0) > (S.hits || 0)) { burstAt = t; burstPos = V3(0, .5, .6); }
      if (n.mode === 'deliver' && n.rang === 1 && !S.rang) { burstAt = t; burstPos = V3(0, 1.3, .8); }
      S = n;
      if (n.kind && n.w) {
        ves.shape(n.kind, n.w, n.thick || 3, !!n.warp);
        ves.paint(n.look || 'clay', n.strokes || []);
      }
      if (n.target) guide.userData.set(n.kind, n.target);
      if (n.before) before.userData.set(n.kind, n.before);
      if (n.mode === 'compare') pair.forEach((v, i) => {
        v.shape('bowl', 150, 2, false);
        v.paint(n.kinds[i], [[[0, .56], [.12, .66], [.25, .56], [.37, .66], [.5, .56], [.62, .66], [.75, .56], [.87, .66], [1, .56]]]);
      });
    },
    fish: () => ves.fish(),
    start() { if (!raf) loop(); },
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect();
      scene.traverse(o => { o.geometry?.dispose?.(); [].concat(o.material || []).forEach(m => { m.map?.dispose?.(); m.dispose?.(); }); });
      GLOW = null; renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
