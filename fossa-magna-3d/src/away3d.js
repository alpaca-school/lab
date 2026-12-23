import * as THREE from 'three';
import { label } from './world3d.js';
// 地図を上から見た3Dの舞台。実際の海岸線にちかい形（あらい近似）で、
// 大陸の左上から日本列島がはなれ、糸魚川—静岡の線で東と西にパカンと割れる。
const KX = 0.79;                                  // 経度1度ぶんの長さ（緯度1度=1）
const P = (lon, lat) => [(lon - 138) * KX, lat - 37];
const HONSHU = [[130.9,34.0],[131.2,34.4],[131.7,34.7],[132.3,35.3],[133.0,35.55],[133.6,35.55],[134.3,35.6],[135.0,35.7],[135.4,35.65],[135.8,35.55],[136.0,35.9],[136.2,36.2],[136.7,36.6],[136.9,37.1],[137.3,37.5],[137.35,37.25],[137.1,36.85],[137.4,36.75],[137.86,37.05],[138.3,37.4],[138.9,37.9],[139.3,38.2],[139.6,38.7],[139.85,39.2],[140.0,39.7],[139.95,40.1],[140.0,40.45],[140.3,40.75],[140.1,41.1],[140.35,41.25],[140.9,41.2],[140.85,41.4],[141.4,41.45],[141.25,41.1],[141.5,40.6],[141.85,40.0],[141.95,39.4],[141.5,38.9],[141.5,38.3],[141.0,38.15],[140.95,37.6],[141.0,37.0],[140.65,36.6],[140.85,36.2],[140.85,35.75],[140.4,35.3],[139.85,34.9],[139.8,35.2],[140.0,35.45],[139.65,35.3],[139.15,35.2],[139.1,34.95],[138.85,34.6],[138.75,34.95],[138.75,35.1],[138.5,34.95],[137.9,34.65],[137.4,34.65],[136.95,34.6],[136.85,34.3],[136.35,34.2],[136.0,33.7],[135.8,33.45],[135.35,33.8],[135.15,34.3],[135.4,34.6],[135.0,34.65],[134.6,34.75],[134.2,34.65],[133.6,34.45],[133.0,34.35],[132.5,34.2],[132.1,33.95],[131.7,33.95],[131.3,33.95]];
const HOKKAIDO = [[140.1,41.4],[140.1,42.3],[140.4,43.2],[141.4,43.2],[141.7,43.9],[141.65,45.4],[142.3,44.9],[143.4,44.3],[144.4,44.0],[145.3,44.3],[145.5,43.35],[144.4,42.95],[143.4,42.0],[142.5,42.25],[141.8,42.6],[141.0,42.35],[140.7,41.85]];
const KYUSHU = [[130.95,33.95],[131.6,33.7],[131.7,33.3],[131.9,32.8],[131.7,32.0],[131.4,31.4],[131.05,31.2],[130.65,31.0],[130.2,31.3],[130.2,32.0],[130.4,32.6],[130.2,33.1],[129.8,33.2],[129.8,33.55],[130.4,33.65]];
const SHIKOKU = [[132.5,34.0],[133.0,34.1],[133.6,34.3],[134.2,34.25],[134.6,34.2],[134.65,33.8],[134.2,33.3],[133.55,33.5],[133.0,32.73],[132.5,32.95],[132.4,33.4]];
const ASIA = [[140.6,53],[140.5,50],[140.2,48.0],[138.5,46.5],[136.5,44.5],[135.0,43.4],[133.0,42.7],[131.2,42.3],[130.4,42.5],[129.8,41.0],[129.2,40.0],[128.5,38.7],[129.4,37.0],[129.45,35.6],[129.1,35.1],[128.5,34.9],[127.5,34.7],[126.4,34.4],[126.5,35.6],[126.6,36.9],[125.5,37.6],[124.7,38.0],[124.4,39.6],[122.0,40.8],[116,41],[116,53]];
const SAKHALIN = [[142.0,46.0],[142.7,47.0],[143.5,49.0],[143.2,52.0],[142.2,53.0],[141.9,50.0],[142.0,46.0]];
const CUT = [[137.86, 37.04], [138.38, 34.97]];     // 糸魚川—静岡 構造線（あらい線）
const HINGE_LL = [138.4, 34.9];

