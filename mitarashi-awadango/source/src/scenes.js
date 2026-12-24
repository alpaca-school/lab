import { sfx } from './audio.js';
import { emojiTex } from '../../../shared/characters/3d/chars3d.js';

// ── 共通の小物 ──
function kit(env) {
  const { THREE, scene } = env;
  const mat = (color, extra) => new THREE.MeshLambertMaterial({ color, ...extra });
  const add = (geo, color, pos = [0, 0, 0], parent = scene, extra) => {
    const m = new THREE.Mesh(geo, mat(color, extra)); m.position.set(...pos); parent.add(m); return m;
  };
  const ball = (r, c, p, parent, extra) => add(new THREE.SphereGeometry(r, 20, 14), c, p, parent, extra);
  const cyl = (rt, rb, h, c, p, parent, seg = 24, extra) => add(new THREE.CylinderGeometry(rt, rb, h, seg), c, p, parent, extra);
  const box = (x, y, z, c, p, parent) => add(new THREE.BoxGeometry(x, y, z), c, p, parent);
  const group = (pos = [0, 0, 0], parent = scene) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
  const tree = (pos, s = 1) => {
    const g = group(pos); g.scale.setScalar(s);
    cyl(.16, .24, 1.4, 0x8a6a4a, [0, .7, 0], g, 10);
    [[0, 1.8, 0, .8], [-.55, 1.5, 0, .5], [.55, 1.55, .1, .52]].forEach(([x, y, z, r]) => ball(r, 0x2f8f5b, [x, y, z], g));
    return g;
  };
  // のぼる あわ
  const bubbles = [];
  const bubble = (pos, r = .2, top = 5) => {
    const m = ball(r, 0xdff8ff, pos, scene, { transparent: true, opacity: .75, emissive: 0x6fc8d8, emissiveIntensity: .5 });
    bubbles.push({ m, top, s: Math.random() * 6 });
    return m;
  };
  env.onUpdate((t, dt) => {
    for (let i = bubbles.length - 1; i >= 0; i--) {
      const b = bubbles[i];
      b.m.position.y += dt * 1.1; b.m.position.x += Math.sin(t * 3 + b.s) * dt * .2;
      if (b.m.position.y > b.top) { scene.remove(b.m); b.m.geometry.dispose(); b.m.material.dispose(); bubbles.splice(i, 1); }
    }
  });
  return { mat, add, ball, cyl, box, group, tree, bubble };
}

// ── タイトル ──
function title(env) {
  const k = kit(env);
  env.view([6.4, 6.2], [0, 1.6, 0], [0, .32, 1], 0xbfe8e0);
  k.cyl(4.4, 4.8, .5, 0x7fbf7a, [0, -.3, 0]);
  k.cyl(2.3, 2.3, .1, 0x4fc3d9, [0, 0, .6]);
  [-3.2, -1.7, 1.8, 3.3].forEach((x, i) => k.tree([x, 0, -2 - (i % 2)], 1.1));
  const skew = k.group([0, .2, -.6]);
  k.cyl(.07, .07, 4.2, 0xc8a26a, [0, 2, 0], skew, 8);
  [.75, 1.45, 2.15, 2.85, 3.95].forEach(y => k.ball(.37, 0xd99a45, [0, y, 0], skew));
  env.char('kagi', [-1.9, 0, .8], .9, .4);
  const a = env.char('awacchi', [1.8, .1, 1.2], 1.1, -.35);
  let n = 0;
  env.onUpdate((t, dt) => {
    a.g.position.y = .15 + Math.sin(t * 2) * .12;
    n += dt; if (n > .9) { n = 0; k.bubble([(Math.random() - .5) * 2.6, 0, 1 + Math.random() * .6], .09 + Math.random() * .09, 3.6); }
  });
}

