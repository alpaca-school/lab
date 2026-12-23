import * as THREE from 'three';
import { label } from './world3d.js';
// 地図を上から見た3Dの舞台。実際の海岸線にちかい形（あらい近似）で、
// 大陸の左上から日本列島がはなれ、糸魚川—静岡の線で東と西にパカンと割れる。
const KX = 0.79;                                  // 経度1度ぶんの長さ（緯度1度=1）
export const CUT_LAT = 36.6, CUT_LON0 = 133.8, CUT_LON1 = 142.2;
const P = (lon, lat) => [(lon - 138) * KX, lat - 37];
export const HONSHU = [[130.9,34.0],[131.2,34.4],[131.7,34.7],[132.3,35.3],[133.0,35.55],[133.6,35.55],[134.3,35.6],[135.0,35.7],[135.4,35.65],[135.8,35.55],[136.0,35.9],[136.2,36.2],[136.7,36.6],[136.9,37.1],[137.3,37.5],[137.35,37.25],[137.1,36.85],[137.4,36.75],[137.86,37.05],[138.3,37.4],[138.9,37.9],[139.3,38.2],[139.6,38.7],[139.85,39.2],[140.0,39.7],[139.95,40.1],[140.0,40.45],[140.3,40.75],[140.1,41.1],[140.35,41.25],[140.9,41.2],[140.85,41.4],[141.4,41.45],[141.25,41.1],[141.5,40.6],[141.85,40.0],[141.95,39.4],[141.5,38.9],[141.5,38.3],[141.0,38.15],[140.95,37.6],[141.0,37.0],[140.65,36.6],[140.85,36.2],[140.85,35.75],[140.4,35.3],[139.85,34.9],[139.8,35.2],[140.0,35.45],[139.65,35.3],[139.15,35.2],[139.1,34.95],[138.85,34.6],[138.75,34.95],[138.75,35.1],[138.5,34.95],[137.9,34.65],[137.4,34.65],[136.95,34.6],[136.85,34.3],[136.35,34.2],[136.0,33.7],[135.8,33.45],[135.35,33.8],[135.15,34.3],[135.4,34.6],[135.0,34.65],[134.6,34.75],[134.2,34.65],[133.6,34.45],[133.0,34.35],[132.5,34.2],[132.1,33.95],[131.7,33.95],[131.3,33.95]];
export const HOKKAIDO = [[140.1,41.4],[140.1,42.3],[140.4,43.2],[141.4,43.2],[141.7,43.9],[141.65,45.4],[142.3,44.9],[143.4,44.3],[144.4,44.0],[145.3,44.3],[145.5,43.35],[144.4,42.95],[143.4,42.0],[142.5,42.25],[141.8,42.6],[141.0,42.35],[140.7,41.85]];
export const KYUSHU = [[130.95,33.95],[131.6,33.7],[131.7,33.3],[131.9,32.8],[131.7,32.0],[131.4,31.4],[131.05,31.2],[130.65,31.0],[130.2,31.3],[130.2,32.0],[130.4,32.6],[130.2,33.1],[129.8,33.2],[129.8,33.55],[130.4,33.65]];
export const SHIKOKU = [[132.5,34.0],[133.0,34.1],[133.6,34.3],[134.2,34.25],[134.6,34.2],[134.65,33.8],[134.2,33.3],[133.55,33.5],[133.0,32.73],[132.5,32.95],[132.4,33.4]];
export const ASIA = [[140.6,53],[140.5,50],[140.2,48.0],[138.5,46.5],[136.5,44.5],[135.0,43.4],[133.0,42.7],[131.2,42.3],[130.4,42.5],[129.8,41.0],[129.2,40.0],[128.5,38.7],[129.4,37.0],[129.45,35.6],[129.1,35.1],[128.5,34.9],[127.5,34.7],[126.4,34.4],[126.5,35.6],[126.6,36.9],[125.5,37.6],[124.7,38.0],[124.4,39.6],[122.0,40.8],[116,41],[116,53]];
const SAKHALIN = [[142.0,46.0],[142.7,47.0],[143.5,49.0],[143.2,52.0],[142.2,53.0],[141.9,50.0],[142.0,46.0]];
const CUT = [[137.86, 37.04], [138.38, 34.97]];     // 糸魚川—静岡 構造線（あらい線）
const HINGE_LL = [138.4, 34.9];


