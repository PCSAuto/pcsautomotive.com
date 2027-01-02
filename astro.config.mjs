import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const ROUTE_SOURCES = {
  '/': ['src/pages/index.astro'],
  '/services/': ['src/pages/services.astro', 'src/data/services.ts'],
  '/services/oil-change/': ['src/pages/services/oil-change.astro', 'src/data/service-pages.ts'],
  '/services/brake-repair/': ['src/pages/services/brake-repair.astro', 'src/data/service-pages.ts'],
  '/services/muffler-exhaust/': ['src/pages/services/muffler-exhaust.astro', 'src/data/service-pages.ts'],
  '/services/wheel-alignment/': ['src/pages/services/wheel-alignment.astro', 'src/data/service-pages.ts'],
  '/services/tires/': ['src/pages/services/tires.astro', 'src/data/service-pages.ts'],
  '/services/check-engine-diagnostics/': ['src/pages/services/check-engine-diagnostics.astro', 'src/data/service-pages.ts'],
  '/services/steering-suspension/': ['src/pages/services/steering-suspension.astro', 'src/data/service-pages.ts'],
  '/services/fleet-commercial/': ['src/pages/services/fleet-commercial.astro', 'src/data/service-pages.ts'],
  '/auto-body/': ['src/pages/auto-body.astro'],
  '/auto-body/collision-repair/': ['src/pages/auto-body/collision-repair.astro', 'src/data/service-pages.ts'],
  '/auto-body/box-truck-collision/': ['src/pages/auto-body/box-truck-collision.astro', 'src/data/service-pages.ts'],
  '/auto-body/ohio-right-to-choose-insurance/': ['src/pages/auto-body/ohio-right-to-choose-insurance.astro', 'src/data/service-pages.ts'],
  '/auto-body/undercoating/': ['src/pages/auto-body/undercoating.astro', 'src/data/service-pages.ts'],
  '/auto-body/detailing/': ['src/pages/auto-body/detailing.astro', 'src/data/service-pages.ts'],
  '/financing/': ['src/pages/financing.astro'],
  '/about/': ['src/pages/about.astro'],
  '/contact/': ['src/pages/contact.astro'],
  '/policies/': ['src/pages/policies.astro'],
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

/**
 * Emits a clean, single-hop flat /sitemap.xml (<urlset>) from @astrojs/sitemap's
 * generated sitemap-0.xml without unused XML namespaces, while preserving
 * sitemap-index.xml & sitemap-0.xml for crawler backwards compatibility.
 */
function flatSitemapIntegration() {
  return {
    name: 'pcs-flat-sitemap',
    hooks: {
      'astro:build:done'({ dir }) {
        const outDir = fileURLToPath(dir);
        const childPath = path.join(outDir, 'sitemap-0.xml');
        if (!fs.existsSync(childPath)) {
          throw new Error('Expected dist/sitemap-0.xml from @astrojs/sitemap before flattening');
        }
        const raw = fs.readFileSync(childPath, 'utf8');
        const entries = [];
        for (const match of raw.matchAll(/<url>([\s\S]*?)<\/url>/gi)) {
          const block = match[1];
          const locMatch = block.match(/<loc>([^<]+)<\/loc>/i);
          const lastmodMatch = block.match(/<lastmod>([^<]+)<\/lastmod>/i);
          if (!locMatch) continue;
          const loc = locMatch[1].trim();
          const lastmod = lastmodMatch ? lastmodMatch[1].trim() : '';
          entries.push({ loc, lastmod });
        }
        entries.sort((a, b) => a.loc.localeCompare(b.loc));
        const xmlLines = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries.map(({ loc, lastmod }) =>
            lastmod
              ? `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`
              : `  <url><loc>${loc}</loc></url>`
          ),
          '</urlset>',
          '',
        ];
        fs.writeFileSync(path.join(outDir, 'sitemap.xml'), xmlLines.join('\n'), 'utf8');
      },
    },
  };
}

export default defineConfig({
  site: 'https://pcsautomotive.com',
  trailingSlash: 'always',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404.html'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        item.lastmod = getGitLastmod(ROUTE_SOURCES[pathname]);
        return item;
      },
    }),
    flatSitemapIntegration(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    responsiveStyles: true,
  },
});
