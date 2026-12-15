import React, { useEffect, useRef } from 'react';
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, CylinderGeometry, ConeGeometry,
  MeshStandardMaterial, HemisphereLight, DirectionalLight, Color,
} from 'three';

/* サラバンジ：やわらかい毛のアルパカを three.js でその場で作る 3D キャラ（外部の画像・モデルは使わない） */
function build() {
  const wool = new MeshStandardMaterial({ color: 0xf6ead0, roughness: 1 });
  const wool2 = new MeshStandardMaterial({ color: 0xede0c2, roughness: 1 });
  const skin = new MeshStandardMaterial({ color: 0xe9d3b4, roughness: 0.9 });
  const dark = new MeshStandardMaterial({ color: 0x2b2224, roughness: 0.4 });
  const white = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const pink = new MeshStandardMaterial({ color: 0xd96a6a, roughness: 0.6 });
  const g = new Group();
  const add = (parent, geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const m = new Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); parent.add(m); return m;
  };
  const S = (r) => new SphereGeometry(r, 24, 18);
  // からだ（毛のかたまり）
  add(g, S(1), wool, 0, 0.95, -0.2, 0.95, 0.82, 1.25);
  [[-0.5, 1.45, -0.5], [0.5, 1.45, -0.5], [0, 1.55, 0.1], [-0.6, 1.0, 0.4], [0.6, 1.0, 0.4], [0, 0.55, -0.9], [-0.55, 0.7, -0.9], [0.55, 0.7, -0.9]]
    .forEach(([x, y, z], i) => add(g, S(0.5), i % 2 ? wool : wool2, x, y, z));
  // あし
  [[-0.4, 0.45], [0.4, 0.45], [-0.4, -0.75], [0.4, -0.75]].forEach(([x, z]) => {
    add(g, new CylinderGeometry(0.13, 0.11, 0.7, 12), skin, x, 0.3, z);
    add(g, S(0.14), dark, x, 0.02, z + 0.03, 1, 0.6, 1.3);
  });
  // くび
  const neck = new Group(); neck.position.set(0, 1.4, 0.75); neck.rotation.x = 0.28; g.add(neck);
  add(neck, new CylinderGeometry(0.3, 0.42, 1.5, 20), wool, 0, 0.7, 0);
  // あたま
  const head = new Group(); head.position.set(0, 1.55, 0.05); head.rotation.x = -0.28; neck.add(head);
  add(head, S(0.5), wool, 0, 0, 0, 1, 0.95, 1.05);
  add(head, S(0.46), wool2, 0, 0.42, -0.02);           // 頭のもこもこ
  add(head, S(0.32), wool, -0.28, 0.5, 0.02); add(head, S(0.32), wool, 0.28, 0.5, 0.02);
  add(head, S(0.3), skin, 0, -0.12, 0.42, 1.1, 0.85, 1.05); // 口まわり
  add(head, S(0.07), dark, -0.07, 0.0, 0.7, 1, 0.8, 0.8); add(head, S(0.07), dark, 0.07, 0.0, 0.7, 1, 0.8, 0.8);
  // 口（ひらいて うたっている）
  add(head, S(0.16), dark, 0, -0.26, 0.62, 1.15, 0.8, 0.6);
  add(head, S(0.08), pink, 0, -0.3, 0.66, 1.2, 0.6, 0.5);
  // 目
  [-1, 1].forEach((s) => {
    add(head, S(0.11), dark, s * 0.24, 0.16, 0.42);
    add(head, S(0.035), white, s * 0.21, 0.2, 0.52);
    add(head, S(0.2), wool2, s * 0.26, 0.3, 0.36, 1.2, 0.5, 0.8); // まゆ毛みたいな毛
  });
  // 耳
  [-1, 1].forEach((s) => {
    const e = add(head, new ConeGeometry(0.13, 0.48, 14), wool, s * 0.36, 0.62, -0.02);
    e.rotation.z = -s * 0.35;
  });
  return { g, neck, head };
}

export default function Alpaca3D({ size = 84 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    let renderer;
    try { renderer = new WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(size, size, false);
    const scene = new Scene();
    const cam = new PerspectiveCamera(32, 1, 0.1, 50);
    cam.position.set(0, 2.25, 6.2); cam.lookAt(0, 2.05, 0);
    scene.add(new HemisphereLight(0xdff1ff, 0xb59a74, 1.25));
    const sun = new DirectionalLight(0xffffff, 2.1); sun.position.set(2.5, 4, 4); scene.add(sun);
    const { g, neck, head } = build();
    g.position.y = -0.25; scene.add(g);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, run = true;
    const loop = (ms) => {
      if (!run) return;
      const t = ms / 1000;
      if (!reduce) {
        g.rotation.y = Math.sin(t * 0.9) * 0.45;
        g.position.y = -0.25 + Math.abs(Math.sin(t * 2.2)) * 0.06;
        neck.rotation.x = 0.28 + Math.sin(t * 2.2) * 0.04;
        head.rotation.z = Math.sin(t * 1.3) * 0.08;
      } else { g.rotation.y = 0.3; }
      renderer.render(scene, cam);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf); } else { raf = requestAnimationFrame(loop); } };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      run = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      renderer.dispose();
    };
  }, [size]);
  return <canvas ref={ref} className="alp3d" width={size} height={size} role="img" aria-label="サラバンジ" style={{ width: size, height: size }} />;
}