const side = (p) => { const [a, b] = CUT; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); };
function clip(poly, keepPositive) {
  const out = [], n = poly.length;
  for (let i = 0; i < n; i++) {
    const A = poly[i], B = poly[(i + 1) % n], sa = side(A) * (keepPositive ? 1 : -1), sb = side(B) * (keepPositive ? 1 : -1);
    if (sa >= 0) out.push(A);
    if ((sa >= 0) !== (sb >= 0)) { const t = sa / (sa - sb); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
  }
  return out;
}
// ---- 地形づくり：海岸線からの距離で山と谷をつくり、高さで色をぬる ----
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); return hash(xi, yi) * (1 - u) * (1 - v) + hash(xi + 1, yi) * u * (1 - v) + hash(xi, yi + 1) * (1 - u) * v + hash(xi + 1, yi + 1) * u * v; };
const fbm = (x, y) => vnoise(x * 1.3, y * 1.3) * .5 + vnoise(x * 2.9 + 7, y * 2.9) * .3 + vnoise(x * 6.5, y * 6.5 + 3) * .2;
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const STOPS = [[-0.6, '#1d4f7a'], [-0.2, '#3b8cb5'], [-0.04, '#8fd3e0'], [0.03, '#e3d9a0'], [0.12, '#7cb85c'], [0.45, '#4f964a'], [0.8, '#7b7a4a'], [1.1, '#8c7b66'], [1.4, '#f2f2f2']].map(([h, c]) => [h, new THREE.Color(c)]);
const colorAt = (h, out) => { if (h <= STOPS[0][0]) return out.copy(STOPS[0][1]); for (let i = 1; i < STOPS.length; i++) if (h <= STOPS[i][0]) { const a = STOPS[i - 1], b = STOPS[i]; return out.copy(a[1]).lerp(b[1], (h - a[0]) / (b[0] - a[0])); } return out.copy(STOPS[STOPS.length - 1][1]); };
function terrain(ll, origin, res, mount = 1) {
  const pts = ll.map(p => { const q = P(p[0], p[1]); return [q[0] - origin[0], q[1] - origin[1]]; });
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  const pad = 3.2; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const W = Math.ceil((x1 - x0) / res) + 1, H = Math.ceil((y1 - y0) / res) + 1;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d'); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); cx.fillStyle = '#fff'; cx.beginPath();
  pts.forEach((p, i) => { const X = (p[0] - x0) / res, Y = (y1 - p[1]) / res; i ? cx.lineTo(X, Y) : cx.moveTo(X, Y); }); cx.closePath(); cx.fill();
  const im = cx.getImageData(0, 0, W, H).data; const inside = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) inside[i] = im[i * 4] > 127 ? 1 : 0;
  const dist = (target) => { const d = new Float32Array(W * H).fill(1e6); for (let i = 0; i < W * H; i++) if (inside[i] === target) d[i] = 0; const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 1e6 : d[y * W + x];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414); }
    for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = y * W + x; d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414); } return d; };
  const dOut = dist(1), dIn = dist(0);                 // dOut: 陸までのきょり（海がわ）、dIn: 海までのきょり（陸がわ）
  const pos = new Float32Array(W * H * 3), col = new Float32Array(W * H * 3), c = new THREE.Color();
  let HT = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = j * W + i, x = x0 + i * res, y = y1 - j * res; let h;
    if (inside[k]) { const d = dIn[k] * res, n = fbm(x + origin[0], y + origin[1]); h = 0.06 + mount * (0.95 * Math.pow(sstep(0, 1.9, d), 1.15) * (0.3 + 1.0 * n) + 0.05 * n); }
    else { const d = dOut[k] * res; h = -0.05 - 1.3 * sstep(0, 2.2, d); }
    HT[k] = h;
  }
  for (let pass = 0; pass < 3; pass++) { const B = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { let sum = 0, n = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ii = i + di, jj = j + dj; if (ii >= 0 && jj >= 0 && ii < W && jj < H) { sum += HT[jj * W + ii]; n++; } } B[j * W + i] = sum / n; } HT = B; }
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i, x = x0 + i * res, y = y1 - j * res, h = HT[k]; pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = -y; colorAt(h + (fbm(x * 3, y * 3) - .5) * .05, c); col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; }
  const idx = new Uint32Array((W - 1) * (H - 1) * 6); let q = 0; for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + 1, d = a + W, e = d + 1; idx[q++] = a; idx[q++] = d; idx[q++] = b; idx[q++] = b; idx[q++] = d; idx[q++] = e; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }));
}
const arrowMesh = (color = '#e0452b') => {
  const s = new THREE.Shape([[0, -.3], [1.4, -.3], [1.4, -.75], [2.4, 0], [1.4, .75], [1.4, .3], [0, .3]].map(p => new THREE.Vector2(p[0], p[1])));
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), new THREE.MeshLambertMaterial({ color }));
  m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); return g;
};
// 観音開き（ダブルドア）モデル：西南日本は時計回りに約45°（回転の中心 東経129°・北緯34°付近）、東北日本は反時計回りに約40〜50°。
// 東北日本の回転の中心は北のはし（サハリン南部あたり）と仮に置いた（仮設定）。日本全体が平行にはなれるのではなく、2枚の扉がひらく。
const NE_PIV = [143.0, 46.5], SW_PIV = [129.0, 34.0];
const ALPHA = 0.79, BETA = 0.79, GAMMA = 0.1;   // 東：-45°→0（さいごに+6°ほど余分にひらいて すきまを見せる）／西：+45°→0

