import type { ProductSlide } from './products';
import { SHOWCASE_SHOTS } from './showcaseImages';
import { PRODUCT_STILLS } from './productImages';
import { SITE_ROUTES } from './placeholders';

export const PRIMARY_PREVIEW_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? '[Card caption]',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

const cloudStill = PRODUCT_STILLS.cloudDmaDashboard;

const blogPreviews: Record<string, { src: string; alt: string }> = {
  '/blog/valorant-aimbot-settings/': PRODUCT_STILLS.aimbotUi,
  '/blog/valorant-player-visuals/': PRODUCT_STILLS.playerVisualsUi,
  '/blog/valorant-ability-esp/': PRODUCT_STILLS.worldVisualsUi,
  '/blog/valorant-trap-visuals/': PRODUCT_STILLS.espBoxesVending,
  '/blog/valorant-spike-tracking/': PRODUCT_STILLS.worldVisualsUi,
  '/blog/valorant-aimbot-fov/': PRODUCT_STILLS.aimbotFovSnap,
  '/blog/valorant-config-management/': PRODUCT_STILLS.miscConfigUi,
  '/blog/cloud-dma-valorant/': cloudStill,
  '/blog/valorant-hwid-spoofer/': PRODUCT_STILLS.hwidSpooferUi,
  '/blog/game-skin-changer/': PRODUCT_STILLS.skinChangerPromo,
  '/blog/': PRODUCT_STILLS.promoCatalog,
  '/forum/': PRODUCT_STILLS.promoLineup,
  '/faq/': PRODUCT_STILLS.gameplayEsp,
};

export const PAGE_PREVIEW: Record<string, string> = {
  '/': PRODUCT_STILLS.mainProductMenu.src,
  [SITE_ROUTES.review]: PRODUCT_STILLS.mainProductMenu.src,
  [SITE_ROUTES.cloudDma]: cloudStill.src,
  [SITE_ROUTES.hwidSpoofer]: PRODUCT_STILLS.hwidSpooferUi.src,
  [SITE_ROUTES.skinChanger]: PRODUCT_STILLS.skinChangerPromo.src,
  [SITE_ROUTES.gameAccounts]: PRODUCT_STILLS.gameAccountsPromo.src,
  ...Object.fromEntries(Object.entries(blogPreviews).map(([path, still]) => [path, still.src])),
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  '/': PRODUCT_STILLS.mainProductMenu.alt,
  [SITE_ROUTES.review]: PRODUCT_STILLS.mainProductMenu.alt,
  [SITE_ROUTES.cloudDma]: cloudStill.alt,
  [SITE_ROUTES.hwidSpoofer]: PRODUCT_STILLS.hwidSpooferUi.alt,
  [SITE_ROUTES.skinChanger]: PRODUCT_STILLS.skinChangerPromo.alt,
  [SITE_ROUTES.gameAccounts]: PRODUCT_STILLS.gameAccountsPromo.alt,
  ...Object.fromEntries(Object.entries(blogPreviews).map(([path, still]) => [path, still.alt])),
};