import * as THREE from 'three';
import { makeCharacter, animateRig } from '../../../shared/characters/3d/chars3d.js';
import { buildAwacchi } from './awacchi.js';
import { SCENES } from './scenes.js';

export function createWorld(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null, raf = 0, last = performance.now(), time = 0, down = null;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (cur) {
      const [fw, fh] = cur.fit, t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const d = Math.max(fh / 2 / t, fw / 2 / (t * camera.aspect));
      const dir = new THREE.Vector3(...cur.dir).normalize(), look = new THREE.Vector3(...cur.look);
      camera.position.copy(look).addScaledVector(dir, d); camera.lookAt(look);
    }
    camera.updateProjectionMatrix();
  }

  function dispose(scene) {
    scene.traverse(o => {
      o.geometry?.dispose();
      [].concat(o.material || []).forEach(m => m.dispose());
    });
  }

  function load(name, emit, props = {}) {
    if (cur) { cur.dead = true; cur.timers.forEach(clearTimeout); dispose(cur.scene); }
    const scene = new THREE.Scene();
    const self = { scene, timers: [], dead: false, updates: [], fit: [7, 7], dir: [0, .4, 1], look: [0, 1, 0] };
    cur = self;
    const rigs = [];
    const env = {
      THREE, scene, reduced, props, self,
      emit: (type, data) => { if (!self.dead) emit(type, data); },
      after: (ms, fn) => self.timers.push(setTimeout(() => { if (!self.dead) fn(); }, ms)),
      onUpdate: fn => self.updates.push(fn),
      view: (fit, look, dir, bg, night = false) => {
        Object.assign(self, { fit, look, dir });
        scene.background = new THREE.Color(bg);
        scene.add(new THREE.HemisphereLight(night ? 0xdfe6ff : 0xffffff, night ? 0x6a74a8 : 0xc8b08a, night ? 2.3 : 2.1));
        const sun = new THREE.DirectionalLight(0xfff2d8, night ? 1 : 1.5); sun.position.set(3, 8, 5); scene.add(sun);
      },
      char: (id, pos, scale = 1, ry = 0) => {
        const r = id === 'awacchi' ? buildAwacchi() : makeCharacter(id);
        r.g.position.set(...pos); r.g.scale.multiplyScalar(scale); r.g.rotation.y = ry;
        scene.add(r.g); rigs.push(r); return r;
      },
      pick: objs => {
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(objs, true)[0];
        if (!hit) return null;
        let o = hit.object;
        while (o && !objs.includes(o)) o = o.parent;
        return o;
      },
      onPlane: (normal, constant) => {
        ray.setFromCamera(ndc, camera);
        return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(...normal), constant), new THREE.Vector3());
      },
      project: v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2 }; },
    };
    self.api = SCENES[name](env) || {};
    self.updates.push((t) => rigs.forEach((r, i) => {
      if (reduced) return;
      animateRig(r, t, false, i);
      if (r.hop > 0) { r.hop -= .03; r.body.position.y += Math.abs(Math.sin(r.hop * 9)) * .25; }
    }));
    resize();
  }

  function setNdc(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  }
  const onDown = e => {
    e.preventDefault(); canvas.setPointerCapture?.(e.pointerId); setNdc(e);
    down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0 };
    cur?.api.down?.(down);
  };
  const onMove = e => {
    if (!down) return;
    setNdc(e);
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly;
    down.lx = e.clientX; down.ly = e.clientY; down.moved += Math.hypot(dx, dy);
    cur?.api.move?.(down, dx, dy);
  };
  const onUp = e => { if (!down) return; setNdc(e); const d = down; down = null; cur?.api.up?.(d); };
  // iPhoneで なぞると 文字が えらばれるのを 止める
  const stop = e => e.preventDefault();
  canvas.addEventListener('touchstart', stop, { passive: false });
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now; time += dt;
    if (cur) { cur.updates.forEach(fn => fn(time, dt)); renderer.render(cur.scene, camera); }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return {
    load,
    call: (name, ...a) => cur?.api[name]?.(...a),
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect();
      if (cur) { cur.dead = true; cur.timers.forEach(clearTimeout); dispose(cur.scene); }
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp);
      renderer.dispose();
    },
  };
}
