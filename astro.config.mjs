import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rieck.ai',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/tak/') && !p.includes('/en/thanks/') })],
});
