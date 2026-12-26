/** Site-wide marketing defaults. Fill these in for the new game. */

export const PLACEHOLDER_IMAGE = '/images/showcase/placeholder-16x9.webp';
export const PLACEHOLDER_IMAGE_ALT = '[Image description]';
export const AFFILIATE_LINK_PLACEHOLDER = 'AFFILIATE_LINK_PLACEHOLDER';
export const DISCORD_LINK_PLACEHOLDER = 'DISCORD_LINK_PLACEHOLDER';

/** @deprecated Use AFFILIATE_LINK_PLACEHOLDER */
export const CHECKOUT_LINK_PLACEHOLDER = AFFILIATE_LINK_PLACEHOLDER;

export const PLACEHOLDER_COPY = {
  title: 'Valorant Hacks',
  eyebrow: 'Windows 10 & 11 PC',
  subtitle:
    'Private PC software with aimbot tuning, player ESP, world visuals, and saved configs for Windows 10 and 11.',
  feature: '[Feature summary]',
  cta: '[Header button]',
  productName: 'Valorant Hacks',
  siteName: 'Valorant Hacks',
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
  blogValorantAimbot: '/blog/valorant-aimbot-settings/',
  blogValorantPlayerEsp: '/blog/valorant-player-visuals/',
  blogValorantAbilityEsp: '/blog/valorant-ability-esp/',
  blogCloudDmaValorant: '/blog/cloud-dma-valorant/',
  blogValorantHwid: '/blog/valorant-hwid-spoofer/',
  blogGameSkinChanger: '/blog/game-skin-changer/',
  forum: '/forum/',
  forumAimbotSmoothness: '/forum/aimbot-smoothness-speed/',
  forumEspDistance: '/forum/esp-distance-options/',
  forumWorldVisuals: '/forum/world-visual-settings/',
  forumSpikeTimer: '/forum/spike-timer-display/',
  forumConfigProfiles: '/forum/config-profiles/',
  forumCloudDmaSetup: '/forum/cloud-dma-setup/',
  forumTpmHwid: '/forum/tpm-hwid-tool/',
  forumSkinChanger: '/forum/skin-changer-options/',
  about: '/about/',
} as const;