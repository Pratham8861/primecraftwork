import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// IMPORTANT FOR GITHUB PAGES:
// If deploying to https://username.github.io/repo-name/
//   → set base to '/repo-name/'
// If deploying to a custom domain OR https://username.github.io/
//   → leave base as '/'

export default defineConfig({
  plugins: [react()],
  base: '/', // ← Change to '/your-repo-name/' for GitHub Pages project sites
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
