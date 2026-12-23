import * as THREE from 'three';
// 断面図を立体で見せる（東西方向の断面を、奥ゆき方向にのばした模型）
export const D = 4.8, T = 0.6, B0 = 0, DEPTH = 3, OXMAX = 2.0, NC = 6, U = 0.36, TARGET = 11, SEAY = -0.83, HW = 2.0;
const wallX = (y, ox = OXMAX) => ox + B0 + (y + D) / D * (T - B0);
const SAND = '#c9a46a', ASH = '#a8a8a8';

function strataTex() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 128; const g = c.getContext('2d');
  ['#a98a5a', '#b8975f', '#9a7c4e', '#b08f58', '#a58654', '#9a7c4e', '#b8975f', '#a98a5a'].forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * 16, 8, 16); });
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.1, 0.125); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function extrude(pts, depth = DEPTH) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g;
}
export function label(text, { color = '#ffffff', stroke = '#3a5a7a', w = 4.2, h = 0.9, size = 64 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d');
  g.font = `900 ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = stroke; g.fillStyle = color;
  g.strokeText(text, 256, c.height / 2); g.fillText(text, 256, c.height / 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.scale.set(w, h, 1); sp.renderOrder = 10; return sp;
}
function arrow(dir) {
  const s = new THREE.Shape([[0, -.28], [1.2, -.28], [1.2, -.7], [2.1, 0], [1.2, .7], [1.2, .28], [0, .28]].map(p => new THREE.Vector2(p[0] * dir, p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }); g.translate(0, 0, -.17);
  return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#e0452b' }));
}
function tree(x, y, z, sc = 1) {
  const g = new THREE.Group();
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.07, .09, .5, 6), new THREE.MeshLambertMaterial({ color: '#6b4a2a' })); tr.position.y = .25; g.add(tr);
  [[.55, .5, '#2f8f55', .9], [.42, .45, '#43b06a', 1.3]].forEach(([r, h, c, y2]) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h * 1.4, 7), new THREE.MeshLambertMaterial({ color: c })); m.position.y = y2 - .2; g.add(m); });
  g.position.set(x, y, z); g.scale.setScalar(sc); return g;
}

export function createWorld(container, stage, handlers = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;touch-action:manipulation;display:block'; container.appendChild(el);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(38, 9 / 16, 1, 100);
  scene.add(new THREE.AmbientLight('#ffffff', 1.05)); const dl = new THREE.DirectionalLight('#ffffff', 1.1); dl.position.set(5, 9, 10); scene.add(dl);
  const resize = () => { const w = container.clientWidth || 360, h = container.clientHeight || 640; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize(); const ro = new ResizeObserver(resize); ro.observe(container);

  const rockMat = new THREE.MeshLambertMaterial({ map: strataTex() });
  const grassMat = new THREE.MeshLambertMaterial({ color: '#5cb86a' });
  // 空：太陽と雲
  const sun = new THREE.Mesh(new THREE.SphereGeometry(.9, 20, 16), new THREE.MeshBasicMaterial({ color: '#ffe066' })); sun.position.set(3.2, 6.2, -6); scene.add(sun);
  const clouds = new THREE.Group(); [[-3, 4.4, -5], [2.2, 3.4, -4]].forEach(([x, y, z]) => { [[0, 0, 1], [.8, .2, .8], [-.8, .1, .7]].forEach(([dx, dy, s]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.7 * s, 12, 10), new THREE.MeshLambertMaterial({ color: '#ffffff' })); m.position.set(x + dx, y + dy, z); clouds.add(m); }); }); scene.add(clouds);

  // 地面（左右のブロック）と谷の底
  const mkBlock = (sign) => {
    const g = new THREE.Group();
    const pts = sign < 0 ? [[-14, -9], [-14, 0], [-T, 0], [-B0, -D], [-B0, -9]] : [[14, -9], [B0 + 0, -9], [B0, -D], [T, 0], [14, 0]];
    g.add(new THREE.Mesh(extrude(pts), rockMat));
    const gr = new THREE.Mesh(new THREE.BoxGeometry(14 - T, .16, DEPTH), grassMat); gr.position.set(sign * (14 + T) / 2, .06, 0); g.add(gr);
    g.add(tree(sign * (T + .5), .1, .5, .9)); g.add(tree(sign * (T + 1.7), .1, -.5, .75));
    return g;
  };
  const blocks = new THREE.Group(); const bl = mkBlock(-1), br = mkBlock(1); blocks.add(bl, br); scene.add(blocks);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(30, 4.4, DEPTH), rockMat); slab.position.set(0, -D - 2.2, 0); scene.add(slab);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ color: '#d9f0fa' })); back.position.set(0, 0, -DEPTH / 2 - .02); scene.add(back); back.visible = false;

  const state = { ox: 0, oxT: 0, lvl: -D, lvlT: -D, push: 0, pushT: 0, waterOp: 1, waterOpT: 1, t: 0 };
  // 水
  const water = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ color: '#2b8fc8', transparent: true, opacity: .72 })); scene.add(water); water.visible = false;
  let lastLvl = null;
  const rebuildWater = (lvl) => {
    if (lvl <= -D + .02) { water.visible = false; return; }
    water.visible = state.waterOp > .02; lastLvl = lvl;
    const w0 = wallX(-D, state.ox) - .03, w1 = wallX(lvl, state.ox) - .03;
    water.geometry.dispose(); water.geometry = extrude([[-w0, -D], [w0, -D], [w1, lvl], [-w1, lvl]], DEPTH - .1);
  };
  // 矢印とラベル
  const arrows = new THREE.Group(); const aL = arrow(-1), aR = arrow(1); aL.position.set(-1.1, 1.8, 1.6); aR.position.set(1.1, 1.8, 1.6); arrows.add(aL, aR); arrows.visible = false; scene.add(arrows);
  const labels = new THREE.Group(); scene.add(labels);
  const addLabel = (text, x, y, z = 1.8, opt) => { const s = label(text, opt); s.position.set(x, y, z); labels.add(s); return s; };

  // ふんか・土しゃのつぶ
  const bursts = [], grains = [];
  const pg = new THREE.SphereGeometry(.09, 6, 5);
  const burst = (x, y, z, color, n = 10) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color, transparent: true })); m.position.set(x, y, z); scene.add(m); bursts.push({ m, v: new THREE.Vector3((Math.random() - .5) * 3, 1.5 + Math.random() * 3, (Math.random() - .3) * 2), life: .9 }); } };

  // 土しゃ・火山灰の列
  const unitMeshes = Array.from({ length: NC }, () => []);
  const CWd = 2 * HW / NC;
  const unitMesh = (i, k, color) => {
    const y0 = -D + k * U, y1 = y0 + U; let geo;
    if (i === 0) geo = extrude([[-wallX(y0), y0], [-HW + CWd - .01, y0], [-HW + CWd - .01, y1], [-wallX(y1), y1]]);
    else if (i === NC - 1) geo = extrude([[HW - CWd + .01, y0], [wallX(y0), y0], [wallX(y1), y1], [HW - CWd + .01, y1]]);
    else { geo = new THREE.BoxGeometry(CWd - .02, U - .015, DEPTH - .02); geo.translate(-HW + (i + .5) * CWd, y0 + U / 2, 0); }
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color })); scene.add(m); return m;
  };
  const colTopY = (c) => -D + c * U;
  const colX = (i) => -HW + (i + .5) * CWd;
  const cover = new THREE.Group(); scene.add(cover);

  // おしあげ
  const stack = new THREE.Group(); stack.visible = false; scene.add(stack);
  const massL = new THREE.Mesh(new THREE.BufferGeometry(), rockMat), massR = new THREE.Mesh(new THREE.BufferGeometry(), rockMat); massL.visible = massR.visible = false; scene.add(massL, massR);
  const buildStack = () => {
    for (let k = 0; k < TARGET; k++) { const y0 = -D + k * U, y1 = y0 + U; const m = new THREE.Mesh(extrude([[-wallX(y0), y0], [wallX(y0), y0], [wallX(y1), y1], [-wallX(y1), y1]]), new THREE.MeshLambertMaterial({ color: k % 3 === 1 ? ASH : ['#c9a46a', '#b8905a', '#d6b27a', '#a98250'][k % 4] })); stack.add(m); }
    const gs = new THREE.Mesh(new THREE.BoxGeometry(2 * wallX(-D + TARGET * U) - .02, .12, DEPTH - .02), grassMat); gs.position.y = -D + TARGET * U + .06; stack.add(gs);
    stack.add(tree(-.9, -D + TARGET * U + .1, .4, .8)); stack.add(tree(.9, -D + TARGET * U + .1, -.4, .8));
  };
  const setPush = (f) => {
    const sx = 1 - .12 * f, sy = 1 + .9 * f / D;
    stack.scale.set(sx, sy, 1); stack.position.y = -D * (1 - sy);
    const mp = (x, y) => [x * sx, -D + (y + D) * sy];
    const wt = mp(wallX(0), 0), wb = mp(wallX(-D), -D);
    const px = 3.5, py = 2.8 * f + .02;
    const L = [[-14, -9], [-14, 0], [-8.6, 0], [-px, py], [-wt[0], wt[1]], [-wb[0], wb[1]], [-wb[0], -9]];
    const R = [[14, -9], [wb[0], -9], [wb[0], wb[1]], [wt[0], wt[1]], [px, py], [8.6, 0], [14, 0]];
    massL.geometry.dispose(); massR.geometry.dispose(); massL.geometry = extrude(L); massR.geometry = extrude(R);
    return { px, py };
  };

  // ステージごとの初期化
  let pushLabels = null;
  const api = {
    cam, scene, burst, state,
    setPull(t) { state.oxT = OXMAX * t; },
    setSea(frac) { state.lvlT = -D + (SEAY + D) * frac; },
    setPush(f) { state.pushT = f; },
    showPushLabels() {
      if (pushLabels) return; pushLabels = new THREE.Group(); scene.add(pushLabels);
      const a = label('ひださんち', { color: '#fff', stroke: '#7a3b2a', w: 3, h: .8 }); a.position.set(-3.0, 3.9, 1.8); const b = label('えちごさんち', { color: '#fff', stroke: '#7a3b2a', w: 3.4, h: .8 }); b.position.set(3.0, 3.9, 1.8); pushLabels.add(a, b);
    },
    showFossa() { const s = label('フォッサマグナ', { color: '#e0452b', stroke: '#fff', w: 4.4, h: 1, size: 72 }); s.position.set(0, 2.2, 1.8); scene.add(s); api._fossa = s; },
    setCols(cols, colors) {
      cols.forEach((c, i) => { while (unitMeshes[i].length < c.length) { const k = unitMeshes[i].length; unitMeshes[i].push(unitMesh(i, k, c[k].c)); } });
    },
    drop(i, tool, onLand, topCount) {
      const gm = new THREE.Mesh(new THREE.SphereGeometry(tool === 'ash' ? .24 : .17, 12, 10), new THREE.MeshLambertMaterial({ color: tool === 'ash' ? '#9a9a9a' : '#e6c98f' }));
      gm.position.set(colX(i), 3.4, 0); scene.add(gm); grains.push({ m: gm, y: colTopY(topCount) + .15, i, tool, onLand });
    },
    finishFill() { state.waterOpT = 0; const gs = new THREE.Mesh(new THREE.BoxGeometry(2 * wallX(-D + TARGET * U) - .02, .12, DEPTH - .02), grassMat); gs.position.y = -D + TARGET * U + .06; cover.add(gs); cover.add(tree(-1.1, -D + TARGET * U + .1, .4, .85)); cover.add(tree(.3, -D + TARGET * U + .1, -.5, .75)); cover.add(tree(1.4, -D + TARGET * U + .1, .3, .85)); },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.remove(); },
  };

  // 初期状態
  if (stage === 'pull') { arrows.visible = true; state.ox = 0; addLabel('にし にほんがわ', -2.7, 1.0, 1.8, { w: 3.0, h: .7, size: 52 }); addLabel('ひがし にほんがわ', 2.7, 1.0, 1.8, { w: 3.3, h: .7, size: 52 }); addLabel('やく 2000まんねんまえ', 0, 4.4, 1.8, { color: '#8a4b12', stroke: '#fff', w: 5, h: 1, size: 44 }); }
  if (stage === 'sea') { state.ox = state.oxT = OXMAX; addLabel('にし にほんがわ', -2.7, 1.0, 1.8, { w: 3.0, h: .7, size: 52 }); addLabel('ひがし にほんがわ', 2.7, 1.0, 1.8, { w: 3.3, h: .7, size: 52 }); }
  if (stage === 'fill') { state.ox = state.oxT = OXMAX; state.lvl = state.lvlT = SEAY; addLabel('にし にほんがわ', -2.7, 1.0, 1.8, { w: 3.0, h: .7, size: 52 }); addLabel('ひがし にほんがわ', 2.7, 1.0, 1.8, { w: 3.3, h: .7, size: 52 }); }
  if (stage === 'push') { state.ox = OXMAX; blocks.visible = false; stack.visible = true; massL.visible = massR.visible = true; buildStack(); setPush(0); arrows.visible = true; aL.position.set(-3.6, -1.6, 1.8); aR.position.set(3.6, -1.6, 1.8); aL.rotation.y = Math.PI; aR.rotation.y = Math.PI; }
  bl.position.x = -state.ox; br.position.x = state.ox;

  // 入力
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), v2 = new THREE.Vector2(), hit = new THREE.Vector3();
  el.addEventListener('pointerdown', (e) => {
    if (!handlers.onTap) return; const r = el.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v2, cam); ray.ray.intersectPlane(plane, hit); handlers.onTap(hit.x, hit.y);
  });

  // ループ
  let raf, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; state.t += dt;
    const k = 1 - Math.pow(.0015, dt);
    if (Math.abs(state.ox - state.oxT) > .001) { state.ox += (state.oxT - state.ox) * k; bl.position.x = -state.ox; br.position.x = state.ox; }
    if (Math.abs(state.lvl - state.lvlT) > .001 || state.waterOp !== state.waterOpT) {
      state.lvl += (state.lvlT - state.lvl) * k; state.waterOp += (state.waterOpT - state.waterOp) * k * .6; if (Math.abs(state.waterOp - state.waterOpT) < .01) state.waterOp = state.waterOpT;
      water.material.opacity = .72 * state.waterOp; rebuildWater(state.lvl);
    } else if (stage !== 'pull' && stage !== 'push' && lastLvl === null) rebuildWater(state.lvl);
    if (stage === 'push' && Math.abs(state.push - state.pushT) > .001) { state.push += (state.pushT - state.push) * k; setPush(state.push); }
    for (let i = grains.length - 1; i >= 0; i--) { const g = grains[i]; g.m.position.y -= 9 * dt; if (g.m.position.y <= g.y) { scene.remove(g.m); grains.splice(i, 1); g.onLand && g.onLand(); } }
    for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i]; b.life -= dt; b.v.y -= 6 * dt; b.m.position.addScaledVector(b.v, dt); b.m.material.opacity = Math.max(0, b.life / .9); if (b.life <= 0) { scene.remove(b.m); b.m.material.dispose(); bursts.splice(i, 1); } }
    const bob = Math.sin(state.t * 4) * .15; if (arrows.visible) { if (stage === 'pull') { aL.position.x = -1.1 - 1.0 + bob; aR.position.x = 1.1 + 1.0 - bob; aL.position.x = -1.1 - bob; aR.position.x = 1.1 + bob; } else { aL.position.x = -3.6 + bob; aR.position.x = 3.6 - bob; } }
    clouds.position.x = Math.sin(state.t * .15) * 1.2;
    const az = .22 * Math.sin(state.t * .5), R = 31;
    cam.position.set(Math.sin(az) * R, 1.2 + .5 * Math.sin(state.t * .37), Math.cos(az) * R); cam.lookAt(0, -2.6, 0);
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return api;
}
