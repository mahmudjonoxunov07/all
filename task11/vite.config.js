import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build also works when served from a sub-folder
// (e.g. https://<user>.github.io/all/task11/dist/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
});
