// @ts-check
import { defineConfig } from 'astro/config';

// The docs site. The design system itself (tokens/, components/, styles/) does not depend on Astro.
export default defineConfig({
  site: 'https://johnygoode.github.io',
  base: '/goode-ds',
  srcDir: './site',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Never inline fonts as data URIs into the render-blocking CSS, however small the subset.
  vite: { build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) } },
});
