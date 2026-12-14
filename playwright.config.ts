import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:4174', viewport: { width: 375, height: 667 }, trace: 'off' },
  webServer: { command: 'npx vite build && npx vite preview --port 4174 --strictPort', port: 4174, reuseExistingServer: true, timeout: 60_000 },
});
