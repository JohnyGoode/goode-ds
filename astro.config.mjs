// @ts-check
import { defineConfig } from 'astro/config';

// The docs site. The design system itself (tokens/, components/, styles/) does not depend on Astro.
export default defineConfig({
  site: 'https://johnygoode.github.io',
  base: '/goode-ds',
  srcDir: './site',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