// ── 1 あわの池 ──
function pond(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([6, 6.4], [0, .9, .2], [0, .75, 1], 0x9fd6c9);
  k.cyl(6, 6, .4, 0x3f8f62, [0, -.4, 0]);
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; k.ball(.34, 0xb9b6a8, [Math.cos(a) * 2.7, -.05, Math.sin(a) * 2.2 + .5]).scale.set(1.1, .6, 1); }
  k.cyl(2.65, 2.65, .12, 0x4fc3d9, [0, -.1, .5], scene, 40).scale.z = .82;
  [-4, -2.6, 2.7, 4.1].forEach((x, i) => k.tree([x, 0, -2.6 - (i % 2) * .7], 1.35));
  // 朱色の とりい
  [-.9, .9].forEach(x => k.cyl(.13, .13, 2.1, 0xd9502f, [x, 1, -2.4], scene, 10));
  k.box(2.7, .24, .3, 0xd9502f, [0, 2.1, -2.4]); k.box(2.2, .16, .24, 0xd9502f, [0, 1.65, -2.4]);
  // 遠くの 人かげ（むかしの てんのう）
  const far = k.group([-2.3, 0, -1.7]);
  k.cyl(.22, .5, 1, 0x4a4f75, [0, .5, 0], far, 10); k.ball(.24, 0x4a4f75, [0, 1.18, 0], far); k.box(.14, .4, .14, 0x4a4f75, [0, 1.48, -.08], far);
  const hands = k.group([0, 1.5, 1.2]); hands.scale.setScalar(1.22);
  hand(env, k, -1, hands); hand(env, k, 1, hands);
  const held = k.ball(.62, 0x7fe0f5, [0, .15, -.1], hands, { transparent: true, opacity: .72, emissive: 0x2a8aa0, emissiveIntensity: .35 }); held.scale.set(1.15, .2, .8); held.visible = false;
  const drips = [-.5, -.1, .35].map(x => { const d = k.ball(.07, 0x7fe0f5, [x, 0, 0], hands); d.visible = false; return d; });
  const a = env.char('awacchi', [2, .1, 1.2], .95, -.5);
  const rings = [0, 1, 2].map(i => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(.6, .03, 6, 40), k.mat(0xffffff, { transparent: true }));
    r.rotation.x = -Math.PI / 2; r.position.set(0, 0, .5); scene.add(r); return { r, i };
  });
  // まつ時間を しめす 輪
  const wait = new THREE.Mesh(new THREE.TorusGeometry(.75, .11, 8, 48, .01), k.mat(0xffd84a, { emissive: 0x8a6a00 }));
  wait.position.set(0, 1.5, .5); wait.visible = false; scene.add(wait);
  let target = 1.7, waiting = null, lit = 0;
  env.onUpdate((t) => {
    hands.position.y += (target - hands.position.y) * .12;
    drips.forEach((d, i) => { d.visible = held.visible && !env.reduced; d.position.y = -.1 - ((t * 1.4 + i * .33) % 1) * .9; });
    a.g.position.y = .15 + Math.sin(t * 2.4) * .1;
    rings.forEach(({ r, i }) => { const p = env.reduced ? (i + 1) / 3 : (t * .35 + i / 3) % 1; r.scale.setScalar(.4 + p * 2.6); r.scale.y *= .82; r.material.opacity = (1 - p) * .7; });
    if (waiting) {
      const p = Math.min((performance.now() - waiting.start) / waiting.ms, 1);
      wait.geometry.dispose(); wait.geometry = new THREE.TorusGeometry(.75, .11, 8, 48, Math.max(.01, p * Math.PI * 2));
      if (p >= 1) { waiting = null; env.after(350, () => { wait.visible = false; }); }
    }
  });
  return {
    down: () => env.emit('press'), up: () => env.emit('release'),
    dip: () => { target = -.05; sfx.soft(); },
    lift: () => { target = 1.15; held.visible = true; },
    hideHands: () => { target = 7; held.visible = false; },
    pop: (i = 0) => {
      const spread = [[0, .5], [-.8, .7], [.8, .4], [-.3, 1.3], [.4, 0]][i % 5];
      k.bubble([spread[0], 0, spread[1]], i === 0 ? .42 : .25, 3.6); sfx.poko(i); a.hop = .7; lit++;
    },
    wait: ms => { wait.visible = true; waiting = { start: performance.now(), ms }; },
    noWait: () => { waiting = null; wait.visible = false; },
  };
}

// ── 2 くし作り ──
function skewer(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([5.6, 6.4], [0, 2.4, 0], [0, .1, 1], 0xf6e6c8);
  k.box(8, .5, 3, 0xa9764a, [0, -.35, 0]);
  k.cyl(.08, .08, 5.4, 0xc8a26a, [0, 2.5, 0], scene, 10);
  const Y = [4.6, 3.2, 2.45, 1.7, .95];
  const ghost = Y.map((y, i) => k.ball(.37, i ? 0xffffff : 0xffd84a, [0, y, 0], scene, { transparent: true, opacity: .28 }));
  const start = [[-1.9, .3], [1.9, .3], [-1.9, 1.35], [1.9, 1.35], [-1.9, 2.4]];
  [-1.9, 1.9].forEach(x => k.cyl(.75, .6, .14, 0x2f4f8a, [x, -.02, 0]));
  const list = start.map(([x, y]) => ({ m: k.ball(.37, 0xfff6e8, [x, y, .2]), home: [x, y, .2], slot: -1 }));
  env.char('kagi', [2.05, 2.3, -1.4], .7, -.4);
  // 人の形（頭と 手足）
  const person = k.group([0, 0, -.35]); person.visible = false;
  const limb = (a, b) => {
    const v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], 0);
    const m = k.cyl(.09, .09, v.length(), 0x2bb3a3, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], person, 8);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
  };
  limb([0, 4.2], [0, 2.1]); limb([0, 3.4], [-1.3, 3.9]); limb([0, 3.4], [1.3, 3.9]); limb([0, 2.1], [-1, .8]); limb([0, 2.1], [1, .8]);
  let count = 0, held = null;
  const place = d => {
    if (d.slot >= 0) return;
    d.slot = count++; sfx.poko(d.slot);
    env.emit('placed', count);
    if (count === 5) env.after(500, () => { sfx.ok(); env.emit('person'); });
  };
  env.onUpdate((t) => {
    list.forEach((d, i) => {
      if (d === held) return;
      const to = d.slot >= 0 ? [0, Y[d.slot], 0] : [d.home[0], d.home[1] + (env.reduced ? 0 : Math.sin(t * 2 + i) * .05), d.home[2]];
      d.m.position.lerp(new THREE.Vector3(...to), .18);
    });
    ghost.forEach((g, i) => { g.visible = i >= count; g.scale.setScalar(i === count && !env.reduced ? 1 + Math.sin(t * 5) * .08 : 1); });
  });
  return {
    down: () => { const m = env.pick(list.filter(d => d.slot < 0).map(d => d.m)); held = list.find(d => d.m === m) || null; },
    move: () => { if (!held) return; const p = env.onPlane([0, 0, 1], 0); if (p) held.m.position.set(p.x, p.y, .4); },
    up: d => {
      if (!held) return;
      const h = held; held = null;
      if (d.moved < 12 || Math.abs(h.m.position.x) < 1.1) place(h); else sfx.soft();
    },
    auto: () => { const d = list.find(x => x.slot < 0); if (d) place(d); },
  };
}

