// しょうぶの力の 3Dステージ。画面全体の うしろに 1枚だけ 置き、
// いまの画面の「舞台のわく」の中に 場面が おさまるように カメラを 合わせる。
// キャラは ラボの部品集（shared/characters）を 形と色を 変えずに 使う。
import * as THREE from 'three';
import { makeCharacter, animateRig } from '../shared/characters/3d/chars3d.js';
import { poseChinen } from '../shared/characters/3d/chinen3d.js';

const app = document.getElementById('app');
const canvas = document.createElement('canvas');
canvas.id = 'world';
canvas.setAttribute('aria-hidden', 'true');
app.prepend(canvas);

function create() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x9bc28a, 2.1);
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(4, 8, 5);
  scene.add(hemi, sun);

  const mats = new Map();
  const M = (c) => mats.get(c) || mats.set(c, new THREE.MeshLambertMaterial({ color: c })).get(c);
  const mesh = (geo, color, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new THREE.Mesh(geo, M(color));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const ball = (r, c, x, y, z, p, sx = 1, sy = 1, sz = 1) => {
    const m = mesh(new THREE.SphereGeometry(r, 18, 14), c, x, y, z, p);
    m.scale.set(sx, sy, sz);
    return m;
  };

  // 庭・赤瓦の家・石がき
  mesh(new THREE.CircleGeometry(30, 48), 0xbfe3a6).rotation.x = -Math.PI / 2;
  const yard = mesh(new THREE.CircleGeometry(4.6, 48), 0xe9d6b0, 0, .01, 0);
  yard.rotation.x = -Math.PI / 2;
  const house = new THREE.Group();
  house.position.set(0, 0, -8);
  scene.add(house);
  mesh(new THREE.BoxGeometry(6, 2.2, 2), 0xf4e3c3, 0, 1.1, 0, house);
  mesh(new THREE.ConeGeometry(4.6, 1.7, 4), 0xc4552f, 0, 3, 0, house).rotation.y = Math.PI / 4;
  [-1.8, 0, 1.8].forEach((x) => mesh(new THREE.BoxGeometry(1.1, 1.4, .1), 0x8a5a35, x, .75, 1.02, house));
  for (let i = -9; i <= 9; i += 1) ball(.55, i % 2 ? 0xc9c4b4 : 0xb9b3a2, i * .85, .25, -6.2, scene, 1, .75, .8);
  [[-5.5, -5], [5.6, -4.6]].forEach(([x, z]) => {
    mesh(new THREE.CylinderGeometry(.16, .24, 2, 8), 0x8a5a35, x, 1, z);
    ball(1.1, 0x3f8a45, x, 2.4, z, scene, 1.2, .9, 1);
    ball(.12, 0xff7a6b, x - .5, 2.6, z + .9, scene);
    ball(.12, 0xff7a6b, x + .4, 2.2, z + 1, scene);
  });

  // おふろ（たらい）と しょうぶの葉
  const tub = new THREE.Group();
  scene.add(tub);
  mesh(new THREE.CylinderGeometry(1, .82, .62, 28, 1, true), 0xc98f5a, 0, .31, 0, tub).material.side = THREE.DoubleSide;
  mesh(new THREE.TorusGeometry(1, .07, 10, 36), 0xa46d3f, 0, .62, 0, tub).rotation.x = Math.PI / 2;
  mesh(new THREE.CircleGeometry(.96, 28), 0x8fd3ea, 0, .52, 0, tub).rotation.x = -Math.PI / 2;
  const leaves = new THREE.Group();
  leaves.position.y = .5;
  tub.add(leaves);
  [[-.45, 1.15, .22], [-.15, 1.55, .06], [.18, 1.35, -.1], [.48, 1, -.26]].forEach(([x, h, tilt], i) => {
    const holder = new THREE.Group();
    holder.position.set(x, 0, (i % 2) * .22 - .1);
    holder.rotation.z = tilt;
    holder.userData.home = holder.position.clone();
    leaves.add(holder);
    ball(.5, 0x2f8f57, 0, h / 2, 0, holder, .17, h, .07);
  });

  // 香りの輪
  const wave = mesh(new THREE.RingGeometry(.9, 1, 64), 0x54b37f, 0, .08, 0);
  wave.material = new THREE.MeshBasicMaterial({ color: 0x2bb3a3, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  wave.rotation.x = -Math.PI / 2;

  // もやもや（作り話の いたずら者。こわくしない）
  const moyas = new Map();
  function makeMoya() {
    const g = new THREE.Group();
    const c = 0x9d93b8;
    ball(.34, c, 0, 0, 0, g);
    ball(.24, c, -.3, -.07, 0, g);
    ball(.24, c, .3, -.07, 0, g);
    ball(.2, c, 0, .24, 0, g);
    [-.12, .12].forEach((x) => ball(.045, 0x2b2440, x, .04, .33, g));
    ball(.06, 0x2b2440, 0, -.11, .33, g, 1.4, .5, .5);
    scene.add(g);
    return g;
  }

  // ハーリーと 長嶺おじぃさん
  const harly = makeCharacter('harly');
  const oji = makeCharacter('chinen');
  [harly, oji].forEach((c) => { const holder = new THREE.Group(); holder.add(c.g); scene.add(holder); c.holder = holder; });

  // ちまきの 台
  const table = new THREE.Group();
  scene.add(table);
  mesh(new THREE.CylinderGeometry(1.5, 1.5, .16, 32), 0xb77b48, 0, .62, 0, table);
  mesh(new THREE.CylinderGeometry(.18, .3, .6, 12), 0x8a5a35, 0, .3, 0, table);
  const food = new THREE.Group();
  food.position.y = .7;
  table.add(food);
  const cone = (x, z, k) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(k);
    mesh(new THREE.ConeGeometry(.42, 1.15, 16), 0x4e9a51, 0, .58, 0, g);
    [[.22, .36], [.5, .25]].forEach(([y, r]) => { mesh(new THREE.TorusGeometry(r, .03, 8, 24), 0xe0a100, 0, y, 0, g).rotation.x = Math.PI / 2; });
    food.add(g);
  };
  function chimaki(made, step, wraps, goal) {
    food.clear();
    if (made >= goal) { cone(-.55, 0, 1); cone(.55, 0, 1); return; }
    if (step < 2) ball(1, 0x4e9a51, 0, .03, 0, food, 1.2, .05, .55);
    if (step === 1) {
      ball(.42, 0xfffaf0, 0, .16, 0, food, 1.2, .55, .8);
      for (let i = 0; i < wraps; i += 1) ball(.3, 0x3f8a45, -.4 + i * .4, .22, 0, food, .6, .75, 1.6);
    }
    if (step === 2) cone(0, 0, 1.15);
    for (let i = 0; i < made; i += 1) cone(-1 + i * .4, -.5, .55);
  }

  // むし器（なべ＋せいろ）。火の 強さで 炎と 湯気が かわる
  const steamer = new THREE.Group();
  scene.add(steamer);
  [-.5, .5].forEach((x) => mesh(new THREE.BoxGeometry(.3, .4, 1.5), 0x9a9488, x * 1.9, .2, 0, steamer));
  mesh(new THREE.CylinderGeometry(1.02, .8, .6, 28), 0x4a4e57, 0, .7, 0, steamer);
  const ring = (y, r, c) => { mesh(new THREE.TorusGeometry(r, .06, 10, 36), c, 0, y, 0, steamer).rotation.x = Math.PI / 2; };
  mesh(new THREE.CylinderGeometry(1, 1, .42, 28, 1, true), 0xd9ae6b, 0, 1.22, 0, steamer).material.side = THREE.DoubleSide;
  mesh(new THREE.CircleGeometry(.98, 28), 0xb98a4c, 0, 1.06, 0, steamer).rotation.x = -Math.PI / 2;
  ring(1.02, 1.02, 0x8a5a35);
  ring(1.43, 1.02, 0x8a5a35);
  const inside = new THREE.Group();
  inside.position.y = 1.08;
  steamer.add(inside);
  [-.4, .4].forEach((x) => {
    mesh(new THREE.ConeGeometry(.3, .8, 16), 0x4e9a51, x, .4, 0, inside);
    mesh(new THREE.TorusGeometry(.2, .025, 8, 24), 0xe0a100, x, .28, 0, inside).rotation.x = Math.PI / 2;
  });
  const lid = new THREE.Group();
  steamer.add(lid);
  mesh(new THREE.CylinderGeometry(1.04, 1.04, .14, 28), 0xd9ae6b, 0, 0, 0, lid);
  mesh(new THREE.ConeGeometry(1, .34, 28), 0xc99a58, 0, .24, 0, lid);
  ball(.12, 0x8a5a35, 0, .45, 0, lid);
  const flames = [-.45, 0, .45].map((x, i) => {
    const m = mesh(new THREE.ConeGeometry(.17, .6, 12), i === 1 ? 0xffd84a : 0xff7a3b, x, .2, .72, steamer);
    m.material = new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffd84a : 0xff7a3b });
    return m;
  });
  const puffMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .75, depthWrite: false });
  const puffs = Array.from({ length: 18 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), puffMat);
    m.userData.p = i / 18;
    steamer.add(m);
    return m;
  });
  let heat = 0, open = false;
  function animateSteamer(dt) {
    if (!steamer.visible) return;
    const power = open ? 1 : heat;
    flames.forEach((m, i) => {
      const k = .25 + heat * 1.1 + Math.sin(time * 14 + i * 2) * .08;
      m.scale.set(1, k, 1);
      m.position.y = .03 + .3 * k;
    });
    puffs.forEach((m, i) => {
      m.userData.p = (m.userData.p + dt * (.25 + power * .9)) % 1;
      const p = m.userData.p;
      const a = i * 2.4;
      m.position.set(Math.cos(a) * (.5 + p * .8), 1.5 + p * 1.6, Math.sin(a) * .6);
      m.scale.setScalar(power < .2 ? .01 : (.4 + p) * Math.min(1, power + .2) * (1 - p * .5));
    });
    // ふたは 強すぎると かたかた、できたら 上へ
    const goal = open ? 2.75 : 1.53;
    lid.position.y += (goal - lid.position.y) * Math.min(1, dt * 6);
    lid.rotation.z = !open && heat > .75 ? Math.sin(time * 38) * .06 : open ? .35 : 0;
    lid.position.x = open ? -.5 : 0;
    inside.visible = open;
  }

  /* ---------- 場面 ---------- */
  // look: 見る点 / w,h: おさめたい 半分の はば・高さ / el: 見下ろす角度
  const SHOTS = {
    title: { look: [0, 1, .2], w: 2.35, h: 1.45, el: .22, h1: [-1.6, .5, .45], o1: [1.6, .5, -.45], tub: true },
    intro: { look: [0, 1, .2], w: 2.35, h: 1.45, el: .24, h1: [-1.6, .5, .45], o1: [1.6, .5, -.45], tub: true },
    scent: { look: [0, .3, -.5], w: 3.1, h: 3, el: .82, h1: [-1.9, -3.7, .35], o1: [1.9, -3.7, -.35], tub: true },
    steam: { look: [0, 1.45, 0], w: 2.4, h: 1.75, el: .3, h1: [-1.85, -.5, .5], o1: [1.85, -.5, -.5], steamer: true },
    chimaki: { look: [0, 1.1, 0], w: 2.4, h: 1.45, el: .42, h1: [-1.75, -.7, .45], o1: [1.75, -.7, -.45], table: true },
    back: { look: [0, 1.4, -4], w: 4, h: 5, el: .3 }
  };
  let shot = 'title', stageEl = null, people = true, fallUntil = 0, jumpUntil = 0, talker = '', thrown = 0, time = 0, last = 0;
  const camPos = new THREE.Vector3(0, 3, 12), camLook = new THREE.Vector3(0, 1, 0), view = { x: 0, y: 0, d: 12 };
  let first = true;

  function set(name, el, opts = {}) {
    shot = name;
    stageEl = el || null;
    people = name !== 'back';
    const s = SHOTS[name];
    tub.visible = Boolean(s.tub);
    table.visible = Boolean(s.table);
    steamer.visible = Boolean(s.steamer);
    heat = 0;
    open = false;
    harly.holder.visible = oji.holder.visible = people;
    if (people) {
      harly.holder.position.set(s.h1[0], 0, s.h1[1]);
      harly.holder.rotation.y = s.h1[2];
      oji.holder.position.set(s.o1[0], 0, s.o1[1]);
      oji.holder.rotation.y = s.o1[2];
      oji.holder.visible = !opts.noOji;
    }
    if (name !== 'scent') { moyas.forEach((g) => scene.remove(g)); moyas.clear(); wave.material.opacity = 0; }
    const sunset = Boolean(opts.sunset);
    scene.background = new THREE.Color(sunset ? 0xffd9a8 : 0xcdeefa);
    sun.color.set(sunset ? 0xffc07a : 0xffffff);
    fallUntil = jumpUntil = 0;
    first = true;
  }

  function frame() {
    const W = app.clientWidth, H = app.clientHeight;
    const s = SHOTS[shot];
    const base = app.getBoundingClientRect();
    let r = stageEl && stageEl.getBoundingClientRect();
    if (!r || r.height < 40) r = { left: base.left, top: base.top + 50, width: W, height: H * .34 };
    const cx = r.left - base.left + r.width / 2, cy = r.top - base.top + r.height / 2;
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const d = Math.max((s.w * H) / (r.width * t), (s.h * H) / (r.height * t));
    const k = first ? 1 : .12;
    view.x += (W / 2 - cx - view.x) * k;
    view.y += (H / 2 - cy - view.y) * k;
    view.d += (d - view.d) * k;
    camLook.lerp(new THREE.Vector3(...s.look), k);
    camPos.set(camLook.x, camLook.y + Math.sin(s.el) * view.d, camLook.z + Math.cos(s.el) * view.d);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    camera.aspect = W / H;
    camera.setViewOffset(W, H, view.x, view.y, W, H);
    first = false;
    const size = renderer.getSize(new THREE.Vector2());
    if (size.x !== W || size.y !== H) renderer.setSize(W, H, false);
  }

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(now) {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    const dt = last ? Math.min((now - last) / 1000, .1) : 0;
    last = now;
    time += dt;
    animateRig(harly, calm ? 0 : time, false);
    animateRig(oji, calm ? 0 : time + 1.7, false);
    poseChinen(oji, talker === 'oji' ? 'talk' : 'idle', calm ? 0 : time);
    // ハーリーの ズコーッ（すっ転ぶ）と 大よろこび
    const falling = now < fallUntil;
    harly.g.rotation.z += ((falling ? 1.45 : 0) - harly.g.rotation.z) * Math.min(1, dt * 12);
    harly.holder.position.y = now < jumpUntil ? Math.abs(Math.sin(time * 9)) * .45 : talker === 'harly' && !calm ? Math.abs(Math.sin(time * 6)) * .06 : 0;
    // 投げすてた葉
    leaves.children.forEach((leaf, i) => {
      const home = leaf.userData.home;
      const out = new THREE.Vector3(-1.5 - i * .35, -.4, 1 + (i % 2) * .5);
      leaf.position.lerp(thrown ? out : home, Math.min(1, dt * 5));
      leaf.rotation.x += ((thrown ? 1.5 : 0) - leaf.rotation.x) * Math.min(1, dt * 5);
    });
    leaves.rotation.z = Math.sin(time * 40) * (now < shakeUntil ? .08 : 0);
    moyas.forEach((g, id) => {
      g.position.y = .55 + Math.sin(time * 3 + id) * .09;
      if (g.userData.gone) {
        g.userData.gone += dt;
        g.position.x *= 1 + dt * 2.5;
        g.position.z *= 1 + dt * 2.5;
        g.scale.multiplyScalar(Math.max(0, 1 - dt * 3));
        if (g.userData.gone > 1) { scene.remove(g); moyas.delete(id); }
      }
    });
    animateSteamer(dt);
    frame();
    renderer.render(scene, camera);
  }
  let shakeUntil = 0;
  set('title', document.querySelector('[data-stage="title"]'));
  requestAnimationFrame(tick);

  // 吹き出しで使う 顔は、3Dの部品を そのまま 写す
  function portrait(id) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(200, 240);
    const sc = new THREE.Scene();
    sc.add(new THREE.HemisphereLight(0xffffff, 0xb59c86, 2.3));
    const c = makeCharacter(id);
    sc.add(c.g);
    const cam = new THREE.PerspectiveCamera(30, 200 / 240, .1, 50);
    cam.position.set(0, 1.6, 2.9);
    cam.lookAt(0, 1.52, 0);
    r.render(sc, cam);
    const url = r.domElement.toDataURL();
    r.dispose();
    r.forceContextLoss();
    return url;
  }

  return {
    set,
    portrait,
    talk(who) { talker = who; },
    fall() { fallUntil = performance.now() + 1300; },
    jump() { jumpUntil = performance.now() + 2200; },
    shake() { shakeUntil = performance.now() + 450; },
    throwLeaves(v) { thrown = v ? 1 : 0; },
    chimaki,
    steam(value, lidOpen) { heat = Math.max(0, Math.min(1, value / 100)); open = Boolean(lidOpen); },
    // 香り場面の もやもや。座標は ゲームの数字を 40で わる
    moya(id, x, z) {
      let g = moyas.get(id);
      if (!g) { g = makeMoya(); g.userData.gone = 0; moyas.set(id, g); }
      g.position.x = x / 40;
      g.position.z = z / 40;
      g.lookAt(camera.position.x, g.position.y, camera.position.z);
    },
    catchMoya(id) { const g = moyas.get(id); if (g) g.userData.gone = .001; },
    clearMoyas() { moyas.forEach((g) => scene.remove(g)); moyas.clear(); },
    wave(r, opacity) {
      wave.scale.setScalar(Math.max(.01, r / 40));
      wave.material.opacity = Math.max(0, opacity) * .75;
    }
  };
}

try {
  window.Stage3D = create();
} catch (error) {
  console.warn('3Dを 表示できません', error);
  canvas.remove();
  document.documentElement.classList.add('no-3d');
  window.Stage3D = null;
}
