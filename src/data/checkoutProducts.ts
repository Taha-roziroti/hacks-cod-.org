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
    label: '[Product name] Main product',
    detail: '[Section paragraph] Placeholder detail for the main product.',
    pagePath: productSectionHref(sectionById['main-product']),
  },
  {
    id: 'cloud-dma',
    label: '[Product name] Add-on A',
    detail: '[Section paragraph] Placeholder detail for add-on A.',
    pagePath: productSectionHref(sectionById['cloud-dma']),
  },
  {
    id: 'hwid-spoofer',
    label: '[Product name] Utility B',
    detail: '[Section paragraph] Placeholder detail for utility B.',
    pagePath: productSectionHref(sectionById['hwid-spoofer']),
  },
  {
    id: 'skin-changer',
    label: '[Product name] Add-on C',
    detail: '[Section paragraph] Placeholder detail for add-on C.',
    pagePath: productSectionHref(sectionById['skin-changer']),
  },
  {
    id: 'game-accounts',
    label: '[Product name] Add-on D',
    detail: '[Section paragraph] Placeholder detail for add-on D.',
    pagePath: productSectionHref(sectionById['game-accounts']),
  },
];

export function catalogProduct(id: CheckoutProductId): CheckoutCatalogProduct | undefined {
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.id === id);
}

export function checkoutHrefForProduct(id: CheckoutProductId): string {
  return checkoutPathForProductId(id);
}

export const CHECKOUT_HUB_LABEL = '[Button label] Checkout hub';

export const PRODUCTS_PAGE_LABEL = '[Nav label] Products';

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