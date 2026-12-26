import fs from 'node:fs';
import path from 'node:path';
import { PATH_REDIRECTS } from './redirects.mjs';
import { checkoutRedirectLines } from '../src/config/checkout-redirects.mjs';

const KEYWORD_REDIRECTS = [
  ['/buy-apex-legends-cheats', '/'],
  ['/buy-apex-legends-cheats/', '/'],
  ['/buy-apex-legends-cheat', '/'],
  ['/buy-apex-legends-cheat/', '/'],
  ['/best-apex-legends-cheats', '/review/'],
  ['/best-apex-legends-cheats/', '/review/'],
  ['/apex-legends-cheats', '/'],
  ['/apex-legends-cheats/', '/'],
  ['/buy-mw4-cheats', '/'],
  ['/buy-mw4-cheats/', '/'],
  ['/buy-mw4-cheat', '/'],
  ['/buy-mw4-cheat/', '/'],
  ['/mw4-aimbot', '/blog/guide-module-a/'],
  ['/mw4-aimbot/', '/blog/guide-module-a/'],
  ['/mw4-esp', '/blog/guide-module-b/'],
  ['/mw4-esp/', '/blog/guide-module-b/'],
  ['/contact', '/go/'],
  ['/contact/', '/go/'],
  ['/support', '/'],
  ['/support/', '/'],
  ['/cloud-dma-setup', '/blog/guide-hosting/'],
  ['/cloud-dma-setup/', '/blog/guide-hosting/'],
  ['/guides/cloud-dma-setup', '/blog/guide-hosting/'],
  ['/guides/cloud-dma-setup/', '/blog/guide-hosting/'],
  ['/guides/system-requirements', '/blog/guide-hosting/'],
  ['/guides/system-requirements/', '/blog/guide-hosting/'],
  ['/cheats', '/'],
  ['/cheats/', '/'],
  ['/pricing/', '/'],
  ['/apex-legends-cloud-dma/', '/review/#cloud-dma'],
  ['/cloud-dma/', '/review/#cloud-dma'],
  ['/utility/', '/review/#skin-changer'],
  ['/sitemap-index.xml', '/sitemap.xml'],
  ['/sitemap-0.xml', '/sitemap.xml'],
];

const ASTRO_REDIRECTS = [
  ["'/guides/system-requirements/': '/blog/guide-hosting/'", 'legacy system requirements'],
  ["'/guides/cloud-dma-setup/': '/blog/guide-hosting/'", 'legacy cloud setup'],
  ["'/pricing/': '/'", 'legacy pricing'],
  ["'/features/': '/blog/guide-module-a/'", 'features alias'],
  ["'/esp/': '/blog/guide-module-b/'", 'esp alias'],
  ["'/contact/': '/go/'", 'contact alias'],
  ["'/support/': '/'", 'support removed'],
  ["'/cheats/': '/'", 'legacy cheats catalog'],
];

const errors = [];

const astroConfig = fs.readFileSync(path.join(process.cwd(), 'astro.config.mjs'), 'utf8');
for (const [snippet, label] of ASTRO_REDIRECTS) {
  if (!astroConfig.includes(snippet)) {
    errors.push(`astro.config.mjs missing ${label}: ${snippet}`);
  }
}

for (const [from, to] of KEYWORD_REDIRECTS) {
  const mapped = PATH_REDIRECTS.get(from);
  if (mapped !== to) {
    errors.push(`PATH_REDIRECTS[${from}] expected ${to}, got ${mapped ?? 'undefined'}`);
  }
}

const redirectsFile = fs.readFileSync(path.join(process.cwd(), 'public', '_redirects'), 'utf8');
for (const [from, to] of KEYWORD_REDIRECTS) {
  const line = `${from} ${to} 301`;
  if (!redirectsFile.includes(line)) {
    errors.push(`public/_redirects missing line: ${line}`);
  }
}

const checkoutLines = checkoutRedirectLines();
for (const line of checkoutLines) {
  if (!redirectsFile.includes(line)) {
    errors.push(`public/_redirects missing checkout line: ${line}`);
  }
}

if (errors.length) {
  console.error('verify-redirects failed:\n' + errors.map((e) => `- ${e}`).join('\n'));
  process.exit(1);
}

console.log('verify-redirects: OK');