const side = (p) => { const [a, b] = CUT; return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); }; // <0: 東, >0: 西（あとで確認）
function clip(poly, keepPositive) {
  const out = [], n = poly.length;
  for (let i = 0; i < n; i++) {
    const A = poly[i], B = poly[(i + 1) % n], sa = side(A) * (keepPositive ? 1 : -1), sb = side(B) * (keepPositive ? 1 : -1);
    if (sa >= 0) out.push(A);
    if ((sa >= 0) !== (sb >= 0)) { const t = sa / (sa - sb); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
  }
  return out;
}
const orient = (pts) => { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
function inset(pts, d) {                              // 海岸線をすこし内がわへ（段々の山すそ用）
  const sgn = orient(pts) > 0 ? 1 : -1, n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
    const n1 = [-(b[1] - a[1]), b[0] - a[0]], n2 = [-(c[1] - b[1]), c[0] - b[0]];
    const l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1;
    let nx = n1[0] / l1 + n2[0] / l2, ny = n1[1] / l1 + n2[1] / l2; const l = Math.hypot(nx, ny) || 1;
    out.push([b[0] + sgn * nx / l * d, b[1] + sgn * ny / l * d]);
  }
  return out;
}
const toShape = (pts) => new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
function slab(pts, y0, h, topColor, sideColor = '#8a6a3c') {
  const g = new THREE.ExtrudeGeometry(toShape(pts), { depth: h, bevelEnabled: false });
  const m = new THREE.Mesh(g, [new THREE.MeshLambertMaterial({ color: topColor }), new THREE.MeshLambertMaterial({ color: sideColor })]);
  m.rotation.x = -Math.PI / 2; m.position.y = y0; return m;
}
// 陸地：うき（あさい海）→ 低地 → 台地 → 山 と段々にかさねる
function land(ll, origin, cols) {
  const pts = ll.map(p => { const q = P(p[0], p[1]); return [q[0] - origin[0], q[1] - origin[1]]; });
  const g = new THREE.Group();
  g.add(slab(inset(pts, -0.22), -0.04, 0.05, '#7fd9e6', '#7fd9e6'));
  g.add(slab(pts, 0, 0.5, cols[0]));
  g.add(slab(inset(pts, 0.16), 0.5, 0.18, cols[1]));
  g.add(slab(inset(pts, 0.34), 0.68, 0.18, cols[2]));
  return g;
}
const arrowMesh = (color = '#e0452b') => {
  const s = new THREE.Shape([[0, -.3], [1.4, -.3], [1.4, -.75], [2.4, 0], [1.4, .75], [1.4, .3], [0, .3]].map(p => new THREE.Vector2(p[0], p[1])));
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), new THREE.MeshLambertMaterial({ color }));
  m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); return g;
};

