// ラボ一覧ボタン一時停止の検査（2026-12-04）
// - 停止モード：いまの lab-common.css のまま。ラボ一覧へのリンクがすべて非表示であること。
// - 復旧モード：lab-common.css から LAB-NAV-PAUSE ブロックを取り除いた版を配信（= RESTORE.md の手順を再現）。
//   一覧リンクが表示に戻ること。
// - 両モードで、一覧リンク以外のボタン・リンク（ゲーム内ホーム、リトライ、他ゲームへのリンク等）の表示が同じこと。
// - 静的検査：全ゲームページが lab-common.css を読み込んでいること（新規ゲーム・React再ビルドの漏れ防止）。
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CSS_PATH = path.join(ROOT, 'lab-common/lab-common.css');
const CATALOG = 'https://lab.alpaca-school.okinawa/';
const SKIP_DIRS = new Set(['node_modules', 'test-results', 'qa', 'lab-common', 'playwright-report']);
const BEGIN = '/* LAB-NAV-PAUSE:BEGIN */';
const END = '/* LAB-NAV-PAUSE:END */';

const css = fs.readFileSync(CSS_PATH, 'utf8');
const paused = css.includes(BEGIN) && css.includes(END);
const restoredCss = paused ? css.slice(0, css.indexOf(BEGIN)) + css.slice(css.indexOf(END) + END.length) : css;

// ゲームページ = ルート直下フォルダの *.html（ルートの index*.html はラボ一覧そのものなので対象外）
const pages = fs.readdirSync(ROOT, { withFileTypes: true })
  .filter(d => d.isDirectory() && !d.name.startsWith('.') && !SKIP_DIRS.has(d.name))
  .flatMap(d => fs.readdirSync(path.join(ROOT, d.name)).filter(f => f.endsWith('.html')).map(f => `${d.name}/${f}`))
  .sort();

test('静的: 全ゲームページが ../lab-common/lab-common.css を読み込む', () => {
  expect(pages.length).toBeGreaterThan(40);
  const missing = pages.filter(p => !/href="\.\.\/lab-common\/lab-common\.css(\?[^"]*)?"/.test(fs.readFileSync(path.join(ROOT, p), 'utf8')));
  expect(missing, '読み込み漏れのページ').toEqual([]);
});

test('静的: ゲームHTMLはフォルダ1階層目だけ（../ がラボ一覧を指す前提）', () => {
  const deep = [];
  const walk = (dir, depth) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p, depth + 1);
      else if (e.name.endsWith('.html') && depth > 1) deep.push(path.relative(ROOT, p));
    }
  };
  walk(ROOT, 0);
  expect(deep).toEqual([]);
});

test('静的: 停止ブロックの目印が対になっている', () => {
  expect(css.includes(BEGIN)).toBe(css.includes(END));
});

async function snapshot(page, url) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  const r = await page.evaluate((cat) => {
    const pauseClasses = ['lab-home-global', 'labTopBtn', 'lab-home-link', 'lab-result-home', 'lab-result-back',
      'lab-back-link', 'lab-back', 'lab-return', 'lab-top-right', 'lablink', 'labl'];
    const isCatalog = (el) => {
      if (pauseClasses.some(c => el.classList.contains(c))) return true;
      if (el.tagName !== 'A' || !el.hasAttribute('href')) return false;
      const abs = new URL(el.getAttribute('href'), location.href).href.replace(location.origin + '/', cat);
      return abs === cat || abs === cat + 'index.html' || abs === cat.replace(/\/$/, '');
    };
    const out = { catalog: [], others: [] };
    for (const el of document.querySelectorAll('a, button, [role="button"]')) {
      const label = (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (isCatalog(el)) out.catalog.push({ label, display: getComputedStyle(el).display });
      else if (el.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true })) {
        out.others.push(`${el.tagName.toLowerCase()}|${el.getAttribute('href') || ''}|${label}`);
      }
    }
    out.others.sort();
    return out;
  }, CATALOG);
  return { ...r, errors };
}

for (const p of pages) {
  test(`表示: ${p}`, async ({ browser }) => {
    const url = `http://127.0.0.1:8765/${p}`;
    const ctxA = await browser.newContext({ viewport: { width: 390, height: 650 } });
    const a = await snapshot(await ctxA.newPage(), url);
    await ctxA.close();

    const ctxB = await browser.newContext({ viewport: { width: 390, height: 650 } });
    await ctxB.route('**/lab-common/lab-common.css*', route => route.fulfill({ contentType: 'text/css', body: restoredCss }));
    const b = await snapshot(await ctxB.newPage(), url);
    await ctxB.close();

    const pausedRes = paused ? a : null;
    const restoredRes = paused ? b : a;
    test.info().annotations.push({ type: 'catalog-links', description: `${p}: ${restoredRes.catalog.length}` });

    if (pausedRes) {
      expect(pausedRes.catalog.filter(c => c.display !== 'none'), '停止モードで見えている一覧リンク').toEqual([]);
    }
    if (restoredRes.catalog.length > 0) {
      expect(restoredRes.catalog.some(c => c.display !== 'none'), '復旧モードで一覧リンクが戻らない').toBe(true);
    }
    // 一覧リンク以外は、停止しても復旧しても同じ
    expect(a.others, '一覧以外のボタン・リンクの表示差').toEqual(b.others);
    // 停止が新しいエラーを起こさない
    expect(a.errors.filter(e => !b.errors.includes(e)), '停止で増えたエラー').toEqual([]);
  });
}
