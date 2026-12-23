import * as THREE from 'three';
import { label } from './world3d.js';
// 地図を上から見た3Dの舞台。大陸（左上）から日本列島が右下へはなれ、まん中がパカンとわれる
const H = 0.55;
const flat = (shape, color, h = H) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
  const m = new THREE.Mesh(g, [new THREE.MeshLambertMaterial({ color }), new THREE.MeshLambertMaterial({ color: '#8a6a3c' })]);
  m.rotation.x = -Math.PI / 2; return m;   // 形(x,y) → 地面(x,-y)、厚みは上へ
};
const arcPts = (z0, z1, w, n = 14) => {
  const top = [], bot = [];
  for (let i = 0; i <= n; i++) { const z = z0 + (z1 - z0) * i / n, x = 0.55 * Math.cos(z / 3.6 * 1.1) - 0.2; top.push([x - w, -z]); bot.push([x + w, -z]); }
  return [...top, ...bot.reverse()];
};
export function createAway(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const el = renderer.domElement; el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'; container.appendChild(el);
  const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(40, 9 / 16, 1, 120);
  scene.add(new THREE.AmbientLight('#fff', 1.0)); const dl = new THREE.DirectionalLight('#fff', 1.1); dl.position.set(-6, 14, 8); scene.add(dl);
  const resize = () => { const w = container.clientWidth || 360, h = container.clientHeight || 640; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  resize(); const ro = new ResizeObserver(resize); ro.observe(container);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshLambertMaterial({ color: '#3b9fd6' })); sea.rotation.x = -Math.PI / 2; sea.position.y = -0.02; scene.add(sea);
  const root = new THREE.Group(); root.rotation.y = -Math.PI / 4; scene.add(root);
  // 大陸（ぎざぎざの海岸）
  const cont = new THREE.Shape(); cont.moveTo(-30, -16); cont.lineTo(-30, 16);
  for (let i = 0; i <= 16; i++) { const y = 16 - i * 2; cont.lineTo(-1.0 - 0.45 * Math.sin(i * 1.7) - 0.25 * Math.cos(i * 3.1), y); }
  cont.lineTo(-30, -16);
  const continent = flat(cont, '#7fc27a'); root.add(continent);
  // 日本列島：北東がわ・南西がわの2枚
  const japan = new THREE.Group(); root.add(japan);
  const mk = (z0, z1, name) => { const pts = arcPts(z0, z1, 1.0); const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); const piece = new THREE.Group(); const m = flat(s, '#4fb36a', H + 0.15); piece.add(m); return piece; };
  const pA = mk(0, 4.4), pB = mk(-4.4, 0);
  // ちょうつがい（中央の太平洋がわ）で開く
  const hinge = (p) => { const g = new THREE.Group(); g.position.set(0.55, 0, 0); p.position.set(-0.55, 0, 0); g.add(p); japan.add(g); return g; };
  const hA = hinge(pA), hB = hinge(pB);
  japan.position.x = 0.35;
  const labs = new THREE.Group(); scene.add(labs);
  const L1 = label('アジア たいりく', { color: '#fff', stroke: '#2f6b3a', w: 5, h: 1, size: 60 }); L1.position.set(-3.2, 1.2, -4.2); scene.add(L1);
  const L2 = label('にほんれっとう', { color: '#fff', stroke: '#2f6b3a', w: 5, h: 1, size: 60 }); scene.add(L2);
  const L3 = label('にほんかい', { color: '#fff', stroke: '#1d5f8f', w: 3.4, h: .8, size: 60 }); L3.visible = false; scene.add(L3);
  const L4 = label('たいへいよう', { color: '#fff', stroke: '#1d5f8f', w: 3.6, h: .8, size: 60 }); L4.position.set(2.4, 1, 6.2); scene.add(L4);
  const state = { drift: 0, driftT: 0, open: 0, openT: 0, t: 0 };
  const api = {
    setDrift(f) { state.driftT = 4.2 * f; L3.visible = f > 0.3; },
    setOpen(f) { state.openT = 0.72 * f; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); el.remove(); },
  };
  let raf, last = performance.now();
  const loop = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; state.t += dt; const k = 1 - Math.pow(.003, dt);
    state.drift += (state.driftT - state.drift) * k; state.open += (state.openT - state.open) * k;
    japan.position.x = 0.35 + state.drift; hA.rotation.y = -state.open; hB.rotation.y = state.open;
    const jp = new THREE.Vector3(japan.position.x - 0.2, 1.0, 0); root.localToWorld(jp); L2.position.set(jp.x + 0.2, 1.4, jp.z - 2.8);
    const gp = new THREE.Vector3(-0.2 + state.drift / 2, 0.7, 0); root.localToWorld(gp); L3.position.set(gp.x - .6, 1.2, gp.z + .6);
    sea.position.y = -0.02 + Math.sin(state.t * 1.5) * .02;
    cam.position.set(1.2 + Math.sin(state.t * .3) * .5, 31, 9); cam.lookAt(1.2, 0, 1.3);
    renderer.render(scene, cam); raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return api;
}
