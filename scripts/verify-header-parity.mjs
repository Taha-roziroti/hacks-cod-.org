import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const routes = [
  '/',
  '/cloud-dma/',
  '/hwid-spoofer/',
  '/utility/',
  '/addon/',
  '/blog/',
  '/forum/',
];

function readHtml(route) {
  const file =
    route === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.slice(1), 'index.html');
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, 'utf8');
}

function extractHeader(html) {
  const header = html.match(/<header\b[^>]*data-site-header[\s\S]*?<\/header>/i)?.[0] ?? '';
  return header.replace(/\s+/g, ' ').trim();
}

const errors = [];
let reference = null;
let referenceRoute = null;

for (const route of routes) {
  const html = readHtml(route);
  if (!html) {
    errors.push(`Missing built page for ${route}`);
    continue;
  }
  const header = extractHeader(html);
  if (!header) {
    errors.push(`${route}: missing <header data-site-header>`);
    continue;
  }
  if (!reference) {
    reference = header;
    referenceRoute = route;
    continue;
  }
  if (header !== reference) {
    errors.push(`${route}: site header HTML differs from ${referenceRoute} (nav must be identical on every page)`);
  }
}

if (reference && !reference.includes('[Site name]')) {
  errors.push('Header brand must show “[Site name]” placeholder');
}
if (reference && reference.includes('Support') && reference.includes('aria-label="Primary"')) {
  errors.push('Primary nav must not include a Support link');
}
if (reference && !reference.includes('[Nav label] Utility B')) {
  errors.push('Primary nav must include [Nav label] Utility B (full product catalog)');
}

if (errors.length) {
  console.error('verify-header-parity failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`verify-header-parity: OK (${routes.length} routes)`);