// ── どうぐ ──
function plate(k, pos, w, d) {
  const g = k.group(pos);
  k.cyl(1, .86, .12, 0x2f4f8a, [0, -.02, 0], g, 40).scale.set(w, 1, d);
  k.cyl(.9, .9, .02, 0xf7f4ea, [0, .05, 0], g, 40).scale.set(w, 1, d);
  return g;
}
function ladle(env, k, pos) {
  const { THREE } = env, g = k.group(pos);
  k.add(new THREE.SphereGeometry(.52, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xaab3c0, [0, .2, 0], g, { side: THREE.DoubleSide });
  const rim = k.add(new THREE.TorusGeometry(.52, .05, 8, 32), 0x7d8796, [0, .2, 0], g); rim.rotation.x = Math.PI / 2;
  const h = k.cyl(.08, .08, 1.7, 0x8a6a4a, [1.05, .75, 0], g, 8); h.rotation.z = -.95;
  return g;
}
function brush(env, k, pos) {
  const g = k.group(pos);
  const inner = k.group([0, 0, 0], g); inner.rotation.z = -.55; inner.scale.setScalar(1.15);
  const tips = [];
  for (let i = 0; i < 11; i++) [-.05, .05].forEach(z => {
    const x = (i - 5) * .082 + (z > 0 ? .02 : -.02);
    const hair = k.cyl(.034, .03, .34, 0xfff3d0, [x, .37, z], inner, 6);
    const tip = k.cyl(.03, .006, .22, 0xe9d29a, [x + (i - 5) * .005, .1, z], inner, 6);
    hair.rotation.z = tip.rotation.z = (i - 5) * .012; tips.push(tip);
  });
  k.box(.98, .17, .2, 0xb8643a, [0, .6, 0], inner);
  [.56, .64].forEach(y => k.box(1, .025, .22, 0x6e3518, [0, y, 0], inner));
  k.box(.92, .3, .13, 0xe8c384, [0, .83, 0], inner);
  k.box(.3, .95, .13, 0xe8c384, [0, 1.42, 0], inner);
  const end = k.cyl(.22, .22, .13, 0xe8c384, [0, 1.9, 0], inner, 20); end.rotation.x = Math.PI / 2;
  const hole = k.cyl(.07, .07, .15, 0x6e3518, [0, 1.93, 0], inner, 12); hole.rotation.x = Math.PI / 2;
  return { g, color: c => tips.forEach(t => t.material.color.set(c)) };
}

// ── すくう 手（手のひら・4本の ゆび・親ゆび・そで）──
function hand(env, k, side, parent) {
  const { THREE } = env, g = k.group([side * .42, 0, 0], parent);
  const SKIN = 0xf3c29b;
  const bone = (a, b, r, color = SKIN) => {
    const va = new THREE.Vector3(...a), v = new THREE.Vector3(...b).sub(va);
    const m = k.add(new THREE.CapsuleGeometry(r, v.length(), 4, 12), color, va.clone().addScaledVector(v, .5).toArray(), g);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
  };
  k.ball(.38, SKIN, [0, 0, .08], g).scale.set(1.02, .42, 1.12);
  [-.27, -.09, .09, .27].forEach(x => {
    const len = Math.abs(x) > .2 ? (x * side > 0 ? .8 : 1) : 1.08;
    bone([x, .02, -.2], [x * 1.04, .08, -.2 - .34 * len], .078);
    bone([x * 1.04, .08, -.2 - .34 * len], [x * 1.08, .3, -.2 - .52 * len], .07);
    k.ball(.04, 0xffe4d6, [x * 1.08, .36, -.21 - .52 * len], g).scale.set(1, .6, 1);
  });
  bone([side * .3, .02, .2], [side * .58, .16, -.08], .1); bone([side * .58, .16, -.08], [side * .62, .34, -.3], .085);
  bone([0, 0, .4], [side * .08, .02, .72], .2);
  bone([side * .1, .04, .86], [side * .32, .18, 1.45], .3, 0xfdfbf6);
  const band = k.add(new THREE.TorusGeometry(.3, .07, 8, 24), 0x7a5ac0, [side * .1, .04, .84], g); band.rotation.set(-.2, side * .34, 0);
}

// ── 3Dに 出す ひらがなの ふだ ──
function label(env, text, pos, parent) {
  const { THREE } = env, c = document.createElement('canvas'); c.width = 320; c.height = 100;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.strokeStyle = '#1f8f80'; x.lineWidth = 8;
  x.beginPath(); x.roundRect(8, 8, 304, 84, 36); x.fill(); x.stroke();
  x.fillStyle = '#3a2e24'; x.font = 'bold 50px "Hiragino Maru Gothic ProN", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(text, 160, 53, 270);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: Object.assign(new THREE.CanvasTexture(c), { colorSpace: THREE.SRGBColorSpace }), depthTest: false }));
  sp.scale.set(1.15, .36, 1); sp.position.set(...pos); sp.renderOrder = 5; parent.add(sp); return sp;
}

// ── みたらしの お話 ──
function intro(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([6.4, 6], [0, 1.4, 0], [0, .4, 1], 0xbfe8e0);
  k.cyl(5, 5.4, .5, 0x6fae6a, [0, -.3, 0]);
  [-3, -1.9, 2, 3.1].forEach((x, i) => k.tree([x, 0, -2.4 - (i % 2) * .6], 1.2));
  const p1 = k.group(), p2 = k.group(), p3 = k.group(), p4 = k.group();
  // 1 神社と 池
  [-1.2, 1.2].forEach(x => k.cyl(.16, .16, 2.8, 0xd9502f, [x, 1.3, -1.4], p1, 12));
  k.box(3.6, .3, .36, 0xd9502f, [0, 2.75, -1.4], p1); k.box(3, .2, .3, 0xd9502f, [0, 2.15, -1.4], p1);
  k.cyl(2.2, 2.2, .1, 0x4fc3d9, [0, 0, .8], scene, 36);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; k.ball(.26, 0xb9b6a8, [Math.cos(a) * 2.25, .02, Math.sin(a) * 2.25 + .8]).scale.set(1, .6, 1); }
  // 2 泡（1こ、すこし まって 4こ）
  const foam = [[0, 2.8, .55], [-.9, 1.6, .34], [-.3, 1.2, .34], [.35, 1.7, .34], [.95, 1.25, .34]].map(([x, y, r]) =>
    k.ball(r, 0xdff8ff, [x, y, .9], p2, { transparent: true, opacity: .8, emissive: 0x6fc8d8, emissiveIntensity: .5 }));
  // 3 泡の かたちの くし団子
  k.cyl(.08, .08, 4, 0xc8a26a, [0, 1.9, .9], p3, 8);
  [3.55, 2.45, 1.85, 1.25, .65].forEach(y => k.ball(.32, 0xfff6e8, [0, y, .9], p3));
  // 4 おみせ
  k.box(3.4, .25, 1.2, 0xc8553d, [0, .55, 1.3], p4);
  [-1.4, 1.4].forEach(x => k.box(.2, .6, 1, 0x8a6a4a, [x, .2, 1.3], p4));
  const dish = plate(k, [0, .75, 1.3], 1.5, .5); p4.add(dish);
  [.95, 1.2, 1.45].forEach(z => {
    const s = k.cyl(.035, .035, 2.4, 0xc8a26a, [0, .95, z], p4, 8); s.rotation.z = Math.PI / 2;
    [-.8, -.1, .22, .54, .86].forEach(x => k.ball(.15, 0x9a4a12, [x, .95, z], p4, { emissive: 0x3a1500 }));
  });
  env.char('kagi', [-2, 0, .3], .8, .45);
  env.char('awacchi', [2, 1, .6], .8, -.4);
  let page = 0, t0 = 0;
  const show = n => { page = n; t0 = performance.now(); [p1, p2, p3, p4].forEach((g, i) => { g.visible = i === n || (i === 0 && n === 1); }); sfx.poko(n); };
  env.onUpdate((t) => {
    const e = ((performance.now() - t0) / 1000) % 4;
    foam.forEach((f, i) => { const on = i === 0 ? e > .3 : e > 1.6 + i * .15; f.visible = on; f.position.z = .9 + Math.sin(t * 2 + i) * .08; });
  });
  show(env.props.page || 0);
  return { page: show };
}

