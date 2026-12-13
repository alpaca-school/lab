import { test, expect } from '@playwright/test';

const baseUrl = 'http://127.0.0.1:8765';
const sizes = [
  { name: 'iPhone SE', width: 375, height: 667 },
  { name: 'iPhone 14', width: 390, height: 844 },
  { name: 'desktop', width: 1440, height: 900 }
];

for (const size of sizes) {
  test(`${size.name}: initial screen and shared UI`, async ({ page }) => {
    await page.setViewportSize({ width: size.width, height: size.height });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${baseUrl}/hoshiakari-oden/`, { waitUntil: 'networkidle' });

    await expect(page).toHaveTitle('星降る夜のおでん屋｜アルパカすく〜るラボ');
    await expect(page.locator('#root h1')).toHaveText('★ 星降る夜のおでん屋');
    await expect(page.locator('#oden-story')).toBeVisible();
    await expect(page.locator('#oden-finish')).toBeVisible();
    await expect(page.locator('#oden-finish a')).toHaveAttribute('href', /game=hoshiakari-oden/);

    await page.locator('#oden-story').click();
    await expect(page.locator('.lbi-ov')).toBeVisible();
    await page.locator('.lbi-go').click();
    await expect(page.locator('canvas[aria-label="おでん鍋のズーム"]')).toBeVisible();
    await expect(page.locator('button.lbi-adult')).toBeVisible();
    expect(errors).toEqual([]);

    await page.screenshot({ path: `test-results/hoshiakari-oden-${size.width}x${size.height}.png`, fullPage: true });
  });
}
