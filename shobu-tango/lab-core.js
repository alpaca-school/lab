"use strict";

(() => {
  const state = {
    muted: false,
    audioContext: null
  };

  function syncVisualViewport() {
    const vv = window.visualViewport;
    if (vv && Math.abs((vv.scale || 1) - 1) > 0.01) return;
    const height = vv ? vv.height : window.innerHeight;
    if (!height) return;
    document.documentElement.style.setProperty("--app-height", Math.round(height) + "px");
  }

  function resetReadingScroll(screen) {
    if (!screen) return;
    const scroller = screen.querySelector("[data-reading-scroll]");
    if (scroller) scroller.scrollTop = 0;
    screen.scrollTop = 0;
  }

  function showScreen(id) {
    const next = document.getElementById(id);
    if (!next) throw new Error("Unknown screen: " + id);

    document.querySelectorAll("[data-screen]").forEach((screen) => {
      screen.classList.toggle("active", screen === next);
    });

    resetReadingScroll(next);

    requestAnimationFrame(() => {
      const heading = next.querySelector("h1,h2,[tabindex='-1']");
      if (heading && typeof heading.focus === "function") {
        heading.focus({ preventScroll: true });
      }
    });
  }

  function appendRubyNodes(parent, text) {
    const pattern = /([\u3040-\u30ff\u3400-\u9fff々〆ヵヶー]+)《([^》\n]+)》/g;
    let cursor = 0;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      if (match.index > cursor) {
        parent.appendChild(document.createTextNode(text.slice(cursor, match.index)));
      }

      const ruby = document.createElement("ruby");
      ruby.appendChild(document.createTextNode(match[1]));
      const rt = document.createElement("rt");
      rt.textContent = match[2];
      ruby.appendChild(rt);
      parent.appendChild(ruby);

      cursor = match.index + match[0].length;
    }

    if (cursor < text.length) {
      parent.appendChild(document.createTextNode(text.slice(cursor)));
    }
  }

  function renderRubyText(element, text, options = {}) {
    if (!element) return;
    element.replaceChildren();

    const container = options.budoux
      ? document.createElement("budoux-ja")
      : document.createDocumentFragment();

    String(text ?? "").split("\n").forEach((line, index) => {
      if (index > 0) container.appendChild(document.createElement("br"));
      appendRubyNodes(container, line);
    });

    element.appendChild(container);
  }

  function getAudioContext() {
    if (state.audioContext) return state.audioContext;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    state.audioContext = new AudioContextClass();
    return state.audioContext;
  }

  function beep(kind = "tap") {
    if (state.muted) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const frequencies = {
      tap: 420,
      start: 520,
      success: 660,
      error: 190
    };

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = kind === "error" ? "sawtooth" : "sine";
    osc.frequency.setValueAtTime(frequencies[kind] || frequencies.tap, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  function toggleMute(button) {
    state.muted = !state.muted;

    if (button) {
      button.setAttribute("aria-pressed", String(state.muted));
      button.setAttribute("aria-label", state.muted ? "音をオンにする" : "音をオフにする");
      const icon = button.querySelector("[aria-hidden='true']");
      if (icon) icon.textContent = state.muted ? "🔇" : "🔊";
    }

    if (!state.muted) beep("tap");
    return state.muted;
  }

  function registerServiceWorker(path = "./sw.js") {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(path).catch((error) => {
        console.warn("Service worker registration skipped:", error);
      });
    }, { once: true });
  }


  function isFullyVisible(element, padding = 0) {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    const vv = window.visualViewport;
    const width = vv ? vv.width : window.innerWidth;
    const height = vv ? vv.height : window.innerHeight;
    return rect.left >= padding && rect.top >= padding &&
      rect.right <= width - padding && rect.bottom <= height - padding;
  }

  function elementsOverlap(a, b, padding = 0) {
    if (!a || !b) return false;
    const A = a.getBoundingClientRect();
    const B = b.getBoundingClientRect();
    return !(
      A.right + padding <= B.left ||
      B.right + padding <= A.left ||
      A.bottom + padding <= B.top ||
      B.bottom + padding <= A.top
    );
  }

  function watchCollisions(pairs = [], onCollision) {
    const check = () => {
      pairs.forEach(([a, b, padding = 0]) => {
        const left = typeof a === "string" ? document.querySelector(a) : a;
        const right = typeof b === "string" ? document.querySelector(b) : b;
        if (elementsOverlap(left, right, padding) && typeof onCollision === "function") {
          onCollision(left, right);
        }
      });
    };
    const schedule = () => requestAnimationFrame(() => requestAnimationFrame(check));
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("orientationchange", schedule, { passive: true });
    schedule();
    return () => observer.disconnect();
  }


  function placeFloatingControl(control, options = {}) {
    const el = typeof control === "string" ? document.querySelector(control) : control;
    if (!el) return null;
    const placements = options.placements || ["bottom-left", "top-left", "bottom-right", "top-right"];
    const blockers = (options.blockers || []).map((item) =>
      typeof item === "string" ? document.querySelector(item) : item
    ).filter(Boolean);
    const padding = options.padding ?? 8;
    const collisionPadding = options.collisionPadding ?? 10;
    let chosen = placements[0];

    for (const placement of placements) {
      el.dataset.placement = placement;
      void el.offsetWidth;
      const blocked = !isFullyVisible(el, padding) ||
        blockers.some((blocker) => elementsOverlap(el, blocker, collisionPadding));
      if (!blocked) {
        chosen = placement;
        break;
      }
    }
    el.dataset.placement = chosen;
    return chosen;
  }

  function init() {
    syncVisualViewport();

    window.addEventListener("resize", syncVisualViewport, { passive: true });
    window.addEventListener("orientationchange", () => {
      window.setTimeout(syncVisualViewport, 120);
    }, { passive: true });

    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", syncVisualViewport, { passive: true });
    }
  }

  // 吹き出しは 一度に 1つ。2つ以上の せりふは タップで 次へ。話す人の 立ち姿を 出す
  // lines: [{ name, text, img, right }]
  function talk(root, lines) {
    const fig = root.querySelector(".lab-talk-fig");
    const bubble = root.querySelector(".lab-talk-bubble");
    const many = lines.length > 1;
    let index = 0;
    const draw = () => {
      const line = lines[index];
      root.classList.toggle("is-right", !!line.right);
      fig.src = line.img;
      fig.alt = line.name.replace(/《[^》]*》|\u200b/g, "");
      const name = document.createElement("b");
      name.className = "lab-talk-name";
      renderRubyText(name, line.name);
      const text = document.createElement("span");
      renderRubyText(text, line.text);
      bubble.replaceChildren(name, text);
      if (many) {
        // 続きがあることが 分かるように、ふきだしの 中に 大きな ボタンを 置く
        const next = document.createElement("button");
        next.type = "button";
        const more = index + 1 < lines.length;
        next.className = more ? "lab-talk-next" : "lab-talk-next is-last";
        const label = document.createElement("span");
        renderRubyText(label, more ? `つづきを \u200b読《よ》む ▶` : `↺ はじめから`);
        next.append(label);
        next.onclick = (event) => { event.stopPropagation(); bubble.onclick(); };
        bubble.append(next);
      }
    };
    bubble.classList.toggle("is-tappable", many);
    bubble.setAttribute("role", "status");
    const step = () => {
      if (!many) return;
      index = (index + 1) % lines.length;
      draw();
    };
    bubble.onclick = step;
    draw();
  }

  window.LabCore = Object.freeze({
    talk,
    init,
    showScreen,
    renderRubyText,
    beep,
    toggleMute,
    registerServiceWorker,
    syncVisualViewport,
    isFullyVisible,
    placeFloatingControl,
    elementsOverlap,
    watchCollisions
  });
})();
