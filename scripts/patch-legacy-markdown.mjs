import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function writePage(rel, slug, title, desc, h1, p1, link, linkLabel, closing) {
  const body = `---
title: "${title} | Cod Hacks"
description: "${desc}"
slug: "${slug}"
---

# ${h1}

${p1}

For the latest material, visit the [${linkLabel}](${link}) route on Cod Hacks.

${closing}
`;
  fs.writeFileSync(path.join(root, rel), body);
}

const closings = [
  'Cod Hacks maintains this catalog overview separately from the game publisher.',
  'Cloud DMA copy is updated when Hyper-V requirements change on supported MW4 builds.',
  'Utility pages summarize companion tools without repeating full MW4 feature lists.',
  'Add-on summaries link back to the main MW4 Hacks listing for shared Windows notes.',
  'Aim archive pages defer to the live MW4 aimbot guide for menu screenshots.',
  'Visual archive pages defer to the live Player ESP guide for marker examples.',
  'Hosting archive pages defer to the Cloud DMA requirements guide for hardware tables.',
  'Security notes summarize toggles named in the Windows requirements guide.',
  'Publishing policy pages describe editorial rules for guides and screenshots.',
  'Account notes remind shoppers to read Game Accounts delivery text before paying.',
  'Detection archives point readers to current MW4 discussions instead of old threads.',
  'ESP archives highlight Player ESP discussions with updated marker language.',
  'World-visual archives highlight DMZ loot threads with Hajin map examples.',
  'Account archives highlight the Game Accounts listing rather than forum replies.',
];

const pages = [
  [
    'content/pages/review.md',
    '/review/',
    'MW4 product catalog',
    'Cod Hacks product lineup with MW4 Hacks and companion utilities.',
    'Modern Warfare 4 product catalog',
    'This page mirrors the public product catalog with MW4 Hacks, Cloud DMA, HWID Spoofer, Skin Changer, and Game Accounts. Use the live catalog route for screenshots and purchase links.',
    '/review/',
    'live product catalog',
    closings[0],
  ],
  [
    'content/pages/cloud-dma.md',
    '/cloud-dma/',
    'Cloud DMA for MW4',
    'Hyper-V infrastructure notes for supported Modern Warfare 4 PC builds.',
    'Cloud DMA for Modern Warfare 4',
    'Cloud DMA provisions a Hyper-V virtual environment on one Windows PC. Read the MW4 Cloud DMA requirements guide for CPU virtualization, memory, and broadband notes.',
    '/blog/mw4-cloud-dma-requirements/',
    'MW4 Cloud DMA requirements guide',
    closings[1],
  ],
  [
    'content/pages/utility.md',
    '/utility/',
    'Companion utilities',
    'Overview of utilities published beside the MW4 core product.',
    'Companion utilities',
    'This utility overview summarizes add-on tools documented on Cod Hacks. See the product catalog for HWID Spoofer, Skin Changer, and Game Accounts sections.',
    '/review/',
    'product catalog',
    closings[2],
  ],
  [
    'content/pages/addon.md',
    '/addon/',
    'Add-on products',
    'Add-on listings next to the MW4 Hacks core product.',
    'Add-on products',
    'Add-on pages describe extras outside the MW4 feature matrix. Browse the catalog for Cloud DMA, cosmetics, and account listings.',
    '/review/',
    'product catalog',
    closings[3],
  ],
];

