/** Partner checkout URLs (used directly on product pages and after product selection). */
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';

/** @deprecated Use AFFILIATE_LINK_PLACEHOLDER */
export const CHECKOUT_LINK_PLACEHOLDER = AFFILIATE_LINK_PLACEHOLDER;

export const CHECKOUT_URLS = {
  mainProduct: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fvalorant&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fcloud-dma',
  hwidSpoofer: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fhwid-spoofer',
  skinChanger: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/TAHA?to=%2Fproducts%2Fugc&sf=zadeyo',
};

/** Slugs served by `src/pages/go/[slug].astro` (instant client redirect). */
export const CHECKOUT_BRIDGE_SLUGS = [
  'main-product',
  'cloud-dma',
  'hwid-spoofer',
  'skin-changer',
  'ugc',
];

const bridgePathSet = new Set(CHECKOUT_BRIDGE_SLUGS.map((s) => `/go/${s}/`));

const SLUG_TO_PRODUCT = {
  'main-product': 'mainProduct',
  'cloud-dma': 'cloudDma',
  'hwid-spoofer': 'hwidSpoofer',
  'skin-changer': 'skinChanger',
  ugc: 'ugc',
};

const PRODUCT_BRIDGE_SLUG = {
  mainProduct: 'main-product',
  cloudDma: 'cloud-dma',
  hwidSpoofer: 'hwid-spoofer',
  skinChanger: 'skin-changer',
  ugc: 'ugc',
};

export const CHECKOUT_HUB_PATH = '/go/';

function normalizeSlug(slug) {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

export function checkoutBridgePath(product = 'mainProduct') {
  const slug = PRODUCT_BRIDGE_SLUG[product] ?? PRODUCT_BRIDGE_SLUG.mainProduct;
  return `/go/${slug}/`;
}

/** Legacy paths only — used if old URLs appear in cached HTML. */
export function checkoutProductForPageSlug(slug) {
  const normalized = normalizeSlug(slug);
  if (normalized.includes('cloud-dma')) return 'cloudDma';
  if (normalized.includes('hwid-spoofer')) return 'hwidSpoofer';
  if (normalized.includes('/utility/')) return 'skinChanger';
  if (normalized.includes('/addon/')) return 'ugc';
  return 'mainProduct';
}

export function isDirectCheckoutPageSlug(_slug) {
  return false;
}

/** Hub on general pages; product bridge on dedicated product routes. */
export function affiliateHrefForContentSlug(slug) {
  if (isDirectCheckoutPageSlug(slug)) {
    return checkoutBridgePath(checkoutProductForPageSlug(slug));
  }
  return CHECKOUT_HUB_PATH;
}

/** Map CTA anchor text to the correct product bridge (home page, etc.). */
export function affiliateHrefForLinkLabel(label, pageSlug) {
  const text = String(label ?? '').toLowerCase();
  if (text.includes('cloud dma')) return checkoutBridgePath('cloudDma');
  if (text.includes('hwid')) return checkoutBridgePath('hwidSpoofer');
  if (text.includes('skin changer')) return checkoutBridgePath('skinChanger');
  if (text.includes('game account')) return checkoutBridgePath('ugc');
  if (
    text.includes('main valorant') ||
    text.includes('valorant hacks plan') ||
    text.includes('valorant hacks product') ||
    text.includes('main valorant hacks product') ||
    text.includes('valorant hacks collection')
  ) {
    return checkoutBridgePath('mainProduct');
  }
  return affiliateHrefForContentSlug(pageSlug);
}

/** Edge / serve redirects for legacy `/go/*` paths (none use external URLs here). */
export const CHECKOUT_PATH_REDIRECTS = new Map();

export function checkoutDestinationForSlug(slug) {
  const product = SLUG_TO_PRODUCT[slug];
  if (!product) return null;
  return CHECKOUT_URLS[product] ?? null;
}

/** 302 product bridge paths (`/go/main-product/`, etc.) to partner checkout. */
export function resolveGoBridgeRedirect(pathname) {
  if (!pathname.startsWith('/go/')) return null;
  const trimmed = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  const match = trimmed.match(/^\/go\/([^/]+)$/);
  if (!match) return null;
  return checkoutDestinationForSlug(match[1]);
}

function mergeSearchParams(destination, search) {
  if (!search || search === '?') return destination;
  if (!destination.startsWith('http://') && !destination.startsWith('https://')) return destination;
  const raw = search.startsWith('?') ? search.slice(1) : search;
  if (!raw) return destination;
  const dest = new URL(destination);
  const extra = new URLSearchParams(raw);
  for (const [key, value] of extra) {
    dest.searchParams.set(key, value);
  }
  return dest.toString();
}

export function isCheckoutBridgePath(pathname) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return bridgePathSet.has(normalized);
}

export function resolveCheckoutPathRedirect(pathname, search = '') {
  const go = resolveGoBridgeRedirect(pathname);
  if (go) return mergeSearchParams(go, search);

  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const withoutTrailing = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const fromMap =
    CHECKOUT_PATH_REDIRECTS.get(pathname) ??
    CHECKOUT_PATH_REDIRECTS.get(normalized) ??
    CHECKOUT_PATH_REDIRECTS.get(withoutTrailing);
  if (fromMap) return mergeSearchParams(fromMap, search);
  return null;
}

/** Relative lines only. Cloudflare static `_redirects` rejects absolute URLs. */
export function checkoutRedirectLines() {
  const lines = [];
  for (const [from, to] of CHECKOUT_PATH_REDIRECTS) {
    if (to.startsWith('http://') || to.startsWith('https://')) continue;
    lines.push(`${from} ${to} 302`);
  }
  return lines;
}