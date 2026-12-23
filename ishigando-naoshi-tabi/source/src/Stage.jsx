import { useEffect, useRef, useState } from 'react';
import { FONT, TOOLS, MAJI_WORDS, STAGES } from './data.js';
import { sfx, initAudio, vib } from './sfx.js';
import { MajiArt, Scene } from './Art.jsx';
import { Shizu } from './Chars.jsx';
import { T } from './ruby.jsx';
import { PHOTO_STONE } from './photoStone.js';
import { HomeIcon, MuteBtn } from './Screens.jsx';

// ---- 論理座標（canvas 300x420） ----
const W = 300;
const H = 420;
const CX = 150;
const CY = [110, 212, 314];
const GS = 104;
const CHARS = ['石', '敢', '當']; // kanji-ok：石に彫る字（ゲームの絵）

// ひびわれ（ステージ4）
const CRACKS = [
  [[84, 40], [104, 92], [92, 140], [128, 196], [112, 262], [150, 330], [138, 396]],
  [[226, 58], [206, 120], [230, 176], [196, 244], [214, 318], [200, 396]],
  [[104, 92], [70, 124]],
  [[196, 244], [158, 266]],
];

const rng = (seed) => {
  let s = seed * 9301 + 49297;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

function mk(dpr) {
  const c = document.createElement('canvas');
  c.width = W * dpr;
  c.height = H * dpr;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  return [c, x];
}

function glyph(x, ch, i, fill, off = 0) {
  x.font = `900 ${GS}px ${FONT}`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = fill;
  x.fillText(ch, CX + off, CY[i] + off);
}

function carved(dpr, chars, idxs) {
  const [c, x] = mk(dpr);
  idxs.forEach((i) => {
    glyph(x, chars[i], i, 'rgba(255,255,255,.6)', 2.2);
    glyph(x, chars[i], i, '#2b2723', 0);
  });
  return c;
}

function sampleMask(c, x, dpr) {
  const data = x.getImageData(0, 0, W * dpr, H * dpr).data;
  const pts = [];
  for (let yy = 0; yy < H; yy += 4) {
    for (let xx = 0; xx < W; xx += 4) {
      const px = Math.floor(xx * dpr);
      const py = Math.floor(yy * dpr);
      if (data[(py * W * dpr + px) * 4 + 3] > 128) pts.push(xx, yy);
    }
  }
  return { c, pts, cov: new Uint8Array(pts.length / 2), n: pts.length / 2, hit: 0 };
}

function makeMask(dpr, chars, idxs) {
  const [c, x] = mk(dpr);
  idxs.forEach((i) => {
    glyph(x, chars[i], i, '#000');
    x.lineWidth = 5;
    x.lineJoin = 'round';
    x.strokeStyle = '#000';
    x.strokeText(chars[i], CX, CY[i]);
  });
  return sampleMask(c, x, dpr);
}

function pathPath(x, line) {
  x.beginPath();
  line.forEach(([px, py], k) => (k ? x.lineTo(px, py) : x.moveTo(px, py)));
}

function makeCrackMask(dpr) {
  const [c, x] = mk(dpr);
  x.lineWidth = 22;
  x.lineJoin = 'round';
  x.lineCap = 'round';
  x.strokeStyle = '#000';
  CRACKS.forEach((l) => {
    pathPath(x, l);
    x.stroke();
  });
  return sampleMask(c, x, dpr);
}

function makeCrackArt(dpr) {
  const [c, x] = mk(dpr);
  x.lineJoin = 'round';
  x.lineCap = 'round';
  CRACKS.forEach((l) => {
    pathPath(x, l);
    x.strokeStyle = 'rgba(255,255,255,.55)';
    x.lineWidth = 3;
    x.save();
    x.translate(2, 2);
    x.stroke();
    x.restore();
    pathPath(x, l);
    x.strokeStyle = '#2f2a22';
    x.lineWidth = 4.5;
    x.stroke();
  });
  return c;
}

function markCov(m, x, y, r) {
  const r2 = r * r;
  for (let k = 0; k < m.n; k++) {
    if (m.cov[k]) continue;
    const dx = m.pts[2 * k] - x;
    const dy = m.pts[2 * k + 1] - y;
    if (dx * dx + dy * dy <= r2) {
      m.cov[k] = 1;
      m.hit++;
    }
  }
}

function drawBody(x) {
  const g = x.createLinearGradient(55, 24, 245, 400);
  g.addColorStop(0, '#d3cdbf');
  g.addColorStop(0.5, '#b5afa1');
  g.addColorStop(1, '#928c7e');
  x.beginPath();
  x.moveTo(55, 400);
  x.lineTo(55, 52);
  x.quadraticCurveTo(55, 24, 83, 24);
  x.lineTo(217, 24);
  x.quadraticCurveTo(245, 24, 245, 52);
  x.lineTo(245, 400);
  x.closePath();
  x.fillStyle = g;
  x.fill();
  x.lineWidth = 4;
  x.strokeStyle = '#6a655a';
  x.stroke();
  const r = rng(3);
  x.save();
  x.clip();
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '60,55,45'},${0.05 + r() * 0.12})`;
    x.beginPath();
    x.arc(55 + r() * 190, 24 + r() * 376, 0.8 + r() * 2.6, 0, 7);
    x.fill();
  }
  x.fillStyle = 'rgba(255,255,255,.2)';
  x.fillRect(58, 30, 10, 370);
  x.fillStyle = 'rgba(0,0,0,.13)';
  x.fillRect(232, 30, 10, 370);
  x.restore();
}

// 写真の石（ステージ1）：石のかたちで切りぬいて、写真をはめこむ
function drawPhotoBody(x, img) {
  x.save();
  x.beginPath();
  x.moveTo(55, 400);
  x.lineTo(55, 52);
  x.quadraticCurveTo(55, 24, 83, 24);
  x.lineTo(217, 24);
  x.quadraticCurveTo(245, 24, 245, 52);
  x.lineTo(245, 400);
  x.closePath();
  x.clip();
  x.drawImage(img, 55, 24, 190, 376);
  x.restore();
  x.beginPath();
  x.moveTo(55, 400);
  x.lineTo(55, 52);
  x.quadraticCurveTo(55, 24, 83, 24);
  x.lineTo(217, 24);
  x.quadraticCurveTo(245, 24, 245, 52);
  x.lineTo(245, 400);
  x.lineWidth = 4;
  x.strokeStyle = '#6a655a';
  x.stroke();
}

function makeCells(seed, thr) {
  const r = rng(seed);
  const ph = [r() * 6, r() * 6, r() * 6];
  const cols = ['#5d4a30', '#4f6b34', '#6a5538', '#46391f'];
  const cells = [];
  for (let cy = 0; cy < 32; cy++) {
    for (let cx = 0; cx < 16; cx++) {
      const x = 54 + cx * 12 + 6;
      const y = 24 + cy * 12 + 6;
      const nz = (Math.sin(x * 0.045 + ph[0]) + Math.sin(y * 0.037 + ph[1]) + Math.sin((x + y) * 0.03 + ph[2])) / 3;
      const onChars = Math.abs(x - 150) < 62 && y > 55 && y < 365;
      const v = nz * 0.5 + 0.5 + (onChars ? 0.2 : 0) + (y / 420) * 0.16 + r() * 0.18;
      if (v > thr) {
        cells.push({
          x: x + (r() - 0.5) * 6,
          y: y + (r() - 0.5) * 6,
          r: 8 + r() * 5,
          dirt: 1,
          wet: false,
          col: cols[Math.floor(r() * 4)],
        });
      }
    }
  }
  return cells;
}

export default function Stage({ index, stage, fixed, onDone, muted, onMute, onHome }) {
  const cvRef = useRef(null);
  const fieldRef = useRef(null);
  const apiRef = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const flashTimer = useRef(0);
  const total = STAGES.length;

  const [box, setBox] = useState({ w: 300, h: 420 });
  const [tool, setTool] = useState(stage.tools[0]);
  const toolRef = useRef(stage.tools[0]);
  const [prog, setProg] = useState(0);
  const [base, setBase] = useState('まず みずを かけよう！');
  const [flash, setFlash] = useState(null);
  const [needed, setNeeded] = useState(null);
  const [gone, setGone] = useState([false, false, false]);
  const [done, setDone] = useState(false);
  const [finger, setFinger] = useState(index === 0);
  const [stars, setStars] = useState(3);
  const [askHome, setAskHome] = useState(false);

  const say = (t, ms = 2600) => {
    setFlash(t);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(null), ms);
  };

  // 画面サイズに合わせて canvas の見た目の大きさを決める
  useEffect(() => {
    const el = fieldRef.current;
    const fit = () => {
      const r = el.getBoundingClientRect();
      const s = Math.min((r.width * 0.96) / W, (r.height * 0.78) / H);
      setBox({ w: Math.round(W * s), h: Math.round(H * s) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cv = cvRef.current;
    cv.width = W * dpr;
    cv.height = H * dpr;
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const kind = stage.kind;
    const wi = stage.wrongIdx ?? 0;
    const wch = stage.wrongCh ?? '右'; // kanji-ok：まちがい字（ゲームの絵）
    const WR = CHARS.slice();
    WR[wi] = wch;
    const hasDirt = kind === 'dirt' || kind === 'finale';
    const hasWrong = kind === 'wrong' || kind === 'finale';
    const rest = [0, 1, 2].filter((k) => k !== wi);

    const st = {
      kind,
      phase: kind === 'wrong' ? 'find' : kind === 'finale' ? 'dirt' : 'main',
      mistakes: 0,
      seen: new Set(),
      down: false,
      last: null,
      done: false,
      doneT: 0,
      parts: [],
      lastHint: -99999,
      flashI: -1,
      flashT: 0,
      wig: false,
      wrongTaps: 0,
      prog: 0,
    };
    const [bodyC, bodyX] = mk(dpr);
    drawBody(bodyX);
    st.body = bodyC;
    // 写真のステージは、字が写真にもう彫ってあるので、絵の字は重ねない
    st.carvedAll = stage.photo ? mk(dpr)[0] : carved(dpr, CHARS, [0, 1, 2]);
    let photoAlive = true;
    if (stage.photo) {
      const img = new Image();
      img.onload = () => {
        if (!photoAlive) return;
        bodyX.setTransform(dpr, 0, 0, dpr, 0, 0);
        bodyX.clearRect(0, 0, W, H);
        drawPhotoBody(bodyX, img);
      };
      img.src = PHOTO_STONE;
    }
    const [inkC, inkX] = mk(dpr);
    const [tmpC, tmpX] = mk(dpr);
    const [scrC, scrX] = mk(dpr);

    if (hasDirt) st.cells = makeCells(11 + index, kind === 'finale' ? 0.68 : 0.62);
    if (kind === 'faded') st.maskAll = makeMask(dpr, CHARS, [0, 1, 2]);
    if (kind === 'crack') {
      st.crackArt = makeCrackArt(dpr);
      st.maskCrack = makeCrackMask(dpr);
    }
    if (hasWrong) {
      st.carvedWrong = carved(dpr, WR, [0, 1, 2]);
      st.carvedWrongOne = carved(dpr, WR, [wi]);
      st.carvedRest = carved(dpr, CHARS, rest);
      st.carvedOne = carved(dpr, CHARS, [wi]);
      st.maskWrongOne = makeMask(dpr, WR, [wi]);
      st.maskRightOne = makeMask(dpr, CHARS, [wi]);
    }
    st.total = st.cells ? st.cells.length : 0;
    window.__ishi = st; // 動作確認用

    const remainRatio = () => (st.cells ? st.cells.filter((c) => c.dirt > 0).length / st.total : 0);
    const cov = (m) => Math.min(1, m.hit / m.n / 0.88);

    // ---------- 進み具合 ----------
    const calcProg = () => {
      let p = 0;
      if (kind === 'dirt') p = 1 - remainRatio();
      else if (kind === 'faded') p = st.maskAll.hit / st.maskAll.n;
      else if (kind === 'crack') p = Math.min(1, st.maskCrack.hit / st.maskCrack.n / 0.88);
      else if (kind === 'wrong') {
        if (st.phase === 'find') p = 0.1;
        else if (st.phase === 'scrape') p = 0.15 + 0.45 * cov(st.maskWrongOne);
        else p = 0.6 + 0.4 * cov(st.maskRightOne);
      } else if (st.phase === 'dirt') p = 0.4 * (1 - remainRatio());
      else if (st.phase === 'find') p = 0.42;
      else if (st.phase === 'scrape') p = 0.45 + 0.25 * cov(st.maskWrongOne);
      else p = 0.7 + 0.3 * cov(st.maskRightOne);
      return Math.max(0, Math.min(1, p));
    };

    const updateBase = () => {
      let b = '';
      let n = null;
      const dirtPhase = kind === 'dirt' || (kind === 'finale' && st.phase === 'dirt');
      if (dirtPhase) {
        const wetRemain = st.cells.some((c) => c.dirt > 0 && c.wet);
        b = wetRemain ? 'たわしで ごしごし こすろう！' : 'まず みずを かけよう！';
        n = wetRemain ? 'brush' : 'water';
      } else if (kind === 'faded') {
        b = 'すみふでで、かすれた 字《じ》を なぞろう！';
        n = 'ink';
      } else if (kind === 'crack') {
        b = 'しっくいで、ひびを なぞって うめよう！';
        n = 'trowel';
      } else if (st.phase === 'find') {
        b = 'おてほんと 見《み》くらべて、ちがう 字《じ》を タップ！';
      } else if (st.phase === 'scrape') {
        b = 'のみで まちがいの 字《じ》を けずろう！';
        n = 'chisel';
      } else {
        b = 'すみふでで、正《ただ》しい 字《じ》を なぞろう！';
        n = 'ink';
      }
      setBase(b);
      setNeeded(n);
    };

    const burst = (x, y, n, kindP) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.28;
        const s = 40 + Math.random() * 90;
        st.parts.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 40,
          life: 0,
          max: 0.7 + Math.random() * 0.6,
          k: kindP,
          size: 3 + Math.random() * 4,
        });
      }
    };

    const hint = (text) => {
      const now = performance.now();
      if (now - st.lastHint < 2500) return;
      st.lastHint = now;
      st.mistakes++;
      sfx.wrong();
      // 案内役のコメントは控えめに（第2版 §13.3）：同じヒントは1つの石で1回だけ話す
      if (!st.seen.has(text)) {
        st.seen.add(text);
        say(text);
      }
    };

    const finish = () => {
      if (st.done) return;
      st.done = true;
      st.doneT = performance.now();
      const m = st.mistakes;
      const s = m <= 1 ? 3 : m <= 4 ? 2 : 1;
      setStars(s);
      setDone(true);
      setProg(100);
      setGone([true, true, true]);
      sfx.done();
      vib([30, 40, 70]);
      burst(150, 200, 46, 'spark');
      setTimeout(() => doneRef.current(s), 1900);
    };

    const afterChange = () => {
      const p = calcProg();
      st.prog = p;
      const pc = Math.round(p * 100);
      setProg((old) => (st.done ? 100 : Math.max(old, pc)));
      setGone((g) => [g[0] || p >= 0.34, g[1] || p >= 0.67, g[2]]);
      updateBase();
    };

    // ---------- 道具ごとの動き ----------
    const dirtAt = (x, y) => {
      const t = toolRef.current;
      if (t === 'water') {
        let n = 0;
        for (const c of st.cells) {
          if (c.dirt > 0 && !c.wet && (c.x - x) ** 2 + (c.y - y) ** 2 < 24 * 24) {
            c.wet = true;
            n++;
          }
        }
        if (Math.random() < 0.5) burst(x, y, 1, 'drop');
        sfx.water();
        return n > 0;
      }
      if (t === 'brush') {
        let removed = 0;
        let dry = false;
        for (const c of st.cells) {
          if (c.dirt > 0 && (c.x - x) ** 2 + (c.y - y) ** 2 < 22 * 22) {
            if (c.wet) {
              c.dirt = Math.max(0, c.dirt - 0.55);
              removed++;
            } else dry = true;
          }
        }
        if (removed) {
          if (Math.random() < 0.6) burst(x, y, 1, 'bubble');
          sfx.scrub();
        } else if (dry) hint('かわいてて おちないよ。みずを かけてね！');
        return removed > 0;
      }
      return false;
    };

    // すみふで・しっくいなど「なぞる」道具
    const paintAt = (x, y, mask, needTool, color, r, needText, sfxName) => {
      if (toolRef.current !== needTool) {
        if (needTool === 'ink' && toolRef.current === 'chisel') hint('のみは まちがいを けずる どうぐだよ');
        else hint(needText);
        return false;
      }
      inkX.fillStyle = color;
      inkX.beginPath();
      inkX.arc(x, y, r, 0, 7);
      inkX.fill();
      markCov(mask, x, y, r);
      sfx[sfxName]();
      return true;
    };

    const finishDirt = () => {
      st.cells.forEach((c) => {
        if (c.dirt > 0) burst(c.x, c.y, 1, 'bubble');
        c.dirt = 0;
      });
      if (kind === 'dirt') {
        finish();
        return;
      }
      // ボス戦：よごれが落ちたら、まちがい字が見えてくる
      st.phase = 'find';
      sfx.ok();
      vib(20);
      burst(CX, 210, 22, 'spark');
      say('ぴかぴか！ でも… 字《じ》が なんか へん？');
    };

    const applyAt = (x, y) => {
      if (st.done) return;
      let changed = false;
      const ph = st.phase;
      if (ph === 'dirt' || kind === 'dirt') changed = dirtAt(x, y);
      else if (kind === 'faded') changed = paintAt(x, y, st.maskAll, 'ink', '#1b1715', 15, 'ここは すみふでを つかおう！', 'ink');
      else if (kind === 'crack') changed = paintAt(x, y, st.maskCrack, 'trowel', '#f6f1e4', 13, 'ひびは しっくいの こてで うめよう！', 'scrub');
      else if (ph === 'scrape') {
        if (toolRef.current !== 'chisel') {
          hint('まちがいの 字《じ》は、のみで けずろう！');
        } else {
          scrX.fillStyle = '#fff';
          scrX.beginPath();
          scrX.arc(x, y, 16, 0, 7);
          scrX.fill();
          markCov(st.maskWrongOne, x, y, 16);
          if (Math.random() < 0.7) burst(x, y, 1, 'chip');
          sfx.chip();
          changed = true;
          if (st.maskWrongOne.hit / st.maskWrongOne.n >= 0.88) {
            st.phase = 'trace';
            sfx.ok();
            vib(20);
            burst(CX, CY[wi], 14, 'chip');
            say('きれいに けずれた！ つぎは 正《ただ》しい 字《じ》を すみで！');
          }
        }
      } else if (ph === 'trace') {
        changed = paintAt(x, y, st.maskRightOne, 'ink', '#1b1715', 15, 'ここは すみふでを つかおう！', 'ink');
      }
      if (changed) {
        afterChange();
        if (st.phase === 'dirt' || kind === 'dirt') {
          if (remainRatio() <= 0.06) {
            finishDirt();
            afterChange();
          }
        }
        if (kind === 'faded' && st.maskAll.hit / st.maskAll.n >= 0.9) finish();
        if (kind === 'crack' && st.maskCrack.hit / st.maskCrack.n >= 0.88) finish();
        if (hasWrong && st.phase === 'trace' && st.maskRightOne.hit / st.maskRightOne.n >= 0.88) finish();
      }
    };

    const stroke = (a, b) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy);
      const n = Math.max(1, Math.ceil(d / 5));
      for (let k = 1; k <= n; k++) applyAt(a.x + (dx * k) / n, a.y + (dy * k) / n);
    };

    const local = (e) => {
      const r = cv.getBoundingClientRect();
      return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * H) / r.height };
    };

    const down = (e) => {
      initAudio();
      setFinger(false);
      const p = local(e);
      st.down = true;
      st.last = p;
      if (hasWrong && st.phase === 'find') {
        const i = Math.floor((p.y - (CY[0] - 51)) / 102);
        if (Math.abs(p.x - CX) < 75 && i >= 0 && i <= 2) {
          if (i === wi) {
            st.phase = 'scrape';
            sfx.ok();
            vib(20);
            st.flashI = wi;
            st.flashT = performance.now();
            st.wig = false;
            say(`そう！ 「${wch === '右' ? '右《みぎ》' : '富《ふ》'}」が まちがい。のみを えらんでね`); // kanji-ok：ルビつきの表示
            afterChange();
          } else {
            st.mistakes++;
            st.wrongTaps++;
            sfx.wrong();
            st.flashI = i;
            st.flashT = performance.now();
            say('そこは あってるよ。おてほんと 見《み》くらべてみよう');
            if (st.wrongTaps >= 2) st.wig = true;
          }
        }
        return;
      }
      applyAt(p.x, p.y);
    };
    const move = (e) => {
      if (!st.down) return;
      const p = local(e);
      stroke(st.last, p);
      st.last = p;
    };
    const up = () => {
      st.down = false;
    };
    apiRef.current = { down, move, up };

    afterChange();
    setProg(0);

    // ---------- 描画 ----------
    const composeInk = (mask) => {
      tmpX.globalCompositeOperation = 'source-over';
      tmpX.clearRect(0, 0, W, H);
      tmpX.drawImage(inkC, 0, 0, W, H);
      tmpX.globalCompositeOperation = 'destination-in';
      tmpX.drawImage(mask.c, 0, 0, W, H);
      tmpX.globalCompositeOperation = 'source-over';
      ctx.drawImage(tmpC, 0, 0, W, H);
    };

    const drawCells = () => {
      for (const c of st.cells) {
        if (c.dirt <= 0) continue;
        const rr = c.r * (0.55 + 0.45 * c.dirt);
        ctx.globalAlpha = Math.min(1, c.dirt * 1.25);
        ctx.fillStyle = c.col;
        ctx.beginPath();
        ctx.arc(c.x, c.y, rr, 0, 7);
        ctx.fill();
        if (c.wet) {
          ctx.fillStyle = 'rgba(15,30,60,.38)';
          ctx.beginPath();
          ctx.arc(c.x, c.y, rr, 0, 7);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.4)';
          ctx.beginPath();
          ctx.arc(c.x - rr * 0.3, c.y - rr * 0.3, rr * 0.28, 0, 7);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    let prev = performance.now();
    let raf = 0;
    const draw = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      ctx.clearRect(0, 0, W, H);
      if (st.done) {
        const t = (now - st.doneT) / 1000;
        const g = ctx.createRadialGradient(CX, 210, 20, CX, 210, 200);
        g.addColorStop(0, `rgba(255,228,120,${0.75 * Math.min(1, t * 2)})`);
        g.addColorStop(1, 'rgba(255,228,120,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.fillStyle = 'rgba(0,0,0,.22)';
      ctx.beginPath();
      ctx.ellipse(150, 404, 112, 14, 0, 0, 7);
      ctx.fill();
      ctx.drawImage(st.body, 0, 0, W, H);

      if (st.done) {
        ctx.drawImage(st.carvedAll, 0, 0, W, H);
      } else if (kind === 'dirt') {
        ctx.drawImage(st.carvedAll, 0, 0, W, H);
        drawCells();
      } else if (kind === 'faded') {
        ctx.globalAlpha = 0.17;
        ctx.drawImage(st.carvedAll, 0, 0, W, H);
        ctx.globalAlpha = 1;
        composeInk(st.maskAll);
      } else if (kind === 'crack') {
        ctx.drawImage(st.carvedAll, 0, 0, W, H);
        ctx.drawImage(st.crackArt, 0, 0, W, H);
        composeInk(st.maskCrack);
      } else if (st.phase === 'dirt') {
        ctx.drawImage(st.carvedWrong, 0, 0, W, H);
        drawCells();
      } else if (st.phase === 'find') {
        const wig = st.wig ? Math.sin(now / 45) * 3 : 0;
        ctx.drawImage(st.carvedRest, 0, 0, W, H);
        ctx.drawImage(st.carvedWrongOne, wig, 0, W, H);
        if (now - st.flashT < 500 && st.flashI >= 0 && st.flashI !== wi) {
          ctx.fillStyle = `rgba(230,70,70,${0.35 * (1 - (now - st.flashT) / 500)})`;
          ctx.fillRect(CX - 62, CY[st.flashI] - 52, 124, 104);
        }
      } else if (st.phase === 'scrape') {
        ctx.drawImage(st.carvedRest, 0, 0, W, H);
        tmpX.globalCompositeOperation = 'source-over';
        tmpX.clearRect(0, 0, W, H);
        tmpX.drawImage(st.carvedWrongOne, 0, 0, W, H);
        tmpX.globalCompositeOperation = 'destination-out';
        tmpX.drawImage(scrC, 0, 0, W, H);
        tmpX.globalCompositeOperation = 'source-over';
        ctx.drawImage(tmpC, 0, 0, W, H);
      } else {
        ctx.drawImage(st.carvedRest, 0, 0, W, H);
        ctx.globalAlpha = 0.2;
        ctx.drawImage(st.carvedOne, 0, 0, W, H);
        ctx.globalAlpha = 1;
        composeInk(st.maskRightOne);
      }

      // つぶつぶ
      for (let i = st.parts.length - 1; i >= 0; i--) {
        const p = st.parts[i];
        p.life += dt;
        if (p.life > p.max) {
          st.parts.splice(i, 1);
          continue;
        }
        p.vy += (p.k === 'spark' ? 60 : 220) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const a = 1 - p.life / p.max;
        ctx.globalAlpha = a;
        if (p.k === 'drop') {
          ctx.fillStyle = '#5aa8f0';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, 7);
          ctx.fill();
        } else if (p.k === 'bubble') {
          ctx.strokeStyle = '#fff';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, 7);
          ctx.stroke();
        } else if (p.k === 'chip') {
          ctx.fillStyle = '#8d8778';
          ctx.fillRect(p.x, p.y, 4, 4);
        } else {
          ctx.fillStyle = '#ffd24a';
          ctx.font = `${10 + p.size * 2}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('✦', p.x, p.y);
        }
        ctx.globalAlpha = 1;
      }
      if (st.done) {
        const t = (now - st.doneT) / 1000;
        if (t < 1.3) {
          ctx.strokeStyle = `rgba(255,214,80,${1 - t / 1.3})`;
          ctx.lineWidth = 10 * (1 - t / 1.3) + 2;
          ctx.beginPath();
          ctx.arc(CX, 210, 60 + t * 190, 0, 7);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      photoAlive = false;
      cancelAnimationFrame(raf);
      clearTimeout(flashTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (k) => {
    initAudio();
    sfx.tap();
    toolRef.current = k;
    setTool(k);
  };

  const msg = flash ?? base;
  const nStone = index + 1;
  const showRef = (stage.kind === 'wrong' || stage.kind === 'finale') && !done;

  return (
    <div className="screen stage">
      <header className="hud">
        <div className="hud-l">
          <div className="hud-title">
            <T>{'石敢當《いしがんとう》'}</T> {nStone}/{total}
          </div>
          <div className="hud-sub">{stage.nameRuby ? <T>{stage.nameRuby}</T> : stage.name}</div>
        </div>
        <div className="hud-dots">
          {STAGES.map((_, k) => (
            <i key={k} className={k < index ? 'ok' : k === index ? 'now' : ''} />
          ))}
        </div>
        <button type="button" className="mute home" aria-label="タイトルがめんに もどる" onClick={() => setAskHome(true)}>
          <HomeIcon />
        </button>
        <MuteBtn muted={muted} onMute={onMute} />
      </header>
      <div className="bar">
        <i style={{ width: `${prog}%` }} />
      </div>

      <div className="field" ref={fieldRef}>
        <Scene stage={index} fixed={fixed + (done ? 1 : 0)} total={total} />

        <div className="mj-layer">
          {[0, 1, 2].map((k) => (
            <div
              key={k}
              className={`maji slot${k} ${stage.maji[k] === 'ufu' ? 'big' : ''} ${gone[k] ? 'leaving' : ''}`}
              style={{ animationDelay: `${k * 0.4}s` }}
            >
              <div className="maji-body">
                <MajiArt kind={stage.maji[k]} />
              </div>
              {gone[k] && <div className="word">{MAJI_WORDS[k]}</div>}
            </div>
          ))}
        </div>

        <canvas
          ref={cvRef}
          className="stone"
          style={{ width: box.w, height: box.h }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            apiRef.current?.down(e);
          }}
          onPointerMove={(e) => apiRef.current?.move(e)}
          onPointerUp={() => apiRef.current?.up()}
          onPointerCancel={() => apiRef.current?.up()}
        />

        <div className="gan-wrap">
          <Shizu size={52} cheer={done} />
          <div className="bubble" key={msg}>
            <T>{done ? 'なおったよ！ ありがとう！' : msg}</T>
          </div>
        </div>

        {showRef && (
          <div className="ref-card">
            <div className="ref-t">おてほん</div>
            <div className="ref-c" style={{ fontFamily: FONT }}>
              石敢當{/* kanji-ok：おてほんの お手本の字（ゲームの絵） */}
            </div>
            <div className="ref-r" aria-hidden="true">いしがんとう</div>
          </div>
        )}

        {finger && <div className="finger">👆</div>}
        {done && (
          <div className="banner">
            <div className="banner-t">{index === total - 1 ? 'ぜんぶ なおった！' : 'なおった！'}</div>
            <div className="banner-s">
              {'★'.repeat(stars)}
              {'☆'.repeat(3 - stars)}
            </div>
          </div>
        )}
      </div>

      <div className="tools">
        {stage.tools.map((k) => (
          <button
            key={k}
            className={`tool ${tool === k ? 'on' : ''} ${needed === k && tool !== k ? 'pulse' : ''}`}
            onClick={() => pick(k)}
          >
            {k === stage.newTool && <span className="new">NEW</span>}
            <span className="ic">{TOOLS[k].icon}</span>
            <span className="nm">{TOOLS[k].name}</span>
          </button>
        ))}
      </div>

      {askHome && (
        <div className="modal-back" onClick={() => setAskHome(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label="タイトルがめんに もどる？" onClick={(e) => e.stopPropagation()}>
            <p><T>{'タイトルに もどる？ ここまでの 進《すす》みは きえるよ。'}</T></p>
            <div className="modal-row">
              <button type="button" className="nav-btn" onClick={() => setAskHome(false)}>つづける</button>
              <button type="button" className="nav-btn primary" onClick={() => onHome?.()}>もどる</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
