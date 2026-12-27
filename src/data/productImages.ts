/** Product stills for hero, showcase cards, and page previews. */

import { MW4_STILLS, type Mw4Still } from './mw4Showcase';

export interface ProductStill {
  src: string;
  width: number;
  height: number;
  alt: string;
}

function fromMw4(still: Mw4Still): ProductStill {
  return { src: still.src, width: still.width, height: still.height, alt: still.alt };
}

export const PRODUCT_STILLS = {
  mainProductMenu: fromMw4(MW4_STILLS.uiVisualsPanel),
  playerVisualsUi: fromMw4(MW4_STILLS.uiVisualsPanel),
  aimbotUi: fromMw4(MW4_STILLS.uiAimbotPanel),
  worldVisualsUi: fromMw4(MW4_STILLS.uiVisualsPanel),
  miscConfigUi: fromMw4(MW4_STILLS.uiMiscPanel),
  cloudDmaDashboard: fromMw4(MW4_STILLS.uiMiscPanel),
  hwidSpooferUi: fromMw4(MW4_STILLS.uiArmory),
  skinChangerPromo: fromMw4(MW4_STILLS.uiArmory),
  gameAccountsPromo: fromMw4(MW4_STILLS.gameplayMultiplayerWide),
  gameplayEsp: fromMw4(MW4_STILLS.gameplayIndustrialGreen),
  promoHero: fromMw4(MW4_STILLS.gameplayScopeSkeleton),
  promoCatalog: fromMw4(MW4_STILLS.gameplayMultiplayerWide),
  promoLineup: fromMw4(MW4_STILLS.gameplayEspRadarOverlay),
  espBoxesVending: fromMw4(MW4_STILLS.gameplayScopeBoxes),
  aimbotFovSnap: fromMw4(MW4_STILLS.gameplayAimRed),
  productPanelA: fromMw4(MW4_STILLS.uiVisualsPanel),
  productPanelB: fromMw4(MW4_STILLS.uiAimbotPanel),
} as const;