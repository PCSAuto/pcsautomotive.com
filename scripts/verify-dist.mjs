import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const errors = [];
const warnings = [];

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

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');
}

function stripTagsAndScripts(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&bull;/g, '•')
    .replace(/&sect;/g, '§')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/\s+/g, ' ');
}

function collectCopySurface(html) {
  const visible = stripTagsAndScripts(html);
  const attrs = [];
  for (const m of html.matchAll(/\b(?:alt|aria-label|title)="([^"]*)"/gi)) {
    attrs.push(m[1]);
  }
  for (const m of html.matchAll(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/gi)) {
    attrs.push(m[1]);
  }
  return `${visible}\n${attrs.join('\n')}`;
}

// 1. Required routes & static files (20 canonical routes + 404.html)
const mechanicServicePages = [
  'services/oil-change/index.html',
  'services/brake-repair/index.html',
  'services/muffler-exhaust/index.html',
  'services/wheel-alignment/index.html',
  'services/tires/index.html',
  'services/check-engine-diagnostics/index.html',
  'services/steering-suspension/index.html',
  'services/fleet-commercial/index.html',
];

const autoBodyServicePages = [
  'auto-body/collision-repair/index.html',
  'auto-body/box-truck-collision/index.html',
  'auto-body/ohio-right-to-choose-insurance/index.html',
  'auto-body/undercoating/index.html',
  'auto-body/detailing/index.html',
];

const dedicatedServicePages = new Set([
  ...mechanicServicePages,
  ...autoBodyServicePages,
]);

const htmlPages = [
  'index.html',
  'services/index.html',
  ...mechanicServicePages,
  'auto-body/index.html',
  ...autoBodyServicePages,
  'financing/index.html',
  'about/index.html',
  'contact/index.html',
  'policies/index.html',
  '404.html',
];

const pageRouteMap = {
  'index.html': '/',
  'services/index.html': '/services/',
  'services/oil-change/index.html': '/services/oil-change/',
  'services/brake-repair/index.html': '/services/brake-repair/',
  'services/muffler-exhaust/index.html': '/services/muffler-exhaust/',
  'services/wheel-alignment/index.html': '/services/wheel-alignment/',
  'services/tires/index.html': '/services/tires/',
  'services/check-engine-diagnostics/index.html': '/services/check-engine-diagnostics/',
  'services/steering-suspension/index.html': '/services/steering-suspension/',
  'services/fleet-commercial/index.html': '/services/fleet-commercial/',
  'auto-body/index.html': '/auto-body/',
  'auto-body/collision-repair/index.html': '/auto-body/collision-repair/',
  'auto-body/box-truck-collision/index.html': '/auto-body/box-truck-collision/',
  'auto-body/ohio-right-to-choose-insurance/index.html': '/auto-body/ohio-right-to-choose-insurance/',
  'auto-body/undercoating/index.html': '/auto-body/undercoating/',
  'auto-body/detailing/index.html': '/auto-body/detailing/',
  'financing/index.html': '/financing/',
  'about/index.html': '/about/',
  'contact/index.html': '/contact/',
  'policies/index.html': '/policies/',
  '404.html': '/404.html',
};

const canonicalRoutes = Object.values(pageRouteMap).filter((r) => r !== '/404.html');
const canonicalUrls = canonicalRoutes.map((r) => `https://pcsautomotive.com${r}`);

const pageContents = {};
const pageIds = {};
for (const page of htmlPages) {
  const content = assertFile(page);
  pageContents[page] = content;
  if (content) {
    const ids = new Set();
    for (const m of content.matchAll(/\bid="([^"]+)"/g)) {
      ids.add(m[1]);
    }
    pageIds[pageRouteMap[page]] = ids;
  }
}

assertFile('CNAME', (c) => {
  if (c.trim() !== 'pcsautomotive.com') {
    errors.push(`dist/CNAME must equal "pcsautomotive.com", got "${c.trim()}"`);
  }
});
assertFile('.nojekyll');
assertFile('robots.txt', (c) => {
  if (!c.includes('https://pcsautomotive.com/sitemap.xml')) {
    errors.push('dist/robots.txt missing flat sitemap URL (https://pcsautomotive.com/sitemap.xml)');
  }
});
assertFile('llms.txt', (c) => {
  if (
    !c.includes('13920 Triskett Rd') ||
    !c.includes('13801 Triskett Rd') ||
    !c.includes('/auto-body/') ||
    !c.includes('/financing/') ||
    !c.includes('/policies/')
  ) {
    errors.push('dist/llms.txt missing Triskett Rd addresses, /auto-body/, /financing/, or /policies/ link');
  }
  for (const url of canonicalUrls) {
    if (!c.includes(url)) {
      errors.push(`dist/llms.txt missing canonical route link: ${url}`);
    }
  }
  if (!c.includes('https://www.facebook.com/PCSAutoCleveland')) {
    errors.push('dist/llms.txt missing canonical Facebook URL');
  }
  if (!c.includes('https://www.instagram.com/pcsautocleveland/')) {
    errors.push('dist/llms.txt missing canonical Instagram URL');
  }
  for (const req of [
    'Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal)',
    'New Tire Sales & Installation — all major brands ordered via distributors',
    'Snap Loan financing invoices',
    '10% off total invoice',
    'ORC § 2913.47',
    'Kufner Towing Inc.',
    '(216) 529-3320',
    'night drop-box / key drop',
    'Free Pre-Purchase Used-Car Inspection',
  ]) {
    if (!c.includes(req)) {
      errors.push(`dist/llms.txt missing required service/policy copy: "${req}"`);
    }
  }
});

