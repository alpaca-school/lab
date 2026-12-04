// Regressions for bus announcements and BTB motion.
// Run from the lab repository root with qa/playwright.two-game-regressions.config.mjs.
import { test, expect } from '@playwright/test';

const BASE = 'http://127.0.0.1:8765';

async function enterBusAnnouncement(page) {
  await page.goto(`${BASE}/bus-ride-lab/?qa=1`, { waitUntil: 'load' });
  await page.locator('#lab-start').click();
  await page.locator('.lbi-go').click();
  await page.getByRole('button', { name: /図書館/ }).click();
  await expect(page.getByText(/ステージ 1\/6/)).toBeVisible();

  // A local-only QA route helper moves to the announcement stage after real
  // title, story, and destination interactions (?qa=1 on localhost only).
  await page.evaluate(() => window.__bus.setStage(4, 'play'));
  const announcement = page.getByRole('button', { name: 'アナウンスを もういちど きく' });
  await expect(announcement).toBeVisible();
  return announcement;
}

test('bus: tapping the orange next-stop sign selects the announcement, not a strap', async ({ page }) => {
  await page.goto(`${BASE}/bus-ride-lab/?qa=1`, { waitUntil: 'load' });
  await page.locator('#lab-start').click();
  await page.locator('.lbi-go').click();
  await page.getByRole('button', { name: /図書館/ }).click();
  await expect(page.getByText(/ステージ 1\/6/)).toBeVisible();

  const assertMascotInFrame = async () => {
    const canvas = await page.locator('.stagebox canvas').boundingBox();
    const frame = await page.evaluate(() => window.__bus.e.projectMascotFrame());
    expect(frame.left).toBeGreaterThanOrEqual(canvas.x);
    expect(frame.right).toBeLessThanOrEqual(canvas.x + canvas.width);
    expect(frame.top).toBeGreaterThanOrEqual(canvas.y);
    expect(frame.bottom).toBeLessThanOrEqual(canvas.y + canvas.height);
  };
  await assertMascotInFrame();
  for (const [width, height] of [[390, 560], [390, 650], [390, 760], [480, 640], [1280, 800]]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    await assertMascotInFrame();
  }

  // Enter the in-bus object-finding stage, project the actual announcement sign,
  // and tap its center through the same pointer path used on a touchscreen. The
  // ray may cross a strap first; the sign must still win when both are hit.
  await page.evaluate(() => {
    window.__bus.setStage(3, 'play');
    window.__bus.e.setMode('inside');
  });
  await expect(page.getByText(/ステージ 4\/6/)).toBeVisible();
  await assertMascotInFrame();
  for (const [width, height] of [[390, 560], [390, 650], [390, 760], [480, 640], [1280, 800]]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    await assertMascotInFrame();
    const projectedLed = await page.evaluate(() => window.__bus.e.projectPick('led'));
    const canvas = await page.locator('.stagebox canvas').boundingBox();
    expect(projectedLed.x).toBeGreaterThanOrEqual(canvas.x);
    expect(projectedLed.x).toBeLessThanOrEqual(canvas.x + canvas.width);
    expect(projectedLed.y).toBeGreaterThanOrEqual(canvas.y);
    expect(projectedLed.y).toBeLessThanOrEqual(canvas.y + canvas.height);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const canvas = await page.locator('.stagebox canvas').boundingBox();
  const point = await page.evaluate(() => window.__bus.e.projectPick('led'));
  expect(point).not.toBeNull();
  expect(point.x).toBeGreaterThanOrEqual(canvas.x);
  expect(point.x).toBeLessThanOrEqual(canvas.x + canvas.width);
  expect(point.y).toBeGreaterThanOrEqual(canvas.y);
  expect(point.y).toBeLessThanOrEqual(canvas.y + canvas.height);

  await page.touchscreen.tap(point.x, point.y);
  await expect(page.getByText(/それは「アナウンス」だよ/)).toBeVisible();
});

test('bus: announcement button accepts a mobile tap while speech is active without cancelling it', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 560 });
  await page.addInitScript(() => {
    const state = { active: false, pending: false, cancelled: 0, spoken: [], queued: [], fromTap: [], blocked: 0, cancelPending: false, inAnnouncementTap: false };
    window.__testSpeech = state;
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        get speaking() { return state.active; },
        get pending() { return state.pending; },
        getVoices: () => [],
        cancel() {
          state.cancelled += 1;
          state.cancelPending = true;
          queueMicrotask(() => { state.cancelPending = false; });
        },
        speak(utterance) {
          if (state.cancelPending) state.blocked += 1;
          else {
            state.spoken.push(utterance.text);
            if (state.active || state.pending) state.queued.push(utterance.text);
            if (state.inAnnouncementTap) state.fromTap.push(utterance.text);
          }
        },
      },
    });
  });
  const announcement = await enterBusAnnouncement(page);
  const box = await announcement.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
  const viewportHeight = await page.evaluate(() => window.visualViewport?.height ?? window.innerHeight);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(viewportHeight);
  const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('button')?.getAttribute('aria-label'), {
    x: box.x + box.width / 2,
    y: box.y + box.height / 2,
  });
  expect(hit).toBe('アナウンスを もういちど きく');
  // Simulate the automatic announcement still playing when the repeat button
  // is tapped. The repeat request should queue without cancelling that speech.
  await page.evaluate(() => {
    window.__testSpeech.cancelled = 0;
    window.__testSpeech.blocked = 0;
    window.__testSpeech.spoken = [];
    window.__testSpeech.queued = [];
    window.__testSpeech.active = true;
    window.__testSpeech.pending = true;
    window.addEventListener('click', (event) => {
      if (event.target.closest('.ancbtn')) window.__testSpeech.inAnnouncementTap = true;
    }, true);
    window.addEventListener('click', (event) => {
      if (event.target.closest('.ancbtn')) queueMicrotask(() => { window.__testSpeech.inAnnouncementTap = false; });
    });
  });
  await announcement.tap();
  await expect.poll(() => page.evaluate(() => window.__testSpeech.fromTap.length)).toBe(1);
  const speech = await page.evaluate(() => window.__testSpeech);
  expect(speech.cancelled).toBe(0);
  expect(speech.blocked).toBe(0);
  expect(speech.queued).toHaveLength(1);
  expect(speech.fromTap[0]).toMatch(/^つぎは、/);
});