// ── こねる・まるめる ──
function knead(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([5.4, 5.4], [0, .7, .2], [0, .95, 1], 0xf6e6c8);
  k.box(9, .4, 5, 0xa9764a, [0, -.45, 0]);
  k.cyl(2.1, 1.4, .9, 0x2f4f8a, [0, .1, 0], scene, 36);
  k.cyl(1.92, 1.92, .06, 0xe8eefc, [0, .57, 0], scene, 36);
  const dough = k.ball(.8, 0xfffdf6, [0, .75, 0]);
  const flour = [...Array(16)].map((_, i) => { const a = i * 2.4, r = .5 + (i % 4) * .32; return k.ball(.2, 0xffffff, [Math.cos(a) * r, .7, Math.sin(a) * r]); });
  const balls = [[-1.15, -.55], [0, -.95], [1.15, -.55], [-.7, .75], [.7, .75]].map(([x, z]) => {
    const m = k.add(new THREE.DodecahedronGeometry(.42), 0xfff6e8, [x, .95, z]); m.visible = false; return m;
  });
  env.char('kagi', [-2.1, -.2, -2], .75, .45);
  env.char('awacchi', [2.05, 1.2, -1.3], .7, -.4);
  let p = 0, phase = 'wash', rolled = 0, squish = 0;
  const work = d => {
    if (phase !== 'knead') return;
    p = Math.min(1, p + d / 2200); squish = 1;
    if (Math.random() < .12) sfx.soft();
    env.emit('knead', p);
    if (p >= 1) { phase = 'wait'; sfx.ok(); env.after(500, () => { phase = 'round'; dough.visible = false; balls.forEach(b => { b.visible = true; }); env.emit('kneaded'); }); }
  };
  const roll = b => {
    if (phase !== 'round' || !b || b.userData.done) return;
    b.userData.done = true; b.geometry.dispose(); b.geometry = new THREE.SphereGeometry(.42, 24, 16);
    sfx.poko(rolled++); env.emit('rolled', rolled);
  };
  const under = () => env.pick(balls.filter(b => b.visible && !b.userData.done));
  env.onUpdate((t) => {
    squish *= .92;
    const w = Math.sin(t * 18) * squish * .12;
    dough.scale.set(.6 + p * .55 + w, .25 + p * .6 - w, .6 + p * .55 + w);
    flour.forEach((f, i) => { f.visible = p < (i + 1) / 17; });
    balls.forEach((b, i) => { b.position.y = .95 + (b.userData.done && !env.reduced ? Math.abs(Math.sin(t * 3 + i)) * .12 : 0); });
  });
  return {
    down: () => { work(90); roll(under()); }, move: (d, dx, dy) => { work(Math.hypot(dx, dy)); roll(under()); },
    wash: () => { if (phase !== 'wash') return; phase = 'knead'; sfx.ok(); for (let i = 0; i < 14; i++) k.bubble([(Math.random() - .5) * 3, .7, (Math.random() - .5) * 1.6], .08 + Math.random() * .1, 3); },
    push: () => work(280), rollNext: () => roll(balls.find(b => !b.userData.done)),
  };
}