// Flat single-file dist/sitemap.xml (<urlset> with all 20 canonical URLs)
assertFile('sitemap.xml', (c) => {
  if (/<sitemapindex\b/i.test(c)) {
    errors.push('dist/sitemap.xml must be a flat <urlset>, NOT a <sitemapindex>');
  }
  if (!/<urlset\b[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/i.test(c)) {
    errors.push('dist/sitemap.xml missing standard <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"> root');
  }
  const urlBlocks = [...c.matchAll(/<url>[\s\S]*?<\/url>/gi)];
  if (urlBlocks.length !== canonicalUrls.length) {
    errors.push(`dist/sitemap.xml expected exactly ${canonicalUrls.length} <url> entries, found ${urlBlocks.length}`);
  }
  for (const expectedUrl of canonicalUrls) {
    if (!c.includes(`<loc>${expectedUrl}</loc>`)) {
      errors.push(`dist/sitemap.xml missing canonical URL: ${expectedUrl}`);
    }
  }
  for (const [block] of urlBlocks) {
    const lastmodMatch = block.match(/<lastmod>([^<]+)<\/lastmod>/i);
    if (!lastmodMatch || Number.isNaN(Date.parse(lastmodMatch[1].trim()))) {
      errors.push(`dist/sitemap.xml <url> entry missing valid ISO <lastmod>: ${block.slice(0, 120)}`);
    }
  }
});
assertFile('sitemap-index.xml');
assertFile('sitemap-0.xml', (c) => {
  for (const expectedUrl of canonicalUrls) {
    if (!c.includes(`<loc>${expectedUrl}</loc>`)) {
      errors.push(`dist/sitemap-0.xml missing canonical URL: ${expectedUrl}`);
    }
  }
});
assertFile('favicon.ico');
assertFile('favicon-32x32.png');
assertFile('apple-touch-icon.png');
assertFile('site.webmanifest', (c) => {
  try {
    const manifest = JSON.parse(c);
    if (manifest.short_name !== 'PCS Automotive') {
      errors.push(`dist/site.webmanifest short_name must be "PCS Automotive", got "${manifest.short_name}"`);
    }
  } catch (err) {
    errors.push(`Invalid dist/site.webmanifest JSON: ${err.message}`);
  }
});
assertFile('og-image.jpg');

// IndexNow verification key file (32-hex lowercase filename matching its contents)
const indexNowFiles = fs.readdirSync(distDir).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (indexNowFiles.length !== 1) {
  errors.push(`Expected exactly 1 IndexNow 32-hex .txt file in dist/, found ${indexNowFiles.length}`);
} else {
  const keyFile = indexNowFiles[0];
  const expectedKey = keyFile.replace(/\.txt$/, '');
  const actualKey = fs.readFileSync(path.join(distDir, keyFile), 'utf8').trim();
  if (actualKey !== expectedKey) {
    errors.push(`dist/${keyFile} contents do not match filename`);
  }
}

// Gather emitted CSS contents for .woff2 preload hash verification
const astroDir = path.join(distDir, '_astro');
const cssBundleText = fs.existsSync(astroDir)
  ? fs
      .readdirSync(astroDir)
      .filter((f) => f.endsWith('.css'))
      .map((f) => fs.readFileSync(path.join(astroDir, f), 'utf8'))
      .join('\n')
  : '';

// 2. Banned copy rules & secret leak patterns (blocking)
const SECRET_LEAK_PATTERNS = [
  /cfat_|PCS_TRACKING_ADMIN_KEY|RESEND_API_KEY|TURNSTILE_SECRET_KEY=/i,
  /\bre_[A-Za-z0-9_]{20,}\b/,
];

function hasSecretLeak(text) {
  return SECRET_LEAK_PATTERNS.some((re) => re.test(text));
}

const BANNED_COPY_RULES = [
  { id: 'legacy-typo', pattern: /\b(deductables|collison|comeplete\s+tune|qualityn|serivce)\b/i },
  { id: 'retired-uncoating', pattern: /\buncoating\b/i },
  { id: 'retired-reset', pattern: /\breset\b/i },
  { id: 'retired-car-details', pattern: /\bcar\s+details\b/i },
  { id: 'legacy-pcs-auto', pattern: /\bPCS\s+Auto\b(?!\s+(?:Body|Repair))/i },
  { id: 'wrong-hours', pattern: /\b(?:6:00\s*PM|7:00\s*AM|5:30\s*PM)\b/i },
  {
    id: 'banned-deductible',
    pattern:
      /\b(?:we\s+(?:pay|cover|waive)\s+(?:up\s+to\s+\$\d+\s+(?:of\s+your\s+)?)?deductible|up\s+to\s+\$\d+\s+(?:of\s+your\s+(?:insurance\s+)?)?deductible|deductible\s+(?:coverage|help|waiver))\b/i,
  },
  { id: 'wrong-oil-price', pattern: /(?:\$29\.95|\$30\b[^.]{0,30}\boil\b|\boil\b[^.]{0,30}\$30\b)/i },
  {
    id: 'unverified-promo',
    pattern: /\b(?:smart\s*tv|raffle|free\s+all\s+bulbs|lowest\s+price|tractor[- ]trailer)\b/i,
  },
  { id: 'retired-75-off-coupon', pattern: /\$75\s+off\b/i },
  { id: 'retired-free-oil-change', pattern: /\bfree\s+oil\s+change\b/i },
  {
    id: 'unverified-tire-brand-exclusivity',
    pattern: /\b(?:authorized|exclusive)\s+(?:goodyear|firestone)\b/i,
  },
  { id: 'unverified-rv', pattern: /\bRV\b/ },
  { id: 'unverified-loaner-count', pattern: /\b(?:15|50)\s+(?:free\s+)?loaners?\b/i },
  { id: 'retired-phone', pattern: /952[-\s]?3625/ },
  {
    id: 'unverified-towing',
    pattern: /\b(?:towing\s*(?:&|and)\s*pick-?up\s*\/\s*drop-?off|towing\s+(?:is\s+)?available\s+(?:upon|on)\s+request|(?:in-?house|free)\s+towing)\b/i,
  },
  { id: 'customer-supplied-parts', pattern: /\bcustomer[- ]supplied\s+parts?\b/i },
  { id: 'retired-employee-photo', pattern: /03-mechanic-service-bay/i },
  { id: 'legacy-gmail', pattern: /pcsauto1@gmail\.com/i },
];

const WARN_COPY_RULES = [];

// Enforce BANNED_COPY_RULES & secret leak rules on dist/llms.txt as well as HTML pages
const llmsDistPath = path.join(distDir, 'llms.txt');
if (fs.existsSync(llmsDistPath)) {
  const llmsContent = fs.readFileSync(llmsDistPath, 'utf8');
  for (const rule of BANNED_COPY_RULES) {
    const match = llmsContent.match(rule.pattern);
    if (match) {
      errors.push(`Banned copy [${rule.id}] "${match[0]}" found in dist/llms.txt`);
    }
  }
  if (hasSecretLeak(llmsContent)) {
    errors.push('Potential secret leak detected in dist/llms.txt');
  }
}

// Enforce secret leak rules across emitted client JS bundles (never matching public 0x4AAA... Turnstile sitekey)
if (fs.existsSync(astroDir)) {
  for (const file of fs.readdirSync(astroDir).filter((f) => f.endsWith('.js'))) {
    const jsContent = fs.readFileSync(path.join(astroDir, file), 'utf8');
    if (hasSecretLeak(jsContent)) {
      errors.push(`Potential secret leak detected in dist/_astro/${file}`);
    }
  }
}

const totalRefs = new Set();
let webpCount = 0;

for (const [page, html] of Object.entries(pageContents)) {
  if (!html) continue;
  const route = pageRouteMap[page];
  const is404 = page === '404.html';
  const isAutoBody = route.startsWith('/auto-body');
  const isMechanicRoute = route.startsWith('/services') || route.startsWith('/financing');
  const isFinancing = page === 'financing/index.html';
  const isAbout = page === 'about/index.html';
  const isContact = page === 'contact/index.html';
  const isPolicies = page === 'policies/index.html';
  const isDedicatedService = dedicatedServicePages.has(page);

  // Tracking & secret hygiene
  if (!html.includes('https://go.pcsautomotive.com/e')) {
    errors.push(`Missing first-party tracking endpoint meta in dist/${page}`);
  }
  if (!html.includes('/metrics/gtm.js?id=GTM-M6DWNCPP')) {
    errors.push(`Missing first-party GTM-M6DWNCPP (/metrics/gtm.js) script tag in dist/${page}`);
  }
  if (html.includes('https://www.googletagmanager.com/gtm.js?id=GTM-M6DWNCPP')) {
    errors.push(`Unexpected legacy googletagmanager.com/gtm.js script tag in dist/${page}`);
  }
  if (
    !html.includes('AW-18653030783/pdCmCKvo6dQdEP_Sur5F') ||
    !html.includes('AW-18653030783/KjhjCK7o6dQdEP_Sur5F') ||
    !html.includes('AW-18653030783/dY7pCP_tkNodEP_Sur5F')
  ) {
    errors.push(`Missing Google Ads conversion labels in dist/${page}`);
  }
  if (hasSecretLeak(html)) {
    errors.push(`Potential secret leak detected in dist/${page}`);
  }
  if (/pcsauto1@gmail\.com/i.test(html)) {
    errors.push(`Banned copy [legacy-gmail] "pcsauto1@gmail.com" found in raw HTML of dist/${page}`);
  }

  // Strictly isolate web form to /contact/ only (#56 amended 2027-01-01)
  if (!isContact && /<form\b/i.test(html)) {
    errors.push(`Unexpected <form> element in dist/${page} (<form> allowed only on /contact/)`);
  }
  if (isContact) {
    for (const req of [
      'id="pcs-contact-form"',
      'https://go.pcsautomotive.com/contact',
      '0x4AAAAAAHMlC5p-kzHFLYz9',
      'name="website_url"',
      'id="pcs-turnstile-slot"',
    ]) {
      if (!html.includes(req)) {
        errors.push(`dist/${page} missing required Contact Form element: "${req}"`);
      }
    }
  }

  // Copy surface checks
  const copyText = collectCopySurface(html);
  for (const rule of BANNED_COPY_RULES) {
    const match = copyText.match(rule.pattern);
    if (match) {
      errors.push(`Banned copy [${rule.id}] "${match[0]}" found in dist/${page}`);
    }
  }
  for (const rule of WARN_COPY_RULES) {
    const matches = copyText.match(new RegExp(rule.pattern.source, `${rule.pattern.flags}g`));
    if (matches && matches.length > 0) {
      warnings.push(`[warn:${rule.id}] ${matches.length} occurrence(s) in dist/${page}`);
    }
  }

  // Canonical link check (must exist on indexable pages, omitted on 404.html)
  const canonicalMatches = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)];
  if (is404) {
    if (canonicalMatches.length > 0) {
      errors.push(`dist/${page} must NOT emit <link rel="canonical"> when noindex=true`);
    }
  } else {
    if (canonicalMatches.length !== 1) {
      errors.push(`dist/${page} expected exactly 1 <link rel="canonical">, found ${canonicalMatches.length}`);
    }

    // Indexable SERP metadata & social alt-text guardrails
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (!titleMatch) {
      errors.push(`dist/${page} missing <title> tag`);
    } else {
      const titleText = decodeHtmlEntities(titleMatch[1]).trim();
      if (titleText.length === 0 || titleText.length > 65) {
        errors.push(`dist/${page} <title> length ${titleText.length} must be <= 65 ("${titleText}")`);
      }
    }

    const descMatch =
      html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/i) ||
      html.match(/<meta\b[^>]*content="([^"]*)"[^>]*name="description"[^>]*>/i);
    if (!descMatch) {
      errors.push(`dist/${page} missing <meta name="description"> tag`);
    } else {
      const descText = decodeHtmlEntities(descMatch[1]).trim();
      if (descText.length < 120 || descText.length > 165) {
        errors.push(`dist/${page} <meta name="description"> length ${descText.length} must be 120–165 ("${descText}")`);
      }
    }

    const twitterAltMatch =
      html.match(/<meta\b[^>]*name="twitter:image:alt"[^>]*content="([^"]+)"[^>]*>/i) ||
      html.match(/<meta\b[^>]*content="([^"]+)"[^>]*name="twitter:image:alt"[^>]*>/i);
    if (!twitterAltMatch || !decodeHtmlEntities(twitterAltMatch[1]).trim()) {
      errors.push(`dist/${page} missing non-empty <meta name="twitter:image:alt"> tag`);
    }
  }

  // Empty src="" image check
  const emptySrcMatches = [...html.matchAll(/<img\b[^>]*\bsrc=""[^>]*>/gi)];
  if (emptySrcMatches.length > 0) {
    errors.push(`dist/${page} contains ${emptySrcMatches.length} <img> tag(s) with empty src=""`);
  }

  // Mobile CRO checks: OpenStatusBadge + AfterHoursBar (#56 zero-form) + context-aware 2-col MobileActionBar
  if (!is404) {
    if (!html.includes('data-pcs-open-status')) {
      errors.push(`dist/${page} missing fixed-height OpenStatusBadge (data-pcs-open-status)`);
    }
    if ((page === 'index.html' || page === 'services/index.html' || page === 'auto-body/index.html' || isAbout || isDedicatedService) && !html.includes('data-pcs-after-hours-bar')) {
      errors.push(`dist/${page} missing zero-form AfterHoursBar (data-pcs-after-hours-bar)`);
    }
  }
  const stickyBarMatch = html.match(
    /<div\b[^>]*data-track-placement="mobile_sticky_bar"[^>]*>([\s\S]*?)<\/div>/i
  );
  if (!stickyBarMatch) {
    errors.push(`dist/${page} missing MobileActionBar (data-track-placement="mobile_sticky_bar")`);
  } else if (isAutoBody) {
    const bar = stickyBarMatch[1];
    if (!bar.includes('tel:+12162514242') || bar.includes('tel:+12162513130')) {
      errors.push(`dist/${page} MobileActionBar must isolate 13801 phone (251-4242) only`);
    }
    if (!bar.includes('query_place_id=ChIJr9MGo_ntMIgRinD2Lolcm2A')) {
      errors.push(`dist/${page} MobileActionBar missing 1-tap 13801 Google Maps query_place_id`);
    }
  } else if (isMechanicRoute) {
    const bar = stickyBarMatch[1];
    if (!bar.includes('tel:+12162513130') || bar.includes('tel:+12162514242')) {
      errors.push(`dist/${page} MobileActionBar must isolate 13920 phone (251-3130) only`);
    }
    if (!bar.includes('query_place_id=ChIJm2iX2_ntMIgRIXcLTfwC0jI')) {
      errors.push(`dist/${page} MobileActionBar missing 1-tap 13920 Google Maps query_place_id`);
    }
  }

  // Header & nav tel: isolation checks
  const headerMatch = html.match(/<header\b[\s\S]*?<\/header>/i);
  if (!headerMatch) {
    errors.push(`dist/${page} missing <header> element`);
  } else {
    const primaryNavMatch = headerMatch[0].match(/<nav\b[^>]*aria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/i);
    if (!primaryNavMatch) {
      errors.push(`dist/${page} missing <nav aria-label="Primary">`);
    } else {
      const telLinks = [...primaryNavMatch[1].matchAll(/<a\b[^>]*href="(tel:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)];
      const expectedHeaderTel = isAutoBody ? 'tel:+12162514242' : 'tel:+12162513130';
      if (telLinks.length !== 1 || telLinks[0][1] !== expectedHeaderTel) {
        errors.push(
          `dist/${page} header primary tel: expected "${expectedHeaderTel}", got ${JSON.stringify(telLinks.map((t) => t[1]))}`
        );
      }
      for (const [, href, inner] of telLinks) {
        const label = stripTagsAndScripts(inner).trim();
        if (/^(Home|Services|Auto Body|About|About Us|Shop Photos|Locations|Directions)$/i.test(label)) {
          errors.push(`dist/${page} nav->tel: bug on link "${label}" -> ${href}`);
        }
      }
    }
  }

  // Also check no nav link outside CTA has tel: for standard nav labels
  for (const navMatch of html.matchAll(/<nav\b[\s\S]*?<\/nav>/gi)) {
    for (const aMatch of navMatch[0].matchAll(/<a\b[^>]*href="(tel:[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      const label = stripTagsAndScripts(aMatch[2]).trim();
      if (/^(Home|Services|Auto Body|About|About Us|Shop Photos|Locations|Directions)$/i.test(label)) {
        errors.push(`dist/${page} nav->tel: bug on link "${label}" -> ${aMatch[1]}`);
      }
    }
  }

  // Dead #hash target checks (same-page and cross-page local links)
  for (const m of html.matchAll(/<a\b[^>]*href="((?:\/[a-z0-9/-]*\/)?#([^"]+))"/gi)) {
    const fullHref = m[1];
    const hash = m[2];
    if (!hash) continue;
    let targetRoute = route;
    if (fullHref.startsWith('/')) {
      const slashIdx = fullHref.indexOf('#');
      targetRoute = fullHref.slice(0, slashIdx) || '/';
    }
    const targetIds = pageIds[targetRoute];
    if (!targetIds || !targetIds.has(hash)) {
      errors.push(`Dead hash link in dist/${page}: href="${fullHref}" (missing id="${hash}" on ${targetRoute})`);
    }
  }

  // .woff2 preload hash checks
  const inlineStyleText = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
    .map((m) => m[1])
    .join('\n');
  const preloadMatches = [...html.matchAll(/<link\b[^>]*rel="preload"[^>]*as="font"[^>]*href="([^"]+\.woff2)"[^>]*>/gi)];
  if (preloadMatches.length < 3) {
    errors.push(`dist/${page} expected at least 3 .woff2 font preloads, found ${preloadMatches.length}`);
  }
  for (const m of preloadMatches) {
    const href = m[1];
    const fullFontPath = path.join(distDir, href);
    if (!fs.existsSync(fullFontPath)) {
      errors.push(`dist/${page} preloaded font does not exist: ${href}`);
    }
    const baseName = path.basename(href);
    if ((cssBundleText || inlineStyleText) && !cssBundleText.includes(baseName) && !inlineStyleText.includes(baseName)) {
      errors.push(`dist/${page} preloaded font hash not referenced in emitted CSS: ${baseName}`);
    }
  }

  // HeroSlideshow LCP & deferred Leaflet CSS guards on index.html and auto-body/index.html
  if (page === 'index.html' || page === 'auto-body/index.html') {
    const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
    if (headMatch) {
      const headHtml = headMatch[1];
      const heroPreloadMatch = headHtml.match(
        /<link\b[^>]*rel="preload"[^>]*as="image"[^>]*>/i
      );
      if (!heroPreloadMatch || !heroPreloadMatch[0].includes('fetchpriority="high"')) {
        errors.push(`dist/${page} <head> must preload Hero Slide 0 WebP with fetchpriority="high"`);
      } else {
        const isrcset = heroPreloadMatch[0].match(/imagesrcset="([^"]+)"/i);
        if (!isrcset || !isrcset[1].includes('.webp')) {
          errors.push(`dist/${page} Hero Slide 0 preload missing WebP imagesrcset`);
        } else {
          for (const part of isrcset[1].split(',')) {
            const url = part.trim().split(/\s+/)[0];
            if (url && url.startsWith('/') && !fs.existsSync(path.join(distDir, url))) {
              errors.push(`dist/${page} Hero Slide 0 preload imagesrcset target missing: ${url}`);
            }
          }
        }
      }
      if (/<link\b[^>]*rel="stylesheet"[^>]*leaflet[^>]*>/i.test(headHtml)) {
        errors.push(`dist/${page} <head> must not render-block on Leaflet CSS (keep dynamic import)`);
      }
    }
    const slide0Match = html.match(/<figure\b[^>]*data-slide="0"[^>]*>([\s\S]*?)<\/figure>/i);
    if (!slide0Match || !slide0Match[1].includes('fetchpriority="high"')) {
      errors.push(`dist/${page} HeroSlideshow Slide 1 must include fetchpriority="high"`);
    }
    for (const sMatch of html.matchAll(/<figure\b[^>]*data-slide="([1-9]\d*)"[^>]*>([\s\S]*?)<\/figure>/gi)) {
      const idx = sMatch[1];
      const markup = sMatch[2];
      if (/\s(?:src|srcset)=/i.test(markup)) {
        errors.push(`dist/${page} HeroSlideshow deferred slide ${idx} must not have eager src/srcset attributes`);
      }
      if (!markup.includes('data-src=') || !markup.includes('data-srcset=')) {
        errors.push(`dist/${page} HeroSlideshow deferred slide ${idx} missing data-src/data-srcset`);
      }
    }
  }

  // Snap Loan compliance on /financing/ and mechanic pages with Snap callout
  if (isFinancing || route.startsWith('/services')) {
    const snapCopy = collectCopySurface(html);
    for (const banned of [
      { id: 'snap-48078', pattern: /\b48078\b/ },
      { id: 'snap-text-to-apply', pattern: /\btext\s+to\s+apply\b/i },
      { id: 'snap-no-credit-check', pattern: /\bno\s+credit\s+check\b/i },
      { id: 'snap-all-approved', pattern: /\ball\s+customers\s+approved\b/i },
      { id: 'snap-interest-free', pattern: /\b(?:interest\s+free|0%\s+interest|no\s+interest)\b/i },
      { id: 'snap-down-payment', pattern: /\bdown\s+payment\b/i },
      { id: 'snap-application-fee', pattern: /(?<!\bno\s)\bapplication\s+fees?\b/i },
    ]) {
      const m = snapCopy.match(banned.pattern);
      if (m) {
        errors.push(`Snap compliance violation [${banned.id}] "${m[0]}" found in dist/${page}`);
      }
    }
  }

  if (isFinancing) {
    if (/>\s*https?:\/\/snapfinance\.com\/legal\/products\s*</i.test(html)) {
      errors.push(`dist/${page} must use descriptive anchor text instead of bare URL for snapfinance.com/legal/products`);
    }
    for (const req of [
      'snapfinance.com/legal/products',
      'Snap Finance product and legal disclosures',
      'Not all applicants are approved',
      'go.pcsautomotive.com/snap',
      'merchant-banners-s3.snapfinance.com/Loans/EN/A1280x158.jpeg',
    ]) {
      if (!html.includes(req)) {
        errors.push(`dist/${page} missing required Snap Loan element/disclosure: "${req}"`);
      }
    }
  }

  // Strict Two-Shop Isolation on /auto-body/ AND ALL /auto-body/* routes (raw HTML + visible text!)
  if (isAutoBody) {
    for (const mechanicOnly of [
      'free standard bulb replacement',
      'new tire sales',
      'snap loan',
      'snap finance',
    ]) {
      if (copyText.toLowerCase().includes(mechanicOnly)) {
        errors.push(`Two-shop isolation violation: "${mechanicOnly}" found on dist/${page}`);
      }
    }
    if (/href="\/financing\/?"/i.test(html) || /\/financing\//i.test(html)) {
      errors.push(`Two-shop isolation violation: /financing/ reference found in raw HTML of dist/${page} prior to #67 enrollment`);
    }
    if (/\bsnap\b/i.test(html)) {
      errors.push(`Two-shop isolation violation: "snap" token found in raw HTML of dist/${page} prior to #67 enrollment`);
    }
  }

  // Strict Two-Shop Isolation on /services/ (no Section 5 Auto Body block!)
  if (page === 'services/index.html') {
    if (html.includes('id="body-undercoating-detailing"')) {
      errors.push('Two-shop isolation violation: Auto Body Section 5 (#body-undercoating-detailing) must be removed from /services/');
    }
    for (const req of [
      '$375',
      '$475',
      'per axle',
      '$150',
      'drop-off required',
      'Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal)',
      'New Tire Sales & Installation — all major brands ordered via distributors',
      '10% off total invoice',
      'Free Pre-Purchase Used-Car Inspection',
      'Kufner Towing Inc.',
      'night drop-box / key drop',
    ]) {
      if (!copyText.toLowerCase().includes(req.toLowerCase())) {
        errors.push(`dist/${page} missing required service disclosure: "${req}"`);
      }
    }
  }

  if (page === 'auto-body/index.html') {
    for (const req of [
      '10% off total invoice',
      'orc § 2913.47',
      'kufner towing inc.',
      '(216) 529-3320',
      'night drop-box / key drop',
    ]) {
      if (!copyText.toLowerCase().includes(req.toLowerCase())) {
        errors.push(`dist/${page} missing required auto-body disclosure: "${req}"`);
      }
    }
  }

  if (isAbout) {
    for (const req of [
      '1990',
      '10% off total invoice',
      'orc § 2913.47',
      'kufner towing inc.',
      '(216) 529-3320',
      'night drop-box / key drop',
      'free pre-purchase used-car inspection',
    ]) {
      if (!copyText.toLowerCase().includes(req.toLowerCase())) {
        errors.push(`dist/${page} missing required about disclosure: "${req}"`);
      }
    }
  }

  if (isContact) {
    for (const req of ['kufner towing inc.', '(216) 529-3320', 'night drop-box / key drop']) {
      if (!copyText.toLowerCase().includes(req.toLowerCase())) {
        errors.push(`dist/${page} missing required contact disclosure: "${req}"`);
      }
    }
  }

  if (isPolicies) {
    for (const req of [
      '3%',
      'debit',
      'snap loan',
      '0% credit card surcharge',
      '12,000',
      'https://policies.google.com/technologies/partner-sites',
      '$375',
      '$475',
      'per axle',
      '$150',
      'drop-off required',
      'Free Standard Bulb Replacement (standard incandescent/halogen bulbs only; excludes specialty LED/HID assemblies and bumper/housing removal)',
      '10% off total invoice',
      'orc § 2913.47',
      'kufner towing inc.',
      '(216) 529-3320',
      'night drop-box / key drop',
      'free pre-purchase used-car inspection',
    ]) {
      if (!copyText.toLowerCase().includes(req.toLowerCase()) && !html.toLowerCase().includes(req.toLowerCase())) {
        errors.push(`dist/${page} missing required policy disclosure: "${req}"`);
      }
    }
  }

  // JSON-LD structured data validation
  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (is404) {
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of graph) {
          if (node['@type'] === 'AutoRepair' || node['@type'] === 'AutoBodyShop' || node['@type'] === 'LocalBusiness') {
            errors.push(`dist/${page} must NOT emit LocalBusiness/${node['@type']} JSON-LD`);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON-LD block in dist/${page}: ${err.message}`);
      }
    }
  } else if (jsonLdMatches.length === 0) {
    errors.push(`No JSON-LD structured data found in dist/${page}`);
  } else {
    for (const match of jsonLdMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const serialized = JSON.stringify(parsed);
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [];
        const org = graph.find((n) => n['@type'] === 'Organization');
        const webSite = graph.find((n) => n['@type'] === 'WebSite');
        const autoRepair = graph.find((n) => n['@type'] === 'AutoRepair');
        const autoBody = graph.find((n) => n['@type'] === 'AutoBodyShop');
        const webPage = graph.find((n) => n['@type'] === 'WebPage');
        const serviceNode = graph.find((n) => n['@type'] === 'Service');
        const breadcrumbNode = graph.find((n) => n['@type'] === 'BreadcrumbList');

        if (serialized.includes('AggregateRating')) {
          errors.push(`JSON-LD must NOT emit self-serving AggregateRating schema in dist/${page}`);
        }
        if (!org || org['@id'] !== 'https://pcsautomotive.com/#organization') {
          errors.push(`JSON-LD missing corporate Organization entity in dist/${page}`);
        } else if (org.foundingDate !== '1990') {
          errors.push(`JSON-LD Organization.foundingDate must be "1990" in dist/${page}`);
        }
        if (!webSite || webSite['@id'] !== 'https://pcsautomotive.com/#website') {
          errors.push(`JSON-LD missing WebSite entity in dist/${page}`);
        }
        if (!autoRepair || !autoBody) {
          errors.push(`JSON-LD must contain sibling top-level AutoRepair & AutoBodyShop entities in dist/${page}`);
        }
        for (const zip of ['44111', '44107', '44116', '44126', '44135', '44144']) {
          if (!serialized.includes(`"postalCode":"${zip}"`)) {
            errors.push(`JSON-LD areaServed missing West Side postalCode "${zip}" in dist/${page}`);
          }
        }
        const undercoatingOffer = autoBody?.hasOfferCatalog?.itemListElement?.find(
          (o) => o?.itemOffered?.name === 'Undercoating (Ohio Road-Salt Protection)'
        );
        if (undercoatingOffer?.priceSpecification?.minPrice !== '800.00') {
          errors.push(`JSON-LD AutoBodyShop Undercoating offer missing minPrice "800.00" in dist/${page}`);
        }
        const faqNodes = graph.filter((n) => n['@type'] === 'FAQPage');
        const expectsFaq =
          page === 'services/index.html' ||
          page === 'auto-body/index.html' ||
          page === 'financing/index.html' ||
          isDedicatedService;
        if (expectsFaq && (faqNodes.length !== 1 || !Array.isArray(faqNodes[0].mainEntity) || faqNodes[0].mainEntity.length < 5)) {
          errors.push(`JSON-LD expected exactly 1 FAQPage with >=5 questions in dist/${page}, found ${faqNodes.length}`);
        }
        if (!expectsFaq && faqNodes.length > 0) {
          errors.push(`JSON-LD unexpected FAQPage in dist/${page}`);
        }
        if (!autoRepair?.hasMap || !String(autoRepair.hasMap).includes('query_place_id=ChIJm2iX2_ntMIgRIXcLTfwC0jI')) {
          errors.push(`JSON-LD AutoRepair.hasMap missing canonical query_place_id=ChIJm2iX2_ntMIgRIXcLTfwC0jI in dist/${page}`);
        }
        if (!autoBody?.hasMap || !String(autoBody.hasMap).includes('query_place_id=ChIJr9MGo_ntMIgRinD2Lolcm2A')) {
          errors.push(`JSON-LD AutoBodyShop.hasMap missing canonical query_place_id=ChIJr9MGo_ntMIgRinD2Lolcm2A in dist/${page}`);
        }
        if (!html.includes('property="og:locale" content="en_US"')) {
          errors.push(`dist/${page} missing og:locale="en_US" meta tag`);
        }
        if (autoRepair?.department) {
          errors.push(`JSON-LD AutoRepair.department nesting must be removed in dist/${page}`);
        }
        if (!serialized.includes('+1-216-251-3130') || !serialized.includes('+1-216-251-4242')) {
          errors.push(`JSON-LD missing shop phone numbers in dist/${page}`);
        }
        if (!serialized.includes('info@pcsautomotive.com')) {
          errors.push(`JSON-LD missing un-obfuscated info@pcsautomotive.com email in dist/${page}`);
        }
        if (serialized.includes('pcsauto1@gmail.com')) {
          errors.push(`JSON-LD still contains legacy pcsauto1@gmail.com in dist/${page}`);
        }
        if (!serialized.includes('https://www.facebook.com/PCSAutoCleveland') || !serialized.includes('https://www.instagram.com/pcsautocleveland/')) {
          errors.push(`JSON-LD missing canonical Facebook/Instagram sameAs URLs in dist/${page}`);
        }

        if (isDedicatedService) {
          const expectedProvider = isAutoBody
            ? 'https://pcsautomotive.com/auto-body/#auto-body'
            : 'https://pcsautomotive.com/#auto-repair';
          const expectedServiceId = `https://pcsautomotive.com${route}#service`;
          if (!serviceNode || serviceNode['@id'] !== expectedServiceId) {
            errors.push(`JSON-LD missing dedicated @type: "Service" node (${expectedServiceId}) in dist/${page}`);
          } else if (serviceNode.provider?.['@id'] !== expectedProvider) {
            errors.push(`JSON-LD Service.provider mismatch in dist/${page}: expected ${expectedProvider}`);
          }
          if (!webPage || webPage.mainEntity?.['@id'] !== expectedServiceId) {
            errors.push(`JSON-LD WebPage.mainEntity mismatch in dist/${page}: expected ${expectedServiceId}`);
          }
          if (!breadcrumbNode || !Array.isArray(breadcrumbNode.itemListElement) || breadcrumbNode.itemListElement.length !== 3) {
            errors.push(`JSON-LD expected 3-level BreadcrumbList in dist/${page}`);
          }
        } else {
          const expectedMainEntity = isAutoBody
            ? 'https://pcsautomotive.com/auto-body/#auto-body'
            : isPolicies || isContact || isAbout
              ? 'https://pcsautomotive.com/#organization'
              : 'https://pcsautomotive.com/#auto-repair';
          if (!webPage || webPage.mainEntity?.['@id'] !== expectedMainEntity) {
            errors.push(`JSON-LD WebPage.mainEntity mismatch in dist/${page}: expected ${expectedMainEntity}`);
          }
        }
      } catch (err) {
        errors.push(`Invalid JSON-LD block in dist/${page}: ${err.message}`);
      }
    }
  }

  // Verify all local href/src/data-src/srcset/data-srcset references exist in dist/
  const refs = new Set();
  for (const m of html.matchAll(/(?:src|data-src|href)="(\/[^"#?]*)"/g)) {
    refs.add(m[1]);
  }
  for (const m of html.matchAll(/(?:srcset|data-srcset)="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const url = part.trim().split(/\s+/)[0];
      if (url && url.startsWith('/')) refs.add(url);
    }
  }

  for (const ref of refs) {
    totalRefs.add(ref);
    if (ref === '/' || ref === '/metrics/gtm.js') continue;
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

for (const w of warnings) {
  console.warn(`WARN: ${w}`);
}

if (errors.length > 0) {
  console.error('\nVerification FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `Verification PASSED: Checked ${htmlPages.length} pages (${canonicalUrls.length} canonical routes in flat sitemap.xml), ${totalRefs.size} unique local references (${webpCount} WebP references), and ${warnings.length} non-blocking warning(s).`
);
