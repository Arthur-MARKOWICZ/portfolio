import { defineConfig, devices } from '@playwright/test';

// PW_CHROMIUM_PATH permite usar um Chromium já instalado em vez do baixado pelo Playwright.
const executablePath = process.env.PW_CHROMIUM_PATH;
const use = executablePath ? { launchOptions: { executablePath } } : {};

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  webServer: {
    command: 'npm run build && npm run preview -- --port 4321',
    url: 'http://localhost:4321/pt/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  use: { baseURL: 'http://localhost:4321', ...use },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], ...use } },
    { name: 'mobile', use: { ...devices['Pixel 5'], ...use } },
  ],
});
