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
const ALPHA = 0.79, BETA = 0.79, GAMMA = 0.16;   // 東：-45°→0（さいごに+6°ほど余分にひらいて すきまを見せる）／西：+45°→0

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
  // 日本海ができる前：大陸と日本列島のあいだは、大陸のつづきの陸地（大陸棚のような浅い地面）。ひらくにつれて、しずんで海になる
  const shelfPoly = [[128.6, 34.2], [131, 33.9], [136, 35.2], [139.5, 37.5], [141.5, 41], [142, 45.5], [140.5, 47.5], [137.5, 46.5], [134, 44], [131.5, 42], [129.8, 39.5], [128.6, 36.5]];
  const shelfShape = new THREE.Shape(shelfPoly.map((p) => { const q = P(p[0], p[1]); return new THREE.Vector2(q[0], q[1]); }));
  const shelfGeo = new THREE.ShapeGeometry(shelfShape); shelfGeo.rotateX(-Math.PI / 2);
  const shelfMat = new THREE.MeshLambertMaterial({ color: '#8fae6a', transparent: true, opacity: 1 });
  const shelf = new THREE.Mesh(shelfGeo, shelfMat); shelf.position.y = 0.03; shelf.renderOrder = 1; scene.add(shelf);
  const pe = P(...NE_PIV), pw = P(...SW_PIV);
  const east = new THREE.Group(), west = new THREE.Group(); east.position.set(pe[0], 0, -pe[1]); west.position.set(pw[0], 0, -pw[1]); japan.add(east, west);
  const pickEast = side([145, 40]) > 0; const eastPoly = clip(HONSHU, pickEast), westPoly = clip(HONSHU, !pickEast);
  east.add(terrain(eastPoly, pe, 0.075)); east.add(terrain(HOKKAIDO, pe, 0.075));
  west.add(terrain(westPoly, pw, 0.075)); west.add(terrain(KYUSHU, pw, 0.075)); west.add(terrain(SHIKOKU, pw, 0.075));
  // ---- 割れ目（フォッサマグナ）：2枚の扉のあいだを、ひとつづきの地面として作る。海・土砂・隆起をここで見せる ----
  const onCut = eastPoly.filter((p) => Math.abs(side(p)) < 1e-4).sort((a, b) => b[1] - a[1]); const CA = onCut[0], CB = onCut[onCut.length - 1];
  const NU = 44, NV = 14, NN = NU * NV;
  const tPos = new Float32Array(NN * 3), tCol = new Float32Array(NN * 3), wPos = new Float32Array(NN * 3), tIdx = [];
  for (let j = 0; j < NU - 1; j++) for (let i = 0; i < NV - 1; i++) { const a = j * NV + i, b = a + 1, d = a + NV, e = d + 1; tIdx.push(a, d, b, b, d, e); }
  const tGeo = new THREE.BufferGeometry(); tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute('color', new THREE.BufferAttribute(tCol, 3)); tGeo.setIndex(tIdx);
  const trough = new THREE.Mesh(tGeo, new THREE.MeshLambertMaterial({ vertexColors: true })); trough.frustumCulled = false; scene.add(trough);
  const wGeo = new THREE.BufferGeometry(); wGeo.setAttribute('position', new THREE.BufferAttribute(wPos, 3)); wGeo.setIndex(tIdx);
  const water = new THREE.Mesh(wGeo, new THREE.MeshLambertMaterial({ color: '#2b95d8', transparent: true, opacity: 0.62, depthWrite: false })); water.frustumCulled = false; water.renderOrder = 3; scene.add(water);
  const sand = new Float32Array(NN), ash = new Float32Array(NN);
  const C_RIFT_A = new THREE.Color('#8a7762'), C_RIFT_B = new THREE.Color('#3b2d25'), C_TAN = new THREE.Color('#d6b27a'), C_GRAY = new THREE.Color('#b4b4b8'), C_NAVY = new THREE.Color('#1d4d78'), tc = new THREE.Color(), tc2 = new THREE.Color();
  const vTop = new THREE.Vector3();
  const troughXZ = (u, v, out) => { out.x = (1 - v) * (WA.x + (WB.x - WA.x) * u) + v * (EA.x + (EB.x - EA.x) * u); out.z = (1 - v) * (WA.z + (WB.z - WA.z) * u) + v * (EA.z + (EB.z - EA.z) * u); return out; };
  let WA = new THREE.Vector3(), WB = new THREE.Vector3(), EA = new THREE.Vector3(), EB = new THREE.Vector3();
  const aE = arrowMesh(), aW = arrowMesh(); scene.add(aE, aW);
  const mkL = (t, o, w = 4.8, s = 58) => { const l = label(t, Object.assign({ color: '#fff', stroke: '#1d5f8f', w, h: .95, size: s }, o)); scene.add(l); return l; };
  const L1 = mkL('アジア たいりく', { stroke: '#2f6b3a' }); const L2 = mkL('にほんれっとう', { stroke: '#2f6b3a' });
  const L3 = mkL('にほんかい', {}, 4, 60); L3.visible = false; const L4 = mkL('たいへいよう', {}, 4.2, 60); const L5 = mkL('われめ', { color: '#e0452b', stroke: '#fff' }, 3.2, 64); L5.visible = false;
  const PL = ['われめ', 'うみが はいる', 'どしゃが たまる', 'やまに なる', 'フォッサマグナ'].map((t, i) => { const l = label(t, { color: '#fff', stroke: i === 4 ? '#c8281a' : '#1d5f8f', w: 3.2, h: .8, size: 52 }); l.visible = false; scene.add(l); return l; });
  const ML = [['ひだ さんち', .3, .1, '#4b6b3a'], ['えちご さんち', .22, .9, '#4b6b3a'], ['ふじさん', .84, .5, '#c8281a']].map(([t, u, v, s]) => { const l = label(t, { color: '#fff', stroke: s, w: 2.6, h: .7, size: 56 }); l.visible = false; l.scale.multiplyScalar(.55); l.userData = { u, v }; scene.add(l); return l; });
  // 南から来た島（伊豆・丹沢のもと）：フィリピン海プレートにのって北西へ進み、南部フォッサマグナにぶつかる（模式・仮設定）
  const isl = new THREE.Group(); const islMat = new THREE.MeshLambertMaterial({ color: '#5f7a4a', flatShading: true }), islMat2 = new THREE.MeshLambertMaterial({ color: '#8d8a78', flatShading: true });
  [[0, 0, .95, 1.1, 0], [.95, .55, .62, .8, 1], [-.85, .7, .55, .7, 0], [.2, 1.1, .45, .55, 1]].forEach(([x, z, r, h, m]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 9), m ? islMat2 : islMat); c.position.set(x, h / 2 - .05, z); isl.add(c); });
  const islBase = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, .12, 20), new THREE.MeshLambertMaterial({ color: '#6fb0d8', transparent: true, opacity: .55 })); islBase.position.set(.1, -.08, .5); isl.add(islBase);
  isl.visible = false; scene.add(isl);
  const aS = arrowMesh('#f0a020'); aS.visible = false; scene.add(aS);
  const islL1 = label('みなみから しま', { color: '#fff', stroke: '#8a4b12', w: 2.8, h: .7, size: 56 }), islL2 = label('いず・たんざわ', { color: '#fff', stroke: '#8a4b12', w: 2.8, h: .7, size: 56 });
  islL1.visible = islL2.visible = false; islL1.scale.multiplyScalar(.36); islL2.scale.multiplyScalar(.34); scene.add(islL1, islL2);
  const islEnd = new THREE.Vector3(), islStart = new THREE.Vector3();
  const foam = []; const fg = new THREE.SphereGeometry(.12, 6, 5);
  const st = { p: 0, pT: 0, t: 0, dive: -1, cut: 0, sea: 0, seaT: 0, push: 0, pushT: 0, zoom: 0, zoomT: 0, fills: 0, tilt: 0, tiltT: 0 };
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
    setSea(f) { st.seaT = f; },
    setZoom(z) { st.zoomT = z; },
    setPush(f) { st.pushT = f; },
    setTilt(f) { st.tiltT = f; },
    fills() { return st.fills; },
    deposit(tool) { for (let j = 0; j < NU; j++) for (let i = 0; i < NV; i++) { const k = j * NV + i, u = j / (NU - 1), v = i / (NV - 1), x = 2 * v - 1, w = .75 + .25 * (1 - x * x), n = fbm(u * 6, v * 6), amt = 0.1 * w * (0.8 + 0.5 * n);
      if (tool === 'ash') ash[k] += amt * (0.9 + 0.7 * Math.exp(-((u - .3) ** 2 + (v - .25) ** 2) / .08)); else sand[k] += amt * (1 + 0.6 * Math.exp(-((u - .7) ** 2 + (v - .8) ** 2) / .08)); } st.fills++; },
    burstAt(u, v, color, n = 10) { const p = troughXZ(u, v, new THREE.Vector3()); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color, transparent: true })); m.position.set(p.x + (Math.random() - .5) * .5, .3, p.z + (Math.random() - .5) * .5); scene.add(m); foam.push({ m, life: 1, vy: .9 + Math.random() * 1.2 }); } },
    setPhaseLabel(i) { PL.forEach((l, k) => { l.visible = k === i; }); },
    dive(cb, onProg) { st.dive = 0; st.cb = cb; st.onProg = onProg; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.remove(); },
  };
  const ease = (t) => t * t * (3 - 2 * t);
  let raf, last = performance.now();
  const loop = (now) => {
    const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; st.t += dt; const k = 1 - Math.pow(.006, Math.min(.25, raw));
    st.p += (st.pT - st.p) * k;
    const rem = 1 - ease(st.p);
    st.sea += (st.seaT - st.sea) * k * .6; st.push += (st.pushT - st.push) * k * .7; st.zoom += (st.zoomT - st.zoom) * k * .5; st.tilt += (st.tiltT - st.tilt) * k * .35;
    shelf.position.y = 0.03 - 1.2 * sstep(.08, .85, st.p); shelfMat.opacity = 1 - sstep(.45, .95, st.p);
    east.rotation.y = -ALPHA * rem + GAMMA * ease(st.p) - 0.12 * st.push; west.rotation.y = BETA * rem;
    // 割れ目の地面を、いまの2枚の扉のはしに合わせて作りなおす
    WA = pieceWorld(west, CA[0], CA[1], pw); WB = pieceWorld(west, CB[0], CB[1], pw); EA = pieceWorld(east, CA[0], CA[1], pe); EB = pieceWorld(east, CB[0], CB[1], pe);
    const front = st.sea * .8, pf = st.push, pp = new THREE.Vector3();
    for (let j = 0; j < NU; j++) for (let i = 0; i < NV; i++) {
      const kk = j * NV + i, u = j / (NU - 1), v = -0.03 + 1.06 * i / (NV - 1), vv = Math.min(1, Math.max(0, v)), x = 2 * vv - 1, ctr = 1 - x * x;
      troughXZ(u, v, pp);
      const sed = Math.min(1, sand[kk] + ash[kk]), sedH = .36 * sed * (.75 + .25 * ctr);
      // 山脈：西のふち（飛騨・赤石）と東のふち（越後・関東）に尾根、まん中は盆地、南に富士山のような円すい（形はめやす）
      const nz = .6 + .4 * fbm(u * 6, vv * 6), alongW = .55 + .45 * Math.sin(Math.PI * Math.min(1, u * .95 + .03));
      const ridgeW = Math.exp(-(((vv - .16) / .11) ** 2)) * nz * alongW * .34, ridgeE = Math.exp(-(((vv - .84) / .11) ** 2)) * nz * (.5 + .5 * Math.sin(Math.PI * Math.min(1, u * .95 + .03))) * .26;
      const fuji = Math.exp(-((((u - .84) / .075) ** 2) + (((vv - .5) / .2) ** 2))) * .62, yatsu = Math.exp(-((((u - .56) / .06) ** 2) + (((vv - .4) / .16) ** 2))) * .3;
      const pushH = pf * (.05 + ridgeW + ridgeE + fuji + yatsu) * (.35 + .65 * Math.sin(Math.PI * Math.min(1, u * .98 + .01)) ** .35);
      const h = .03 + sedH + pushH, cov = Math.max(1 - sstep(front - .14, front, u), 1 - sstep(front - .14, front, 1 - u)), wet = cov > .05 && h < .12;
      tPos[kk * 3] = pp.x; tPos[kk * 3 + 1] = h; tPos[kk * 3 + 2] = pp.z;
      wPos[kk * 3] = pp.x; wPos[kk * 3 + 1] = -0.6 + (0.12 - -0.6) * cov + Math.sin(u * 30 + st.t * 2 + vv * 6) * .012 * cov; wPos[kk * 3 + 2] = pp.z;
      tc.copy(C_RIFT_A).lerp(C_RIFT_B, Math.pow(ctr, 1.4));
      const tot = sand[kk] + ash[kk], sf = sstep(0, .3, tot);
      if (sf > 0) { tc2.copy(C_TAN).lerp(C_GRAY, ash[kk] / (tot + 1e-6)).multiplyScalar(.86 + .14 * Math.sin(tot * 40 + u * 46 + vv * 5)); tc.lerp(tc2, sf); }
      if (wet) tc.lerp(C_NAVY, .62 * (1 - sf * .55));
      if (pf > 0) { colorAt((h - .3) * 3 + (fbm(u * 9, vv * 9) - .5) * .12, tc2); tc.lerp(tc2, sstep(0, .22, pf)); }
      tCol[kk * 3] = tc.r; tCol[kk * 3 + 1] = tc.g; tCol[kk * 3 + 2] = tc.b;
    }
    tGeo.attributes.position.needsUpdate = true; tGeo.attributes.color.needsUpdate = true; wGeo.attributes.position.needsUpdate = true; tGeo.computeVertexNormals(); wGeo.computeVertexNormals(); tGeo.computeBoundingSphere();
    if (st.seaT > 0 && st.sea > .02 && st.sea < .97 && Math.random() < .5) { api.burstAt(Math.min(1, front), Math.random(), '#ffffff', 1); api.burstAt(Math.max(0, 1 - front), Math.random(), '#ffffff', 1); }
    ML.forEach((l) => { const q = troughXZ(l.userData.u, l.userData.v, vTop); l.position.set(q.x + (l.userData.v < .3 ? -.8 : l.userData.v > .7 ? .8 : 0), 1.1 + (l.userData.u > .8 ? .7 : 0), q.z + (l.userData.v < .3 ? -.3 : .4)); l.visible = st.push > .85; });
    { const pe2 = Math.min(1, st.push * 1.04), ei = ease(pe2); troughXZ(.93, .64, islEnd); islStart.set(islEnd.x + 1.8, 0, islEnd.z + 1.8);
      isl.position.lerpVectors(islStart, islEnd, ei); const hit = sstep(.78, 1, st.push); isl.scale.set(.55 * (1 + .12 * hit), .55 * (1 - .25 * hit), .55 * (1 + .12 * hit)); isl.position.y = -.05 + .12 * hit;
      isl.visible = st.push > .02; aS.visible = st.push > .02 && st.push < .8;
      const dx = islEnd.x - islStart.x, dz = islEnd.z - islStart.z, ang = -Math.atan2(dz, dx); aS.rotation.y = ang; aS.scale.setScalar(.24);
      const bobS = Math.sin(st.t * 4) * .15; aS.position.set(isl.position.x + Math.cos(ang) * (.9 + bobS * .5), .5, isl.position.z - Math.sin(ang) * (.9 + bobS * .5));
      islL1.visible = st.push > .02 && st.push <= .85; islL2.visible = st.push > .85; islL1.position.set(isl.position.x + .1, 1.35, isl.position.z + .5); islL2.position.set(isl.position.x + .1, 1.15, isl.position.z + .5); }
    const mu = troughXZ(.5, .5, vTop); PL.forEach((l) => l.position.set(mu.x, 2.6, mu.z - 1.9));
    const zf = ease(st.zoom); [L1, L2, L3, L4].forEach((l) => { if (zf > .5) l.visible = false; }); L5.visible = L5.visible && zf < .5;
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
    for (let i = foam.length - 1; i >= 0; i--) { const f = foam[i]; f.life -= dt; f.m.position.y += dt * (f.vy || .8); f.m.material.opacity = Math.max(0, f.life); if (f.life <= 0) { scene.remove(f.m); f.m.material.dispose(); foam.splice(i, 1); } }
    // カメラ：ふだんは上空から。さいごは「われめ」へ近づいて、つぎの断面の場面へつなぐ
    const top = new THREE.Vector3(-0.2 + Math.sin(st.t * .3) * .4, 46, 10), topL = new THREE.Vector3(-0.2, 0, -1.0);
    const c0 = w3((CUT_LON0 + CUT_LON1) / 2, CUT_LAT), tgt = new THREE.Vector3(c0.x, 0.3, c0.z), near = new THREE.Vector3(c0.x, 5.2, c0.z + 14.5);
    if (st.dive >= 0) { st.dive = Math.min(1, st.dive + Math.min(.25, raw) / 3.8); const e = ease(st.dive); cam.position.lerpVectors(top, near, e); cam.lookAt(topL.clone().lerp(tgt, e)); if (st.onProg) st.onProg(st.dive); if (st.dive >= 1 && st.cb) { const f = st.cb; st.cb = null; f(); } }
    else { const zc = troughXZ(.5, .5, new THREE.Vector3()), e = ease(st.zoom); const tl = ease(st.tilt); cam.position.set(top.x + (zc.x - top.x) * e, 46 + (10.5 - 6.5 * tl - 46) * e, 10 + (zc.z + 3 + 6 * tl - 10) * e); cam.lookAt(topL.x + (zc.x - topL.x) * e, 0, topL.z + (zc.z - .2 - topL.z) * e); }
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return api;
}
