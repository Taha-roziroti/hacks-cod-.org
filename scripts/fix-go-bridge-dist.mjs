import fs from 'node:fs';
import path from 'node:path';
import {
  CHECKOUT_BRIDGE_SLUGS,
  checkoutDestinationForSlug,
} from '../src/config/checkout-redirects.mjs';

/**
 * Astro static builds replace /go/* with a visible 2s meta-refresh page.
 * Prod uses edge/middleware 302 first; this fallback is instant and blank for preview/CDN misses.
 */
const distGo = path.join(process.cwd(), 'dist', 'go');
let count = 0;

for (const slug of CHECKOUT_BRIDGE_SLUGS) {
  const destination = checkoutDestinationForSlug(slug);
  if (!destination) continue;

  const dir = path.join(distGo, slug);
  fs.mkdirSync(dir, { recursive: true });

  const html = `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title></title><script>location.replace(${JSON.stringify(destination)})</script></head><body></body></html>`;

  fs.writeFileSync(path.join(dir, 'index.html'), html);
  count += 1;
}

console.log(`fix-go-bridge-dist: wrote ${count} instant bridge page(s)`);