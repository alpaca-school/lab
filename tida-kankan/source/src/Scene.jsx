import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { sunAt, DECL } from "./sun.js";
import { buildGanjuu, animateRig } from "./ganjuu.js";
import { CFG, newState, step, shadeCenter } from "./game.js";

const R = 6.2; // 太陽の通り道の半径
const ARC_COLORS = { summer: 0xff7a1a, equinox: 0x2fa36b, winter: 0x3b82f6 };

function dirOf(alt, az) {
  const h = (alt * Math.PI) / 180;
  const a = (az * Math.PI) / 180;
  return new THREE.Vector3(Math.cos(h) * Math.sin(a), Math.sin(h), -Math.cos(h) * Math.cos(a));
}

function textTexture(text, { size = 110, color = "#17313a", stroke = "#ffffff" } = {}) {
  const c = document.createElement("canvas");
  c.width = 160;
  c.height = 160;
  const g = c.getContext("2d");
  g.font = `900 ${size}px "Hiragino Maru Gothic ProN","Yu Gothic",system-ui,sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 14;
  g.strokeStyle = stroke;
  g.strokeText(text, 80, 86);
  g.fillStyle = color;
  g.fillText(text, 80, 86);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,244,170,0.95)");
  grad.addColorStop(0.35, "rgba(255,214,90,0.55)");
  grad.addColorStop(1, "rgba(255,200,60,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "#fff";
  g.beginPath();
  g.arc(32, 32, 28, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}

function makeLabel(text, opts, scale = 1.3) {
  const mat = new THREE.SpriteMaterial({ map: textTexture(text, opts), transparent: true, depthTest: false });
  const s = new THREE.Sprite(mat);
  s.scale.set(scale, scale, 1);
  s.renderOrder = 10;
  return s;
}

const NIGHT = new THREE.Color(0x14213d);
const DUSK = new THREE.Color(0xfbd29a);
const DAY = new THREE.Color(0x8ed1f5);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

export default function Scene({ lat, season, seed, running, resetKey, freezeHour, showAll, onHud, onEnd, onEvent, storyPage = null }) {
  const mountRef = useRef(null);
  const propsRef = useRef({});
  const [failed, setFailed] = useState(false);
  propsRef.current = { lat, season, seed, running, resetKey, freezeHour, showAll, onHud, onEnd, onEvent, storyPage };

  useEffect(() => {
    const mount = mountRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
    } catch (e) {
      setFailed(true);
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");
    
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(DAY);
    const camera = new THREE.PerspectiveCamera(55, 1.2, 0.1, 100);
    camera.position.set(2.8, 5.6, 10.2);
    camera.lookAt(0, 1.5, 0);

    // ---- 地面・ものさし ----
    const farGround = new THREE.Mesh(
      new THREE.CircleGeometry(60, 48),
      new THREE.MeshBasicMaterial({ color: 0x5e9f55 })
    );
    farGround.rotation.x = -Math.PI / 2;
    farGround.position.y = -0.02;
    scene.add(farGround);
    const groundMat = new THREE.MeshBasicMaterial({ color: 0x86c76e });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(6.8, 64), groundMat);
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);
    for (let r = 1; r <= 4; r += 1) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.02, r + 0.02, 64),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: r % 2 === 0 ? 0.75 : 0.35 })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.012;
      ring.visible = propsRef.current.storyPage == null;
      scene.add(ring);
    }
    const l1 = makeLabel("1m", { size: 76, color: "#17313a" }, 0.9);
    l1.position.set(2.1, 0.45, 0.2);
    l1.visible = propsRef.current.storyPage == null;
    scene.add(l1);
    const l2 = makeLabel("2m", { size: 76, color: "#17313a" }, 0.9);
    l2.position.set(4.1, 0.45, 0.2);
    l2.visible = propsRef.current.storyPage == null;
    scene.add(l2);

    // ---- 方角 ----
    [
      ["東", 6.9, 0],
      ["西", -6.9, 0],
      ["北", 0, -7.4],
      ["南", 0, 6.0]
    ].forEach(([t, x, z]) => {
      const s = makeLabel(t, { size: 120, color: "#b5361b" }, 1.15);
      s.position.set(x, 0.45, z);
      s.visible = propsRef.current.storyPage == null;
      scene.add(s);
    });

    // ---- 日よけ ----
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, CFG.canopyH, 12),
      new THREE.MeshLambertMaterial({ color: 0xd9472b })
    );
    pole.position.y = CFG.canopyH / 2;
    scene.add(pole);
    const canopy = new THREE.Mesh(
      new THREE.CylinderGeometry(CFG.canopyR, CFG.canopyR, 0.08, 40),
      new THREE.MeshLambertMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.5, depthWrite: false })
    );
    canopy.position.y = CFG.canopyH + 0.04;
    scene.add(canopy);

    // ---- かげ（円） ----
    const shadeDisc = new THREE.Mesh(
      new THREE.CircleGeometry(CFG.canopyR, 48),
      new THREE.MeshBasicMaterial({ color: 0x1b2a3a, transparent: true, opacity: 0.7, depthWrite: false })
    );
    shadeDisc.rotation.x = -Math.PI / 2;
    shadeDisc.position.y = 0.03;
    scene.add(shadeDisc);
    const shadeRing = new THREE.Mesh(
      new THREE.RingGeometry(CFG.canopyR - 0.07, CFG.canopyR, 48),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false })
    );
    shadeRing.rotation.x = -Math.PI / 2;
    shadeRing.position.y = 0.04;
    scene.add(shadeRing);

    // ---- いくさきの しるし ----
    const mark = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.32, 24),
      new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.95, depthWrite: false })
    );
    mark.rotation.x = -Math.PI / 2;
    mark.position.y = 0.05;
    mark.visible = false;
    scene.add(mark);

    // ---- 水 ----
    const waterMat = new THREE.MeshLambertMaterial({ color: 0x38a1ff });
    const waters = [];
    for (let i = 0; i < CFG.items; i += 1) {
      const g = new THREE.Group();
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), waterMat);
      drop.position.y = 0.3;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.34, 16), waterMat);
      tip.position.y = 0.62;
      const base = new THREE.Mesh(
        new THREE.RingGeometry(0.34, 0.44, 24),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false })
      );
      base.rotation.x = -Math.PI / 2;
      base.position.y = 0.045;
      g.add(drop, tip, base);
      scene.add(g);
      waters.push(g);
    }

    // ---- ガンジュー（ラボ共通の3Dモデル。大きさだけ ゲームに合わせる） ----
    const ganjuu = buildGanjuu();
    ganjuu.g.scale.setScalar(propsRef.current.storyPage == null ? 0.62 : 0.90);
    scene.add(ganjuu.g);
    // あついときの あせ（モデルの形は かえず、小さな水のつぶを そえる）
    const sweatMat = new THREE.MeshLambertMaterial({ color: 0x38a1ff });
    const sweat = [-0.42, 0.42].map((x) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), sweatMat);
      m.position.set(x, 0.3, 0.1);
      m.visible = false;
      ganjuu.head.add(m);
      return m;
    });
    let yaw = 0;
    let prevX = 0;
    let prevZ = 0;

    // ---- 太陽 ----
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 18), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    halo.scale.set(3.2, 3.2, 1);
    sun.add(halo);
    scene.add(sun);

    // ---- 光 ----
    const hemi = new THREE.HemisphereLight(0xffffff, 0x88aa77, 0.7);
    scene.add(hemi);
    const dirLight = new THREE.DirectionalLight(0xfff2cc, 0.9);
    scene.add(dirLight);

    // ---- 太陽の通り道 ----
    const arcGroup = new THREE.Group();
    scene.add(arcGroup);
    const dot = dotTexture();
    let arcKey = "";
    function rebuildArcs(latV, seasonV, all) {
      const key = `${latV}|${seasonV}|${all}`;
      if (key === arcKey) return;
      arcKey = key;
      while (arcGroup.children.length) {
        const c = arcGroup.children.pop();
        c.geometry.dispose();
        c.material.dispose();
      }
      const list = all ? ["summer", "equinox", "winter"] : [seasonV];
      list.forEach((s) => {
        const pts = [];
        for (let h = 3; h <= 21; h += 0.2) {
          const p = sunAt(latV, DECL[s], h);
          if (p.alt > -0.5) pts.push(...dirOf(p.alt, p.az).multiplyScalar(R).toArray());
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
        const isNow = s === seasonV;
        const m = new THREE.PointsMaterial({
          color: ARC_COLORS[s],
          size: isNow ? 0.3 : 0.2,
          map: dot,
          alphaTest: 0.5,
          transparent: true,
          opacity: isNow ? 1 : 0.65,
          sizeAttenuation: true
        });
        arcGroup.add(new THREE.Points(g, m));
      });
    }

    // ---- 大きさ ----
    function resize() {
      const w = mount.clientWidth || 300;
      const h = mount.clientHeight || 250;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = Math.max(46, Math.min(84, (2 * Math.atan(0.86 / aspect) * 180) / Math.PI));
      camera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ---- さわって うごかす ----
    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    let down = false;
    function aim(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit) && S) {
        const r = Math.hypot(hit.x, hit.z);
        const k = r > CFG.groundR ? CFG.groundR / r : 1;
        S.tx = hit.x * k;
        S.tz = hit.z * k;
      }
    }
    const dom = renderer.domElement;
    dom.style.touchAction = propsRef.current.storyPage == null ? "none" : "auto";
    const onDown = (e) => {
      if (!propsRef.current.running) return;
      down = true;
      try { dom.setPointerCapture(e.pointerId); } catch (err) { /* なくてもよい */ }
      aim(e);
    };
    const onMove = (e) => { if (down) aim(e); };
    const onUp = () => { down = false; };
    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);

    // キーボード（パソコン用）
    const keyState = { up: false, down: false, left: false, right: false };
    const KEYMAP = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
    const onKey = (v) => (e) => {
      const k = KEYMAP[e.key];
      if (!k) return;
      keyState[k] = v;
      if (propsRef.current.running) e.preventDefault();
    };
    const kd = onKey(true);
    const ku = onKey(false);
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);

    // ---- ループ ----
    const t0 = performance.now();
    let lastNow = t0;
    let raf = 0;
    let S = null;
    let lastReset = null;
    let endSent = false;
    let lastHud = 0;
    let lastStoryPage = null;
    const skyTmp = new THREE.Color();

    function frame() {
      raf = requestAnimationFrame(frame);
      const p = propsRef.current;
      const now = performance.now();
      const dt = Math.min(0.25, (now - lastNow) / 1000);
      lastNow = now;
      const t = (now - t0) / 1000;
      if (S === null || p.resetKey !== lastReset) {
        lastReset = p.resetKey;
        S = newState(p.seed, p.lat, p.season);
        endSent = false;
      }
      if (p.running && !S.done) {
        const keys = {
          x: (keyState.right ? 1 : 0) - (keyState.left ? 1 : 0),
          z: (keyState.down ? 1 : 0) - (keyState.up ? 1 : 0)
        };
        // 長い間あいたときも、細かく分けて進める
        for (let rem = dt; rem > 1e-6 && !S.done; rem -= 0.05) {
          const ev = step(S, Math.min(0.05, rem), p.lat, p.season, keys);
          if (p.onEvent) ev.forEach((x) => p.onEvent(x));
        }
        if (S.done && !endSent) {
          endSent = true;
          if (p.onEnd) p.onEnd({ kind: S.done, got: S.got });
        }
      }

      const hourShown = p.freezeHour != null ? p.freezeHour : S.hour;
      const story = p.storyPage != null;
      arcGroup.visible = !story;
      if (!story) rebuildArcs(p.lat, p.season, p.showAll);
      const { alt, az } = sunAt(p.lat, DECL[p.season], hourShown);
      const d = dirOf(alt, az);

      // 太陽・空
      sun.visible = alt > -1.5;
      sun.position.copy(d).multiplyScalar(R);
      dirLight.position.copy(d).multiplyScalar(10);
      dirLight.intensity = 0.95 * clamp01(alt / 18);
      hemi.intensity = 0.35 + 0.4 * clamp01((alt + 6) / 24);
      if (alt < 0) skyTmp.copy(NIGHT).lerp(DUSK, clamp01((alt + 9) / 9));
      else skyTmp.copy(DUSK).lerp(DAY, clamp01(alt / 9));
      scene.background.copy(skyTmp);
      const dim = 0.4 + 0.6 * clamp01((alt + 4) / 12);
      groundMat.color.setRGB(0.525 * dim, 0.78 * dim, 0.43 * dim);

      // かげ
      const c = shadeCenter(alt, az);
      shadeDisc.visible = !!c;
      shadeRing.visible = !!c;
      if (c) {
        shadeDisc.position.x = c.x;
        shadeDisc.position.z = c.z;
        shadeRing.position.x = c.x;
        shadeRing.position.z = c.z;
      }

      // お話だけの演出。S（ゲーム状態）を変えず、既存のモデルと庭を表示する。
      let shownX = S.px;
      let shownZ = S.pz;
      if (story) {
        const morning = sunAt(p.lat, DECL[p.season], 8);
        const firstShade = shadeCenter(morning.alt, morning.az) || { x: 0, z: 0 };
        const item = S.items[0];
        const pos = p.storyPage === 2 && item ? { x: item.x * 0.8, z: item.z * 0.8 }
          : p.storyPage === 3 ? (c || firstShade) : firstShade;
        shownX = pos.x;
        shownZ = pos.z;
        // 最初の2場面は同じ視点・同じ位置。かげの変化だけを見つけられる。
        if (lastStoryPage !== p.storyPage) {
          const focus = p.storyPage < 2 ? firstShade : pos;
          const k = p.storyPage < 2 ? 0.45 : 0.65;
          camera.position.set(focus.x * k + 2.8, 6.6, focus.z * k + 10.2);
          camera.lookAt(focus.x * k, 0.7, focus.z * k);
          lastStoryPage = p.storyPage;
        }
      }

      // ガンジュー：歩く向きを向いて、歩くあいだは足を動かす
      const mvx = S.px - prevX;
      const mvz = S.pz - prevZ;
      prevX = S.px;
      prevZ = S.pz;
      const moving = p.running && Math.hypot(mvx, mvz) > 0.0015;
      if (moving) {
        const want = Math.atan2(mvx, mvz);
        let diff = want - yaw;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        yaw += diff * Math.min(1, dt * 10);
      }
      animateRig(ganjuu, t, moving);
      const hotNow = p.running && S.heat < 40;
      const shake = hotNow && !moving ? Math.sin(t * 38) * 0.04 : 0;
      ganjuu.g.position.set(shownX + shake, 0, shownZ);
      ganjuu.g.rotation.y = yaw;
      sweat.forEach((m, i) => {
        m.visible = hotNow;
        if (hotNow) m.position.y = 0.3 + ((t * 1.6 + i * 0.5) % 1) * -0.25;
      });
      mark.visible = S.tx != null && p.running;
      if (mark.visible) {
        mark.position.x = S.tx;
        mark.position.z = S.tz;
        mark.scale.setScalar(1 + 0.15 * Math.sin(t * 8));
      }

      // 水
      waters.forEach((g, i) => {
        const it = S.items[i];
        g.visible = !!it && !it.got && (!story || p.storyPage >= 2);
        if (g.visible) {
          g.position.set(it.x, Math.sin(t * 2.4 + i) * 0.06, it.z);
          g.rotation.y = t * 1.5;
        }
      });

      if (p.onHud && t - lastHud > 0.12) {
        lastHud = t;
        p.onHud({ hour: hourShown, alt, heat: S.heat, got: S.got, shaded: S.shaded });
      }
      renderer.render(scene, camera);
    }
    frame();

    // 自動テスト用（?qa=1 のときだけ）。読むだけで、ゲームの中身は かえない。
    if (propsRef.current.storyPage == null && /[?&]qa=1/.test(window.location.search)) {
      window.__tida = {
        snap() {
          const p = propsRef.current;
          const { alt, az } = sunAt(p.lat, DECL[p.season], S.hour);
          const c = shadeCenter(alt, az);
          const pr = (x, z) => {
            const v = new THREE.Vector3(x, 0, z).project(camera);
            const r = renderer.domElement.getBoundingClientRect();
            return [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height];
          };
          return {
            hour: S.hour, heat: S.heat, got: S.got, done: S.done, shaded: S.shaded,
            shade: c ? { x: c.x, z: c.z, px: pr(c.x, c.z) } : null,
            items: S.items.filter((i) => !i.got).map((i) => ({ x: i.x, z: i.z, px: pr(i.x, i.z) })),
            player: { x: S.px, z: S.pz }
          };
        }
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      arcGroup.children.forEach((c) => {
        c.geometry.dispose();
        c.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="scene-wrap" ref={mountRef} role="img" aria-label={storyPage == null ? "庭の 日よけと かげと たいようの 3D 画面" : "ガンジューと にわの かげの おはなし"}>
      {failed && (
        <p className="scene-fail">この たんまつでは 3D が ひょうじ できません。ほかの ブラウザで ひらいてね。</p>
      )}
    </div>
  );
}
