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
    { name: '[Card title] Home', path: '/' },
    { name: 'MW4 Hacks', path: '/mw4-hacks/' },
  ],
  '/game-accounts/': [
    { name: '[Card title] Home', path: '/' },
    { name: 'Game Accounts', path: '/game-accounts/' },
  ],
  '/cloud-dma/': [
    { name: '[Card title] Home', path: '/' },
    { name: '[Card title] Add-on A', path: '/cloud-dma/' },
  ],
  '/hwid-spoofer/': [
    { name: '[Card title] Home', path: '/' },
    { name: '[Card title] Utility B', path: '/hwid-spoofer/' },
  ],
  '/utility/': [
    { name: '[Card title] Home', path: '/' },
    { name: '[Card title] Utility C', path: '/utility/' },
  ],
  '/addon/': [
    { name: '[Card title] Home', path: '/' },
    { name: '[Card title] Add-on D', path: '/addon/' },
  ],
  '/review/': [
    { name: '[Card title] Home', path: '/' },
    { name: '[Card title] Product review', path: '/review/' },
  ],
};

export function breadcrumbsForRoute(route: string): BreadcrumbItem[] {
  if (route === '/') return [{ name: '[Card title] Home', path: '/' }];
  return ROUTE_CRUMBS[route] ?? [{ name: '[Card title] Home', path: '/' }];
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
          name: '[Product name]',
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
          name: '[Product name] Add-on A',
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