// ── ゆでる ──
function boil(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([5.8, 5.8], [0, .8, .5], [0, 1, 1], 0xd8eef0);
  k.box(9, .4, 5, 0x6b5b55, [0, -1.1, 0]);
  k.cyl(2.2, 1.9, 1.4, 0x8d99a6, [0, -.3, 0], scene, 36);
  k.cyl(2.05, 2.05, .06, 0x6fc8d8, [0, .42, 0], scene, 36);
  for (let i = 0; i < 9; i++) k.add(new THREE.ConeGeometry(.2, .6, 6), 0xff7a2a, [-2 + i * .5, -.65, 2], scene, { emissive: 0xff5a1f });
  const home = [[-1.1, -.6], [.1, -1.1], [1.15, -.45], [-.65, .8], [.7, .75]];
  const balls = home.map(([x, z], i) => {
    const m = k.ball(.42, 0xfff6e8, [x, .1, z], scene, { transparent: true, opacity: .55 });
    const hit = k.ball(.62, 0xffffff, [0, 0, 0], m, { transparent: true, opacity: .001, depthWrite: false });
    hit.renderOrder = 2;
    return { m, x, z, i, up: false, got: -1 };
  });
  env.char('kagi', [-2.2, -.3, -2], .75, .5);
  env.char('awacchi', [2.15, 1.5, -1.4], .7, -.4);
  k.box(5.2, 1.1, 1.3, 0xa9764a, [0, -.35, 2.5]);
  plate(k, [0, .27, 2.5], 2.4, .68);
  const REST = new THREE.Vector3(2.25, .75, .3), tool = ladle(env, k, REST.toArray());
  const queue = []; let job = null, placed = 0;
  let got = 0, n = 0;
  balls.forEach(b => env.after(1200 + b.i * 900, () => { b.up = true; b.m.material.opacity = 1; sfx.poko(b.i); env.emit('floated', balls.filter(x => x.up).length); }));
  const scoop = b => {
    if (!b || !b.up || b.got >= 0) return;
    b.got = got++; queue.push(b); sfx.tap();
  };
  const slot = i => new THREE.Vector3(-1.72 + i * .86, .73, 2.5);
  const ladleStep = dt => {
    if (!job && queue.length) job = { b: queue.shift(), t: 0 };
    if (!job) { tool.position.lerp(REST, .15); return; }
    const b = job.b; job.t += dt;
    if (job.t < .25) { tool.position.lerp(b.m.position.clone().add(new THREE.Vector3(0, -.15, 0)), .35); return; }
    if (!job.from) job.from = b.m.position.clone();
    const q = Math.min(1, (job.t - .25) / .45);
    b.m.position.lerpVectors(job.from, slot(b.got), q); b.m.position.y += Math.sin(q * Math.PI) * 1.1;
    tool.position.copy(b.m.position); tool.position.y -= .25;
    if (q >= 1) { b.placed = true; sfx.poko(placed++); env.emit('scooped', placed); job = null; }
  };
  env.onUpdate((t, dt) => {
    n += dt; if (n > .12) { n = 0; k.bubble([(Math.random() - .5) * 3, .3, (Math.random() - .5) * 2], .04 + Math.random() * .07, 1.5); }
    ladleStep(dt);
    balls.forEach(b => {
      if (b.placed || (job && job.b === b && job.from)) return;
      b.m.position.lerp(new THREE.Vector3(b.x, b.up ? .68 + (env.reduced ? 0 : Math.sin(t * 4 + b.i) * .08) : .1, b.z), .15);
    });
  });
  return {
    down: () => { const m = env.pick(balls.filter(b => b.up && b.got < 0).map(b => b.m)); scoop(balls.find(b => b.m === m)); },
    scoopNext: () => scoop(balls.find(b => b.up && b.got < 0)),
  };
}

