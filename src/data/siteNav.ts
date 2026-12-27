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
    label: '[Nav label] Home',
    shortLabel: '[Nav label] Home',
    ariaLabel: '[Aria label] Home',
  },
  {
    href: PRODUCTS_PAGE_PATH,
    label: '[Nav label] Products',
    shortLabel: '[Nav label] Products',
    ariaLabel: '[Aria label] Products',
  },
  {
    href: '/blog/',
    label: '[Nav label] Guides',
    shortLabel: '[Nav label] Guides',
    ariaLabel: '[Aria label] Guides',
  },
  {
    href: '/faq/',
    label: '[Nav label] FAQ',
    shortLabel: '[Nav label] FAQ',
    ariaLabel: '[Aria label] FAQ',
  },
  {
    href: '/forum/',
    label: '[Nav label] Forum',
    shortLabel: '[Nav label] Forum',
    ariaLabel: '[Aria label] Forum',
  },
] as const;

export const FOOTER_EXPLORE_LINKS: readonly NavLink[] = [
  { href: '/', label: '[Nav label] Home', ariaLabel: '[Aria label] Home' },
  { href: PRODUCTS_PAGE_PATH, label: '[Nav label] Products', ariaLabel: '[Aria label] Products' },
  { href: '/blog/', label: '[Nav label] Guides', ariaLabel: '[Aria label] Guides' },
  { href: '/forum/', label: '[Nav label] Forum', ariaLabel: '[Aria label] Forum' },
  { href: '/faq/', label: '[Nav label] FAQ', ariaLabel: '[Aria label] FAQ' },
] as const;

export const FOOTER_PRODUCT_LINKS: readonly NavLink[] = [
  {
    href: `${PRODUCTS_PAGE_PATH}#main-product`,
    label: '[Nav label] Main product',
    ariaLabel: '[Aria label] Main product',
  },
];