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
  'main-product': 'main-valorant',
  'cloud-dma': 'cloud-dma',
  'hwid-spoofer': 'hwid-spoofer',
  'skin-changer': 'skin-changer',
  'game-accounts': 'game-accounts',
};

/** Checkout catalog; every SKU shares the public products page. */
export const CHECKOUT_CATALOG_PRODUCTS: CheckoutCatalogProduct[] = [
  {
    id: 'main-product',
    label: 'Valorant Hacks (main product)',
    detail: 'Aimbot, player visuals, world visuals and configuration on the partner site.',
    pagePath: productSectionHref(sectionById['main-product']),
  },
  {
    id: 'cloud-dma',
    label: 'Cloud DMA',
    detail: 'Hyper-V infrastructure layer; setup and billing on the partner site.',
    pagePath: productSectionHref(sectionById['cloud-dma']),
  },
  {
    id: 'hwid-spoofer',
    label: 'HWID Spoofer',
    detail: 'Hardware utility with cleaner and TPM 2.0 options on the partner site.',
    pagePath: productSectionHref(sectionById['hwid-spoofer']),
  },
  {
    id: 'skin-changer',
    label: 'Skin Changer',
    detail: 'Cosmetics catalogue across supported titles on the partner site.',
    pagePath: productSectionHref(sectionById['skin-changer']),
  },
  {
    id: 'game-accounts',
    label: 'Game Accounts',
    detail: 'Ranked, leveled and starter account options on the partner site.',
    pagePath: productSectionHref(sectionById['game-accounts']),
  },
];

export function checkoutHrefForProductId(id: CheckoutProductId): string {
  return checkoutPathForProductId(id);
}

/** Multi-SKU catalog page — no automatic single-product checkout sidebar. */
export function catalogProductByPagePath(path: string): CheckoutCatalogProduct | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  if (normalized === PRODUCTS_PAGE_PATH) return undefined;
  return undefined;
}

export function catalogProductById(id: CheckoutProductId): CheckoutCatalogProduct {
  return CHECKOUT_CATALOG_PRODUCTS.find((p) => p.id === id) ?? CHECKOUT_CATALOG_PRODUCTS[0]!;
}