import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const clientUrl = 'http://127.0.0.1:4173';
const apiUrl = 'http://127.0.0.1:3301';

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  use: { baseURL: clientUrl },
  webServer: [
    {
      command: 'npm run start',
      cwd: fileURLToPath(new URL('./gmlist-api/', import.meta.url)),
      env: { NODE_ENV: 'test', PORT: '3301' },
      url: `${apiUrl}/games`,
    },
    {
      command: 'npm run dev:client -- --host 127.0.0.1 --port 4173 --strictPort',
      env: { GAMES_API_TARGET: apiUrl },
      url: clientUrl,
    },
  ],
});
