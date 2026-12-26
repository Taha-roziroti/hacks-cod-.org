import {
  affiliateHrefForContentSlug,
  affiliateHrefForLinkLabel,
  checkoutBridgePath,
  checkoutProductForPageSlug,
  isDirectCheckoutPageSlug,
  AFFILIATE_LINK_PLACEHOLDER,
} from '../config/checkout-redirects.mjs';
import type { CheckoutProduct } from '../config/checkout';
import type { CheckoutProductId } from '../data/checkoutProducts';
import { catalogProductByPagePath } from '../data/checkoutProducts';
import { preprocessMarkdownBody } from './markdownPreprocess';

function normalizeSlug(slug: string): string {
  return slug.endsWith('/') ? slug : `${slug}/`;
}

/** Product pages skip the chooser and open that product checkout bridge. */
export function isDirectCheckoutSlug(slug: string): boolean {
  return isDirectCheckoutPageSlug(slug);
}

export function affiliateHrefForContentSlugLocal(slug: string): string {
  return affiliateHrefForContentSlug(slug);
}

const LINK_PLACEHOLDER_RE =
  /\[([^\]]+)\]\(AFFILIATE_LINK_PLACEHOLDER\)|\[([^\]]+)\]\(CHECKOUT_LINK_PLACEHOLDER\)/g;

export function injectAffiliateLinks(markdownBody: string, slug: string): string {
  const body = preprocessMarkdownBody(markdownBody);
  return body.replace(LINK_PLACEHOLDER_RE, (_match, labelA, labelB) => {
    const label = labelA ?? labelB ?? '';
    const href = affiliateHrefForLinkLabel(label, slug);
    return `[${label}](${href})`;
  });
}

/** Content HTML is compiled ahead of render, so the token has to be replaced there too. */
export function injectAffiliateLinksInEntry<T extends { body?: string; rendered?: { html?: string } }>(
  entry: T,
  slug: string,
): T {
  const swap = (value: string) => injectAffiliateLinks(value, slug);
  const rendered = entry.rendered?.html
    ? { ...entry.rendered, html: swap(entry.rendered.html) }
    : entry.rendered;
  return {
    ...entry,
    body: entry.body ? swap(entry.body) : entry.body,
    rendered,
  };
}

export function checkoutProductForSlug(slug: string): CheckoutProduct {
  return checkoutProductForPageSlug(slug);
}

export function checkoutPathFromProduct(product: CheckoutProduct): string {
  return checkoutBridgePath(product);
}

/** Sidebar / panel product id for Markdown SEO pages (null → show hub chooser). */
export function checkoutPanelProductId(slug: string): CheckoutProductId | null {
  const match = catalogProductByPagePath(slug);
  return match ? match.id : null;
}

export { AFFILIATE_LINK_PLACEHOLDER };