test('BTB: pulsing actions remain stable on the title and stage introduction', async ({ page }) => {
  await page.goto(`${BASE}/btb-photosynthesis-lab/`, { waitUntil: 'load' });
  const start = page.locator('#lab-start');
  await expect(start).toBeVisible();
  const samples = [];
  for (let i = 0; i < 8; i += 1) {
    samples.push(await start.boundingBox());
    await page.waitForTimeout(100);
  }
  const widths = samples.map((box) => box.width);
  const heights = samples.map((box) => box.height);
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(0.5);
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(0.5);
  expect(await start.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');

  await start.click();
  await expect(page.locator('.lbi-go')).toBeVisible();
  await page.locator('.lbi-go').click();
  await expect(page.locator('.stagename')).toContainText('ステージ 1 / 5');

  // The stage introduction uses the same .pulse class as the other primary
  // actions. Check that it remains static before entering the experiment.
  const introAction = page.locator('.pulse');
  await expect(introAction).toBeVisible();
  const introSamples = [];
  for (let i = 0; i < 8; i += 1) {
    introSamples.push(await introAction.boundingBox());
    await page.waitForTimeout(100);
  }
  const introWidths = introSamples.map((box) => box.width);
  const introHeights = introSamples.map((box) => box.height);
  expect(Math.max(...introWidths) - Math.min(...introWidths)).toBeLessThan(0.5);
  expect(Math.max(...introHeights) - Math.min(...introHeights)).toBeLessThan(0.5);
  expect(await introAction.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');

  await introAction.click();
  await expect(page.getByText(/オーダー 1\/3/)).toBeVisible();
});
