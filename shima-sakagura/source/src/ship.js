// 島を まわる 木の ほぶね。船首は +x、水面は y=0。
import * as THREE from 'three';

// 断面：[x, 半分の幅, 甲板の高さ, 底の高さ]。後ろ（船尾）は 高く 四角く、前（船首）は とがって そり上がる。
const SEC = [[-.66, .17, .36, .03], [-.54, .23, .30, -.05], [-.32, .27, .19, -.09], [0, .28, .17, -.1], [.28, .25, .19, -.09], [.5, .16, .24, -.05], [.66, .06, .30, .02], [.76, .004, .36, .12]];
const N = 7; // 断面の 点の数（片側）
function surface(rows, colorAt) {
  const pos = [], col = [], idx = [], c = new THREE.Color();
  rows.forEach((r, i) => r.forEach((p, j) => { pos.push(...p); c.set(colorAt(i, j)); col.push(c.r, c.g, c.b); }));
  const w = rows[0].length;
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < w - 1; j++) { const a = i * w + j, b = a + w; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  const flat = g.toNonIndexed(); flat.computeVertexNormals(); return flat;
}
const mat = (o) => new THREE.MeshStandardMaterial({ roughness: .75, metalness: 0, envMapIntensity: .35, side: THREE.DoubleSide, ...o });
const solid = (geo, color) => new THREE.Mesh(geo, mat({ color }));
const rod = (r, a, b, color) => {
  const va = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(va), len = d.length();
  const m = solid(new THREE.CylinderGeometry(r, r, len, 6), color);
  m.position.copy(va).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
};
// 風で ふくらむ 帆。top/bottom は 上下の はば
function sail(h, top, bottom, belly, stripe) {
  const S = 8, rows = [];
  for (let i = 0; i <= S; i++) { const v = i / S, w = bottom + (top - bottom) * v;
    rows.push([...Array(S + 1)].map((_, j) => { const u = j / S - .5; return [belly * Math.cos(u * Math.PI) * Math.sin(v * Math.PI * .85 + .25), v * h, u * w]; })); }
  return new THREE.Mesh(surface(rows, i => (i === 2 || i === 3) && stripe ? stripe : '#fff8e8'), mat({ vertexColors: true, emissive: '#6b6455', emissiveIntensity: .35 }));
}

