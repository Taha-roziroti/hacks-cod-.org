import type { ProductSlide } from './products';
import { MW4_STILLS } from './mw4Showcase';
import { SHOWCASE_SHOTS } from './showcaseImages';
import { SITE_ROUTES } from './placeholders';

const primary = SHOWCASE_SHOTS[0]!;

export const PRIMARY_PREVIEW_IMAGE = primary.src;

export const PREVIEW_SLIDES: ProductSlide[] = SHOWCASE_SHOTS.map((s) => ({
  src: s.src,
  alt: s.alt,
  caption: s.caption ?? 'MW4 product overview',
  captionDesc: s.captionDesc ?? s.alt,
}));

export const PREVIEW_GALLERY = SHOWCASE_SHOTS.map((s) => ({ src: s.src, alt: s.alt }));

const p = (still: (typeof MW4_STILLS)[keyof typeof MW4_STILLS]) => ({
  src: still.src,
  alt: still.alt,
});

/** Page hero images — one unique still per route; text-only pages omit entries. */
const routePreviews = {
  '/mw4-hacks/': p(MW4_STILLS.uiVisualsPanel),
  '/game-accounts/': p(MW4_STILLS.gameplayMultiplayerWide),
  '/hwid-spoofer/': p(MW4_STILLS.uiArmory),
  '/faq/': p(MW4_STILLS.gameplayDmzBounty),
  '/blog/': p(MW4_STILLS.gameplayScopeSkeleton),
  '/forum/': p(MW4_STILLS.gameplayShipNight),
  '/blog/mw4-aimbot-settings/': p(MW4_STILLS.uiAimbotPanel),
  '/blog/mw4-triggerbot-settings/': p(MW4_STILLS.gameplayAimRed),
  '/blog/mw4-player-esp-settings/': p(MW4_STILLS.gameplayEspScope),
  '/blog/mw4-radar-settings/': p(MW4_STILLS.gameplayEspRadarOverlay),
  '/blog/mw4-6v6-esp-settings/': p(MW4_STILLS.gameplayIndustrialGreen),
  '/blog/mw4-dmz-loot-esp/': p(MW4_STILLS.gameplayDmzObjectives),
  '/blog/mw4-pc-multiplayer-modes/': p(MW4_STILLS.gameplayExcavator),
  '/blog/mw4-cloud-dma-requirements/': p(MW4_STILLS.uiMiscPanel),
  '/blog/mw4-windows-requirements/': p(MW4_STILLS.gameplayShipNight),
} as const;

export const PAGE_PREVIEW: Record<string, string> = {
  ...Object.fromEntries(Object.entries(routePreviews).map(([path, img]) => [path, img.src])),
};

export const PAGE_PREVIEW_ALT: Record<string, string> = {
  ...Object.fromEntries(Object.entries(routePreviews).map(([path, img]) => [path, img.alt])),
};

/** Legacy review route preview (section catalog). */
PAGE_PREVIEW[SITE_ROUTES.review] = primary.src;
PAGE_PREVIEW_ALT[SITE_ROUTES.review] = primary.alt;