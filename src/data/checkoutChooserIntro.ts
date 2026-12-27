/** Short copy above the product picker on pages without a single default checkout SKU. */

export const CHECKOUT_CHOOSER_INTRO: Record<string, string> = {
  '/':
    'Pick the MW4 core product or a companion utility, then continue to checkout when you are ready to purchase.',
  '/faq/':
    'Questions about a specific listing? Choose the product below, then continue to checkout for the latest line item details.',
  '/pricing/':
    'Select the product you want to compare before you pay—MW4 Hacks, Cloud DMA, utilities, and accounts share one chooser.',
};

export const GO_CHECKOUT_INTRO =
  'Select a Cod Hacks listing below. You can open each product page first, then continue to the secure checkout flow.';

export function checkoutChooserIntroForSlug(slug: string): string | undefined {
  return CHECKOUT_CHOOSER_INTRO[slug];
}