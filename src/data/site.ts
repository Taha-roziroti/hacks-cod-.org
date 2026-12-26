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
  '[Section paragraph] Site purpose placeholder describing what this website documents and sells.';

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
  [SITE_ROUTES.blogValorantAimbot]: '[SEO keyword phrase] aimbot settings guide',
  [SITE_ROUTES.blogValorantPlayerEsp]: '[SEO keyword phrase] player esp guide',
  [SITE_ROUTES.blogValorantAbilityEsp]: '[SEO keyword phrase] ability esp guide',
  [SITE_ROUTES.blogCloudDmaValorant]: '[SEO keyword phrase] cloud dma guide',
  [SITE_ROUTES.blogValorantHwid]: '[SEO keyword phrase] hwid spoofer guide',
  [SITE_ROUTES.blogGameSkinChanger]: '[SEO keyword phrase] skin changer guide',
  [SITE_ROUTES.forum]: '[SEO keyword phrase] forum',
  [SITE_ROUTES.forumAimbotSmoothness]: '[SEO keyword phrase] aimbot smoothness thread',
  [SITE_ROUTES.forumEspDistance]: '[SEO keyword phrase] esp distance thread',
  [SITE_ROUTES.forumWorldVisuals]: '[SEO keyword phrase] world visual thread',
  [SITE_ROUTES.forumSpikeTimer]: '[SEO keyword phrase] spike timer thread',
  [SITE_ROUTES.forumConfigProfiles]: '[SEO keyword phrase] config profiles thread',
  [SITE_ROUTES.forumCloudDmaSetup]: '[SEO keyword phrase] cloud dma setup thread',
  [SITE_ROUTES.forumTpmHwid]: '[SEO keyword phrase] tpm hwid thread',
  [SITE_ROUTES.forumSkinChanger]: '[SEO keyword phrase] skin changer thread',
};

export { INDEXABLE_MONEY_ROUTES } from '../../config/site.mjs';

const og = (file: string) => `/og/${file}`;

export const OG_IMAGES: Record<string, string> = {
  '/': og('home.jpg'),
  [SITE_ROUTES.cloudDma]: og('default.jpg'),
  [SITE_ROUTES.review]: og('default.jpg'),
  [SITE_ROUTES.blog]: og('default.jpg'),
  [SITE_ROUTES.blogValorantAimbot]: og('default.jpg'),
  [SITE_ROUTES.blogValorantPlayerEsp]: og('default.jpg'),
  [SITE_ROUTES.blogValorantAbilityEsp]: og('default.jpg'),
  [SITE_ROUTES.blogCloudDmaValorant]: og('default.jpg'),
  [SITE_ROUTES.blogValorantHwid]: og('default.jpg'),
  [SITE_ROUTES.blogGameSkinChanger]: og('default.jpg'),
  [SITE_ROUTES.forum]: og('default.jpg'),
  [SITE_ROUTES.forumAimbotSmoothness]: og('default.jpg'),
  [SITE_ROUTES.forumEspDistance]: og('default.jpg'),
  [SITE_ROUTES.forumWorldVisuals]: og('default.jpg'),
  [SITE_ROUTES.forumSpikeTimer]: og('default.jpg'),
  [SITE_ROUTES.forumConfigProfiles]: og('default.jpg'),
  [SITE_ROUTES.forumCloudDmaSetup]: og('default.jpg'),
  [SITE_ROUTES.forumTpmHwid]: og('default.jpg'),
  [SITE_ROUTES.forumSkinChanger]: og('default.jpg'),
  '/about/': og('default.jpg'),
  default: og('default.jpg'),
};

export function ogImageForPath(pathname: string): string {
  const path = pathname.endsWith('/') || pathname === '' ? pathname || '/' : `${pathname}/`;
  return OG_IMAGES[path] ?? OG_IMAGES.default!;
}

export const SITEMAP_IMAGES = buildSitemapImages();