export function createAway(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; container.appendChild(el);
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(38, 9 / 16, 0.5, 250);
  scene.add(new THREE.AmbientLight('#fff', 0.62)); const dl = new THREE.DirectionalLight('#fff', 1.25); dl.position.set(-14, 18, 10); scene.add(dl);
  const resize = () => { const w = container.clientWidth || 360, h = container.clientHeight || 640; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize(); const ro = new ResizeObserver(resize); ro.observe(container);
  // 海（半とうめい。あさい所は下の地形の色がすけて明るく見える）
  const seaG = new THREE.PlaneGeometry(200, 200, 64, 64); seaG.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaG, new THREE.MeshLambertMaterial({ color: '#1b7fc4', transparent: true, opacity: 0.8, depthWrite: false })); sea.position.y = 0.0; sea.renderOrder = 2; scene.add(sea);
  const deep = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#14527f' })); deep.position.y = -0.7; scene.add(deep);
  const base = seaG.attributes.position.array.slice();
  const root = new THREE.Group(); scene.add(root);
  const cont = new THREE.Group(); root.add(cont); cont.add(terrain(ASIA, [0, 0], 0.17, 0.9)); cont.add(terrain(SAKHALIN, [0, 0], 0.1, 0.9));
  const japan = new THREE.Group(); root.add(japan);
  const pe = P(...NE_PIV), pw = P(...SW_PIV);
  const east = new THREE.Group(), west = new THREE.Group(); east.position.set(pe[0], 0, -pe[1]); west.position.set(pw[0], 0, -pw[1]); japan.add(east, west);
  const pickEast = side([145, 40]) > 0; const eastPoly = clip(HONSHU, pickEast), westPoly = clip(HONSHU, !pickEast);
  east.add(terrain(eastPoly, pe, 0.075)); east.add(terrain(HOKKAIDO, pe, 0.075));
  west.add(terrain(westPoly, pw, 0.075)); west.add(terrain(KYUSHU, pw, 0.075)); west.add(terrain(SHIKOKU, pw, 0.075));
  const aE = arrowMesh(), aW = arrowMesh(); scene.add(aE, aW);
  const mkL = (t, o, w = 4.8, s = 58) => { const l = label(t, Object.assign({ color: '#fff', stroke: '#1d5f8f', w, h: .95, size: s }, o)); scene.add(l); return l; };
  const L1 = mkL('アジア たいりく', { stroke: '#2f6b3a' }); const L2 = mkL('にほんれっとう', { stroke: '#2f6b3a' });
  const L3 = mkL('にほんかい', {}, 4, 60); L3.visible = false; const L4 = mkL('たいへいよう', {}, 4.2, 60); const L5 = mkL('われめ', { color: '#e0452b', stroke: '#fff' }, 3.2, 64); L5.visible = false;
  const foam = []; const fg = new THREE.SphereGeometry(.12, 6, 5);
  const st = { p: 0, pT: 0, t: 0, dive: -1, cut: 0 };
  const w3 = (lon, lat, y = 0) => { const q = P(lon, lat); return new THREE.Vector3(q[0], y, -q[1]); };
  const pieceWorld = (grp, lon, lat, piv) => { const q = P(lon, lat); const v = new THREE.Vector3(q[0] - piv[0], 0, -(q[1] - piv[1])); grp.updateMatrixWorld(true); return grp.localToWorld(v); };
  const cutMat = new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: 0.95, depthTest: false });
  const ca = w3(CUT_LON0, CUT_LAT), cb = w3(CUT_LON1, CUT_LAT); const cutLen = ca.distanceTo(cb);
  const cutLine = new THREE.Mesh(new THREE.BoxGeometry(cutLen, 0.16, 0.16), cutMat); cutLine.position.copy(ca.clone().add(cb).multiplyScalar(.5)); cutLine.position.y = 1.5; cutLine.renderOrder = 8; cutLine.visible = false; scene.add(cutLine);
  const mkTag = (t, lon) => { const l = mkL(t, { color: '#fff', stroke: '#c8281a' }, 2.6, 62); l.scale.set(2.6, .8, 1); const v = w3(lon, CUT_LAT); l.position.set(v.x, 2.4, v.z + 0.95); l.visible = false; return l; };
  const tagW = mkTag('にし', CUT_LON0 + .5), tagE = mkTag('ひがし', CUT_LON1 - .5); const tagT = mkL('このせんを よこから みるよ', { color: '#fff', stroke: '#c8281a' }, 6.4, 34); tagT.visible = false;
  const api = {
    showCut() { cutLine.visible = tagW.visible = tagE.visible = tagT.visible = true; st.cut = 1; [L1, L2, L3, L4, L5].forEach((l) => { l.visible = false; }); },
    setProgress(f) { st.pT = f; L3.visible = f > 0.3; if (!st.cut) L5.visible = f > 0.6; },
    dive(cb, onProg) { st.dive = 0; st.cb = cb; st.onProg = onProg; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.remove(); },
  };
  const ease = (t) => t * t * (3 - 2 * t);
  let raf, last = performance.now();
  const loop = (now) => {
    const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; st.t += dt; const k = 1 - Math.pow(.006, Math.min(.25, raw));
    st.p += (st.pT - st.p) * k;
    const rem = 1 - ease(st.p);
    east.rotation.y = -ALPHA * rem + GAMMA * ease(st.p); west.rotation.y = BETA * rem;
    const pa = seaG.attributes.position; for (let i = 0; i < pa.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; pa.array[i * 3 + 1] = Math.sin(x * .6 + st.t * 1.3) * .035 + Math.cos(z * .5 + st.t) * .03; } pa.needsUpdate = true;
    // 2枚の扉のはしが動く向きに、矢印をそえる
    const bob = Math.sin(st.t * 4) * .2;
    if (st.cut) { cutMat.opacity = 0.65 + 0.3 * Math.sin(st.t * 7); const mid = ca.clone().add(cb).multiplyScalar(.5); tagT.position.set(mid.x, 2.6, mid.z - 1.1); }
    const endW = pieceWorld(west, 136.6, 36.2, pw), endE = pieceWorld(east, 139.6, 36.2, pe);
    const pivW = new THREE.Vector3(pw[0], 0, -pw[1]), pivE = new THREE.Vector3(pe[0], 0, -pe[1]);
    const tanW = (() => { const rx = endW.x - pivW.x, ry = -(endW.z - pivW.z); const tx = ry, ty = -rx; return Math.atan2(ty, tx); })();   // 時計回りの向き
    const tanE = (() => { const rx = endE.x - pivE.x, ry = -(endE.z - pivE.z); const tx = -ry, ty = rx; return Math.atan2(ty, tx); })();  // 反時計回りの向き
    const showA = st.p < 0.97 && st.dive < 0 && st.p > 0.001 || (st.pT === 0 && st.dive < 0);
    aW.visible = aE.visible = showA && !st.cut;
    aW.position.set(endW.x + Math.cos(tanW) * (.7 + bob), 1.9, endW.z - Math.sin(tanW) * (.7 + bob)); aW.rotation.y = tanW;
    aE.position.set(endE.x + Math.cos(tanE) * (.7 + bob), 1.9, endE.z - Math.sin(tanE) * (.7 + bob)); aE.rotation.y = tanE;
    const place = (spr, v) => spr.position.set(v.x, 2.4, v.z);
    place(L1, w3(131.8, 47.9)); place(L2, pieceWorld(east, 140.6, 40.0, pe)); place(L3, w3(134.2, 40.8)); place(L4, w3(144.2, 33.8));
    const lp = pieceWorld(east, 138.9, 37.4, pe); L5.position.set(lp.x - 0.9, 2.6, lp.z);
    if (st.p > 0.35 && st.p < 0.97 && st.dive < 0 && Math.random() < .35) { const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true })); const c0 = pieceWorld(east, 138.3, 36.3 + Math.random() * 1.6, pe); m.position.set(c0.x - 0.3 - Math.random() * 0.4, .3, c0.z); scene.add(m); foam.push({ m, life: 1 }); }
    for (let i = foam.length - 1; i >= 0; i--) { const f = foam[i]; f.life -= dt; f.m.position.y += dt * .8; f.m.material.opacity = Math.max(0, f.life); if (f.life <= 0) { scene.remove(f.m); f.m.material.dispose(); foam.splice(i, 1); } }
    // カメラ：ふだんは上空から。さいごは「われめ」へ近づいて、つぎの断面の場面へつなぐ
    const top = new THREE.Vector3(-0.2 + Math.sin(st.t * .3) * .4, 46, 10), topL = new THREE.Vector3(-0.2, 0, -1.0);
    const c0 = w3((CUT_LON0 + CUT_LON1) / 2, CUT_LAT), tgt = new THREE.Vector3(c0.x, 0.3, c0.z), near = new THREE.Vector3(c0.x, 5.2, c0.z + 14.5);
    if (st.dive >= 0) { st.dive = Math.min(1, st.dive + Math.min(.25, raw) / 3.8); const e = ease(st.dive); cam.position.lerpVectors(top, near, e); cam.lookAt(topL.clone().lerp(tgt, e)); if (st.onProg) st.onProg(st.dive); if (st.dive >= 1 && st.cb) { const f = st.cb; st.cb = null; f(); } }
    else { cam.position.copy(top); cam.lookAt(topL); }
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return api;
}
