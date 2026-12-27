import { checkoutPath, PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { CLOUD_DMA_CHECKOUT, MAIN_PRODUCT_CHECKOUT } from '../data/productCatalog';
import { PRODUCT_ID, SITE_URL } from '../data/site';
import {
  breadcrumbSchema,
  guideArticleSchema,
  productSchema,
  webPageSchema,
  type BreadcrumbItem,
} from './schema';

const ROUTE_CRUMBS: Record<string, BreadcrumbItem[]> = {
  '/mw4-hacks/': [
    { name: 'Home', path: '/' },
    { name: 'MW4 Hacks', path: '/mw4-hacks/' },
  ],
  '/game-accounts/': [
    { name: 'Home', path: '/' },
    { name: 'Game Accounts', path: '/game-accounts/' },
  ],
  '/cloud-dma/': [
    { name: 'Home', path: '/' },
    { name: 'Cloud DMA', path: '/cloud-dma/' },
  ],
  '/hwid-spoofer/': [
    { name: 'Home', path: '/' },
    { name: 'HWID Spoofer', path: '/hwid-spoofer/' },
  ],
  '/utility/': [
    { name: 'Home', path: '/' },
    { name: 'Skin Changer', path: '/utility/' },
  ],
  '/addon/': [
    { name: 'Home', path: '/' },
    { name: 'Game Accounts', path: '/addon/' },
  ],
  '/review/': [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/review/' },
  ],
};

export function breadcrumbsForRoute(route: string): BreadcrumbItem[] {
  if (route === '/') return [{ name: 'Home', path: '/' }];
  return ROUTE_CRUMBS[route] ?? [{ name: 'Home', path: '/' }];
}

export function jsonLdForContentPage(input: {
  route: string;
  seoTitle: string;
  metaDescription: string;
  schemaTypes: string[];
  articlePublished?: string;
}): Record<string, unknown>[] {
  const breadcrumbs = breadcrumbsForRoute(input.route);
  const blocks: Record<string, unknown>[] = [];

  if (input.schemaTypes.includes('Product')) {
    if (input.route === '/') {
      blocks.push(
        productSchema({
          name: input.seoTitle,
          description: input.metaDescription,
          url: '/',
          offerUrl: MAIN_PRODUCT_CHECKOUT,
          sku: 'main-product',
          productId: PRODUCT_ID,
          omitOffers: true,
        }),
      );
    } else if (input.route === '/cloud-dma/') {
      blocks.push(
        productSchema({
          name: 'Cloud DMA',
          description: input.metaDescription,
          url: '/cloud-dma/',
          offerUrl: CLOUD_DMA_CHECKOUT,
          sku: 'cloud-dma',
          productId: `${SITE_URL}/cloud-dma/#product`,
          omitOffers: true,
        }),
      );
    }
  }

  if (input.schemaTypes.includes('WebPage')) {
    blocks.push(
      webPageSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
      }),
    );
  }

  if (input.schemaTypes.includes('Article') && input.articlePublished) {
    blocks.push(
      guideArticleSchema({
        name: input.seoTitle,
        description: input.metaDescription,
        url: input.route,
        datePublished: input.articlePublished,
      }),
    );
  }

  if (input.schemaTypes.includes('BreadcrumbList')) {
    blocks.push(breadcrumbSchema(breadcrumbs));
  }

  return blocks;
}

export function defaultEndCtaHref(
  route: string,
  checkout?: 'main-product' | 'cloud-dma' | 'hwid-spoofer',
): string {
  if (checkout === 'cloud-dma') return checkoutPath('cloudDma');
  if (checkout === 'hwid-spoofer') return checkoutPath('hwidSpoofer');
  if (checkout === 'main-product') return checkoutPath('mainProduct');
  if (route.includes('/cloud-dma/')) return checkoutPath('cloudDma');
  return PRIMARY_CHECKOUT_PATH;
}