import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export const M = c => new THREE.MeshLambertMaterial({ color: c })
export const glowM = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, fog: false, depthWrite: o === 1 })
export const ball = (r, c, p = [0, 0, 0], s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), M(c)); m.position.set(...p); if (s) m.scale.set(...s); return m }
export const box = (w, h, d, c, p = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(...p); return m }
export const rod = (r0, r1, h, c, p = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 10), M(c)); m.position.set(...p); return m }
export const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v) }
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// 空の グラデーション（上の色 → 下の色）
export function sky(scene, ...cols) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 256
  const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256)
  cols.forEach((v, i) => g.addColorStop(i / (cols.length - 1), v)); x.fillStyle = g; x.fillRect(0, 0, 4, 256)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  scene.background?.dispose?.(); scene.background = t
}
// 足もとの かげ
export const shade = (r, x, z, y = .03) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: 0x23304a, transparent: true, opacity: .16, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); return m }

// 見せたい はんい（横 w・高さ h の半分）が かならず 入る カメラ
export function aim(cam, { at, w, h, dir = [0, .2, 1] }) {
  const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), d = Math.max(w / (tan * cam.aspect), h / tan)
  const v = new THREE.Vector3(...dir).normalize().multiplyScalar(d)
  return { pos: new THREE.Vector3(...at).add(v), at: new THREE.Vector3(...at) }
}

// setup(scene, cam, lights) は { fit(aspect), frame(t, dt) } を返す
export function useScene(setup, onFail) {
  const host = useRef(null)
  useEffect(() => {
    const el = host.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true }) } catch (e) { onFail?.(); return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); el.appendChild(renderer.domElement)
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfe8f5)
    const cam = new THREE.PerspectiveCamera(40, 1, .1, 200)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xa08860, 2.2); scene.add(hemi)
    const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(3, 6, 4); scene.add(sun)
    const world = setup(scene, cam, { hemi, sun })
    const size = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h); cam.aspect = w / h; world.fit?.(cam.aspect); cam.updateProjectionMatrix() }
    const ro = new ResizeObserver(size); ro.observe(el); size()
    if (world.tap) renderer.domElement.addEventListener('pointerdown', e => {
      const r = renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster()
      ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam); world.tap(ray)
    })
    let raf, last = 0
    const loop = ms => { const t = ms / 1000, dt = Math.min(.1, t - last); last = t; world.frame(t, dt); renderer.render(scene, cam); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect()
      scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => m.dispose()) }); scene.background?.dispose?.()
      renderer.dispose(); renderer.forceContextLoss(); el.innerHTML = ''
    }
  }, [])
  return host
}
