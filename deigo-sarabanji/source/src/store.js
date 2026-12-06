import { useSyncExternalStore } from 'react'

export const START = [-8, 0, 9]

const init = () => ({
  scene: 'title', sub: null,
  g: { sero: 10, dopa: 0, oxy: 0 },
  task: { sleep: false, sun: 0, food: false, jump: 0 },
  solved: { harly: false, ganjuu: false, kagi: false },
  progress: { harly: null, ganjuu: null, kagi: null },
  mistakes: { c2: 0, c3: 0, c4: 0 },
  stars: {}, badges: [], newBadge: null,
  bloom: 0, night: false, fade: null, win: false,
  dialog: null, choice: null, toast: null, near: null, mini: null,
  fruits: [1, 1, 1, 1, 1],
  run: null, overload: false,
  future: null, promise: null, muted: false, overloaded: false
})

let state = init()
const subs = new Set()
const emit = () => subs.forEach(f => f())
const subscribe = cb => { subs.add(cb); return () => subs.delete(cb) }

export const get = () => state
export function set(p) {
  const patch = typeof p === 'function' ? p(state) : p
  if (!patch) return
  state = { ...state, ...patch }
  emit()
}
export function reset(keep = {}) { state = { ...init(), ...keep }; emit() }
export const useStore = () => useSyncExternalStore(subscribe, () => state)
// 文字列や数値など、変わったときだけ再描画したい値に使う
export const useSel = sel => useSyncExternalStore(subscribe, () => sel(state))

// 毎フレーム更新する値（React の再描画を起こさない）
export const rt = {
  pos: [...START], rotY: 0, input: { x: 0, y: 0 }, keys: {},
  jumpT: 0, sunAcc: 0, focus: null, nod: {}, hAnim: null,
  dominoT0: null, run: null, clock: 0, toastT: null, cheer: 0
}
