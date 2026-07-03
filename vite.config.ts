/// <reference types="vitest" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vitest configuration is co-located with Vite so the app and tests share the
// same module resolution (path aliases, plugins, etc.).
export default defineConfig({
  // GitHub Pages serves the site at /<repo-name>/, so the build output
  // must use that base path for assets and the SPA fallback.
  base: '/loan-app-study-case/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    // Exclude Playwright e2e specs from the Vitest run.
    exclude: ['**/node_modules/**', '**/dist/**', 'e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
    },
  },
});
