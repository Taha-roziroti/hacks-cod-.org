import { MW4_STILLS } from './mw4Showcase';
import { PLACEHOLDER_IMAGE, PLACEHOLDER_IMAGE_ALT } from './placeholders';

const t = (still: (typeof MW4_STILLS)[keyof typeof MW4_STILLS]) => ({
  src: still.src,
  alt: still.alt,
});

export const FORUM_THREAD_MEDIA: Record<string, { src: string; alt: string }> = {
  'mw4-aimbot-discussion': t(MW4_STILLS.uiAimbotPanel),
  'mw4-triggerbot-question': t(MW4_STILLS.gameplayAimRed),
  'mw4-player-esp-discussion': t(MW4_STILLS.gameplayIndoorSkeleton),
  'mw4-radar-discussion': t(MW4_STILLS.gameplayEspRadarOverlay),
  'mw4-dmz-loot-discussion': t(MW4_STILLS.gameplayDmzMall),
  'mw4-6v6-esp-discussion': t(MW4_STILLS.gameplayWallhackIndoor),
  'mw4-saved-configs-discussion': t(MW4_STILLS.uiMiscPanel),
  'mw4-pc-modes-discussion': t(MW4_STILLS.gameplayThirdKill),
  'mw4-recoil-spread-discussion': t(MW4_STILLS.gameplayOfficeXp),
  'mw4-crosshair-discussion': t(MW4_STILLS.gameplayScopeBoxes),
  'mw4-cloud-dma-discussion': t(MW4_STILLS.gameplayShipDeck2),
  'mw4-windows-requirements-discussion': t(MW4_STILLS.gameplayShipMount),
  'thread-detection': { src: PLACEHOLDER_IMAGE, alt: PLACEHOLDER_IMAGE_ALT },
  'thread-compat-a': { src: PLACEHOLDER_IMAGE, alt: PLACEHOLDER_IMAGE_ALT },
  'thread-compat-b': { src: PLACEHOLDER_IMAGE, alt: PLACEHOLDER_IMAGE_ALT },
  'thread-accounts': { src: PLACEHOLDER_IMAGE, alt: PLACEHOLDER_IMAGE_ALT },
};

export const FORUM_HUB_MEDIA = {
  src: MW4_STILLS.gameplayShipEnemy.src,
  alt: MW4_STILLS.gameplayShipEnemy.alt,
  width: MW4_STILLS.gameplayShipEnemy.width,
  height: MW4_STILLS.gameplayShipEnemy.height,
} as const;