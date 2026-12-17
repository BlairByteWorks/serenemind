import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base:
    command === 'serve'
      ? '/'
      : process.env.VITE_BASE_PATH || (process.env.FIGMA ? '/' : '/serenemind/'),
  resolve: {
    alias: {
      '@serenemind/shared/session': fileURLToPath(
        new URL('../shared/schemas/session.schema.js', import.meta.url)
      ),
      '@serenemind/shared/chat': fileURLToPath(
        new URL('../shared/schemas/chat.schema.js', import.meta.url)
      ),
      '@serenemind/shared/auth': fileURLToPath(
        new URL('../shared/schemas/auth.schema.js', import.meta.url)
      ),
      '@serenemind/shared/crisis': fileURLToPath(
        new URL('../shared/schemas/crisis.schema.js', import.meta.url)
      ),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: `http://127.0.0.1:${process.env.API_PORT || 3001}`,
        changeOrigin: true,
      },
    },
  },
}));
