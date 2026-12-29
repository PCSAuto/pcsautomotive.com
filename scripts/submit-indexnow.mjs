#!/usr/bin/env node
/**
 * Post-deploy IndexNow notification for pcsautomotive.com.
 * Submits canonical URLs to https://api.indexnow.org/indexnow (Bing, Yandex, Copilot, Seznam, Naver).
 * Non-fatal on transient network issues so GitHub Pages deploys never flake.
 */
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'pcsautomotive.com';
const PUBLIC_DIR = path.resolve('public');
const URL_LIST = [
  'https://pcsautomotive.com/',
  'https://pcsautomotive.com/services/',
  'https://pcsautomotive.com/auto-body/',
  'https://pcsautomotive.com/financing/',
  'https://pcsautomotive.com/policies/',
];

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

async function main() {
  const key = findIndexNowKey();
  if (!key) {
    console.warn('IndexNow: no 32-hex key file found in public/; skipping submission.');
    return;
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: URL_LIST,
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
        urlsSubmitted: URL_LIST.length,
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
