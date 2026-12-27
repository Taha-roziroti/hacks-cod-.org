/** Product stills for the hero carousel, feature cards, and page previews. */

import { GAMEPLAY_IMAGES } from './gameplayImages';
import { MW4_STILLS } from './mw4Showcase';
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
  shot(PRODUCT_STILLS.playerVisualsUi),
  shot(PRODUCT_STILLS.gameplayEsp),
  shot(PRODUCT_STILLS.promoHero),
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

export const HERO_SHOWCASE_SLIDES = [
  slide(
    PRODUCT_STILLS.playerVisualsUi,
    'Player visual options',
    'MW4 product menus and operator markers shown across multiplayer and DMZ modes.',
  ),
  slide(
    PRODUCT_STILLS.gameplayEsp,
    '6v6 operator display',
    'Player ESP-style markers on a standard Modern Warfare multiplayer map.',
  ),
  slide(
    {
      src: MW4_STILLS.gameplayDmzMall.src,
      alt: MW4_STILLS.gameplayDmzMall.alt,
      width: MW4_STILLS.gameplayDmzMall.width,
      height: MW4_STILLS.gameplayDmzMall.height,
    },
    'Hajin DMZ loot layer',
    'DMZ loot and objective markers on a Hajin map alongside standard visuals.',
  ),
] as const;

export const PRIMARY_SHOWCASE_IMAGE = SHOWCASE_SHOTS[0]!.src;

export const HERO_BRAND_IMAGE = GAMEPLAY_IMAGES.brandMark;

export const HERO_SECTION_LCP_PRELOAD = HERO_SHOWCASE_SLIDES[0]!.src;