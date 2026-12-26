import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e', workers: 1, timeout: 45000, reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:3000', channel: 'msedge', viewport: { width: 1440, height: 900 }, headless: true },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:3000', reuseExistingServer: false, timeout: 30000 }
});
