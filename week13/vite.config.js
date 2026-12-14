import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The widget is loaded by the static personal page (all/portfolio.html), so its
// filenames stay stable. Everything else is content-hashed so a redeploy can
// never serve a stale bundle from the browser cache.
const keepName = (name) => typeof name === 'string' && name.startsWith('portfolio-widget');

export default defineConfig({
  root: 'src',
  base: './',
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve('src/index.html'),
        week13_2: resolve('src/week13_2.html'),
        'portfolio-widget': resolve('src/portfolio-widget.jsx'),
      },
      output: {
        entryFileNames: (chunk) => (keepName(chunk.name) ? 'assets/portfolio-widget.js' : 'assets/[name]-[hash].js'),
        assetFileNames: (info) => (keepName(info.name) ? 'assets/portfolio-widget[extname]' : 'assets/[name]-[hash][extname]'),
      },
    },
  },
});
