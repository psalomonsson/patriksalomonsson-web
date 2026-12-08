import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://patriksalomonsson.se',
  integrations: [sitemap({ filter: (page) => !page.includes('/melvin') })],
  // Melvin's glosor moved under Läxförhör; keep the old links working.
  redirects: {
    '/melvin': '/laxforhor/',
    '/melvin/[slug]': '/laxforhor/glosor/[slug]',
  },
});
