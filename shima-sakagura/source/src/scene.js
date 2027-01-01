import * as THREE from 'three';
import { buildShip, buildWake } from './ship.js';
import { makeCharacter, animateRig } from './lab/chars3d.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .72, metalness: 0, envMapIntensity: .35, ...o });
const mesh = (g, c, x = 0, y = 0, z = 0, o) => { const m = new THREE.Mesh(g, M(c, o)); m.position.set(x, y, z); return m; };
const COPPER = { metalness: .92, roughness: .28, envMapIntensity: 1.25 }, IRON = { metalness: .8, roughness: .45, envMapIntensity: .9 };
const GLASS = { transparent: true, opacity: .22, roughness: .05, metalness: .1, envMapIntensity: 1.6, depthWrite: false, side: THREE.DoubleSide };
const cache = {};
function tex(name, draw, rx = 1, ry = 1) {
  if (cache[name]) return cache[name];
  const c = document.createElement('canvas'); c.width = c.height = 256; draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return (cache[name] = t);
}
const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const woodDraw = g => { for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(27,48%,${36 + rnd(i) * 14}%)`; g.fillRect(i * 32, 0, 32, 256); g.fillStyle = '#4a2c18'; g.fillRect(i * 32, 0, 2, 256); for (let j = 0; j < 7; j++) { g.strokeStyle = `rgba(70,38,16,${.15 + rnd(j, i) * .25})`; g.beginPath(); const x = i * 32 + 4 + rnd(i, j) * 24; g.moveTo(x, 0); g.bezierCurveTo(x + 6, 80, x - 6, 170, x, 256); g.stroke(); } } };
const wood = () => tex('wood', woodDraw, 2, 1);
const brick = () => tex('brick', g => { g.fillStyle = '#d8c7ac'; g.fillRect(0, 0, 256, 256); for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { g.fillStyle = `hsl(${12 + rnd(r, i) * 8},52%,${36 + rnd(i, r) * 14}%)`; g.fillRect(i * 80 + (r % 2) * 40 + 3, r * 32 + 3, 74, 26); } }, 1, 1);
const speck = () => tex('speck', g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(90,60,30,${rnd(i, 3) * .22})`; g.fillRect(rnd(i, 1) * 256, rnd(i, 2) * 256, 3, 3); } }, 2, 2);
const soft = () => tex('soft', g => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.5, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
const puff = (size, color = '#ffffff', add) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft(), color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.scale.setScalar(size); return s; };
const badge = n => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex('n' + n, g => { g.fillStyle = '#2f4f8a'; g.beginPath(); g.arc(128, 128, 112, 0, 7); g.fill(); g.lineWidth = 18; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = 'bold 150px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 128, 138); }), depthTest: false })); s.scale.setScalar(.26); s.renderOrder = 9; return s; };
const tube = (pts, r, c, o) => mesh(new THREE.TubeGeometry(pts instanceof THREE.Curve ? pts : new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 120, r, 12), c, 0, 0, 0, o);
const lathe = (pts, c, o, phiStart = 0, phiLen = Math.PI * 2) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 48, phiStart, phiLen), c, 0, 0, 0, { side: THREE.DoubleSide, ...o });
const ring = (r, t, c, y, o) => { const m = mesh(new THREE.TorusGeometry(r, t, 10, 48), c, 0, y, 0, o); m.rotation.x = Math.PI / 2; return m; };
const ball = (r, c, x, y, z) => mesh(new THREE.SphereGeometry(r, 16, 12), c, x, y, z);
const cyl = (a, b, h, c, x, y, z, n = 20) => mesh(new THREE.CylinderGeometry(a, b, h, n), c, x, y, z);
const box = (w, h, d, c, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z);
const group = (...k) => { const g = new THREE.Group(); if (k.length) g.add(...k); return g; };
function eyes(g, r, y, z) { [-1, 1].forEach(s => { g.add(ball(r, '#1e1410', s * r * 2.6, y, z), ball(r * .4, '#ffffff', s * r * 2.6 + r * .3, y + r * .4, z + r * .8), ball(r * 1.1, '#f7a9a8', s * r * 4.2, y - r * 1.6, z - r * .3)); }); }
// ラボ共通のキャラ部品（形と色は変えない）
let rigs = [];
function actor(id, size) { const r = makeCharacter(id), w = new THREE.Group(); w.add(r.g); w.scale.setScalar(size); rigs.push(r); w.userData.rig = r; return w; }
const harly = (k = 1) => actor('harly', .34 * k), ojii = (k = 1) => actor('chinen', .56 * k);
export function portrait() { // 長嶺おじぃさんの顔（3D部品を そのまま 写す）
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(132, 132, false);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 20); sc.add(new THREE.HemisphereLight('#ffffff', '#b59a7a', 2.6)); const sun = new THREE.DirectionalLight('#ffffff', 1.2); sun.position.set(1, 2, 3); sc.add(sun);
  sc.add(makeCharacter('chinen').g); cam.position.set(0, 1.68, 2.1); cam.lookAt(0, 1.64, 0); r.render(sc, cam);
  const url = r.domElement.toDataURL(); r.dispose(); r.forceContextLoss(); return url;
}
export const cast = { ojii: 0 }; // 吹き出しの 横に おじぃが 立つ 間は、3Dの おじぃを かくす（2人に 見せない）
const figUrls = {};
export function figure(who = 'harly') { // 吹き出しの 横に 立つ 全身。3D部品を 1回だけ 写す
  if (figUrls[who]) return figUrls[who];
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(240, 300, false);
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, .8, .1, 60); sc.add(new THREE.HemisphereLight('#ffffff', '#b59a7a', 2.6)); const sun = new THREE.DirectionalLight('#ffffff', 1.2); sun.position.set(1, 2, 3); sc.add(sun);
  const g = makeCharacter(who === 'ojii' ? 'chinen' : 'harly').g; g.rotation.y = who === 'ojii' ? -.4 : .45; sc.add(g);
  const box = new THREE.Box3().setFromObject(g), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  const d = Math.max(size.y, size.x / .8) / 2 / Math.tan(12 * Math.PI / 180) * 1.04 + size.z / 2;
  cam.position.set(mid.x, mid.y + d * .08, mid.z + d); cam.lookAt(mid); r.render(sc, cam);
  figUrls[who] = r.domElement.toDataURL(); r.dispose(); r.forceContextLoss(); return figUrls[who];
}
export function puku() { const g = group(ball(.24, '#ffe9a8', 0, .24, 0)); eyes(g, .032, .29, .22); g.add(ball(.05, '#fff6d8', 0, .5, 0)); return g; }
function agavePlant(s = 1) { const g = group(ball(.22, '#7fa35a', 0, .15, 0)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, l = mesh(new THREE.ConeGeometry(.09, .8, 6), '#6f9c7a', Math.cos(a) * .24, .36, Math.sin(a) * .24); l.rotation.set(Math.sin(a) * .8, 0, -Math.cos(a) * .8); g.add(l); } g.scale.setScalar(s); return g; }
function plant(kind) {
  if (kind === 'cane') { const g = group(); [-.14, .06, .2].forEach((x, i) => { g.add(cyl(.05, .06, 1.1 - i * .1, '#9bbf55', x, .5, 0, 8)); const l = box(.5, .03, .09, '#4f9a4a', x + .2, 1.0 - i * .12, 0); l.rotation.z = -.4; g.add(l); }); return g; }
  if (kind === 'agave') return agavePlant();
  if (kind === 'grape') { const g = group(cyl(.02, .03, .9, '#7a5a35', 0, .45, 0, 6)); for (let i = 0; i < 22; i++) { const row = Math.floor(Math.sqrt(i * 1.2)); g.add(ball(.078, i % 3 ? '#6d2f78' : '#8c469a', (rnd(i) - .5) * (.42 - row * .06), .78 - row * .11, (rnd(i, 2) - .5) * .22)); } const l = ball(.2, '#4f9a4a', .12, .92, -.05); l.scale.set(1.2, .25, .9); g.add(l); return g; }
  if (kind === 'pine') { const t = tex('pine', c => { c.fillStyle = '#e8a82c'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#8a5a12'; c.lineWidth = 7; for (let i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32 + 256, 256); c.stroke(); c.beginPath(); c.moveTo(i * 32 + 256, 0); c.lineTo(i * 32, 256); c.stroke(); } }, 2, 1); const b = mesh(new THREE.SphereGeometry(.27, 24, 18), '#ffffff', 0, .38, 0, { map: t }); b.scale.y = 1.4; const g = group(b); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, l = mesh(new THREE.ConeGeometry(.05, .4, 5), '#3f8f4a', Math.cos(a) * .08, .86, Math.sin(a) * .08); l.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); g.add(l); } return g; }
  if (kind === 'base') return group(cyl(.24, .24, .6, '#cfe8f3', 0, .3, 0), cyl(.09, .09, .18, '#cfe8f3', 0, .69, 0), cyl(.1, .1, .06, '#2f4f8a', 0, .8, 0));
  const g = group(), gold = kind === 'barley' ? '#d9a33a' : '#e9c85a';
  for (let i = 0; i < 6; i++) { const x = (i % 3 - 1) * .16, z = (i < 3 ? -.1 : .1); g.add(cyl(.015, .02, .7, '#9aad4c', x, .35, z, 6)); const h = ball(.08, gold, x + .03, .76, z); h.scale.set(.8, 1.7, .8); g.add(h); if (kind === 'barley') g.add(cyl(.005, .005, .34, gold, x + .05, .98, z, 4)); }
  return g;
}
function vessel(kind, color = '#9a5b34') {
  if (kind === 'barrel') { const g = group(lathe([[0, 0], [.5, 0], [.57, .2], [.66, .65], [.57, 1.1], [.5, 1.3]], '#ffffff', { map: wood(), roughness: .6 }), cyl(.49, .49, .04, '#ffffff', 0, 1.26, 0, 32)); g.children[1].material.map = wood(); [[.55, .1], [.63, .4], [.63, .9], [.55, 1.2]].forEach(([r, y]) => g.add(ring(r + .012, .028, '#4a4a50', y, IRON))); g.add(cyl(.07, .07, .06, '#5a3a22', 0, 1.3, .18)); return g; }
  if (kind === 'bottle') return group(lathe([[0, 0], [.3, 0], [.34, .08], [.34, .8], [.3, .94], [.12, 1.08], [.11, 1.3]], '#dff3ff', { ...GLASS, opacity: .35 }), cyl(.13, .13, .1, '#ff7a6b', 0, 1.34, 0), cyl(.345, .345, .24, '#fff6e2', 0, .4, 0, 32));
  return group(lathe([[0, 0], [.36, 0], [.58, .28], [.66, .66], [.52, 1], [.3, 1.13], [.28, 1.2], [.36, 1.28]], color, { map: speck(), roughness: .3, envMapIntensity: .8 }), ring(.36, .035, color, 1.28, { roughness: .3 }), ring(.6, .018, '#6e3f22', .84));
}
function still(g, o, fx, camDir) {
  const x0 = -.75;
  // かまど
  const kamado = mesh(new THREE.BoxGeometry(1.25, .62, 1.15), '#ffffff', x0, .31, 0, { map: brick() });
  g.add(kamado, box(.56, .36, .04, '#1d0f0a', x0, .22, .575), box(1.36, .08, 1.26, '#8b8178', x0, .66, 0));
  const flames = [...Array(7)].map((_, i) => { const f = puff(.3, ['#ff5a1f', '#ff8a2a', '#ffd24a'][i % 3], true); g.add(f); return f; });
  const glow = new THREE.PointLight('#ff8a3d', 2, 3); glow.position.set(x0, .35, 1); g.add(glow);
  // 銅の かま（手前を あけて 中が 見える）
  const pot = group(lathe([[0, 0], [.46, .01], [.6, .13], [.63, .34], [.56, .56]], '#c9743b', COPPER, .75, Math.PI * 2 - 1.5),
    ring(.57, .028, '#e0a060', .56, COPPER));
  const lid = group(lathe([[.56, .56], [.4, .74], [.22, .84], [.19, .9], [.3, 1.04], [.31, 1.16], [.2, 1.28], [.1, 1.36]], '#c9743b', COPPER), ring(.2, .026, '#e0a060', .87, COPPER)); pot.add(lid);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; pot.add(ball(.018, '#f0c090', Math.sin(a) * .595, .56, Math.cos(a) * .595)); }
  const liquid = lathe([[0, .03], [.44, .03], [.57, .14], [.59, .34], [0, .34]], '#e7b84e', { transparent: true, opacity: .82, roughness: .2 }); pot.add(liquid);
  pot.position.set(x0, .7, 0); g.add(pot);
  // たき口の まき（くべた 本数だけ 見える）
  const logs = [0, 1, 2, 3].map(i => { const l = cyl(.055, .055, .62, '#8a5a2b', x0 - .17 + (i % 3) * .17 + (i > 2 ? .09 : 0), .11 + (i > 2 ? .11 : 0), .68, 10); l.rotation.x = Math.PI / 2; g.add(l); return l; });
  const leak = [...Array(8)].map(() => { const p = puff(.34); g.add(p); return p; });
  const warmPuff = [...Array(5)].map(() => { const p = puff(.24); g.add(p); return p; });
  const boil = [...Array(16)].map((_, i) => { const b = ball(.028 + rnd(i) * .02, '#fff6d0', 0, 0, 0); g.add(b); return b; });
  // 首の くだ
  const neck = new THREE.CatmullRomCurve3([[x0, 2.04, 0], [x0 + .07, 2.24, 0], [x0 + .38, 2.3, 0], [x0 + .9, 2.06, 0], [.62, 1.78, 0], [.78, 1.55, 0]].map(p => new THREE.Vector3(...p)));
  g.add(tube(neck, .078, '#c9743b', COPPER), ...[.04, .97].map(u => { const r = mesh(new THREE.TorusGeometry(.095, .025, 8, 24), '#e0a060', 0, 0, 0, COPPER); r.position.copy(neck.getPointAt(u)); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), neck.getTangentAt(u)); return r; }));
  // ひやす おけ（水と ぐるぐる管）
  const coilPts = [new THREE.Vector3(.78, 1.55, 0)];
  for (let i = 0; i <= 80; i++) { const a = i / 80 * Math.PI * 8; coilPts.push(new THREE.Vector3(.78 + Math.sin(a) * .22, 1.4 - i / 80 * .78, Math.cos(a) * .22)); }
  coilPts.push(new THREE.Vector3(1.06, .55, .12), new THREE.Vector3(1.3, .52, .3));
  const coil = new THREE.CatmullRomCurve3(coilPts); g.add(tube(coil, .036, '#d5854a', COPPER));
  const water = cyl(.35, .35, 1.02, '#4fb4e8', .78, .97, 0, 32); Object.assign(water.material, { transparent: true, opacity: .26, depthWrite: false });
  g.add(water, mesh(new THREE.CylinderGeometry(.38, .38, 1.18, 40, 1, true), '#dff3ff', .78, 1.02, 0, GLASS));
  [.44, 1.6].forEach(y => { const r = ring(.385, .025, '#4a4a50', y, IRON); r.position.x = .78; g.add(r); });
  const stool = mesh(new THREE.CylinderGeometry(.4, .44, .44, 24), '#ffffff', .78, .21, 0, { map: wood() }); g.add(stool);
  // うけ びん
  const jar = lathe([[0, 0], [.2, 0], [.24, .05], [.24, .34], [.15, .43], [.17, .48]], '#dff3ff', { ...GLASS, opacity: .34 }); jar.position.set(1.34, 0, .34);
  const fill = cyl(.22, .22, .34, o.color || '#9fd8ff', 1.34, .02, .34, 32); Object.assign(fill.material, { transparent: true, opacity: .85, roughness: .1 });
  g.add(jar, fill);
  const drop = ball(.045, '#8fd4ff', 1.34, .5, .33); drop.scale.y = 1.5; g.add(drop);
  const inner = [...Array(14)].map(() => { const p = puff(.17); g.add(p); return p; });
  const beads = [...Array(9)].map(() => { const b = ball(.047, '#6fd0ff', 0, 0, 0); g.add(b); return b; });
  const steamTop = [...Array(6)].map(() => { const p = puff(.3); g.add(p); return p; });
  [[1, x0 - .62, .62], [2, x0 + .42, 2.52], [3, 1.34, 1.5], [4, 1.62, .66]].forEach(([n, x, y]) => { const b = badge(n); b.position.set(x, y, .4); g.add(b); });
  return t => {
    const heat = fx.fire / 100, closed = fx.lid !== false, hot = (fx.fire >= 45 && closed) || fx.p >= 1;
    lid.position.y += ((closed ? 0 : .34) - lid.position.y) * .18; lid.position.x = lid.position.y * -.5; lid.rotation.z = lid.position.y * .9;
    logs.forEach((l, i) => l.visible = i < (fx.wood ?? 2));
    leak.forEach((p, i) => { const u = (t * .6 + i / 8) % 1; p.position.set(x0 + Math.sin(i * 7) * .25 * (1 + u), 1.35 + u * 1.1, .3 + Math.cos(i * 5) * .2); p.material.opacity = !closed && fx.fire >= 25 ? .8 * Math.sin(u * Math.PI) : 0; });
    water.material.color.set(fx.warm ? '#ff9a5c' : '#4fb4e8'); water.material.opacity = fx.warm ? .42 : .26;
    warmPuff.forEach((p, i) => { const u = (t * .5 + i / 5) % 1; p.position.set(.78 + Math.sin(i * 9) * .22, 1.5 + u * .6, .2); p.material.opacity = fx.warm ? .7 * Math.sin(u * Math.PI) : 0; });
    flames.forEach((f, i) => { const u = (t * (1.3 + rnd(i)) + rnd(i, 4)) % 1; f.position.set(x0 + (rnd(i, 2) - .5) * .4, .1 + u * .3 * (.5 + heat), .62); f.scale.setScalar((.12 + heat * .3) * (1 - u * .7)); });
    glow.intensity = heat * 3.5 + Math.sin(t * 17) * .3 * heat;
    boil.forEach((b, i) => { const u = (t * (.3 + heat * 1.4) + rnd(i)) % 1; b.position.set(x0 + (rnd(i, 2) - .5) * .7, .74 + u * .3, .25 + rnd(i, 3) * .25); b.visible = fx.fire > 25 && i < heat * 22; });
    steamTop.forEach((p, i) => { const u = (t * .7 + i / 6) % 1; p.position.set(x0 + Math.sin(i * 7) * .12 * (1 - u), 1.1 + u * .9, .34 * (1 - u)); p.material.opacity = hot ? .75 * Math.sin(u * Math.PI) : 0; });
    inner.forEach((p, i) => { const u = (t * .32 + i / 14) % 1; const q = neck.getPointAt(u); p.position.set(q.x, q.y, q.z + .11); p.material.opacity = hot ? .9 * Math.sin(u * Math.PI) : 0; });
    beads.forEach((b, i) => { const u = (t * .2 + i / 9) % 1; b.position.copy(coil.getPointAt(u)); b.visible = hot; });
    fill.scale.y = .05 + fx.p * .95; fill.position.y = .02 + fill.scale.y * .17;
    const u = (t * 2.2) % 1; drop.visible = hot && fx.fire <= 70 && !fx.warm; drop.position.set(1.32, .5 - u * u * .4, .32);
  };
}
// しぼる・つめる場面
function liquidStream(g, color) { const m = cyl(.035, .022, 1, color, 0, 0, 0, 10); Object.assign(m.material, { transparent: true, opacity: .9, roughness: .12 }); g.add(m);
  const splash = [...Array(6)].map(() => { const b = ball(.022, color, 0, 0, 0); g.add(b); return b; });
  return (t, on, x, top, bottom, z) => { m.visible = on; const len = Math.max(.02, top - bottom); m.scale.set(1 + Math.sin(t * 30) * .15, len, 1 + Math.cos(t * 27) * .15); m.position.set(x, bottom + len / 2, z);
    splash.forEach((b, i) => { const u = (t * 2.4 + i / 6) % 1, a = i * 1.05; b.visible = on; b.position.set(x + Math.cos(a) * u * .14, bottom + Math.sin(u * Math.PI) * .12, z + Math.sin(a) * u * .14); }); };
}
function catcher(g, color, x, z, r = .34, h = .42) { // うけおけ
  const tub = mesh(new THREE.CylinderGeometry(r, r * .86, h, 32, 1, true), '#ffffff', x, h / 2, z, { map: wood(), side: THREE.DoubleSide });
  const fill = cyl(r * .9, r * .86, h * .86, color, x, 0, z, 32); Object.assign(fill.material, { roughness: .12, envMapIntensity: .9 });
  const a = ring(r * .99, .022, '#3f3f46', h * .82, IRON), b = ring(r * .9, .022, '#3f3f46', h * .22, IRON); [a, b].forEach(o => { o.position.x = x; o.position.z = z; });
  g.add(tub, fill, a, b, cyl(r * .86, r * .86, .03, '#7a5230', x, .015, z, 32));
  return p => { fill.scale.y = .04 + p * .96; fill.position.y = .03 + fill.scale.y * h * .43; return .03 + fill.scale.y * h * .86; };
}
function pressScene(g, o, fx, camDir) {
  const color = o.color || '#fff3c4'; const tmp = [];
  const timber = (w, h, d, x, y, z) => { const m = box(w, h, d, '#e8cfae', x, y, z); m.material.map = wood(); g.add(m); return m; };
  const busy = () => fx.act > 0 && fx.p < 1;
  if (o.mode === 'mill') { // 砂糖車：ハーリーが 長い ぼうを 引いて、たて向きの 3本ローラーを まわす
    camDir.set(0, .95, .85).normalize();
    [-.62, .62].forEach(x => timber(.14, 1.15, .3, x, .57, 0));
    timber(1.4, .16, .62, 0, .34, 0); timber(1.4, .13, .34, 0, 1.12, 0);
    const rollers = [-.34, 0, .34].map((x, i) => { const r = group(); const body = cyl(.165, .165, .66, '#77767e', 0, 0, 0, 32); body.material = M('#77767e', IRON); r.add(body);
      for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; const rib = box(.025, .66, .025, '#55545c', Math.cos(a) * .165, 0, Math.sin(a) * .165); rib.material = M('#55545c', IRON); r.add(rib); }
      r.position.set(x, .74, 0); g.add(r); return r; });
    const axle = cyl(.07, .07, .34, '#8a5a2b', 0, 1.34, 0, 14); g.add(axle);
    const R = 1.5, arm = group(); arm.position.y = 1.44;
    const beam = cyl(.065, .085, R, '#8a5a2b', R / 2, 0, 0, 12); beam.rotation.z = -Math.PI / 2; beam.material.map = wood(); arm.add(beam, ball(.12, '#8a5a2b', 0, 0, 0)); g.add(arm);
    const rope = () => { const m = cyl(.018, .018, 1, '#e8d9a8', 0, 0, 0, 6); g.add(m); return m; };
    const ropes = [rope(), rope()], UP = new THREE.Vector3(0, 1, 0), from = new THREE.Vector3(), to = new THREE.Vector3(), v = new THREE.Vector3();
    const tie = (m, side) => { v.subVectors(to, from); const len = v.length(); m.position.copy(from).addScaledVector(v, .5); m.scale.set(1, len, 1); m.quaternion.setFromUnitVectors(UP, v.normalize()); };
    const walker = harly(1.15); g.add(walker);
    const track = ring(R + .05, .035, '#c2a67c', .02); g.add(track);
    // さとうきび：手前に 立てた たば から ローラーの 間を 通って、うしろに しぼりかす
    const cane = () => { const c = group(cyl(.05, .05, .9, '#9bbf55', 0, 0, 0, 10), ...[-.25, 0, .25].map(y => cyl(.058, .058, .03, '#6f8f3a', 0, y, 0, 10))); c.rotation.x = Math.PI / 2; g.add(c); return c; };
    const canes = [-.17, .17].map(x => { const c = cane(); c.position.set(x, .72, .55); return c; });
    const stock = [...Array(5)].map((_, i) => { const c = cane(); c.position.set(-.55 + i * .07, .06 + (i % 2) * .08, .75); c.rotation.z = .5; return c; });
    // しぼりかす：右の手前に 山に なる（つぶれて うす茶色）
    const bagasse = [...Array(36)].map((_, i) => { const layer = Math.floor(i / 12), w = .3 - layer * .08;
      const f = box(.26 + rnd(i, 5) * .14, .035, .055, ['#d9c58a', '#c9ad72', '#e6d7a3'][i % 3], .98 + (rnd(i) - .5) * w * 1.6, .03 + layer * .06 + rnd(i, 4) * .02, .38 + (rnd(i, 2) - .5) * w * 1.8);
      f.rotation.set((rnd(i, 6) - .5) * .5, rnd(i, 3) * 3.14, (rnd(i, 7) - .5) * .5); g.add(f); return f; });
    const spout = box(.14, .05, .34, '#8a8a92', .2, .38, .42); spout.material = M('#8a8a92', IRON); spout.rotation.x = .25; g.add(spout);
    const fill = catcher(g, color, .3, .72, .25, .3), pour = liquidStream(g, color);
    let ang = .35, dir = 1;
    return t => {
      const goal = .35 + fx.spin, d = goal - ang; ang += d * .14; const walking = Math.abs(d) > .03; if (walking) dir = d > 0 ? 1 : -1;
      walker.userData.rig.walk = walking;
      arm.rotation.y = -ang; axle.rotation.y = -ang; rollers.forEach((r, i) => r.rotation.y = (i === 1 ? -1 : 1) * ang * 2.4);
      const h = ang + dir * .36; walker.position.set(Math.cos(h) * R, 0, Math.sin(h) * R); walker.rotation.y = dir > 0 ? -h : Math.PI - h;
      from.set(Math.cos(ang) * R, 1.44, Math.sin(ang) * R);
      ropes.forEach((m, i) => { const side = i ? .13 : -.13; to.set(Math.cos(h) * (R + side), .6, Math.sin(h) * (R + side)); tie(m, side); });
      canes.forEach((c, i) => c.position.z = .6 - ((ang * .35 + i * .5) % 1 + 1) % 1 * .5);
      bagasse.forEach((f, i) => f.visible = i / 36 < fx.p);
      stock.forEach((c, i) => c.visible = (4 - i) / 5 >= fx.p); canes.forEach(c => c.visible = fx.p < 1);
      const top = fill(fx.p); pour(t, busy(), .25, .4, top, .6);
    };
  }
  if (o.mode === 'fune') { // 槽（ふね）しぼり
    camDir.set(.18, .5, 1).normalize();
    [-.78, .78].forEach(x => [-.3, .3].forEach(z => timber(.16, .45, .16, x - .25, .22, z)));
    timber(1.9, .1, 1, -.25, .5, 0); timber(1.9, .75, .09, -.25, .9, -.46); [-1.16, .66].forEach(x => timber(.09, .75, 1, x, .9, 0)); timber(1.9, .2, .09, -.25, .62, .46);
    const bags = [0, 1, 2, 3].map(i => { const b = mesh(new THREE.BoxGeometry(1.6, .17, .76, 8, 2, 4), '#f4ecd8', -.25, .66 + i * .18, 0, { map: speck(), roughness: .95 });
      const v = b.geometry.attributes.position; for (let k = 0; k < v.count; k++) { const x = v.getX(k), z = v.getZ(k), y = v.getY(k); v.setY(k, y * (1 - .35 * Math.pow(Math.abs(x) / .8, 4)) + Math.sin(x * 9 + i) * .008); v.setZ(k, z * (1 - .1 * Math.pow(Math.abs(x) / .8, 4))); } b.geometry.computeVertexNormals(); g.add(b); return b; });
    const lid = timber(1.62, .13, .8, -.25, 1.45, 0), blocks = [-.6, .1].map(x => timber(.22, .2, .7, x, 1.6, 0));
    [-1.3, .8].forEach(x => timber(.15, 2.25, .15, x, 1.12, -.2)); timber(2.3, .17, .2, -.25, 2.2, -.2);
    const screw = group(cyl(.07, .07, .9, '#4a4a52', 0, 0, 0, 14)); screw.children[0].material = M('#4a4a52', IRON); for (let i = 0; i < 12; i++) screw.add(ring(.078, .014, '#66666e', -.4 + i * .07, IRON));
    const bar = cyl(.04, .04, 1, '#8a5a2b', 0, .42, 0, 10); bar.rotation.z = Math.PI / 2; screw.add(bar, ball(.07, '#8a5a2b', -.5, .42, 0), ball(.07, '#8a5a2b', .5, .42, 0)); screw.position.set(-.25, 2.1, 0); g.add(screw);
    const spout = timber(.34, .06, .12, .82, .54, .2);
    const fill = catcher(g, color, 1.1, .3, .33, .36), pour = liquidStream(g, color);
    return t => { const k = 1 - fx.p * .48; bags.forEach((b, i) => { b.scale.set(1 + fx.p * .02, k, 1 + fx.p * .06); b.position.y = .56 + (.085 + i * .18) * k; }); const top = .56 + .73 * k; lid.position.y = top + .07; blocks.forEach(b => b.position.y = top + .23); screw.position.y = top + .72; screw.rotation.y = fx.p * 18; const h = fill(fx.p); pour(t, busy(), 1.0, .53, h, .24); };
  }
  if (o.mode === 'sap') { // アガベの しるを くむ
    camDir.set(0, .72, 1).normalize();
    g.add(cyl(.42, .5, .3, '#5f7f55', -.35, .15, 0, 24)); // 切った 株
    const bowl = lathe([[.36, .26], [.46, .46], [.44, .54], [.36, .52], [.3, .42], [0, .38]], '#cfd9a0', { roughness: .75, side: THREE.DoubleSide }); bowl.position.x = -.35; g.add(bowl);
    const blade = (a, len, tilt, w, col) => { const pivot = group(); pivot.position.set(-.35 + Math.cos(a) * .34, .2, Math.sin(a) * .34); pivot.rotation.y = -a;
      const leaf = mesh(new THREE.ConeGeometry(w, len, 4), col, len / 2 * Math.cos(tilt), len / 2 * Math.sin(tilt), 0, { roughness: .6, flatShading: true }); leaf.rotation.z = tilt - Math.PI / 2; leaf.scale.z = 1.7;
      const tip = mesh(new THREE.ConeGeometry(.02, .14, 6), '#5a3a28', (len + .04) * Math.cos(tilt), (len + .04) * Math.sin(tilt), 0); tip.rotation.z = leaf.rotation.z; pivot.add(leaf, tip); g.add(pivot); };
    for (let i = 0; i < 9; i++) blade(i / 9 * 6.283 + .2, 1.05, .2, .15, i % 2 ? '#5f8f72' : '#6f9e80');
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .55; if (Math.sin(a) < .5) blade(a, .85, .85, .12, '#86b394'); } // 手前は ひらく
    const pool = cyl(.33, .31, .05, color, -.35, .44, 0, 32); Object.assign(pool.material, { roughness: .08 }); g.add(pool);
    const ladle = group(ball(.13, '#c99a5b', 0, 0, 0), cyl(.022, .022, .7, '#8a5a2b', 0, .34, 0, 8)); g.add(ladle);
    const fill = catcher(g, color, .95, .45, .32, .55), pour = liquidStream(g, color);
    let lift = 0;
    return t => { lift += ((busy() ? 1 : 0) - lift) * .12; ladle.position.set(-.35 + lift * 1.23, .5 + lift * .55 + Math.sin(t * 2) * .015, .1 + lift * .32); ladle.rotation.z = -.3 - lift * 1.1; pool.scale.setScalar(1 - fx.p * .35); const h = fill(fx.p); pour(t, lift > .6, .95, .98, h, .45); };
  }
  if (o.mode === 'basket') { // ねじ式の しぼり機
    camDir.set(0, .48, 1).normalize();
    g.add(cyl(.86, .94, .2, '#6b4a30', -.3, .34, 0, 40), cyl(.8, .8, .08, '#4a4a52', -.3, .48, 0, 40)); [-.8, .2].forEach(x => timber(.2, .26, .9, x, .13, 0));
    const juice = { grape: '#6d2f78', pine: '#f2c438', agave: '#b98a45' }[o.item] || '#d9a33a';
    const mash = group(); for (let i = 0; i < 130; i++) { const a = i * 2.39, r = Math.sqrt(rnd(i)) * .54; const piece = o.item === 'grape' ? ball(.085, i % 4 ? juice : '#8c469a', 0, 0, 0) : mesh(new THREE.DodecahedronGeometry(.1), i % 3 ? juice : '#e8b84a', 0, 0, 0, { roughness: .5 }); piece.position.set(Math.cos(a) * r, rnd(i, 2) * .78, Math.sin(a) * r); piece.rotation.set(rnd(i, 3) * 6, rnd(i, 4) * 6, 0); mash.add(piece); } mash.position.set(-.3, .58, 0); g.add(mash);
    for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; const slat = timber(.1, .95, .045, -.3 + Math.sin(a) * .63, 1, Math.cos(a) * .63); slat.rotation.y = a; }
    [.68, 1.02, 1.36].forEach(y => { const r = ring(.66, .024, '#3f3f46', y, IRON); r.position.x = -.3; g.add(r); });
    const rod = cyl(.065, .065, 1.7, '#55555e', -.3, 1.4, 0, 16); rod.material = M('#55555e', IRON); g.add(rod);
    for (let i = 0; i < 16; i++) { const r = ring(.072, .013, '#7a7a84', 1.55 + i * .045, IRON); r.position.x = -.3; g.add(r); }
    const lid = group(cyl(.57, .57, .12, '#ffffff', 0, 0, 0, 40), box(.9, .12, .18, '#8a5a2b', 0, .12, 0)); lid.children[0].material.map = wood(); g.add(lid);
    const nut = group(cyl(.14, .14, .14, '#3f3f46', 0, 0, 0, 8)); const bar = cyl(.038, .038, 1.5, '#8a5a2b', 0, 0, 0, 10); bar.rotation.z = Math.PI / 2; nut.add(bar, ball(.08, '#c4483c', -.75, 0, 0), ball(.08, '#c4483c', .75, 0, 0)); g.add(nut);
    const spout = box(.34, .05, .16, '#8a8a92', .58, .45, .2); spout.material = M('#8a8a92', IRON); spout.rotation.z = -.18; g.add(spout);
    const fill = catcher(g, color, .92, .28, .33, .34), pour = liquidStream(g, color);
    return t => { const k = 1 - fx.p * .55; mash.scale.set(1, k, 1); const y = .6 + .86 * k; lid.position.set(-.3, y + .03, 0); nut.position.set(-.3, y + .3, 0); nut.rotation.y = fx.p * 14; lid.position.x = -.3 + (busy() ? Math.sin(t * 40) * .006 : 0); const h = fill(fx.p); pour(t, busy(), .76, .42, h, .24); };
  }
  // びんに つめる
  camDir.set(0, .4, 1).normalize();
  timber(1.1, .12, .9, -.55, .92, 0); [-.98, -.12].forEach(x => [-.32, .32].forEach(z => timber(.12, .9, .12, x, .45, z)));
  g.add(lathe([[0, .98], [.42, .98], [.52, 1.2], [.52, 1.55], [.42, 1.76], [0, 1.76]], '#ffffff', { map: wood(), roughness: .55 }), ring(.53, .028, '#4a4a50', 1.22, IRON), ring(.53, .028, '#4a4a50', 1.54, IRON)); g.children.slice(-3).forEach(m => m.position.x = -.55);
  g.add(cyl(.2, .2, .08, '#8a5a2b', -.55, 1.8, 0), tube([[-.1, 1.14, 0], [.18, 1.15, 0], [.3, 1.08, 0], [.32, .98, 0]], .045, '#d0a040', COPPER), box(.04, .16, .04, '#c4483c', .12, 1.24, 0));
  const bottle = group(lathe([[0, 0], [.24, 0], [.28, .06], [.28, .52], [.24, .64], [.09, .76], [.085, .92]], '#dff3ff', { ...GLASS, opacity: .3 }), ring(.095, .016, '#dff3ff', .92)); bottle.position.set(.32, .05, 0); g.add(bottle);
  const body = cyl(.255, .255, .5, color, .32, 0, 0, 32); Object.assign(body.material, { transparent: true, opacity: .85, roughness: .08 }); g.add(body);
  timber(.6, .05, .5, .32, .025, 0);
  const cork = cyl(.1, .085, .11, '#c4483c', .32, 1.5, 0); g.add(cork);
  const pour = liquidStream(g, color);
  const stars = [...Array(8)].map(() => { const s = mesh(new THREE.OctahedronGeometry(.06), '#ffd84a', 0, 0, 0); g.add(s); return s; });
  return t => { body.scale.y = .03 + fx.p * .97; body.position.y = .06 + body.scale.y * .25; pour(t, busy(), .32, .98, .07 + body.scale.y * .5, 0); cork.position.y += ((fx.p >= 1 ? 1.0 : 1.6) - cork.position.y) * .12; cork.visible = fx.p >= 1; stars.forEach((s, i) => { const a = i * .8 + t * 1.5; s.visible = fx.p >= 1; s.position.set(.32 + Math.cos(a) * .55, .65 + Math.sin(a * 2) * .35, Math.sin(a) * .35); }); };
}
export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  scene.add(new THREE.HemisphereLight('#eef8ff', '#a8875f', 1.5)); const sun = new THREE.DirectionalLight('#fff0cc', 2.1); sun.position.set(3, 6, 4);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 }); sun.shadow.bias = -.0005; sun.shadow.normalBias = .02; scene.add(sun);
  let root = group(), anim = () => {}, radius = 2, lookY = .6, camDir = new THREE.Vector3(0, .5, 1).normalize();
  const area = { top: 80, bottom: 220 };
  const fx = { p: 0, spin: 0, fire: 40, act: 0, hold: false, color: '#c98d55', meters: { f: 2, w: 2, j: 2, c: 2 }, deco: 0 };
  scene.add(root);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const freeH = Math.max(120, h - area.top - area.bottom), size = Math.min(freeH, w);
    const d = radius / (Math.tan(camera.fov * Math.PI / 360) * (size / h));
    camera.position.copy(camDir).multiplyScalar(d).add(new THREE.Vector3(0, lookY, 0)); camera.lookAt(0, lookY, 0);
    camera.setViewOffset(w, h, 0, Math.round(h / 2 - (area.top + freeH / 2)), w, h); camera.updateProjectionMatrix();
  }
  const floor = (c, r = 1.9) => { const f = cyl(r, r * .92, .25, c, 0, -.13, 0, 56); f.material.map = speck(); return f; };
  const builders = {
    island(g) {
      const m = fx.meters; radius = 3.22; lookY = .35; camDir.set(0, .85, 1).normalize();
      const sea = cyl(7, 7, .1, ['#4aa9c9', '#3fb4cc', '#2fc1cf', '#22c9cc', '#17d0c6', '#10d6c0'][Math.min(5, m.w)], 0, -.45, 0, 48);
      g.add(sea, cyl(2.5, 2.75, .3, '#f4e3c3', 0, -.3, 0, 40), cyl(2.2, 2.4, .3, '#bfe3a6', 0, -.1, 0, 40));
      g.add(box(1.2, .7, .9, '#f7efe0', -.2, .4, -.7)); const roof = mesh(new THREE.ConeGeometry(.98, .55, 4), '#c8553d', -.2, 1.02, -.7); roof.rotation.y = Math.PI / 4; g.add(roof, box(.3, .42, .05, '#7a4b2a', -.2, .27, -.23));
      for (let i = 0; i < m.f * 3 && i < 15; i++) { const p = plant(i % 2 ? 'rice' : 'cane'); p.scale.setScalar(.5); p.position.set(-1.7 + (i % 3) * .33, .05, -.35 + Math.floor(i / 3) * .36); g.add(p); }
      const pond = cyl(.22 + m.w * .08, .22 + m.w * .08, .04, '#69d2e7', 1.25, .08, .55, 28); g.add(pond);
      for (let i = 0; i < Math.min(5, m.w); i++) { const x = 1.75 - i * .18, z = -.9 - i * .14; g.add(cyl(.05, .06, .35, '#8a5a35', x, .2, z, 8), ball(.22, '#4f9a4a', x, .5, z)); }
      for (let i = 0; i < Math.min(4, m.j - 1); i++) { const x = .75 + (i % 2) * .5, z = -.45 + Math.floor(i / 2) * .5 - .2; g.add(box(.34, .28, .3, '#fff7ec', x, .18, z)); const r = mesh(new THREE.ConeGeometry(.3, .2, 4), '#d96a4b', x, .42, z); r.rotation.y = Math.PI / 4; g.add(r); }
      for (let i = 0; i < Math.min(5, m.c); i++) g.add(vessel('jar', '#8a5a44').translateX(-.9 + i * .34).translateY(.05).translateZ(1.45).rotateY(i)), g.children[g.children.length - 1].scale.setScalar(.25);
      for (let i = 0; i < fx.deco; i++) { const a = i * 2.4; g.add(ball(.07, ['#ff7a6b', '#ffd84a', '#f7a9d0'][i % 3], Math.cos(a) * 2, .1, Math.sin(a) * 2)); }
      const { ship, sails, pennant } = buildShip(), wake = buildWake(); ship.rotation.order = 'YXZ'; ship.scale.setScalar(.9); g.add(ship, ...wake.foam);
      const k = ojii(.95); k.position.set(-.45, .04, .8); g.add(k);
      if (fx.lights) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, l = puff(.28, '#ffd24a', true); l.position.set(Math.cos(a) * 1.85, .35 + rnd(i) * .2, Math.sin(a) * 1.85); g.add(l, ball(.04, '#fff1a8', Math.cos(a) * 1.85, l.position.y, Math.sin(a) * 1.85)); }
      const clouds = [0, 1, 2].map(i => { const c = group(ball(.22, '#ffffff', 0, 0, 0), ball(.17, '#ffffff', .24, -.03, 0), ball(.15, '#ffffff', -.22, -.04, 0)); c.position.set(-2.4 + i * 2.2, 2.1 + (i % 2) * .3, -1.6); g.add(c); return c; });
      return t => {
        // 動きを へらす 設定では、船は とまった まま
        const th = calm ? 1.05 : t * .25 + 1.05, wave = calm ? 0 : t;
        ship.position.set(Math.cos(th) * 3.02, -.39 + Math.sin(wave * 2) * .03, Math.sin(th) * 3.02);
        ship.rotation.set(Math.sin(wave * 1.6) * .07, -th - Math.PI / 2, Math.sin(wave * 1.2) * .045);
        sails.forEach((y, i) => y.scale.x = 1 + Math.sin(wave * 2.2 + i) * .08); pennant.rotation.y = Math.sin(wave * 5) * .3;
        wake.place(th, 3.02, 3.02, -.385, wave);
        clouds.forEach((c, i) => c.position.x = ((t * .2 + i * 2.2 + 3) % 6.6) - 3.3); k.rotation.y = Math.sin(t) * .2; k.visible = !cast.ojii; };
    },
    gather(g, o) {
      const agave = o.item === 'agave'; g.add(floor(agave ? '#d9a870' : '#e9d6b0'));
      const basket = group(cyl(.55, .4, .45, '#b57a3c', 0, .22, 0), cyl(.6, .6, .07, '#8a5a2b', 0, .46, 0)); basket.position.z = .75;
      const items = []; for (let i = 0; i < o.need; i++) { const p = plant(o.item); p.position.set((i - (o.need - 1) / 2) * .9, 0, -.55); p.userData.home = p.position.clone(); g.add(p); items.push(p); }
      g.add(basket);
      if (agave) [-1.5, 1.5].forEach(x => { const a = agavePlant(.8); a.position.set(x, 0, -1.2); g.add(a); });
      return (t) => { items.forEach((p, i) => { const got = i < Math.floor(fx.p * o.need + .001); const to = got ? new THREE.Vector3((i - 1) * .22, .4, .75) : p.userData.home; p.position.lerp(to, .14); p.scale.setScalar(got ? .55 : 1); p.rotation.z = got ? 0 : Math.sin(t * 2 + i) * .06; }); };
    },
    steam(g) {
      g.add(floor('#d8c3a0'), mesh(new THREE.BoxGeometry(1.7, .5, 1.25), '#ffffff', 0, .25, 0, { map: brick() }), box(.7, .3, .04, '#1d0f0a', 0, .18, .63),
        lathe([[.7, .5], [.86, .56], [.88, .66], [.72, .74]], '#4a4a52', IRON), lathe([[.6, .72], [.7, 1.42]], '#ffffff', { map: wood(), roughness: .65 }),
        ring(.625, .03, '#3f3f46', .84, IRON), ring(.685, .03, '#3f3f46', 1.28, IRON));
      const lid = cyl(.76, .76, .1, '#ffffff', 0, 1.48, 0, 40); lid.material.map = wood(); g.add(lid, box(.9, .09, .14, '#8a5a2b', 0, 1.57, 0));
      const flames = [...Array(7)].map((_, i) => { const f = puff(.3, ['#ff5a1f', '#ff8a2a', '#ffd24a'][i % 3], true); g.add(f); return f; });
      const puffs = [...Array(16)].map(() => { const p = puff(.45); g.add(p); return p; });
      
      return t => { const s = .35 + fx.p; flames.forEach((f, i) => { const u = (t * (1.3 + rnd(i)) + rnd(i, 4)) % 1; f.position.set((rnd(i, 2) - .5) * .6, .08 + u * .3, .68); f.scale.setScalar((fx.hold ? .38 : .24) * (1 - u * .7)); }); puffs.forEach((p, i) => { const u = (t * .45 + i / 16) % 1; p.position.set(Math.sin(i * 7) * (.3 + u * .4), 1.55 + u * 1.1, Math.cos(i * 5) * .3); p.scale.setScalar(s * (.3 + u * .6)); p.material.opacity = .85 * Math.sin(u * Math.PI); }); };
    },
    koji(g, o) {
      g.add(floor('#d8c3a0'), box(2.7, .16, 1.9, '#b57a3c', 0, .08, 0), box(2.5, .08, 1.7, '#e8cfa0', 0, .17, 0));
      const target = new THREE.Color(o.sprout ? '#d9a33a' : o.kind === 'kuro' ? '#4d4a44' : '#d8d779');
      const grains = []; for (let i = 0; i < 110; i++) { const a = ball(.075, '#fffdf2', -1.1 + (i % 11) * .22 + Math.sin(i * 9) * .04, .25, -.72 + Math.floor(i / 11) * .16); a.scale.set(1.2, .7, .9); a.userData.o = (i * 37 % 110) / 110; g.add(a); grains.push(a); }
      const buds = []; if (o.sprout) grains.forEach((a, i) => { if (i % 3 === 0) { const b = cyl(.012, .02, .3, '#6fbf4a', a.position.x, .4, a.position.z, 5); b.scale.y = .01; g.add(b); buds.push([b, a.userData.o]); } });
      const white = new THREE.Color('#fffdf2');
      return t => { grains.forEach(a => a.material.color.copy(a.userData.o < fx.p ? target : white)); buds.forEach(([b, u]) => b.scale.y += ((u < fx.p ? 1 : .01) - b.scale.y) * .1); };
    },
    stir(g) {
      g.add(floor('#d8c3a0'), mesh(new THREE.CylinderGeometry(1.15, .95, 1, 32, 1, true), '#ffffff', 0, .5, 0, { side: THREE.DoubleSide, map: wood() }), ring(1.0, .035, '#4a4a50', .18, IRON), ring(1.1, .035, '#4a4a50', .7, IRON));
      const liquid = cyl(1.08, 1.08, .06, '#f3e3b0', 0, .82, 0, 48); liquid.material.roughness = .25; liquid.material.map = speck(); g.add(liquid, mesh(new THREE.TorusGeometry(1.15, .06, 8, 32), '#5a4636', 0, 1, 0).rotateX(Math.PI / 2));
      const paddle = group(cyl(.05, .05, 1.3, '#7a4b2a', .65, 1.25, 0), box(.1, .25, .35, '#7a4b2a', .65, .75, 0)); g.add(paddle);
      const bubbles = [...Array(24)].map((_, i) => { const b = ball(.07, '#ffffff', 0, .88, 0); g.add(b); return b; });
      const pk = [0, 1, 2, 3, 4].map(i => { const p = puku(); g.add(p); return p; }); camDir.set(0, .95, 1).normalize();
      return t => { paddle.rotation.y = -fx.spin; bubbles.forEach((b, i) => { const r = (i % 6) * .17 + .1, a = i * 2.4 + fx.spin * .6; b.position.set(Math.cos(a) * r, .86, Math.sin(a) * r); b.scale.setScalar(i / 24 < fx.p ? .5 + Math.abs(Math.sin(t * 4 + i)) : .001); }); pk.forEach((p, i) => { const a = i * 1.26 + fx.spin * .3; p.visible = i < 1 + fx.p * 4; p.position.set(Math.cos(a) * .65, .82 + Math.abs(Math.sin(t * 5 + i)) * .22 * (.3 + fx.p), Math.sin(a) * .65); }); };
    },
    distill(g, o) {
      g.add(floor('#d8c3a0', 2.05)); radius = 1.72; lookY = 1.12; camDir.set(0, .3, 1).normalize();
      return still(g, o, fx, camDir);
    },
    press(g, o) {
      g.add(floor('#d8c3a0', 1.95)); radius = o.mode === 'mill' ? 2 : o.mode === 'fune' ? 1.55 : o.mode === 'bottle' ? 1.25 : o.mode === 'sap' ? 1.6 : 1.45; lookY = o.mode === 'fune' ? 1.12 : o.mode === 'sap' ? .45 : o.mode === 'mill' ? .6 : .95;
      return pressScene(g, o, fx, camDir);
    },
    age(g, o) {
      g.add(floor('#c9b08a')); const v = vessel(o.vessel); v.scale.setScalar(1.2); g.add(v);
      [-1.35, 1.35].forEach(x => { const s = vessel(o.vessel); s.scale.setScalar(.65); s.position.set(x, 0, -.6); g.add(s); });
      const orbit = ball(.17, '#ffd84a', 0, 2, -.5), k = ojii(); k.position.set(1.1, 0, .8); k.rotation.y = -.4; g.add(orbit, k);
      const stars = [...Array(10)].map((_, i) => { const s = mesh(new THREE.OctahedronGeometry(.08), '#fff3a0', 0, 0, 0); g.add(s); return s; });
      return t => { k.visible = !cast.ojii; orbit.position.set(Math.cos(fx.spin) * 1.5, 1.2 + Math.sin(fx.spin) * .9, -.8); stars.forEach((s, i) => { const a = i * .63 + t; s.visible = i / 10 < fx.p; s.position.set(Math.cos(a) * .95, .9 + Math.sin(a * 2) * .5, Math.sin(a) * .95); s.rotation.y = t * 3; }); v.rotation.y = fx.spin * .15; };
    },
    aroma(g) {
      g.add(floor('#d8c3a0'), cyl(.75, .6, .9, '#d88a4a', 0, .45, 0));
      const cols = { juniper: '#4c5b9c', shiikwasa: '#8fcf3c', gettou: '#fff0e6', koshou: '#7a4b2a' };
      const things = Object.entries(cols).map(([id, c], i) => { const b = ball(.22, c, (i - 1.5) * .7, 1.5, .2); b.userData.id = id; g.add(b); return b; });
      const ring = mesh(new THREE.TorusGeometry(1, .05, 8, 40), '#8fe0c4', 0, .95, 0); ring.rotation.x = 1.57; g.add(ring);
      return t => { things.forEach((b, i) => { const on = (fx.picked || []).includes(b.userData.id); b.position.lerp(new THREE.Vector3(on ? (i % 2 ? .25 : -.25) : (i - 1.5) * .7, on ? .98 : 1.6 + Math.sin(t * 2 + i) * .08, on ? 0 : .2), .1); }); ring.scale.setScalar((fx.picked || []).length ? 1 + (t % 1) * .4 : .001); };
    },
    bottle(g, o) {
      g.add(floor('#c9b08a'), vessel('bottle'), ...[-1, 1].map(s => { const p = puku(); p.position.set(s * 1, 0, .3); return p; }));
      const k = ojii(1.1); k.position.set(-.75, 0, -1); g.add(k); g.children[1].add(cyl(.3, .3, .6, o.color || '#fff3c4', 0, .33, .06));
      const stars = [...Array(14)].map(() => { const s = mesh(new THREE.OctahedronGeometry(.09), '#ffd84a', 0, 0, 0); g.add(s); return s; });
      return t => { k.visible = !cast.ojii; stars.forEach((s, i) => { const a = i * .45 + t * .8; s.position.set(Math.cos(a) * 1.4, .7 + Math.sin(a * 3 + i) * .7, Math.sin(a) * .7); s.rotation.y = t * 2; }); g.children[2].position.y = Math.abs(Math.sin(t * 4)) * .3; g.children[3].position.y = Math.abs(Math.cos(t * 4)) * .3; };
    },
  };
  let cur = '';
  function set(name, o = {}) {
    const key = name + JSON.stringify(o); if (key === cur) return; cur = key;
    root.traverse(n => { if (n.geometry) n.geometry.dispose(); if (n.material) n.material.dispose(); });
    scene.remove(root); root = group(); rigs = []; radius = 1.9; lookY = .7; camDir.set(0, .55, 1).normalize(); fx.lid = true; fx.warm = false; fx.wood = 2; fx.p = 0; fx.act = 0; fx.spin = 0;
    anim = builders[name](root, o);
    root.traverse(m => { if (m.isMesh && !m.material.transparent) { m.castShadow = true; m.receiveShadow = true; } });
    scene.add(root); fit();
  }
  const clock = new THREE.Clock();
  let raf; const loop = () => { raf = requestAnimationFrame(loop); const t = clock.getElapsedTime(); fx.act = Math.max(0, fx.act - .016); anim(calm ? t * .25 : t); if (!calm) rigs.forEach((r, i) => animateRig(r, t, !!r.walk, i)); renderer.render(scene, camera); }; loop();
  const ro = new ResizeObserver(fit); ro.observe(canvas);
  // 3Dの 場所が 画面の どこに 見えるか（道具の ボタンを 重ねる）
  const project = p => { const v = new THREE.Vector3(...p).project(camera); return { x: (v.x + 1) / 2 * canvas.clientWidth, y: (1 - v.y) / 2 * canvas.clientHeight }; };
  return { set, fx, project, setArea(top, bottom) { if (top !== area.top || bottom !== area.bottom) { area.top = top; area.bottom = bottom; fit(); } }, refresh() { cur = ''; } };
}
