import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'test/e2e',
  use: {
    baseURL: 'http://localhost:5173',   // 👈 this is what page.goto('/') uses
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
  },
  reporter: [['list'], ['html', { outputFolder: 'test/e2e/playwright-report' }]],
});
