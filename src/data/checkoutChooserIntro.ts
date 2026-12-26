/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/':
    'Choose which product you want to open on checkout. License length and billing stay on the partner page.',
};

export const GO_CHECKOUT_INTRO =
  'Choose a product below. You continue to partner checkout for that SKU only—license tiers are not picked here.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  const normalized = slug.endsWith('/') || slug === '/' ? slug : `${slug}/`;
  return CHECKOUT_CHOOSER_INTRO[normalized];
}