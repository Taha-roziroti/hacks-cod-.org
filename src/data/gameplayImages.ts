import { MW4_STILLS } from './mw4Showcase';

const s = MW4_STILLS;

/** Distinct stills for landing cards and legacy keys (no duplicate neighbours in layout). */
export const GAMEPLAY_IMAGES = {
  heroWide: s.gameplayMultiplayerWide.src,
  featureA: s.uiVisualsPanel.src,
  featureB: s.gameplayIndustrialGreen.src,
  featureC: s.gameplayDmzMall.src,
  menuVisuals: s.uiVisualsPanel.src,
  menuAim: s.uiAimbotPanel.src,
  menuMisc: s.uiMiscPanel.src,
  brandMark: s.uiArmory.src,
} as const;

export const GAMEPLAY_IMAGE_ALTS = {
  heroWide: s.gameplayMultiplayerWide.alt,
  featureA: s.uiVisualsPanel.alt,
  featureB: s.gameplayIndustrialGreen.alt,
  featureC: s.gameplayDmzMall.alt,
  menuVisuals: s.uiVisualsPanel.alt,
  menuAim: s.uiAimbotPanel.alt,
  menuMisc: s.uiMiscPanel.alt,
  brandMark: s.uiArmory.alt,
} as const;