// ── くしの団子（焼く・たれ・どうぞ で使う）──
const RAW = 0xfff6e8, GOLD = 0xd99a45, DARK = 0x7a4a22;
export const BAKE_AT = { light: .5, gold: .8, dark: 1.1 };
const TARE = { amakara: 0x9a4a12, kokuto: 0x4a1f08 };
function bakeColor(THREE, h) {
  const c = new THREE.Color();
  return h < .8 ? c.lerpColors(new THREE.Color(RAW), new THREE.Color(GOLD), h / .8) : c.lerpColors(new THREE.Color(GOLD), new THREE.Color(DARK), Math.min(1, (h - .8) / .4));
}
function kushi(env, k, pos, heat) {
  const { THREE } = env;
  const rot = k.group(pos);
  const stick = k.cyl(.08, .08, 6, 0xc8a26a, [0, 0, 0], rot, 8); stick.rotation.z = Math.PI / 2;
  const balls = [-2.1, -.55, .25, 1.05, 1.85].map(x => {
    const g = k.group([x, 0, 0], rot);
    const m = k.ball(.39, RAW, [0, 0, 0], g);
    m.material.color.copy(bakeColor(THREE, heat));
    const marks = [[0, .39], [-.38, 0], [0, -.39]].map(([y, z]) => { const s = k.ball(.09, 0xa86a2a, [.05, y * .96, z * .96], g); s.scale.set(1.3, .6, .6); s.visible = heat > .65; return s; });
    const tare = k.ball(.415, TARE.amakara, [0, 0, 0], g, { transparent: true, opacity: .8, emissive: 0x3a1500, emissiveIntensity: .45 });
    tare.visible = false; return { g, m, marks, tare, x };
  });
  return { rot, balls };
}

// ── やく ──
function grill(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([6.2, 5], [0, 1.2, 0], [0, .6, 1], 0x5b4a5e);
  k.box(5.8, .9, 1.8, 0x6b5b55, [0, -.25, 0]);
  const coals = [];
  for (let i = 0; i < 16; i++) coals.push(k.ball(.2, 0x6a2a20, [-2.4 + i * .32, .22, (i % 3 - 1) * .35], scene, { emissive: 0xff5a1f, emissiveIntensity: .7 }));
  const { rot, balls } = kushi(env, k, [0, 1.35, 0], 0);
  env.char('kagi', [-2.2, -.4, -2], .75, .4);
  env.char('awacchi', [2.3, 1.6, -1], .7, -.4);
  const steam = [...Array(8)].map((_, i) => k.ball(.12, 0xffffff, [-2 + i * .55, 2, 0], scene, { transparent: true, opacity: .3 }));
  let heat = 0, spin = 0, taken = false;
  const bake = a => {
    if (taken) return;
    spin += a * .02; heat = Math.min(1.2, heat + Math.abs(a) / 1900);
    const c = bakeColor(THREE, heat);
    balls.forEach(b => { b.m.material.color.copy(c); b.marks.forEach(s => { s.visible = heat > .65; }); });
    if (Math.random() < .25) sfx.sizzle();
    env.emit('heat', heat);
  };
  env.onUpdate((t) => {
    rot.rotation.x += (spin - rot.rotation.x) * .2;
    coals.forEach((c, i) => { c.material.emissiveIntensity = .5 + Math.sin(t * 5 + i) * .3; });
    steam.forEach((s, i) => { s.visible = heat > .3; s.position.y = 1.9 + ((t * .6 + i * .13) % 1) * 1.3; s.material.opacity = .3 * (1 - (s.position.y - 1.9) / 1.3); });
  });
  return {
    move: (d, dx) => bake(dx), turn: () => bake(230),
    take: () => {
      if (taken || heat < .35) { sfx.soft(); return; }
      taken = true; sfx.ok(); env.emit('took', heat < .65 ? 'light' : heat < .95 ? 'gold' : 'dark');
    },
  };
}

