export const FORUM_THREAD_SLUGS = [
  'aimbot-smoothness-speed',
  'esp-distance-options',
  'world-visual-settings',
  'spike-timer-display',
  'config-profiles',
  'cloud-dma-setup',
  'tpm-hwid-tool',
  'skin-changer-options',
] as const;

export type ForumThreadSlug = (typeof FORUM_THREAD_SLUGS)[number];