import { defineConfig, devices } from '@playwright/test';

// Port of the test build with a dummy form key. If another server already holds 4174 (for example
// a preview from another checkout), it would be reused silently: set E2E_SEND_PORT to a free port.
const sendPort = process.env.E2E_SEND_PORT ?? '4174';
process.env.E2E_SEND_URL = `http://localhost:${sendPort}`;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  use: { baseURL: 'http://localhost:4173' },
  webServer: [
    // The production build: no form key, so forms offer the WhatsApp/email hand-off.
    { command: 'npm run preview', url: 'http://localhost:4173', reuseExistingServer: true },
    // A test build with a dummy key, so the send path runs against mocked responses.
    {
      command: `npm run build:e2e && npx vite preview --outDir dist-e2e --port ${sendPort} --strictPort --bypass-lock`,
      url: process.env.E2E_SEND_URL,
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
