import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://patriksalomonsson.se',
  integrations: [sitemap({ filter: (page) => !page.includes('/melvin') })],
});
