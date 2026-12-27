import { checkoutPathForProductId } from '../config/checkout';
import { PRODUCTS_PAGE_PATH, productSectionHref } from './productShowcase';

export type CheckoutProductId =
  | 'main-product'
  | 'cloud-dma'
  | 'hwid-spoofer'
  | 'skin-changer'
  | 'game-accounts';

export interface CheckoutCatalogProduct {
  id: CheckoutProductId;
  label: string;
  detail: string;
  pagePath: string;
}

const sectionById: Record<CheckoutProductId, string> = {
  'main-product': 'main-product',
  'cloud-dma': 'cloud-dma',
  'hwid-spoofer': 'hwid-spoofer',
  'skin-changer': 'skin-changer',
  'game-accounts': 'game-accounts',
};

/** Checkout catalog; every SKU shares the public products page. */
export const CHECKOUT_CATALOG_PRODUCTS: CheckoutCatalogProduct[] = [
  {
    id: 'main-product',
    label: 'MW4 Hacks',
    detail: 'Aimbot, player ESP, triggerbot, radar, and Hajin DMZ features for Modern Warfare 4 PC.',
    pagePath: productSectionHref(sectionById['main-product']),
  },
  {
    id: 'cloud-dma',
    label: 'Cloud DMA',
    detail: 'Hyper-V infrastructure layer listed for full functionality on supported MW4 builds.',
    pagePath: productSectionHref(sectionById['cloud-dma']),
  },
  {
    id: 'hwid-spoofer',
    label: 'HWID Spoofer',
    detail: 'Hardware ID utility with cleaner and TPM 2.0 support on 64-bit Windows 10 and 11.',
    pagePath: productSectionHref(sectionById['hwid-spoofer']),
  },
  {
    id: 'skin-changer',
    label: 'Skin Changer',
    detail: 'Cosmetic unlocker for weapon skins, outfits, and knife variants on supported titles.',
    pagePath: productSectionHref(sectionById['skin-changer']),
  },
  {
    id: 'game-accounts',
    label: 'Game Accounts',
    detail: 'Ready-made ranked, leveled, and starter accounts with rotating stock.',
    pagePath: productSectionHref(sectionById['game-accounts']),
  },
];

export function catalogProduct(id: CheckoutProductId): CheckoutCatalogProduct | undefined {
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.id === id);
}

export function checkoutHrefForProduct(id: CheckoutProductId): string {
  return checkoutPathForProductId(id);
}

export const CHECKOUT_HUB_LABEL = 'Choose a product';

export const PRODUCTS_PAGE_LABEL = 'Products';

export const CHECKOUT_PRODUCT_IDS = CHECKOUT_CATALOG_PRODUCTS.map((p) => p.id);

export const DEFAULT_CHECKOUT_PRODUCT: CheckoutProductId = 'main-product';

export const CHECKOUT_PRODUCTS_BASE_PATH = PRODUCTS_PAGE_PATH;

export function checkoutHrefForProductId(id: CheckoutProductId): string {
  return checkoutPathForProductId(id);
}

const PAGE_PATH_TO_PRODUCT: Record<string, CheckoutProductId> = {
  '/mw4-hacks/': 'main-product',
  '/cloud-dma/': 'cloud-dma',
  '/hwid-spoofer/': 'hwid-spoofer',
  '/game-accounts/': 'game-accounts',
};

export function catalogProductByPagePath(path: string): CheckoutCatalogProduct | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  if (normalized === PRODUCTS_PAGE_PATH) return undefined;
  const id = PAGE_PATH_TO_PRODUCT[normalized];
  return id ? catalogProductById(id) : undefined;
}

export function catalogProductById(id: CheckoutProductId): CheckoutCatalogProduct {
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.id === id) ?? CHECKOUT_CATALOG_PRODUCTS[0]!;
}