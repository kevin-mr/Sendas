import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { baseURL },
  webServer: {
    command: 'npm start -- --host 127.0.0.1 --port 4173',
    url: baseURL,
  },
});
