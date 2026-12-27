import type { ForumPost } from './forum';

type ThreadOpts = {
  category?: string;
  categoryTone?: ForumPost['categoryTone'];
  flair?: string;
};

const thread = (
  slug: string,
  title: string,
  sourcePath: string,
  sourceTitle: string,
  excerpt: string,
  opts: ThreadOpts = {},
): ForumPost => {
  const category = opts.category ?? 'MW4 features';
  const categoryTone = opts.categoryTone ?? 'purple';
  const flair = opts.flair ?? 'Feature discussion';
  const lead = excerpt.endsWith('.') ? excerpt : `${excerpt}.`;
  return {
    slug,
    category,
    categoryTone,
    title,
    excerpt: lead,
    author: 'Cod Hacks',
    age: 'Site editorial',
    postedAt: '2026-01-15',
    commentsCount: 0,
    upvotes: 0,
    flair,
    siteAuthored: true,
    sourceTitle,
    sourcePath,
    body: [
      lead,
      'This thread summarizes how the MW4 PC listing describes the feature. Open the linked blog article for setting names, toggles, and mode notes.',
    ],
    comments: [],
  };
};

export const forumPostsRaw: ForumPost[] = [
  thread(
    'mw4-aimbot-discussion',
    'MW4 Aimbot Target Discussion | Cod Hacks',
    '/blog/mw4-aimbot-settings/',
    'MW4 Aimbot Settings Explained | Cod Hacks',
    'Aim circle size, target selection, easing onto operators, teammate skips, and distance caps in the MW4 aimbot panel',
    { flair: 'Aimbot', category: 'Aim & trigger', categoryTone: 'orange' },
  ),
  thread(
    'mw4-triggerbot-question',
    'MW4 Triggerbot Discussion | Cod Hacks',
    '/blog/mw4-triggerbot-settings/',
    'MW4 Triggerbot Settings Explained | Cod Hacks',
    'Trigger areas, hold-key activation, shot delay, and crosshair-driven firing for the MW4 triggerbot',
    { flair: 'Triggerbot', category: 'Aim & trigger', categoryTone: 'orange' },
  ),
  thread(
    'mw4-player-esp-discussion',
    'MW4 Player ESP Forum | Cod Hacks',
    '/blog/mw4-player-esp-settings/',
    'MW4 Player ESP Settings Explained | Cod Hacks',
    'Player boxes, skeleton lines, health and armor bars, distance readouts, operator names, and weapon tags',
    { flair: 'Player ESP', category: 'Visuals', categoryTone: 'blue' },
  ),
  thread(
    'mw4-radar-discussion',
    'MW4 Radar Discussion | Cod Hacks',
    '/blog/mw4-radar-settings/',
    'MW4 2D Radar Settings Explained | Cod Hacks',
    '2D radar operator markers, zoom, range controls, and map-style awareness separate from on-screen ESP',
    { flair: 'Radar', category: 'Visuals', categoryTone: 'blue' },
  ),
  thread(
    'mw4-dmz-loot-discussion',
    'MW4 DMZ Loot Discussion | Cod Hacks',
    '/blog/mw4-dmz-loot-esp/',
    'MW4 DMZ Loot ESP Explained | Cod Hacks',
    'Hajin DMZ loot categories, contracts, cash and bags, vehicles, and extraction markers tied to the DMZ layer',
    { flair: 'Hajin DMZ', category: 'DMZ loot', categoryTone: 'green' },
  ),
  thread(
    'mw4-6v6-esp-discussion',
    'MW4 6v6 ESP Discussion | Cod Hacks',
    '/blog/mw4-6v6-esp-settings/',
    'MW4 6v6 ESP Settings | Cod Hacks',
    '6v6 player visuals, squad color options, operator callouts, and distance tuning when DMZ loot stays disabled',
    { flair: '6v6 visuals', category: 'Visuals', categoryTone: 'blue' },
  ),
  thread(
    'mw4-saved-configs-discussion',
    'MW4 Saved Configurations Discussion | Cod Hacks',
    '/blog/mw4-saved-configs/',
    'MW4 Saved Configurations Explained | Cod Hacks',
    'Separate saved profiles for 6v6 multiplayer and Hajin DMZ so mode-specific toggles do not overwrite each other',
    { flair: 'Configs', category: 'Setup', categoryTone: 'purple' },
  ),
  thread(
    'mw4-pc-modes-discussion',
    'MW4 Multiplayer Modes Discussion | Cod Hacks',
    '/blog/mw4-pc-multiplayer-modes/',
    'MW4 PC Multiplayer Modes | Cod Hacks',
    'Launch 6v6, Ground War, Gunfight, and Hajin DMZ coverage on the MW4 PC product listing',
    { flair: 'Modes', category: 'MW4 PC', categoryTone: 'purple' },
  ),
  thread(
    'mw4-recoil-spread-discussion',
    'MW4 No Recoil and No Spread Discussion | Cod Hacks',
    '/blog/mw4-no-recoil-no-spread/',
    'MW4 No Recoil and No Spread | Cod Hacks',
    'Miscellaneous weapon-control toggles listed beside aim and ESP features on the MW4 PC build',
    { flair: 'Weapons', category: 'Misc features', categoryTone: 'orange' },
  ),
  thread(
    'mw4-crosshair-discussion',
    'MW4 Custom Crosshair Discussion | Cod Hacks',
    '/blog/mw4-custom-crosshair/',
    'MW4 Custom Crosshair | Cod Hacks',
    'Custom crosshair styling and overlay options documented in the MW4 miscellaneous section',
    { flair: 'Crosshair', category: 'Misc features', categoryTone: 'purple' },
  ),
  thread(
    'mw4-cloud-dma-discussion',
    'MW4 Cloud DMA Requirements Discussion | Cod Hacks',
    '/blog/mw4-cloud-dma-requirements/',
    'MW4 Cloud DMA Requirements | Cod Hacks',
    'Hyper-V virtual environment notes, virtualization, memory, and required Cloud DMA components on one PC',
    { flair: 'Cloud DMA', category: 'Infrastructure', categoryTone: 'blue' },
  ),
  thread(
    'mw4-windows-requirements-discussion',
    'MW4 Windows Requirements Discussion | Cod Hacks',
    '/blog/mw4-windows-requirements/',
    'MW4 Windows Configuration Requirements | Cod Hacks',
    'Windows 10 and 11 checks, HVCI, Core Isolation, TPM, and Secure Boot called out for the MW4 PC setup',
    { flair: 'Windows PC', category: 'Requirements', categoryTone: 'green' },
  ),
];