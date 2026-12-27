import type { NavLink } from '../i18n/types';
import type { IconName } from '../components/icons/types';
import { PRODUCTS_PAGE_PATH } from './productShowcase';

/** Icons for primary nav + footer explore links (keyed by href). */
export const SITE_NAV_ICONS: Record<string, IconName> = {
  '/': 'navCheats',
  [PRODUCTS_PAGE_PATH]: 'navProducts',
  '/blog/': 'navBlog',
  '/faq/': 'navFaq',
  '/forum/': 'messageCircle',
  '/about/': 'users',
  '/privacy/': 'shield',
  '/terms/': 'tag',
};

/** Primary header navigation. */
export const PRIMARY_SITE_NAV: readonly NavLink[] = [
  {
    href: '/',
    label: 'Home',
    shortLabel: 'Home',
    ariaLabel: 'Cod Hacks home',
  },
  {
    href: PRODUCTS_PAGE_PATH,
    label: 'Products',
    shortLabel: 'Products',
    ariaLabel: 'MW4 and companion products',
  },
  {
    href: '/blog/',
    label: 'Guides',
    shortLabel: 'Guides',
    ariaLabel: 'MW4 feature guides',
  },
  {
    href: '/faq/',
    label: 'FAQ',
    shortLabel: 'FAQ',
    ariaLabel: 'MW4 product FAQ',
  },
  {
    href: '/forum/',
    label: 'Forum',
    shortLabel: 'Forum',
    ariaLabel: 'MW4 feature discussions',
  },
] as const;

export const FOOTER_EXPLORE_LINKS: readonly NavLink[] = [
  { href: '/', label: 'Home', ariaLabel: 'Cod Hacks home' },
  { href: PRODUCTS_PAGE_PATH, label: 'Products', ariaLabel: 'Product catalog' },
  { href: '/blog/', label: 'Guides', ariaLabel: 'MW4 guides' },
  { href: '/forum/', label: 'Forum', ariaLabel: 'MW4 forum' },
  { href: '/faq/', label: 'FAQ', ariaLabel: 'MW4 FAQ' },
] as const;

export const FOOTER_PRODUCT_LINKS: readonly NavLink[] = [
  {
    href: `${PRODUCTS_PAGE_PATH}#main-product`,
    label: 'MW4 Hacks',
    ariaLabel: 'Main MW4 product',
  },
] as const;