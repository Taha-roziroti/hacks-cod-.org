import type { CheckoutProductId } from '../components/checkout/CheckoutProductPicker.astro';
import { checkoutPath } from '../config/checkout';
import { productSchema } from './schema';

const LISTED_PRODUCT_PAGES = new Set(['/', '/cloud-dma/']);

export function productJsonLdForRoute(
  route: string,
  name: string,
  description: string,
  _checkout: CheckoutProductId,
): Record<string, unknown> | null {
  if (!LISTED_PRODUCT_PAGES.has(route)) return null;

  const isCloudDma = route === '/cloud-dma/';

  return productSchema({
    name,
    description,
    url: route,
    offerUrl: checkoutPath(isCloudDma ? 'cloudDma' : 'mainProduct'),
    sku: isCloudDma ? 'cloud-dma' : 'main-product',
    omitOffers: true,
  });
}