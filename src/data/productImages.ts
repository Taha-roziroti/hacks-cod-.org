/** Valorant product and UI stills (masters under /images/showcase/). */

export interface ProductStill {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const showcase = (file: string, width: number, height: number, alt: string): ProductStill => ({
  src: `/images/showcase/${file}`,
  width,
  height,
  alt,
});

export const PRODUCT_STILLS = {
  mainProductMenu: showcase(
    'valorant-ui-visuals.webp',
    1024,
    646,
    'VALORANT product menu showing the available aim and visual categories.',
  ),
  playerVisualsUi: showcase(
    'valorant-ui-visuals.webp',
    1024,
    646,
    'Valorant player ESP interface showing player information fields, boxes, snaplines and skeleton options.',
  ),
  aimbotUi: showcase(
    'valorant-ui-aimbot.webp',
    1024,
    646,
    'Valorant aimbot settings interface showing the Smoothness, Speed, FOV and Stickiness controls.',
  ),
  worldVisualsUi: showcase(
    'valorant-ui-world.webp',
    1024,
    646,
    'Valorant ability ESP interface showing character-specific ability options and visual display settings.',
  ),
  miscConfigUi: showcase(
    'valorant-ui-misc.webp',
    1024,
    646,
    'Valorant config settings interface showing Create, Save, Load and Unload Config options.',
  ),
  cloudDmaDashboard: showcase(
    'valorant-cloud-dma.webp',
    738,
    415,
    'Cloud DMA product illustration showing its Hyper-V virtual environment.',
  ),
  hwidSpooferUi: showcase(
    'valorant-hwid-spoofer.webp',
    1024,
    576,
    'HWID Spoofer product interface showing the hardware utility.',
  ),
  skinChangerPromo: showcase(
    'valorant-skin-changer.webp',
    299,
    168,
    'Skin Changer product illustration showing weapon and character cosmetics.',
  ),
  gameAccountsPromo: showcase(
    'valorant-game-accounts.webp',
    299,
    168,
    'Game Accounts product illustration showing the account catalogue.',
  ),
  gameplayEsp: showcase(
    'valorant-gameplay-esp.webp',
    800,
    450,
    'Valorant Hacks product interface showing the main aimbot and player visual feature groups.',
  ),
  promoHero: showcase(
    'valorant-promo-hero.webp',
    1024,
    576,
    'Valorant Hacks promotional illustration of the product lineup.',
  ),
  promoLineup: showcase(
    'valorant-promo-lineup.webp',
    1024,
    575,
    'Valorant Hacks product collection showing the full five-product lineup.',
  ),
  promoCatalog: showcase(
    'valorant-promo-catalog.webp',
    1024,
    576,
    'Valorant Hacks catalog illustration with aim, visual and utility tools.',
  ),
  gameplayScene: showcase(
    'valorant-gameplay-scene.webp',
    671,
    376,
    'Valorant in-match illustration with player visual overlays enabled.',
  ),
  productPanelA: showcase(
    'valorant-product-panel-a.webp',
    1024,
    576,
    'Valorant product control panel showing feature categories.',
  ),
  productPanelB: showcase(
    'valorant-product-panel-b.webp',
    1024,
    576,
    'Valorant product settings panel with toggles and sliders.',
  ),
  // Legacy keys used by older data modules
  fpsCombatTracers: showcase(
    'valorant-gameplay-scene.webp',
    671,
    376,
    'Valorant in-match illustration with player visual overlays enabled.',
  ),
  espOutdoorKnocked: showcase(
    'valorant-gameplay-esp.webp',
    800,
    450,
    'Valorant player ESP illustration with distance and agent labels.',
  ),
  aimbotFovSnap: showcase(
    'valorant-ui-aimbot-alt.webp',
    1024,
    646,
    'Valorant aimbot FOV interface showing the FOV, Draw FOV and Draw Target Line options.',
  ),
  espGlowTracers: showcase(
    'valorant-ui-visuals.webp',
    1024,
    646,
    'Valorant player visual menu with ESP display options.',
  ),
  espFlatlineSkeleton: showcase(
    'valorant-ui-visuals.webp',
    1024,
    646,
    'Valorant player ESP interface showing skeleton and box markers.',
  ),
  gameplayCanyonHud: showcase(
    'valorant-promo-catalog.webp',
    1024,
    576,
    'Valorant Hacks product overview illustration.',
  ),
  gameplayIndoorSquad: showcase(
    'valorant-gameplay-scene-alt.webp',
    671,
    376,
    'Valorant squad match illustration with visual overlays.',
  ),
  espSilhouettesIndoor: showcase(
    'valorant-gameplay-esp.webp',
    800,
    450,
    'Valorant ESP illustration highlighting player silhouettes.',
  ),
  espBoxesVending: showcase(
    'valorant-ui-world-alt.webp',
    1024,
    646,
    'Valorant world visual menu with ability and trap options.',
  ),
  espSkeletonsDoorways: showcase(
    'valorant-gameplay-esp.webp',
    800,
    450,
    'Valorant ESP illustration through doorways and cover.',
  ),
  hudRingWarning: showcase(
    'valorant-ui-misc.webp',
    1024,
    646,
    'Valorant miscellaneous options including configuration controls.',
  ),
  espIndoorCorridor: showcase(
    'valorant-gameplay-scene.webp',
    671,
    376,
    'Valorant corridor gameplay illustration with ESP enabled.',
  ),
} as const satisfies Record<string, ProductStill>;