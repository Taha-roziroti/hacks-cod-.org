/**
 * Central titles/descriptions (mirrors content/pages frontmatter where applicable).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

const t = (title: string, description: string): PageSeoEntry => ({ title, description });

const META_PAD = 'Replace bracketed copy before launch on this route.';

const routes: Array<[string, string, string]> = [
  ['/', '[Page title] Home overview | [Site name] placeholder', `[Page description] Summary placeholder for Home. ${META_PAD}`],
  ['/faq/', '[Page title] FAQ | [Site name] placeholder', `[Page description] Summary placeholder for FAQ. ${META_PAD}`],
  ['/cloud-dma/', '[Page title] Add-on A | [Site name] placeholder', `[Page description] Summary placeholder for Add-on A. ${META_PAD}`],
  ['/hwid-spoofer/', '[Page title] Utility B | [Site name] placeholder', `[Page description] Summary placeholder for Utility B. ${META_PAD}`],
  ['/utility/', '[Page title] Utility C | [Site name] placeholder', `[Page description] Summary placeholder for Utility C. ${META_PAD}`],
  ['/addon/', '[Page title] Add-on D | [Site name] placeholder', `[Page description] Summary placeholder for Add-on D. ${META_PAD}`],
  ['/review/', '[Page title] Product review | [Site name] placeholder', `[Page description] Summary placeholder for Product review. ${META_PAD}`],
  ['/blog/', '[Page title] Guides hub | [Site name] placeholder', `[Page description] Summary placeholder for Guides. ${META_PAD}`],
  ['/blog/guide-anti-cheat/', '[Page title] Guide anti-cheat | [Site name] placeholder', `[Page description] Summary placeholder for Guide anti-cheat. ${META_PAD}`],
  ['/blog/guide-policy/', '[Page title] Guide policy | [Site name] placeholder', `[Page description] Summary placeholder for Guide policy. ${META_PAD}`],
  ['/blog/guide-module-a/', '[Page title] Guide module A | [Site name] placeholder', `[Page description] Summary placeholder for Guide module A. ${META_PAD}`],
  ['/blog/guide-module-b/', '[Page title] Guide module B | [Site name] placeholder', `[Page description] Summary placeholder for Guide module B. ${META_PAD}`],
  ['/blog/guide-hosting/', '[Page title] Guide hosting | [Site name] placeholder', `[Page description] Summary placeholder for Guide hosting. ${META_PAD}`],
  ['/blog/guide-account-risk/', '[Page title] Guide account risk | [Site name] placeholder', `[Page description] Summary placeholder for Guide account risk. ${META_PAD}`],
  ['/forum/', '[Page title] Forum hub | [Site name] placeholder', `[Page description] Summary placeholder for Forum. ${META_PAD}`],
  ['/forum/thread-detection/', '[Page title] Thread detection | [Site name] placeholder', `[Page description] Summary placeholder for Thread detection. ${META_PAD}`],
  ['/forum/thread-compat-a/', '[Page title] Thread compat A | [Site name] placeholder', `[Page description] Summary placeholder for Thread compat A. ${META_PAD}`],
  ['/forum/thread-compat-b/', '[Page title] Thread compat B | [Site name] placeholder', `[Page description] Summary placeholder for Thread compat B. ${META_PAD}`],
  ['/forum/thread-accounts/', '[Page title] Thread accounts | [Site name] placeholder', `[Page description] Summary placeholder for Thread accounts. ${META_PAD}`],
  ['/about/', '[Page title] About | [Site name] placeholder', `[Page description] Summary placeholder for About. ${META_PAD}`],
  ['/privacy/', '[Page title] Privacy | [Site name] placeholder', `[Page description] Summary placeholder for Privacy. ${META_PAD}`],
  ['/terms/', '[Page title] Terms | [Site name] placeholder', `[Page description] Summary placeholder for Terms. ${META_PAD}`],
];

export const PAGE_SEO: Record<string, PageSeoEntry> = Object.fromEntries(
  routes.map(([path, title, description]) => [path, t(title, description)]),
);

export function getPageSeoEntry(path: string): PageSeoEntry | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  return PAGE_SEO[normalized];
}