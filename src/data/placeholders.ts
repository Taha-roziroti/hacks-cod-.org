/** Site-wide marketing defaults. Fill these in for the new game. */

export const PLACEHOLDER_IMAGE = '/images/showcase/placeholder-16x9.webp';
export const PLACEHOLDER_IMAGE_ALT = '[Image description]';
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';
export const DISCORD_LINK_PLACEHOLDER = 'DISCORD_LINK_PLACEHOLDER';

/** @deprecated Use AFFILIATE_LINK_PLACEHOLDER */
export const CHECKOUT_LINK_PLACEHOLDER = AFFILIATE_LINK_PLACEHOLDER;

export const PLACEHOLDER_COPY = {
  title: '[Hero headline]',
  eyebrow: '[Section eyebrow]',
  subtitle: '[Section paragraph] Site summary placeholder for the primary product catalog.',
  feature: '[Feature summary]',
  cta: '[Button label]',
  productName: '[Product name]',
  siteName: '[Site name]',
} as const;

export const SITE_ROUTES = {
  home: '/',
  products: '/review/',
  cloudDma: '/review/#cloud-dma',
  hwidSpoofer: '/review/#hwid-spoofer',
  skinChanger: '/review/#skin-changer',
  gameAccounts: '/review/#game-accounts',
  review: '/review/',
  blog: '/blog/',
  blogGuideAntiCheat: '/blog/guide-anti-cheat/',
  blogGuidePolicy: '/blog/guide-policy/',
  blogGuideModuleA: '/blog/guide-module-a/',
  blogGuideModuleB: '/blog/guide-module-b/',
  blogGuideHosting: '/blog/guide-hosting/',
  blogGuideAccountRisk: '/blog/guide-account-risk/',
  forum: '/forum/',
  forumThreadDetection: '/forum/thread-detection/',
  forumThreadCompatA: '/forum/thread-compat-a/',
  forumThreadCompatB: '/forum/thread-compat-b/',
  forumThreadAccounts: '/forum/thread-accounts/',
  about: '/about/',
} as const;