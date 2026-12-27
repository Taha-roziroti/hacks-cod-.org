import type { CheckoutProductId } from '../components/checkout/CheckoutProductPicker.astro';
import { checkoutPath } from '../config/checkout';
import { productSchema } from './schema';

const PRODUCT_ROUTES: Record<
  string,
  { sku: string; offerProduct: 'mainProduct' | 'cloudDma' | 'hwidSpoofer' | 'ugc' }
> = {
  '/': { sku: 'main-product', offerProduct: 'mainProduct' },
  '/cloud-dma/': { sku: 'cloud-dma', offerProduct: 'cloudDma' },
  '/mw4-hacks/': { sku: 'main-product', offerProduct: 'mainProduct' },
  '/hwid-spoofer/': { sku: 'hwid-spoofer', offerProduct: 'hwidSpoofer' },
  '/game-accounts/': { sku: 'game-accounts', offerProduct: 'ugc' },
};

export function productJsonLdForRoute(
  route: string,
  name: string,
  description: string,
  _checkout: CheckoutProductId,
): Record<string, unknown> | null {
  const config = PRODUCT_ROUTES[route];
  if (!config) return null;

  return productSchema({
    name,
    description,
    url: route,
    offerUrl: checkoutPath(config.offerProduct),
    sku: config.sku,
    omitOffers: true,
  });
}