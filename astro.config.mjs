import { execFileSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const ROUTE_SOURCES = {
  '/': ['src/pages/index.astro', 'src/data/business.json'],
  '/services/': ['src/pages/services.astro', 'src/data/services.ts'],
  '/auto-body/': ['src/pages/auto-body.astro', 'src/data/services.ts'],
  '/financing/': ['src/pages/financing.astro', 'src/data/business.json'],
  '/policies/': ['src/pages/policies.astro', 'src/data/business.json'],
};

function getGitLastmod(files) {
  const runGitLog = (args) => {
    try {
      return execFileSync('git', ['log', '-1', '--format=%cI', ...args], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      return '';
    }
  };

  if (files && files.length > 0) {
    const fileDate = runGitLog(['--', ...files]);
    if (fileDate) return fileDate;
  }

  const headDate = runGitLog(['HEAD']);
  if (headDate) return headDate;

  return new Date().toISOString();
}

export default defineConfig({
  site: 'https://pcsautomotive.com',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404.html'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        item.lastmod = getGitLastmod(ROUTE_SOURCES[pathname]);
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    responsiveStyles: true,
  },
});
