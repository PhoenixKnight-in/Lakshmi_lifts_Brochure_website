import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  use: { baseURL: 'http://localhost:4173' },
  webServer: [
    // The production build: no form key, so forms offer the WhatsApp/email hand-off.
    { command: 'npm run preview', url: 'http://localhost:4173', reuseExistingServer: true },
    // A test build with a dummy key, so the send path runs against mocked responses.
    {
      command: 'npm run build:e2e && npm run preview:e2e',
      url: 'http://localhost:4174',
      reuseExistingServer: true,
      timeout: 120_000,
    },
  ],
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
