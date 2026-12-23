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
const indexHtml = assertFile('index.html');
assertFile('404.html');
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
  if (!c.includes('13920 Triskett Rd') || !c.includes('13801 Triskett Rd')) {
    errors.push('dist/llms.txt missing Triskett Rd addresses');
  }
});
assertFile('sitemap-index.xml');
assertFile('favicon.ico');
assertFile('favicon-32x32.png');
assertFile('apple-touch-icon.png');
assertFile('site.webmanifest');
assertFile('og-image.jpg');

// 2. Inspect HTML content, JSON-LD, local assets, and typos
if (indexHtml) {
  if (/deductables/i.test(indexHtml)) {
    errors.push('Found legacy typo "deductables" in dist/index.html');
  }

  // Verify JSON-LD structured data parses cleanly
  const jsonLdMatches = [...indexHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (jsonLdMatches.length === 0) {
    errors.push('No JSON-LD structured data found in dist/index.html');
  } else {
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const serialized = JSON.stringify(parsed);
        if (!serialized.includes('+1-216-251-3130') || !serialized.includes('+1-216-251-4242')) {
          errors.push('JSON-LD missing expected shop phone numbers');
        }
      } catch (err) {
        errors.push(`Invalid JSON-LD block: ${err.message}`);
      }
    }
  }

  // Verify all local href/src/srcset assets exist in dist/
  const assetRefs = new Set();
  for (const m of indexHtml.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    assetRefs.add(m[1]);
  }
  for (const m of indexHtml.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (url && url.startsWith('/')) assetRefs.add(url);
    }
  }

  let webpOrAvifCount = 0;
  for (const ref of assetRefs) {
    if (ref === '/') continue;
    const target = path.join(distDir, ref);
    if (!fs.existsSync(target)) {
      errors.push(`Broken local asset/link in dist/index.html: ${ref}`);
    }
    if (/\.(webp|avif)$/i.test(ref)) webpOrAvifCount++;
  }

  if (webpOrAvifCount === 0) {
    errors.push('Expected optimized AVIF/WebP assets in dist/index.html, found none');
  }

  console.log(`Checked ${assetRefs.size} local asset/link references (${webpOrAvifCount} AVIF/WebP variants).`);
}

if (errors.length > 0) {
  console.error('\nVerification FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('Verification PASSED: All routes, SEO artifacts, JSON-LD, and optimized assets are valid.');