// ── たれ（はかる → まぜる → 火にかける → ぬる）──
function tare(env) {
  const k = kit(env), { THREE, scene } = env;
  env.view([6.6, 6.2], [0, 1.15, .1], [0, .8, 1], 0xf6e6c8);
  k.box(9, .4, 5, 0xa9764a, [0, -.5, 0]);
  plate(k, [0, -.22, 1.65], 3.2, .75);
  const { balls } = kushi(env, k, [0, .24, 1.65], BAKE_AT[env.props.bake] ?? .8);
  const REST = new THREE.Vector3(1.8, .25, .65), br = brush(env, k, REST.toArray()); br.g.visible = false;
  const queue = []; let job = null, hold = null;
  // コンロと なべ
  k.box(2.7, .42, 2.1, 0x8d99a6, [0, -.09, -.45]);
  const flames = [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2; const f = k.add(new THREE.ConeGeometry(.13, .5, 8), 0xff8a1f, [Math.cos(a) * 1.08, .42, -.45 + Math.sin(a) * 1.08], scene, { emissive: 0xff5a00 }); f.visible = false; return f; });
  k.add(new THREE.CylinderGeometry(1.15, .95, .8, 32, 1, true), 0x3a3f55, [0, .82, -.45], scene, { side: THREE.DoubleSide });
  k.cyl(.95, .95, .06, 0x2c3044, [0, .45, -.45]);
  const rim = k.add(new THREE.TorusGeometry(1.15, .06, 8, 40), 0x6a7088, [0, 1.22, -.45]); rim.rotation.x = Math.PI / 2;
  const grip = k.cyl(.11, .11, 1.3, 0x2c3044, [1.55, 1.05, .05], scene, 10); grip.rotation.set(0, -.5, Math.PI / 2 - .2);
  const sauce = k.cyl(1, 1, .06, 0xbfe9f5, [0, .55, -.45], scene, 32); sauce.visible = false;
  const spoon = k.group([0, 1.05, -.45]); spoon.visible = false;
  const h = k.cyl(.08, .08, 1.7, 0xc8a26a, [.5, .7, 0], spoon, 8); h.rotation.z = -.55;
  k.ball(.2, 0xc8a26a, [.05, 0, 0], spoon).scale.set(1, .6, 1);
  // ざいりょう
  const shelf = k.group();
  const make = (x, z, build, text) => { const g = k.group([x, -.3, z], shelf); build(g); const tag = label(env, text, [0, 1.75, 0], g); return { g, tag, x, z }; };
  const items = [
    make(-2.35, .35, g => { k.cyl(.36, .42, .9, 0x6fc8d8, [0, .45, 0], g, 20, { transparent: true, opacity: .75 }); k.cyl(.2, .34, .3, 0x6fc8d8, [0, 1.02, 0], g, 20, { transparent: true, opacity: .75 }); k.cyl(.22, .22, .14, 0x2f4f8a, [0, 1.22, 0], g); }, 'みず'),
    null,
    make(1.85, -1.6, g => { k.cyl(.3, .34, .95, 0x3a1a08, [0, .48, 0], g, 20); k.cyl(.12, .26, .3, 0x3a1a08, [0, 1.08, 0], g); k.cyl(.17, .17, .16, 0xd9302f, [0, 1.3, 0], g); }, 'しょうゆ'),
    make(2.3, -.35, g => { k.box(.72, .95, .45, 0xffffff, [0, .48, 0], g); k.box(.74, .3, .47, 0x8fc7e8, [0, .5, 0], g); k.box(.6, .16, .36, 0xe8e2d4, [0, 1.02, 0], g); }, 'かたくりこ'),
  ];
  const sugarJar = (color, text) => make(-1.85, -1.6, g => { k.cyl(.45, .45, .75, 0xffffff, [0, .38, 0], g, 24, { transparent: true, opacity: .5 }); k.cyl(.39, .39, .55, color, [0, .32, 0], g); k.ball(.3, color, [0, .6, 0], g).scale.set(1.2, .5, 1.2); }, text);
  // はかる どうぐ
  const cup = k.group([0, 3, 0]); k.cyl(.36, .3, .66, 0xffffff, [0, 0, 0], cup, 24, { transparent: true, opacity: .45 });
  [-.14, .04, .22].forEach(y => k.add(new THREE.TorusGeometry(.34, .018, 6, 32), 0xd9302f, [0, y, 0], cup).rotation.x = Math.PI / 2);
  k.cyl(.3, .29, .36, 0x8fdcf0, [0, -.13, 0], cup);
  const meas = s => { const g = k.group(); g.scale.setScalar(s); k.add(new THREE.SphereGeometry(.34, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xd5dbe4, [0, 0, 0], g, { side: THREE.DoubleSide }); k.box(.95, .08, .18, 0xd5dbe4, [.74, -.02, 0], g); g.fill = k.ball(.3, 0xffffff, [0, -.02, 0], g); g.fill.scale.y = .45; return g; };
  const big = meas(1), small = meas(.7);
  [cup, big, small].forEach(o => { o.visible = false; });
  env.char('awacchi', [2.75, 1.9, -1.2], .6, -.4);
  let kind = null, target = -1, phase = 'choose', p = 0, ang = 0, angTo = 0, poured = 0, move = null, total = 0, mix = 0, level = .55;
  const amount = [0, 0, 0, 0];
  const col = new THREE.Color(), WATER = new THREE.Color(0xbfe9f5);
  const liquid = () => {
    const sugar = new THREE.Color(kind === 'kokuto' ? 0x8a5a30 : 0xf2e6c0);
    col.copy(WATER).lerp(sugar, Math.min(1, amount[1] / 3) * .8);
    if (amount[2]) col.lerp(new THREE.Color(0x8a4a14), .8);
    if (amount[3]) col.lerp(new THREE.Color(0xf3ead8), .45 * Math.min(1, amount[3] / 2));
    if (phase === 'cook' || phase === 'paint') col.lerp(new THREE.Color(TARE[kind]), p);
    sauce.material.color.copy(col);
    total = amount.reduce((x, y) => x + y, 0); level = .58 + Math.min(.52, total * .065); sauce.visible = total > 0;
  };
  const powder = i => i === 1 ? (kind === 'kokuto' ? 0x5a2c10 : 0xffffff) : i === 2 ? 0x3a1a08 : 0xffffff;
  const tool = i => i === 0 ? cup : i === 3 ? small : big;
  const measure = (i, n) => {
    const up = n > amount[i]; amount[i] = n;
    if (!up) { sfx.soft(); liquid(); return; }
    const o = tool(i); if (o.fill) o.fill.material.color.set(powder(i));
    [cup, big, small].forEach(x => { x.visible = x === o; });
    move = { o, i, t: 0, from: new THREE.Vector3(items[i].x, 1.45, items[i].z) }; sfx.tap();
  };
  const carry = dt => {
    if (!move) return;
    move.t += dt; const { o, t, from } = move;
    const to = new THREE.Vector3(-.2, 1.85, -.3), q = Math.min(1, t / .35);
    o.position.lerpVectors(from, to, q); o.position.y += Math.sin(q * Math.PI) * .6;
    o.rotation.z = q < 1 ? 0 : -Math.min(1.5, (t - .35) * 6);
    if (t > .65) { o.visible = false; o.rotation.z = 0; liquid(); sfx.poko(move.i); move = null; }
  };
  const stir = d => {
    if (phase === 'mix') {
      if (mix >= 1) return;
      mix = Math.min(1, mix + d / 1100); angTo += d / 60; if (Math.random() < .12) sfx.soft();
      env.emit('mix', mix); if (mix >= 1) sfx.ok();
      return;
    }
    if (phase !== 'cook' || p >= 1) return;
    p = Math.min(1, p + d / 1900); angTo += d / 60; liquid();
    if (Math.random() < .14) sfx.sizzle();
    env.emit('stir', p);
    if (p >= 1) { sfx.fanfare(); sauce.material.emissive.set(0x2a1000); env.emit('thick'); }
  };
  const pour = b => {
    if (phase !== 'paint' || !b || b.tare.visible || queue.includes(b)) return;
    queue.push(b);
  };
  const point = () => env.onPlane([0, 0, 1], -1.65);
  const under = () => { const q = point(); return q && balls.find(b => Math.hypot(q.x - b.x, q.y - .24) < .65); };
  const follow = () => { const q = phase === 'paint' && point(); if (q) hold = new THREE.Vector3(q.x, Math.max(.45, q.y + .15), 2.1); };
  const paint = dt => {
    if (!job && queue.length) { job = { b: queue.shift(), t: 0 }; job.b.tare.material.color.set(TARE[kind]); job.b.tare.material.opacity = 0; job.b.tare.visible = true; }
    if (job) {
      job.t += dt;
      const q = Math.min(1, job.t / .45);
      if (!hold) br.g.position.lerp(new THREE.Vector3(job.b.x + Math.sin(job.t * 26) * .22, .6, 2.1), .5);
      job.b.tare.material.opacity = .8 * q;
      if (q >= 1) { sfx.poko(poured++); env.emit('sauced', poured); job = null; }
    }
    if (hold) br.g.position.lerp(hold, .5); else if (!job) br.g.position.lerp(REST, .12);
  };
  env.onUpdate((t, dt) => {
    carry(dt); paint(dt);
    spoon.visible = phase === 'mix' || phase === 'cook';
    br.g.visible = phase === 'paint';
    shelf.visible = phase === 'choose' || phase === 'measure';
    items.forEach((it, i) => { if (!it) return; const on = phase === 'measure' && i === target && !env.reduced; it.g.position.y = -.3 + (on ? Math.abs(Math.sin(t * 5)) * .18 : 0); it.tag.scale.set(i === target ? 1.8 : 1.4, i === target ? .56 : .44, 1); });
    sauce.position.y += (level - sauce.position.y) * .15;
    flames.forEach((f, i) => { f.visible = phase === 'cook'; f.scale.y = 1 + Math.sin(t * 18 + i) * .25; });
    ang += (angTo - ang) * .2; spoon.rotation.y = ang;
    if (phase === 'cook' && !env.reduced && Math.random() < .02 + p * .1) k.bubble([(Math.random() - .5) * 1.4, level, -.45 + (Math.random() - .5) * .8], .05 + Math.random() * .05, 2.2);
  });
  return {
    choose: id => { kind = id; items[1] = sugarJar(id === 'kokuto' ? 0x5a2c10 : 0xfffaf0, id === 'kokuto' ? 'こくとう' : 'さとう'); phase = 'measure'; sfx.tap(); },
    target: i => { target = i; },
    measure,
    phase: name => { phase = name; if (name === 'paint') br.color(TARE[kind]); liquid(); },
    down: () => { follow(); pour(under()); }, move: (d, dx, dy) => { if (phase === 'paint') { follow(); pour(under()); } else stir(Math.hypot(dx, dy)); },
    up: () => { hold = null; },
    stir: () => stir(320), pourNext: () => pour(balls.find(b => !b.tare.visible && !queue.includes(b))),
  };
}

