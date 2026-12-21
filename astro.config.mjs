import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output. Cloudflare serves dist/ as Workers static assets; the Worker in
// src/worker/ only runs for /api/*.
export default defineConfig({
  site: 'https://jeremycook.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never', assets: 'assets' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
