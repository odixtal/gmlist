import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '');
  const rawgKey = env.RAWG_API_KEY || env.VITE_RAWG_API_KEY;
  const proxy = {
    '/api/catalog': {
      target: 'https://api.rawg.io',
      changeOrigin: true,
      rewrite: (requestPath: string) => {
        const url = new URL(requestPath, 'http://vite.local');
        if (rawgKey) url.searchParams.set('key', rawgKey);
        return url.pathname.replace('/api/catalog', '/api') + url.search;
      },
    },
    '/api/games': {
      target: env.GAMES_API_TARGET || 'http://127.0.0.1:3000',
      rewrite: (requestPath: string) => requestPath.replace(/^\/api/, ''),
    },
  };

  return {
    plugins: [react()],
    resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
    server: { proxy },
    preview: { proxy },
  };
});
