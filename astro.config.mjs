// @ts-check
import { defineConfig } from 'astro/config';
import { property } from './src/data/property.ts';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: property.siteUrl,
  output: 'static',
  // Pages build to /name/index.html and Cloudflare serves them at /name/.
  trailingSlash: 'always',
  build: {
    // Separate CSS files, so the Content Security Policy needs no 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Never inline small fonts, images or scripts, for the same reason.
      assetsInlineLimit: 0,
    },
  },
});
