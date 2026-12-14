import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Each part is its own folder (week14/14.1/, week14/14.2/) the way the course
// reference lays Week 14 out. HTML inputs mirror that path, so the build emits
// 14.1/index.html and 14.2/index.html at the week14 root, sharing assets/.
export default defineConfig({
  root: 'src',
  base: './',
  plugins: [react()],
  build: {
    outDir: '../',
    emptyOutDir: false, // week14/ also holds src/, server/ and node_modules/
    rollupOptions: {
      input: {
        '14.1/index': resolve('src/14.1/index.html'),
        '14.2/index': resolve('src/14.2/index.html'),
      },
      output: {
        // Content hashes so a redeploy never serves a stale bundle from cache.
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