const blog = [
  [
    'content/pages/blog/guide-module-a.md',
    '/blog/guide-module-a/',
    'MW4 aim archive',
    'Legacy archive route that points to the live MW4 aimbot settings guide on Cod Hacks for aim circle and target notes.',
    'MW4 aim documentation archive',
    'This archive route points readers to the MW4 aimbot settings guide for aim circle, target selection, and movement notes.',
    '/blog/mw4-aimbot-settings/',
    'MW4 aimbot settings guide',
    closings[4],
  ],
  [
    'content/pages/blog/guide-module-b.md',
    '/blog/guide-module-b/',
    'MW4 visuals archive',
    'Legacy archive route that points to the live MW4 Player ESP settings guide for boxes, skeletons, and operator fields.',
    'MW4 Player ESP archive',
    'This archive route points readers to the MW4 Player ESP settings guide for boxes, skeletons, and operator fields.',
    '/blog/mw4-player-esp-settings/',
    'MW4 Player ESP settings guide',
    closings[5],
  ],
  [
    'content/pages/blog/guide-hosting.md',
    '/blog/guide-hosting/',
    'Cloud DMA archive',
    'Legacy archive route that points to the MW4 Cloud DMA requirements guide with Hyper-V and hardware notes for PC.',
    'Cloud DMA hosting archive',
    'This archive route points readers to the MW4 Cloud DMA requirements guide for Hyper-V and hardware notes.',
    '/blog/mw4-cloud-dma-requirements/',
    'MW4 Cloud DMA requirements guide',
    closings[6],
  ],
  [
    'content/pages/blog/guide-anti-cheat.md',
    '/blog/guide-anti-cheat/',
    'Windows security notes',
    'Summary of Windows security toggles listed for MW4 PC builds, with a link to the full Windows requirements guide.',
    'Windows security settings for MW4',
    'HVCI, Core Isolation, TPM, and Secure Boot appear in the MW4 Windows requirements guide. This page summarizes why those toggles are listed.',
    '/blog/mw4-windows-requirements/',
    'MW4 Windows requirements guide',
    closings[7],
  ],
  [
    'content/pages/blog/guide-policy.md',
    '/blog/guide-policy/',
    'Guide publishing policy',
    'Explains how Cod Hacks publishes independent MW4 guides, screenshots, and product pages separate from checkout copy.',
    'Guide publishing policy',
    'Cod Hacks publishes feature guides separately from purchase copy. Screenshots describe menus; payment flows stay on product pages.',
    '/about/',
    'About Cod Hacks',
    closings[8],
  ],
  [
    'content/pages/blog/guide-account-risk.md',
    '/blog/guide-account-risk/',
    'Game Accounts notes',
    'Context for the Game Accounts product listing, including stock categories and where to read the live catalog copy.',
    'Game Accounts risk notes',
    'Ready-made accounts ship under the Game Accounts product listing. Review stock categories and delivery notes on the catalog before you buy.',
    '/game-accounts/',
    'Game Accounts listing',
    closings[9],
  ],
];

const forum = [
  [
    'content/pages/forum/thread-detection.md',
    '/forum/thread-detection/',
    'Detection discussion archive',
    'Archived forum notes about detection topics, with links to current MW4 aim and feature discussions on Cod Hacks.',
    'Detection discussion archive',
    'This archived thread summarizes older detection questions. Use MW4 forum threads for current feature discussions.',
    '/forum/mw4-aimbot-discussion/',
    'MW4 aimbot discussion',
    closings[10],
  ],
  [
    'content/pages/forum/thread-compat-a.md',
    '/forum/thread-compat-a/',
    'Player ESP discussion archive',
    'Archived ESP compatibility notes with a link to the live MW4 Player ESP discussion and settings guides.',
    'ESP compatibility archive',
    'This archived thread covered ESP distance fields. See the MW4 Player ESP discussion for current notes.',
    '/forum/mw4-player-esp-discussion/',
    'MW4 Player ESP discussion',
    closings[11],
  ],
  [
    'content/pages/forum/thread-compat-b.md',
    '/forum/thread-compat-b/',
    'World visuals discussion archive',
    'Archived world-visual notes with links to Hajin DMZ loot and radar discussions for Modern Warfare 4 PC.',
    'World visuals archive',
    'This archived thread discussed world overlays. See DMZ loot and radar discussions for current Hajin DMZ notes.',
    '/forum/mw4-dmz-loot-discussion/',
    'MW4 DMZ loot discussion',
    closings[12],
  ],
  [
    'content/pages/forum/thread-accounts.md',
    '/forum/thread-accounts/',
    'Game Accounts discussion archive',
    'Archived forum notes about ready-made accounts with a link to the current Game Accounts product listing.',
    'Accounts discussion archive',
    'This archived thread discussed account listings. See Game Accounts pages for the current listing copy.',
    '/game-accounts/',
    'Game Accounts listing',
    closings[13],
  ],
];

for (const row of [...pages, ...blog, ...forum]) writePage(...row);

console.log(`patched ${pages.length + blog.length + forum.length} legacy markdown pages`);