// ── どうぞ ──
function serve(env) {
  const k = kit(env), { THREE, scene } = env;
  const { who, bake, tare: kind } = env.props;
  env.view([5.8, 6.2], [0, 1.9, .3], [0, .35, 1], 0xbfe8e0);
  k.cyl(4.4, 4.8, .5, 0x7fbf7a, [0, -.3, 0]);
  [-3, 3].forEach(x => k.tree([x, 0, -2], 1.2));
  k.box(3.6, .25, 1.4, 0xc8553d, [0, .55, 1.5]);
  [-1.5, 1.5].forEach(x => k.box(.2, .6, 1.1, 0x8a6a4a, [x, .2, 1.5]));
  const c = env.char(who, [0, who === 'awacchi' ? .9 : 0, -.5], who === 'awacchi' ? 1.6 : 1.25, 0);
  const dish = plate(k, [0, .74, 1.6], 1.8, .55);
  const d = kushi(env, k, [0, 1.02, 1.6], BAKE_AT[bake] ?? .8);
  d.rot.scale.setScalar(.55);
  d.balls.forEach(b => { b.tare.material.color.set(TARE[kind] ?? TARE.amakara); b.tare.visible = true; });
  const hearts = [];
  let given = false;
  env.onUpdate((t) => {
    if (given) [[d.rot, 1.58], [dish, 1.3]].forEach(([o, y]) => { o.position.y += (y - o.position.y) * .08; o.position.z += (.6 - o.position.z) * .08; });
    hearts.forEach((h, i) => { h.position.y = 2.2 + ((t * .7 + i * .2) % 1.6); h.material.opacity = 1 - ((t * .7 + i * .2) % 1.6) / 1.6; });
  });
  return {
    give: stars => {
      given = true; c.hop = 1.2; sfx.fanfare();
      for (let i = 0; i < stars * 3; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: emojiTex('💖').clone(), transparent: true }));
        sp.scale.setScalar(.55); sp.position.set((i % 2 ? 1 : -1) * (.9 + (i % 3) * .45), 2.2, 0); scene.add(sp); hearts.push(sp);
      }
    },
  };
}

export const SCENES = { title, intro, pond, knead, boil, skewer, grill, tare, serve };
