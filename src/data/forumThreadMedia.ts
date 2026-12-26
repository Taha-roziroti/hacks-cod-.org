/** Hero stills for forum discussion starters (alt text lives here, not in markdown). */

export interface ForumThreadMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const FORUM_THREAD_MEDIA: Record<string, ForumThreadMedia> = {
  'aimbot-smoothness-speed': {
    src: '/images/showcase/valorant-ui-aimbot.webp',
    alt: 'Valorant aimbot settings panel showing Smoothness, Speed, Stickiness and FOV entries.',
    width: 1024,
    height: 646,
  },
  'esp-distance-options': {
    src: '/images/showcase/valorant-ui-visuals.webp',
    alt: 'Valorant player ESP menu showing distance limits, boxes, and agent information fields.',
    width: 1024,
    height: 646,
  },
  'world-visual-settings': {
    src: '/images/showcase/valorant-ui-world.webp',
    alt: 'Valorant world visuals menu showing ability and trap display options.',
    width: 1024,
    height: 646,
  },
  'spike-timer-display': {
    src: '/images/showcase/valorant-ui-world-alt.webp',
    alt: 'Valorant spike information options including defuse progress and time readouts.',
    width: 1024,
    height: 646,
  },
  'config-profiles': {
    src: '/images/showcase/valorant-ui-misc.webp',
    alt: 'Valorant configuration menu with create, save, load and unload profile actions.',
    width: 1024,
    height: 646,
  },
  'cloud-dma-setup': {
    src: '/images/showcase/valorant-cloud-dma.webp',
    alt: 'Cloud DMA product illustration showing the Hyper-V virtual environment on one PC.',
    width: 738,
    height: 415,
  },
  'tpm-hwid-tool': {
    src: '/images/showcase/valorant-hwid-spoofer.webp',
    alt: 'HWID Spoofer interface showing hardware utility and TPM 2.0 options.',
    width: 1024,
    height: 576,
  },
  'skin-changer-options': {
    src: '/images/showcase/valorant-skin-changer.webp',
    alt: 'Skin changer catalogue showing weapon skins, outfits and knife cosmetics.',
    width: 299,
    height: 168,
  },
};

export const FORUM_HUB_MEDIA: ForumThreadMedia = {
  src: '/images/showcase/valorant-promo-lineup.webp',
  alt: 'Valorant Hacks forum topics covering aimbot, ESP, world visuals, Cloud DMA and utilities.',
  width: 1024,
  height: 575,
};