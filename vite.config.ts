/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // /api/* vai para o endpoint de checkout (npm run checkout → node server/checkout.mjs), em dev e no preview.
  server: { port: 5226, host: true, proxy: { '/api': { target: 'http://127.0.0.1:8787', changeOrigin: true } } },
  preview: { proxy: { '/api': { target: 'http://127.0.0.1:8787', changeOrigin: true } } },
  build: { target: 'es2022' },
  test: { environment: 'node', globals: true, include: ['src/**/*.test.ts'] },
});
