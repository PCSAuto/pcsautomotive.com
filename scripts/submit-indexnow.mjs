#!/usr/bin/env node
/**
 * Post-deploy IndexNow notification for pcsautomotive.com.
 * Dynamically reads all canonical <loc> URLs from dist/sitemap.xml (falling back to
 * INDEXNOW_URLS env JSON in CI deploy jobs or live https://pcsautomotive.com/sitemap.xml)
 * and submits them to https://api.indexnow.org/indexnow (Bing, Yandex, Copilot, Seznam, Naver).
 * Non-fatal on transient network issues so GitHub Pages deploys never flake.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'pcsautomotive.com';
const PUBLIC_DIR = path.resolve('public');
const DIST_SITEMAP = path.resolve('dist/sitemap.xml');

function findIndexNowKey() {
  if (!fs.existsSync(PUBLIC_DIR)) return null;
  const files = fs.readdirSync(PUBLIC_DIR).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (files.length !== 1) return null;
  const file = files[0];
  const expected = file.replace(/\.txt$/, '');
  const content = fs.readFileSync(path.join(PUBLIC_DIR, file), 'utf8').trim();
  if (content !== expected) {
    throw new Error(`IndexNow key file ${file} content does not match filename`);
  }
  return expected;
}

function parseSitemapUrls(xml) {
  const urls = [];
  const seen = new Set();
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
    const url = match[1].trim();
    if (!url.startsWith(`https://${HOST}/`) || seen.has(url)) continue;
    seen.add(url);
    urls.push(url);
  }
  return urls;
}

async function resolveUrlList() {
  if (fs.existsSync(DIST_SITEMAP)) {
    const urls = parseSitemapUrls(fs.readFileSync(DIST_SITEMAP, 'utf8'));
    if (urls.length > 0) return { urls, source: 'dist/sitemap.xml' };
  }

  const envUrls = process.env.INDEXNOW_URLS;
  if (envUrls) {
    try {
      const parsed = JSON.parse(envUrls);
      if (Array.isArray(parsed)) {
        const urls = parsed.filter(
          (u) => typeof u === 'string' && u.startsWith(`https://${HOST}/`)
        );
        if (urls.length > 0) return { urls, source: 'env:INDEXNOW_URLS' };
      }
    } catch {
      // Fall through to live sitemap fetch
    }
  }

  const res = await fetch(`https://${HOST}/sitemap.xml`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch https://${HOST}/sitemap.xml (HTTP ${res.status})`);
  }
  const urls = parseSitemapUrls(await res.text());
  return { urls, source: `https://${HOST}/sitemap.xml` };
}

async function main() {
  const key = findIndexNowKey();
  if (!key) {
    console.warn('IndexNow: no 32-hex key file found in public/; skipping submission.');
    return;
  }

  let resolved;
  try {
    resolved = await resolveUrlList();
  } catch (err) {
    console.warn(
      'IndexNow URL resolution warning (non-fatal):',
      err instanceof Error ? err.message : String(err)
    );
    return;
  }

  if (resolved.urls.length === 0) {
    console.warn(`IndexNow: no canonical URLs found in ${resolved.source}; skipping submission.`);
    return;
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: resolved.urls,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    const text = (await res.text()).trim();
    console.log(
      JSON.stringify({
        ok: res.status === 200 || res.status === 202,
        status: res.status,
        source: resolved.source,
        urlsSubmitted: resolved.urls.length,
        keyLocation: payload.keyLocation,
        response: text.slice(0, 200) || undefined,
      })
    );
    if (res.status !== 200 && res.status !== 202) {
      console.warn(`IndexNow returned HTTP ${res.status} (non-fatal): ${text.slice(0, 200)}`);
    }
  } catch (err) {
    console.warn('IndexNow submission warning (non-fatal):', err instanceof Error ? err.message : String(err));
  }
}

main();
