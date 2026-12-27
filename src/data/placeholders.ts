/** Site-wide marketing defaults. */

export const PLACEHOLDER_IMAGE = '/images/showcase/placeholder-16x9.webp';
export const PLACEHOLDER_IMAGE_ALT =
  'Modern Warfare 4 PC gameplay still with operator markers and product UI overlays.';
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';
export const DISCORD_LINK_PLACEHOLDER = 'DISCORD_LINK_PLACEHOLDER';

/** @deprecated Use AFFILIATE_LINK_PLACEHOLDER */
export const CHECKOUT_LINK_PLACEHOLDER = AFFILIATE_LINK_PLACEHOLDER;

export const PLACEHOLDER_COPY = {
  title: 'Call of Duty Hacks',
  eyebrow: 'Modern Warfare 4 · PC catalog',
  subtitle:
    'Cod Hacks documents the MW4 product lineup—aimbot, player ESP, triggerbot, radar, Hajin DMZ features, Cloud DMA, and companion utilities.',
  feature: 'Aimbot, ESP, radar, and DMZ loot layers for Modern Warfare 4 PC.',
  cta: 'Explore MW4 Hacks',
  productName: 'MW4 Hacks',
  siteName: 'Cod Hacks',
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
  blogMw4Aimbot: '/blog/mw4-aimbot-settings/',
  blogMw4Esp: '/blog/mw4-player-esp-settings/',
  blogMw4CloudDma: '/blog/mw4-cloud-dma-requirements/',
  blogMw4Windows: '/blog/mw4-windows-requirements/',
  forum: '/forum/',
  forumThreadDetection: '/forum/thread-detection/',
  forumThreadCompatA: '/forum/thread-compat-a/',
  forumThreadCompatB: '/forum/thread-compat-b/',
  forumThreadAccounts: '/forum/thread-accounts/',
  about: '/about/',
} as const;