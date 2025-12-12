import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { crx } from '@crxjs/vite-plugin';
import { resolve } from 'path';
import manifest from './src/manifest.json';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    crx({ manifest }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@background': resolve(__dirname, './src/background'),
      '@side-panel': resolve(__dirname, './src/side-panel'),
      '@shared': resolve(__dirname, './src/shared'),
      '@llm': resolve(__dirname, './src/llm'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        'side-panel': resolve(__dirname, 'src/side-panel/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      port: 5173,
    },
  },
});
