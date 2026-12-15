import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'node:child_process';

// lastmod i sitemap: datoen for sidste commit, der rørte sidens kildefiler.
const sidstAendret = (...filer) => {
  try {
    const d = execSync(`git log -1 --format=%cI -- ${filer.map((f) => `'${f}'`).join(' ')}`, { encoding: 'utf8' }).trim();
    return d || undefined;
  } catch {
    return undefined;
  }
};
const kilder = (path) => {
  if (path.startsWith('/en/ai-for/') && path !== '/en/ai-for/') return ['src/pages/en/ai-for/[slug].astro', 'src/data/brancher-en.ts'];
  if (path.startsWith('/ai-til/') && path !== '/ai-til/') return ['src/pages/ai-til/[slug].astro', 'src/data/brancher.ts'];
  const side = path === '/' ? 'index' : path === '/en/' ? 'en/index' : path.replace(/^\/|\/$/g, '');
  return [`src/pages/${side}.astro`, `src/pages/${side}/index.astro`, 'src/layouts/Base.astro'];
};

export default defineConfig({
  site: 'https://rieck.ai',
  trailingSlash: 'always',
  // CSS'en er lille (ca. 23 KB): lagt direkte i HTML, så den ikke blokerer første visning.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (p) => !p.includes('/tak/') && !p.includes('/en/thanks/'),
      serialize: (item) => {
        const lastmod = sidstAendret(...kilder(new URL(item.url).pathname));
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
