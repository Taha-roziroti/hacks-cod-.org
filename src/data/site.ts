/** Canonical SEO / site identity — host from config/site.mjs. */

import { SITE_HOST as CANONICAL_HOST, SITE_URL as CANONICAL_URL, buildSitemapImages } from '../../config/site.mjs';
import { PLACEHOLDER_COPY, SITE_ROUTES } from './placeholders';

export const SITE_HOST = CANONICAL_HOST;
export const SITE_URL = CANONICAL_URL;

export const SITE_NAME = PLACEHOLDER_COPY.siteName;
export const SITE_BRAND = SITE_NAME;

export const PRODUCT_BASE = SITE_ROUTES.home;
export const TITLE_PREFIX = PLACEHOLDER_COPY.title;

export const PRODUCT_ID = `${SITE_URL}/#product`;

export const SITE_PURPOSE =
  'Cod Hacks documents and sells Modern Warfare 4 PC hacks, companion utilities, and setup guides for Windows players.';

export const SITE_ABOUT = [
  '[Card title] Product overview',
  '[Card title] Hosting requirements',
  '[Card title] Policy explainers',
  '[Card title] Community forum',
  '[Card title] Desktop platform',
  '[Card title] Account risk guides',
] as const;

export const LISTED_PRICES = {
  monthlyUsd: 0,
  lifetimeUsd: 0,
  cloudDmaLifetimeUsd: 0,
} as const;

export const SEO_ROUTE_INTENTS: Record<string, string> = {
  '/': '[SEO keyword phrase] home',
  [SITE_ROUTES.cloudDma]: '[SEO keyword phrase] add-on A',
  [SITE_ROUTES.review]: '[SEO keyword phrase] review',
  [SITE_ROUTES.blog]: '[SEO keyword phrase] guides',
  [SITE_ROUTES.blogGuideModuleA]: '[SEO keyword phrase] guide module A',
  [SITE_ROUTES.blogGuideModuleB]: '[SEO keyword phrase] guide module B',
  [SITE_ROUTES.blogGuideAntiCheat]: '[SEO keyword phrase] anti-cheat guide',
  [SITE_ROUTES.blogGuidePolicy]: '[SEO keyword phrase] policy guide',
  [SITE_ROUTES.blogGuideHosting]: '[SEO keyword phrase] hosting guide',
  [SITE_ROUTES.blogGuideAccountRisk]: '[SEO keyword phrase] account risk guide',
  [SITE_ROUTES.forum]: '[SEO keyword phrase] forum',
  [SITE_ROUTES.forumThreadDetection]: '[SEO keyword phrase] detection thread',
  [SITE_ROUTES.forumThreadCompatA]: '[SEO keyword phrase] compatibility thread A',
  [SITE_ROUTES.forumThreadCompatB]: '[SEO keyword phrase] compatibility thread B',
  [SITE_ROUTES.forumThreadAccounts]: '[SEO keyword phrase] accounts thread',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  [SITE_ROUTES.cloudDma]: og('default.jpg'),
  [SITE_ROUTES.review]: og('default.jpg'),
  [SITE_ROUTES.blog]: og('default.jpg'),
  [SITE_ROUTES.blogGuideModuleA]: og('default.jpg'),
  [SITE_ROUTES.blogGuideModuleB]: og('default.jpg'),
  [SITE_ROUTES.blogGuideAntiCheat]: og('default.jpg'),
  [SITE_ROUTES.blogGuidePolicy]: og('default.jpg'),
  [SITE_ROUTES.blogGuideHosting]: og('default.jpg'),
  [SITE_ROUTES.blogGuideAccountRisk]: og('default.jpg'),
  [SITE_ROUTES.forum]: og('default.jpg'),
  [SITE_ROUTES.forumThreadDetection]: og('default.jpg'),
  [SITE_ROUTES.forumThreadCompatA]: og('default.jpg'),
  [SITE_ROUTES.forumThreadCompatB]: og('default.jpg'),
  [SITE_ROUTES.forumThreadAccounts]: og('default.jpg'),
  '/about/': og('default.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages();