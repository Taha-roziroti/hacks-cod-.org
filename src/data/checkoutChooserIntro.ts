/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/': '[Section paragraph] Placeholder intro for the checkout product picker.',
};

export const GO_CHECKOUT_INTRO = '[Section paragraph] Placeholder intro for the checkout hub.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  const normalized = slug.endsWith('/') || slug === '/' ? slug : `${slug}/`;
  return CHECKOUT_CHOOSER_INTRO[normalized];
}