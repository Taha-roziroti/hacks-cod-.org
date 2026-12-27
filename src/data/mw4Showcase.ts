/** Licensed MW4 marketing stills (public/images/showcase/mw4-*.webp). */

export const MW4_SHOWCASE_ROOT = '/images/showcase/';

export interface Mw4Still {
  src: string;
  alt: string;
  width: number;
  height: number;
}

function still(filename: string, alt: string, width = 1920, height = 1080): Mw4Still {
  return { src: `${MW4_SHOWCASE_ROOT}${filename}`, alt, width, height };
}

export const MW4_STILLS = {
  uiVisualsPanel: still('mw4-ui-visuals-panel.webp', 'MW4 product menu showing Player ESP and world visual options.'),
  uiAimbotPanel: still('mw4-ui-aimbot-panel.webp', 'MW4 product menu showing aimbot circle, target and distance settings.'),
  uiMiscPanel: still('mw4-ui-misc-panel.webp', 'MW4 product menu showing miscellaneous options and saved configurations.'),
  uiArmory: still('mw4-ui-armory.webp', 'In-game armory interface on a Modern Warfare title.'),
  gameplayIndustrialGreen: still(
    'mw4-gameplay-industrial-green.webp',
    'Modern Warfare multiplayer view with player marker overlays at an industrial map.',
  ),
  gameplayAimRed: still(
    'mw4-gameplay-aim-red-01.webp',
    'Modern Warfare multiplayer view through a sight with an aim overlay on a distant target.',
  ),
  gameplayScopeBoxes: still(
    'mw4-gameplay-scope-boxes.webp',
    'Modern Warfare multiplayer view through a sight with box-style player markers.',
  ),
  gameplayWallhackIndoor: still(
    'mw4-gameplay-wallhack-indoor.webp',
    'Modern Warfare indoor multiplayer scene with skeleton-style player markers.',
  ),
  gameplayScopeSkeleton: still(
    'mw4-gameplay-scope-skeleton.webp',
    'Modern Warfare scoped view with a skeleton-style player marker on target.',
  ),
  gameplayEspScope: still(
    'mw4-gameplay-esp-scope.webp',
    'Modern Warfare scoped view highlighting operator information overlays.',
  ),
  gameplayEspRadarOverlay: still(
    'mw4-gameplay-esp-radar-overlay.webp',
    'Modern Warfare gameplay with player markers and a radar-style overlay.',
  ),
  gameplayMultiplayerWide: still(
    'mw4-gameplay-multiplayer-wide.webp',
    'Wide Modern Warfare multiplayer scene with standard match HUD elements.',
  ),
  gameplayShipNight: still(
    'mw4-gameplay-ship-night.webp',
    'Modern Warfare night match on a ship deck with multiplayer HUD.',
  ),
  gameplayShipDeck: still(
    'mw4-gameplay-ship-deck-01.webp',
    'Modern Warfare ship deck multiplayer scene with team score display.',
  ),
  gameplayShipEnemy: still(
    'mw4-gameplay-ship-enemy.webp',
    'Modern Warfare ship map with enemy indicator on the HUD.',
  ),
  gameplayShipDeck2: still(
    'mw4-gameplay-ship-deck-02.webp',
    'Modern Warfare front-deck multiplayer scene at night.',
  ),
  gameplayShipMount: still(
    'mw4-gameplay-ship-mount.webp',
    'Modern Warfare ship deck view through iron sights.',
  ),
  gameplayHajinLobby: still(
    'mw4-gameplay-hajin-lobby.webp',
    'Modern Warfare Hajin port interior with operator ESP markers.',
  ),
  gameplayOfficeXp: still(
    'mw4-gameplay-office-xp.webp',
    'Modern Warfare office interior multiplayer scene after an elimination.',
  ),
  gameplayExcavator: still(
    'mw4-gameplay-excavator.webp',
    'Modern Warfare industrial yard scene with player markers through a sight.',
  ),
  gameplayThirdKill: still(
    'mw4-gameplay-third-kill.webp',
    'Modern Warfare multiplayer scene showing a multi-kill notification.',
  ),
  gameplayIndoorSkeleton: still(
    'mw4-gameplay-indoor-skeleton.webp',
    'Modern Warfare indoor scene with skeleton markers on opposing operators.',
  ),
  gameplayDmzMall: still(
    'mw4-gameplay-dmz-mall.webp',
    'Hajin DMZ mall interior with loot and objective markers on the HUD.',
  ),
  gameplayDmzBounty: still(
    'mw4-gameplay-dmz-bounty.webp',
    'Hajin DMZ outdoor scene with contract and bounty HUD elements.',
  ),
  gameplayDmzObjectives: still(
    'mw4-gameplay-dmz-objectives.webp',
    'Hajin DMZ scene with extraction and loot markers on the interface.',
  ),
} as const;