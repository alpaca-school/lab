// ラボ一覧ボタン一時停止 QA 用設定。リポジトリ直下で実行:
//   npx playwright test -c qa/playwright.lab-nav-pause.config.mjs
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: 'lab-nav-pause.spec.mjs',
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['json', { outputFile: '../test-results/lab-nav-pause.json' }]],
  use: {
    browserName: 'chromium',
    launchOptions: process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {},
  },
  webServer: {
    command: 'python3 -m http.server 8765 --bind 127.0.0.1',
    cwd: '..',
    url: 'http://127.0.0.1:8765/lab-common/lab-common.css',
    reuseExistingServer: !process.env.CI,
    stdout: 'ignore',
    stderr: 'ignore',
  },
});