export function buildShip() {
  const ship = new THREE.Group();
  // 曲面の 船体（下は こい色、上は あかるい板、ふちは 赤）
  const half = ([x, w, top, bot], side) => [...Array(N)].map((_, j) => { const u = j / (N - 1); // 0=ふち 1=竜骨
    return [x, top - (top - bot) * Math.pow(u, 1.25), side * w * Math.cos(u * Math.PI / 2) ** .6]; });
  const rows = SEC.map(s => [...half(s, 1), ...half(s, -1).reverse().slice(1)]);
  const band = j => { const k = Math.min(j, 2 * N - 2 - j); return k === 0 ? '#c4483c' : k === 1 ? '#b5793f' : k === 2 ? '#9a6232' : k === 3 ? '#f1dfb8' : '#5a3620'; };
  ship.add(new THREE.Mesh(surface(rows, (i, j) => band(j)), mat({ vertexColors: true })));
  // 船尾の 板
  const t = rows[0], back = new THREE.BufferGeometry();
  const tri = []; for (let j = 1; j < t.length - 1; j++) tri.push(...t[0], ...t[j], ...t[j + 1]);
  back.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); back.computeVertexNormals(); ship.add(solid(back, '#7d4b28'));
  // 甲板（板の すじ）と ふなべり
  const deck = SEC.map(([x, w, top]) => [-1, -.6, -.2, .2, .6, 1].map(k => [x, top - .035, k * w * .94]));
  ship.add(new THREE.Mesh(surface(deck, (i, j) => j % 2 ? '#d9ad6e' : '#c79556'), mat({ vertexColors: true })));
  [-1, 1].forEach(s => { const curve = new THREE.CatmullRomCurve3(SEC.map(([x, w, top]) => new THREE.Vector3(x, top + .035, s * w)));
    ship.add(solid(new THREE.TubeGeometry(curve, 28, .02, 5), '#5a3620')); });
  // 船尾の 小屋と まど、かじ
  const box = (w, h, d, c, x, y, z) => { const m = solid(new THREE.BoxGeometry(w, h, d), c); m.position.set(x, y, z); ship.add(m); return m; };
  box(.24, .14, .3, '#a8703c', -.5, .35, 0); box(.29, .035, .35, '#c4483c', -.5, .44, 0);
  [-.09, .09].forEach(z => box(.012, .055, .065, '#ffe08a', -.628, .35, z));
  box(.1, .24, .035, '#4a2c18', -.71, .03, 0); ship.add(rod(.014, [-.69, .12, 0], [-.6, .47, 0], '#4a2c18'));
  // 荷物（たる と はこ）
  [[.2, .11], [.26, -.09]].forEach(([x, z]) => { const b = solid(new THREE.CylinderGeometry(.055, .055, .12, 10), '#8a5a2b'); b.position.set(x, .22, z); ship.add(b); });
  box(.12, .09, .12, '#b98a4e', -.18, .2, -.1);
  // 船首の ぼうと 前の 帆
  ship.add(rod(.018, [.66, .31, 0], [1.02, .5, 0], '#5a4030'));
  const jib = new THREE.BufferGeometry(); jib.setAttribute('position', new THREE.Float32BufferAttribute([1, .49, 0, .25, 1.02, 0, .42, .36, .07], 3)); jib.computeVertexNormals();
  ship.add(new THREE.Mesh(jib, mat({ color: '#fff8e8', emissive: '#6b6455', emissiveIntensity: .35 })));
  // 2本の マストと 帆（すこし ななめに して、横からも 見える）
  const mast = (x, height, sh, top, bottom, stripe) => {
    ship.add(rod(.022, [x, .14, 0], [x, height, 0], '#5a4030'));
    const yards = new THREE.Group(); yards.position.set(x, height - sh - .08, 0); yards.rotation.y = .6;
    const s = sail(sh, top, bottom, .16, stripe); s.position.x = .03; yards.add(s, rod(.016, [.03, sh, -top / 2 - .04], [.03, sh, top / 2 + .04], '#5a4030'), rod(.014, [.03, 0, -bottom / 2 - .03], [.03, 0, bottom / 2 + .03], '#5a4030'));
    ship.add(yards); return yards;
  };
  const sails = [mast(.16, 1.22, .72, .5, .66, '#e5604f'), mast(-.3, .98, .46, .34, .46, null)];
  const flag = new THREE.BufferGeometry(); flag.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -.24, -.06, .02, 0, -.13, 0], 3)); flag.computeVertexNormals();
  const pennant = solid(flag, '#2f6fbf'); pennant.position.set(.16, 1.24, 0); ship.add(pennant);
  return { ship, sails, pennant };
}

// 白い 航跡：通ってきた道に あわを ならべる
export function buildWake(count = 14) {
  const geo = new THREE.CircleGeometry(1, 10); geo.rotateX(-Math.PI / 2);
  const foam = [...Array(count * 2)].map((_, i) => { const k = Math.floor(i / 2) / count;
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .85 * (1 - k), depthWrite: false })); m.scale.setScalar(.075 + k * .03); return m; });
  return { foam, place(theta, rx, rz, y, t) {
    foam.forEach((m, i) => { const n = Math.floor(i / 2), side = i % 2 ? 1 : -1, k = n / count;
      const a = theta - (.2 + n * .045), spread = side * (.06 + k * .26) + Math.sin(t * 3 + i) * .012;
      m.position.set(Math.cos(a) * (rx + spread), y, Math.sin(a) * (rz + spread)); });
  } };
}