export function createAway(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; container.appendChild(el);
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(38, 9 / 16, 1, 200);
  scene.add(new THREE.AmbientLight('#fff', 0.95)); const dl = new THREE.DirectionalLight('#fff', 1.15); dl.position.set(-8, 16, 10); scene.add(dl);
  const resize = () => { const w = container.clientWidth || 360, h = container.clientHeight || 640; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize(); const ro = new ResizeObserver(resize); ro.observe(container);
  // 海（ゆっくりゆれる）
  const seaG = new THREE.PlaneGeometry(160, 160, 64, 64); seaG.rotateX(-Math.PI / 2);
  const sea = new THREE.Mesh(seaG, new THREE.MeshLambertMaterial({ color: '#2f8fcf' })); sea.position.y = -0.1; scene.add(sea);
  const base = seaG.attributes.position.array.slice();
  const root = new THREE.Group(); root.rotation.y = 0; scene.add(root);     // 日本列島が縦長に見えるよう、地図を少しかたむける
  // 大陸（アジア＋サハリン）
  const cont = new THREE.Group(); root.add(cont);
  cont.add(land(ASIA, [0, 0], ['#79b86a', '#6aa85d', '#5a9a50']));
  cont.add(land(SAKHALIN, [0, 0], ['#79b86a', '#6aa85d', '#5a9a50']));
  // 日本列島：東（東北・関東・北海道）と西（中部の西・近畿・中国・四国・九州）
  const japan = new THREE.Group(); root.add(japan);
  const hg = P(...HINGE_LL);
  const east = new THREE.Group(), west = new THREE.Group();
  [east, west].forEach(g => { g.position.set(hg[0], 0, -hg[1]); japan.add(g); });
  const eastLL = clip(HONSHU, side(HONSHU[0]) < 0 ? true : false); // 後で向きを決めるため仮
  const sA = HONSHU.filter(p => side(p) > 0).length, sB = HONSHU.filter(p => side(p) < 0).length;
  // 中央のさかい線より「東」（経度の大きいほう）を選ぶ
  const pickEast = side([145, 40]) > 0;
  const eastPoly = clip(HONSHU, pickEast), westPoly = clip(HONSHU, !pickEast);
  const toLocal = (ll) => ll;                                           // 経緯度のまま渡して land() 側で原点を引く
  east.add(land(eastPoly, hg, ['#58b268', '#4aa05d', '#3d8e50']));
  east.add(land(HOKKAIDO, hg, ['#58b268', '#4aa05d', '#3d8e50']));
  west.add(land(westPoly, hg, ['#58b268', '#4aa05d', '#3d8e50']));
  west.add(land(KYUSHU, hg, ['#58b268', '#4aa05d', '#3d8e50']));
  west.add(land(SHIKOKU, hg, ['#58b268', '#4aa05d', '#3d8e50']));
  // land() の座標は P() で変換済み＋原点引き。ひとつの箱のなかで整合させる
  const START = [-4.2 * KX, 2.7];                                        // 大陸にぴったりくっついていた位置（北西）
  // 矢印とラベル
  const arrows = new THREE.Group(); scene.add(arrows);
  const aD = arrowMesh(); root.add(aD);
  const aE = arrowMesh(), aW = arrowMesh(); aE.visible = aW.visible = false; root.add(aE, aW);
  const mkL = (t, o, w = 4.8, s = 58) => { const l = label(t, Object.assign({ color: '#fff', stroke: '#1d5f8f', w, h: .95, size: s }, o)); scene.add(l); return l; };
  const L1 = mkL('アジア たいりく', { stroke: '#2f6b3a' }); const L2 = mkL('にほんれっとう', { stroke: '#2f6b3a' });
  const L3 = mkL('にほんかい', {}, 4, 60); L3.visible = false; const L4 = mkL('たいへいよう', {}, 4.2, 60); const L5 = mkL('われめ', { color: '#e0452b', stroke: '#fff' }, 3.2, 64); L5.visible = false;
  const foam = []; const fg = new THREE.SphereGeometry(.12, 6, 5);
  const state = { drift: 0, driftT: 0, open: 0, openT: 0, t: 0 };
  const api = {
    setDrift(f) { state.driftT = f; L3.visible = f > 0.3; },
    setOpen(f) { state.openT = f; if (f > 0) L5.visible = true; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.remove(); },
  };
  const w3 = (lon, lat, y = 0) => { const q = P(lon, lat); const v = new THREE.Vector3(q[0], y, -q[1]); return v; };
  let raf, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; state.t += dt; const k = 1 - Math.pow(.004, dt);
    state.drift += (state.driftT - state.drift) * k; state.open += (state.openT - state.open) * k;
    const rem = 1 - state.drift; japan.position.set(START[0] * rem, 0, -START[1] * rem);
    east.rotation.y = -0.45 * state.open; west.rotation.y = 0.5 * state.open;
    // 海のなみ
    const pa = seaG.attributes.position; for (let i = 0; i < pa.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; pa.array[i * 3 + 1] = Math.sin(x * .5 + state.t * 1.3) * .06 + Math.cos(z * .45 + state.t) * .05; } pa.needsUpdate = true;
    // 矢印（ゆれる）
    const bob = Math.sin(state.t * 4) * .25;
    const jc = w3(139.2, 38.6); aD.position.set(jc.x + japan.position.x + 4.6 + bob, 1.2, jc.z + japan.position.z - 0.2 + bob); aD.rotation.y = -0.785; aD.visible = state.drift < 0.98;
    const he = w3(HINGE_LL[0], HINGE_LL[1]); const ee = w3(141.2, 41.8), ww = w3(131.3, 34.3);
    aE.visible = aW.visible = state.openT > 0 && state.open < 0.97;
    aE.position.set(ee.x + 0.6 + bob, 1.2, ee.z - 0.2); aE.rotation.y = 0.785; aW.position.set(ww.x + 1.4 - bob, 1.2, ww.z + 2.6); aW.rotation.y = -2.58;
    // ラベルは画面（あたらしい向き）に合わせて置く
    const place = (spr, v, dx = 0, dz = 0) => { const p = v.clone(); root.localToWorld(p); spr.position.set(p.x + dx, 1.8, p.z + dz); };
    place(L1, w3(131.5, 47.2)); place(L2, new THREE.Vector3(w3(139.2, 38.2).x + japan.position.x, 0, w3(139.2, 38.2).z + japan.position.z), 1.8, 0);
    place(L3, w3(133.5, 40.0), 0, 0); place(L4, w3(143.8, 34.6), 0, 0);
    const lp = he.clone().add(new THREE.Vector3(japan.position.x - .6, 0, japan.position.z - 4.6)); root.localToWorld(lp); L5.position.set(lp.x, 2, lp.z);
    // あわ（われめの下）
    if (state.open > 0.05 && state.open < 0.97 && Math.random() < .5) { const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true })); const p = he.clone().add(new THREE.Vector3(japan.position.x + (Math.random() - .5) * 1.2, .8, japan.position.z - Math.random() * 4)); root.localToWorld(p); m.position.copy(p); scene.add(m); foam.push({ m, life: 1 }); }
    for (let i = foam.length - 1; i >= 0; i--) { const f = foam[i]; f.life -= dt; f.m.position.y += dt * .8; f.m.material.opacity = Math.max(0, f.life); if (f.life <= 0) { scene.remove(f.m); f.m.material.dispose(); foam.splice(i, 1); } }
    cam.position.set(1.3 + Math.sin(state.t * .3) * .4, 46, 10); cam.lookAt(1.3, 0, -0.2);
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return api;
}
