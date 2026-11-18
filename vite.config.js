import { defineConfig } from 'vite';

// Vite does not rewrite root-relative URLs held in data-* attributes (used by lazy video), so prefix them with the base.
const baseDataAttrs = () => {
  let base = '/';
  return {
    name: 'base-data-attrs',
    configResolved(cfg) { base = cfg.base; },
    transformIndexHtml(html) {
      return html.replace(/(data-[a-z-]+=")\/(?!\/)/g, `$1${base}`);
    },
  };
};

export default defineConfig({
  plugins: [baseDataAttrs()],
  // BASE_PATH=/repo-name/ for GitHub Pages builds; default '/' for local dev, preview and tests.
  base: process.env.BASE_PATH || '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.js'],
  },
});
