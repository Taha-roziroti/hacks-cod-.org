import { visit } from 'unist-util-visit';
import {
  AFFILIATE_LINK_PLACEHOLDER,
  affiliateHrefForContentSlug,
  affiliateHrefForLinkLabel,
} from '../src/config/checkout-redirects.mjs';

function linkLabel(node) {
  if (!node.children?.length) return '';
  return node.children
    .filter((c) => c.type === 'text')
    .map((c) => c.value)
    .join('')
    .trim();
}

function slugFromFile(file) {
  const path = (file.path ?? file.history?.[0] ?? '').replace(/\\/g, '/');
  const m = path.match(/content\/pages\/(.+)\.md$/);
  if (!m) return '/';
  const rel = m[1];
  if (rel === 'home') return '/';
  if (rel.startsWith('blog/')) return `/blog/${rel.slice(5)}/`;
  if (rel.startsWith('forum/')) return `/forum/${rel.slice(6)}/`;
  return `/${rel}/`;
}

export function remarkAffiliate() {
  return (tree, file) => {
    const pageSlug = slugFromFile(file);
    visit(tree, 'link', (node) => {
      const url = node.url;
      if (url !== AFFILIATE_LINK_PLACEHOLDER && url !== 'CHECKOUT_LINK_PLACEHOLDER') return;
      const label = linkLabel(node);
      node.url = affiliateHrefForLinkLabel(label, pageSlug);
    });
  };
}