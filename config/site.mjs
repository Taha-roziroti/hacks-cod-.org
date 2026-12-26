/**
 * Canonical site host — imported by Astro, src/data/site.ts, and Node build scripts.
 */

export const SITE_HOST = 'example.com';
export const SITE_URL = `https://${SITE_HOST}`;

/** Indexable commercial URLs (verify-seo audits these). */
export const INDEXABLE_MONEY_ROUTES = ['/'];

/** Canonical SEO pages included in sitemap.xml (noindex routes omitted). */
export const INDEXABLE_SEO_ROUTES = [
  '/',
  '/cloud-dma/',
  '/hwid-spoofer/',
  '/utility/',
  '/addon/',
  '/review/',
  '/blog/',
  '/blog/guide-anti-cheat/',
  '/blog/guide-policy/',
  '/blog/guide-module-a/',
  '/blog/guide-module-b/',
  '/blog/guide-hosting/',
  '/blog/guide-account-risk/',
  '/forum/',
  '/forum/thread-detection/',
  '/forum/thread-compat-a/',
  '/forum/thread-compat-b/',
  '/forum/thread-accounts/',
  '/about/',
];

const SHOWCASE = '/images/showcase';
const PLACEHOLDER_16x9 = `${SHOWCASE}/placeholder-16x9.webp`;

const SITEMAP_IMAGE_FILES = Object.fromEntries(
  INDEXABLE_SEO_ROUTES.map((route) => [route, PLACEHOLDER_16x9]),
);

const SITEMAP_IMAGE_TITLES = Object.fromEntries(
  INDEXABLE_SEO_ROUTES.map((route) => [route, '[Image description]']),
);

export function buildSitemapImages(siteUrl = SITE_URL) {
  const image = (file, title) => ({ loc: `${siteUrl}${file}`, title });
  const out = {};
  for (const route of INDEXABLE_SEO_ROUTES) {
    const title = SITEMAP_IMAGE_TITLES[route] ?? '[Image description]';
    const file = SITEMAP_IMAGE_FILES[route] ?? PLACEHOLDER_16x9;
    out[route] = [image(file, title)];
  }
  return out;
}