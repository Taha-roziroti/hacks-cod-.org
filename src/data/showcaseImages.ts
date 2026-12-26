/** Product stills for the hero carousel, feature cards, and page previews. */

import { GAMEPLAY_IMAGES } from './gameplayImages';
import { PRODUCT_STILLS } from './productImages';

export const SHOWCASE_ASSET_ROOT = '/images/showcase/';

export const SHOWCASE_BASE = '/images';

export interface ShowcaseShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  captionDesc?: string;
}

function shot(still: (typeof PRODUCT_STILLS)[keyof typeof PRODUCT_STILLS]): ShowcaseShot {
  return {
    src: still.src,
    alt: still.alt,
    width: still.width,
    height: still.height,
  };
}

export const SHOWCASE_SHOTS: ShowcaseShot[] = [
  shot(PRODUCT_STILLS.mainProductMenu),
  shot(PRODUCT_STILLS.worldVisualsUi),
  shot(PRODUCT_STILLS.gameplayEsp),
];

const slide = (still: (typeof PRODUCT_STILLS)[keyof typeof PRODUCT_STILLS], caption: string, captionDesc: string) =>
  ({
    src: still.src,
    alt: still.alt,
    caption,
    captionDesc,
    width: still.width,
    height: still.height,
  }) as const;

/**
 * Homepage hero gallery (8 slides). Order alternates menu UI, gameplay, and
 * product art so consecutive slides do not look the same.
 */
export const HERO_SHOWCASE_SLIDES = [
  slide(
    PRODUCT_STILLS.gameplayScene,
    'In-match view',
    'Live Valorant footage with player overlays enabled.',
  ),
  slide(
    PRODUCT_STILLS.playerVisualsUi,
    'Player visuals',
    'Health, shields, agent info, boxes, snaplines and distance controls.',
  ),
  slide(
    PRODUCT_STILLS.cloudDmaDashboard,
    'Cloud DMA',
    'Hyper-V virtual environment on one PC with encrypted activation.',
  ),
  slide(
    PRODUCT_STILLS.gameplayEsp,
    'ESP in action',
    'Distance labels, boxes, and agent readouts during a round.',
  ),
  slide(
    PRODUCT_STILLS.aimbotFovSnap,
    'Aimbot settings',
    'FOV, smoothness, speed, stickiness, and draw FOV options.',
  ),
  slide(
    PRODUCT_STILLS.promoHero,
    'Product lineup',
    'Main Valorant build plus Cloud DMA, spoofer, skins, and accounts.',
  ),
  slide(
    PRODUCT_STILLS.worldVisualsUi,
    'World visuals',
    'Ability, trap and spike information with per-agent toggles.',
  ),
  slide(
    PRODUCT_STILLS.hwidSpooferUi,
    'HWID Spoofer',
    'Hardware utility with cleaner and TPM 2.0 support.',
  ),
] as const;

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_BRAND_IMAGE = GAMEPLAY_IMAGES.brandMark;

/** Responsive preload for LCP (first hero slide). */
export const HERO_SECTION_LCP_PRELOAD = HERO_SHOWCASE_SLIDES[0]!.src;