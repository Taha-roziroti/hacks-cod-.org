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
    ariaLabel: 'Valorant Hacks home',
  },
  {
    href: PRODUCTS_PAGE_PATH,
    label: 'Products',
    shortLabel: 'Products',
    ariaLabel: 'Full Valorant Hacks product lineup',
  },
  {
    href: '/blog/',
    label: 'Guides',
    shortLabel: 'Guides',
    ariaLabel: 'Valorant hacks setup and feature guides',
  },
  {
    href: '/faq/',
    label: 'FAQ',
    shortLabel: 'FAQ',
    ariaLabel: 'Valorant hacks frequently asked questions',
  },
  {
    href: '/forum/',
    label: 'Forum',
    shortLabel: 'Forum',
    ariaLabel: 'Valorant hacks discussions and tips',
  },
] as const;

export const FOOTER_EXPLORE_LINKS: readonly NavLink[] = [
  {
    href: '/',
    label: 'Home',
    ariaLabel: 'Back to the Valorant Hacks home page',
  },
  {
    href: PRODUCTS_PAGE_PATH,
    label: 'Products',
    ariaLabel: 'View all Valorant Hacks products on one page',
  },
  {
    href: '/blog/',
    label: 'Guides',
    ariaLabel: 'Read Valorant aimbot, ESP, and DMA guides',
  },
  {
    href: '/forum/',
    label: 'Forum',
    ariaLabel: 'Browse Valorant hacks forum threads',
  },
  {
    href: '/faq/',
    label: 'FAQ',
    ariaLabel: 'Valorant hacks frequently asked questions',
  },
] as const;

export const FOOTER_PRODUCT_LINKS: readonly NavLink[] = [
  {
    href: PRODUCTS_PAGE_PATH,
    label: 'Full product lineup',
    ariaLabel: 'Valorant Hacks, Cloud DMA, spoofer, skins, and accounts',
  },
] as const;