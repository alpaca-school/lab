/* アルパカすく〜るラボ 共通「このゲームのお話」「おとなの方へ」 v1.0（第2版 §13.4）
 * 使い方：
 *   <script src="../lab-common/lab-intro.js?v=20261204"></script>
 *   <script>LabIntro.init({
 *     start: "#start-btn",            // 最初に押す「はじめる」。1回目だけ、先に「お話」を出す（省略可）
 *     replay: "click",                // 「はじめる」を押し直す方法 "click"｜"pointer"
 *     adultAnchor: "#start-btn",      // この要素の後ろに「おとなの方へ」ボタンを置く
 *     adultClass: "",                 // ゲーム側のボタンの見た目に合わせるクラス（省略可）
 *     intro: { lead:[…], steps:[…], safe:"…" },
 *     adult: { lines:[…], note:"…" },
 *     autoIntro: false                // 「はじめる」が無いゲームは true（ひらいたときに1回出す）
 *   })</script>
 * 文の中の {漢字|かな} と 漢字《かな》 はルビになる。
 */
(function () {
  "use strict";

  // ── 音のロック解除（2026-12-04）────────────────────────────
  // iPhone では、ゲームの「スタート」を あとから再生（el.click）すると、
  // 本物のタップと みなされず BGM が鳴らないことがある。
  // そこで「はじめる ▶」の本物のタップの中で、
  //  1) すでにある AudioContext を resume し、
  //  2) 新しい AudioContext を1つ作って resume しておき、
  //     直後（2秒以内）にゲームが new AudioContext() したら、それを渡す。
  const NativeAC = window.AudioContext || window.webkitAudioContext;
  const liveACs = [];
  let primed = null, primedUntil = 0;
  if (NativeAC) {
    const Wrapped = function (opts) {
      if (primed && Date.now() < primedUntil && primed.state !== "closed") { const c = primed; primed = null; return c; }
      const c = opts === undefined ? new NativeAC() : new NativeAC(opts);
      liveACs.push(c); return c;
    };
    Wrapped.prototype = NativeAC.prototype;
    try { Object.setPrototypeOf(Wrapped, NativeAC); } catch (e) {}
    if (window.AudioContext) window.AudioContext = Wrapped;
    if (window.webkitAudioContext) window.webkitAudioContext = Wrapped;
  }
  function unlockAudioInGesture() {
    if (!NativeAC) return;
    liveACs.forEach(c => { try { if (c.state === "suspended") c.resume(); } catch (e) {} });
    try {
      const c = new NativeAC();
      const o = c.createOscillator(), g = c.createGain();
      g.gain.value = 0.0001; o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + 0.02);
      c.resume && c.resume();
      liveACs.push(c); primed = c; primedUntil = Date.now() + 2000;
    } catch (e) {}
  }
  const CSS = `
.lbi-ov{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));background:rgba(10,20,40,.55);font-family:"Hiragino Maru Gothic ProN","BIZ UDPGothic","Yu Gothic",system-ui,sans-serif}
.lbi-card{box-sizing:border-box;width:min(520px,100%);max-height:calc(var(--lbi-h,100dvh) - 24px);display:flex;flex-direction:column;background:#fffdf6;color:#23314a;border:3px solid #23314a;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:18px 18px 14px}
.lbi-k{align-self:center;font-size:13px;font-weight:800;color:#2b5aa8;background:#e8f0ff;border-radius:999px;padding:4px 12px;margin:0 0 6px}
.lbi-card h2{margin:0 0 8px;text-align:center;font-size:22px;line-height:1.4;color:#c4480d}
.lbi-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-size:16px;line-height:1.9;font-weight:700}
.lbi-body p{margin:0 0 10px}.lbi-body ol{margin:4px 0 10px 1.4em;padding:0}.lbi-body li{margin:3px 0}
.lbi-body .lbi-note{font-size:14px;color:#55627a}
.lbi-body ruby rt{font-size:.55em;font-weight:700}
.lbi-more{display:none;align-self:center;align-items:center;min-height:44px;margin:6px 0 0;padding:0 16px;font:inherit;font-size:14px;font-weight:800;background:#fff3c4;color:#3a2a00;border:2px solid #3a2a00;border-radius:999px;cursor:pointer}
.lbi-more.show{display:flex}
.lbi-nav{display:flex;gap:10px;margin-top:10px}
.lbi-nav button{flex:1;min-height:48px;font:inherit;font-size:17px;font-weight:800;border-radius:999px;border:2px solid #23314a;cursor:pointer;padding:0 12px}
.lbi-back{background:#fff;color:#23314a}.lbi-go{background:#1f9d55;color:#fff}
.lbi-adult{pointer-events:auto!important;position:relative;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;font:inherit;font-weight:800;cursor:pointer}
.lbi-adult.lbi-default{grid-column:1/-1;flex:0 0 auto;white-space:nowrap;max-width:100%;margin:10px auto 0;padding:0 18px;font-size:15px;background:rgba(255,255,255,.92);color:#23314a;border:2px solid #23314a;border-radius:999px}
@media (prefers-reduced-motion:no-preference){.lbi-ov{animation:lbi-in .2s ease-out}.lbi-more.show{animation:lbi-bob 1.2s ease-in-out infinite}}
@keyframes lbi-in{from{opacity:0}}@keyframes lbi-bob{50%{transform:translateY(3px)}}
@media (max-height:600px){.lbi-card{padding:14px 14px 10px}.lbi-card h2{font-size:20px}.lbi-body{font-size:15px;line-height:1.8}}`;

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function ruby(text) {
    return esc(text)
      .replace(/\{([^|{}]+)\|([^{}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>")
      .replace(/([一-鿿々〆ヶ]+)《([^》]+)》/g, "<ruby>$1<rt>$2</rt></ruby>");
  }

  let cfg = null, open = null, introSeen = false, replaying = false;

  function syncH() { const v = window.visualViewport; document.documentElement.style.setProperty("--lbi-h", Math.round(v ? v.height : innerHeight) + "px"); }

  function dialog({ k, title, html, buttons }) {
    if (open) return null;
    const focus = document.activeElement;
    const ov = document.createElement("div");
    ov.className = "lbi-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("data-lab-intro", "");
    ov.innerHTML = `<div class="lbi-card"><p class="lbi-k">${esc(k)}</p><h2>${ruby(title)}</h2><div class="lbi-body" tabindex="0">${html}</div><button type="button" class="lbi-more">▼ したに つづきが あるよ</button><div class="lbi-nav"></div></div>`;
    const nav = ov.querySelector(".lbi-nav"), body = ov.querySelector(".lbi-body"), more = ov.querySelector(".lbi-more");
    const others = [...document.body.children].filter(e => !e.inert && e.tagName !== "SCRIPT");
    const close = () => {
      if (!ov.isConnected) return;
      ov.remove(); others.forEach(e => (e.inert = false)); open = null;
      removeEventListener("keydown", onKey, true);
      focus && focus.focus && focus.focus({ preventScroll: true });
    };
    buttons.forEach(b => {
      const el = document.createElement("button");
      el.type = "button"; el.className = b.cls; el.innerHTML = ruby(b.label);
      el.addEventListener("click", () => { close(); b.then && b.then(); });
      nav.append(el);
    });
    const upd = () => more.classList.toggle("show", body.scrollHeight - body.clientHeight - body.scrollTop > 4);
    body.addEventListener("scroll", upd, { passive: true });
    more.addEventListener("click", () => body.scrollBy({ top: body.clientHeight * 0.8, behavior: "smooth" }));
    const onKey = e => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
    addEventListener("keydown", onKey, true);
    syncH(); document.body.append(ov); others.forEach(e => (e.inert = true));
    requestAnimationFrame(upd); setTimeout(upd, 300);
    nav.querySelector("button:last-child").focus({ preventScroll: true });
    open = { close };
    return open;
  }

  function showIntro(then) {
    const i = cfg.intro;
    const html = (i.lead || []).map(t => `<p>${ruby(t)}</p>`).join("") +
      (i.steps && i.steps.length ? `<ol>${i.steps.map(t => `<li>${ruby(t)}</li>`).join("")}</ol>` : "") +
      `<p>${ruby(i.safe || "まちがえても だいじょうぶ。{何回|なんかい}でも ためせるよ。")}</p>`;
    return dialog({
      k: "はじめに", title: i.title || "📖 このゲームの お{話|はなし}", html,
      buttons: [{ label: "◀ もどる", cls: "lbi-back" }, { label: then ? "はじめる ▶" : "とじる", cls: "lbi-go", then }]
    });
  }

  function showAdult() {
    const a = cfg.adult;
    const html = (a.lines || []).map(t => `<p>${ruby(t)}</p>`).join("") + (a.note ? `<p class="lbi-note">${ruby(a.note)}</p>` : "");
    return dialog({ k: "保護者・先生・まわりの おとなへ", title: "👪 おとなの{方|かた}へ", html, buttons: [{ label: "◀ もどる", cls: "lbi-go" }] });
  }

  function replay(el) {
    replaying = true;
    try {
      if (cfg.replay === "pointer") {
        const o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, pointerType: "touch" };
        el.dispatchEvent(new PointerEvent("pointerdown", o));
        el.dispatchEvent(new PointerEvent("pointerup", o));
      }
      el.click();
    } finally { replaying = false; }
  }

  let swallowUntil = 0;
  function intercept(e) {
    if (replaying || !cfg.start || !cfg.intro) return;
    const el = e.target.closest && e.target.closest(cfg.start);
    if (!el) return;
    if (e.type === "click" && Date.now() < swallowUntil) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (introSeen) return;
    e.stopImmediatePropagation(); // ゲーム側の「押し始め」で進まないようにする（preventDefault はしない＝iOSのタップを消さない）
    const trigger = cfg.replay === "pointer" ? "pointerdown" : "click";
    if (e.type !== trigger) return;
    e.preventDefault();
    introSeen = true; swallowUntil = Date.now() + 800;
    showIntro(() => { unlockAudioInGesture(); replay(el); });
  }

  function placeAdult() {
    if (!cfg.adult || document.querySelector(".lbi-adult")) return;
    const anchor = cfg.adultAnchor && document.querySelector(cfg.adultAnchor);
    if (!anchor) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lbi-adult " + (cfg.adultClass || "lbi-default");
    b.innerHTML = "👪 " + ruby("おとなの{方|かた}へ");
    b.addEventListener("click", e => { e.stopPropagation(); showAdult(); });
    anchor.insertAdjacentElement(cfg.adultWhere || "afterend", b);
  }

  function init(c) {
    cfg = c;
    const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
    ["pointerdown", "touchstart", "mousedown", "click"].forEach(t => document.addEventListener(t, intercept, { capture: true, passive: false }));
    const go = () => {
      placeAdult(); new MutationObserver(placeAdult).observe(document.body, { childList: true, subtree: true });
      // 「はじめる」が無いゲームは、ひらいたときに1回だけ「お話」を出す
      if (cfg.autoIntro && cfg.intro) setTimeout(() => { if (!introSeen && !open) { introSeen = true; showIntro(() => {}); } }, 700);
    };
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
    window.visualViewport && visualViewport.addEventListener("resize", syncH);
  }

  window.LabIntro = { init, showIntro: () => showIntro(null), showAdult };
})();
