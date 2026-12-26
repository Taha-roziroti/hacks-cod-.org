import { PLACEHOLDER_IMAGE, PLACEHOLDER_IMAGE_ALT } from './placeholders';
import { PRODUCT_STILLS } from './productImages';

/** Card and legacy keys mapped to neutral placeholder stills. */
export const GAMEPLAY_IMAGES = {
  heroWide: PLACEHOLDER_IMAGE,
  featureA: PRODUCT_STILLS.gameplayCanyonHud.src,
  featureB: PRODUCT_STILLS.gameplayIndoorSquad.src,
  featureC: PRODUCT_STILLS.espIndoorCorridor.src,
  menuVisuals: PRODUCT_STILLS.espSkeletonsDoorways.src,
  menuAim: PRODUCT_STILLS.aimbotFovSnap.src,
  menuMisc: PRODUCT_STILLS.espOutdoorKnocked.src,
  brandMark: PLACEHOLDER_IMAGE,
} as const;

export const GAMEPLAY_IMAGE_ALTS = {
  heroWide: PLACEHOLDER_IMAGE_ALT,
  featureA: PRODUCT_STILLS.gameplayCanyonHud.alt,
  featureB: PRODUCT_STILLS.gameplayIndoorSquad.alt,
  featureC: PRODUCT_STILLS.espIndoorCorridor.alt,
  menuVisuals: PRODUCT_STILLS.espSkeletonsDoorways.alt,
  menuAim: PRODUCT_STILLS.aimbotFovSnap.alt,
  menuMisc: PRODUCT_STILLS.espOutdoorKnocked.alt,
  brandMark: PLACEHOLDER_IMAGE_ALT,
} as const;