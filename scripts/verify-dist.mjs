import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const errors = [];

function assertFile(relPath, validator) {
  const fullPath = path.join(distDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required build artifact: dist/${relPath}`);
    return null;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  if (validator) validator(content, relPath);
  return content;
}

// 1. Required routes & static files
const htmlPages = [
  'index.html',
  'services/index.html',
  'auto-body/index.html',
  '404.html',
];

const pageContents = {};
for (const page of htmlPages) {
  pageContents[page] = assertFile(page);
}

assertFile('CNAME', (c) => {
  if (c.trim() !== 'pcsautomotive.com') {
    errors.push(`dist/CNAME must equal "pcsautomotive.com", got "${c.trim()}"`);
  }
});
assertFile('.nojekyll');
assertFile('robots.txt', (c) => {
  if (!c.includes('https://pcsautomotive.com/sitemap-index.xml')) {
    errors.push('dist/robots.txt missing sitemap URL');
  }
});
assertFile('llms.txt', (c) => {
  if (!c.includes('13920 Triskett Rd') || !c.includes('13801 Triskett Rd') || !c.includes('/auto-body/')) {
    errors.push('dist/llms.txt missing Triskett Rd addresses or /auto-body/ link');
  }
});
assertFile('sitemap-index.xml');
assertFile('sitemap.xml', (c) => {
  if (!c.includes('https://pcsautomotive.com/sitemap-0.xml')) {
    errors.push('dist/sitemap.xml missing sitemap-0.xml reference');
  }
});
assertFile('sitemap-0.xml', (c) => {
  if (!c.includes('https://pcsautomotive.com/services/') || !c.includes('https://pcsautomotive.com/auto-body/')) {
    errors.push('dist/sitemap-0.xml missing /services/ or /auto-body/ URLs');
  }
});
assertFile('favicon.ico');
assertFile('favicon-32x32.png');
assertFile('apple-touch-icon.png');
assertFile('site.webmanifest');
assertFile('og-image.jpg');

// 2. Inspect every HTML page for typos, JSON-LD validity, and local asset/link integrity
const forbiddenLegacyTypos = /\b(deductables|collison|comeplete\s+tune|qualityn|serivce|uncoating)\b/i;
const totalRefs = new Set();
let webpCount = 0;

for (const [page, html] of Object.entries(pageContents)) {
  if (!html) continue;

  if (!html.includes('https://go.pcsautomotive.com/e')) {
    errors.push(`Missing first-party tracking endpoint meta in dist/${page}`);
  }
  if (!html.includes('https://www.googletagmanager.com/gtm.js?id=GTM-M6DWNCPP')) {
    errors.push(`Missing GTM-M6DWNCPP script tag in dist/${page}`);
  }
  if (
    !html.includes('AW-18653030783/pdCmCKvo6dQdEP_Sur5F') ||
    !html.includes('AW-18653030783/KjhjCK7o6dQdEP_Sur5F')
  ) {
    errors.push(`Missing Google Ads conversion labels in dist/${page}`);
  }
  if (/cfat_|PCS_TRACKING_ADMIN_KEY/i.test(html)) {
    errors.push(`Potential secret leak detected in dist/${page}`);
  }

  const typoMatch = html.match(forbiddenLegacyTypos);
  if (typoMatch) {
    errors.push(`Found forbidden legacy typo "${typoMatch[0]}" in dist/${page}`);
  }

  // Verify JSON-LD structured data parses cleanly
  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (jsonLdMatches.length === 0) {
    errors.push(`No JSON-LD structured data found in dist/${page}`);
  } else {
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const serialized = JSON.stringify(parsed);
        if (!serialized.includes('+1-216-251-3130') || !serialized.includes('+1-216-251-4242')) {
          errors.push(`JSON-LD missing shop phone numbers in dist/${page}`);
        }
      } catch (err) {
        errors.push(`Invalid JSON-LD block in dist/${page}: ${err.message}`);
      }
    }
  }

  // Verify all local href/src/srcset references exist in dist/
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|href)="(\/[^"#?]*)"/g)) {
    refs.add(m[1]);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (url && url.startsWith('/')) refs.add(url);
    }
  }

  for (const ref of refs) {
    totalRefs.add(ref);
    if (ref === '/') continue;
    const directTarget = path.join(distDir, ref);
    const indexTarget = path.join(distDir, ref, 'index.html');
    if (!fs.existsSync(directTarget) && !fs.existsSync(indexTarget)) {
      errors.push(`Broken local asset/link in dist/${page}: ${ref}`);
    }
    if (/\.webp$/i.test(ref)) webpCount++;
  }
}

if (webpCount === 0) {
  errors.push('Expected optimized WebP assets in dist HTML, found none');
}

if (errors.length > 0) {
  console.error('\nVerification FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `Verification PASSED: Checked ${htmlPages.length} pages and ${totalRefs.size} unique local references (${webpCount} WebP references).`
);
