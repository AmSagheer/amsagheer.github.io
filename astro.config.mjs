import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://amsagheer.github.io',
  redirects: { '/projects': '/achievements/' }, // old address
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
});
