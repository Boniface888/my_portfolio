import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://boniface888.github.io',
  base: '/my_portfolio',
  integrations: [sitemap()],
});