import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mahangarerohan1203.github.io',
  integrations: [sitemap()],
});
