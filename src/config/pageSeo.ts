/**
 * Central titles/descriptions (mirrors content/pages frontmatter where applicable).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

const t = (title: string, description: string): PageSeoEntry => ({ title, description });

const META_PAD = 'Replace bracketed copy before launch on this route.';

const routes: Array<[string, string, string]> = [
  ['/', 'Valorant Hacks | Aimbot & ESP Tools', 'Explore Valorant hacks for Windows 10 and 11, with aim controls, player visuals, Cloud DMA and additional gaming tools. View the full lineup.'],
  ['/faq/', 'Valorant Hacks FAQ | Product Details', 'Find answers about Valorant hacks, aim controls, player visuals, Windows requirements, Cloud DMA and the additional product listings.'],
  ['/cloud-dma/', '[Page title] Add-on A | [Site name] placeholder', `[Page description] Summary placeholder for Add-on A. ${META_PAD}`],
  ['/hwid-spoofer/', '[Page title] Utility B | [Site name] placeholder', `[Page description] Summary placeholder for Utility B. ${META_PAD}`],
  ['/utility/', '[Page title] Utility C | [Site name] placeholder', `[Page description] Summary placeholder for Utility C. ${META_PAD}`],
  ['/addon/', '[Page title] Add-on D | [Site name] placeholder', `[Page description] Summary placeholder for Add-on D. ${META_PAD}`],
  ['/review/', '[Page title] Product review | [Site name] placeholder', `[Page description] Summary placeholder for Product review. ${META_PAD}`],
  ['/blog/', 'Valorant Hacks Guides | Features and Tools', 'Read Valorant guides about aim controls, player visuals, spike information, configuration options and related gaming tools.'],
  ['/blog/valorant-aimbot-settings/', 'Valorant Aimbot Settings and Controls', 'Review the Valorant aimbot settings listed in the product, including smoothness, speed, FOV, stickiness and targeting controls.'],
  ['/blog/valorant-player-visuals/', 'Valorant Player ESP | Visual Display Options', 'Explore the Valorant player ESP options listed in the product, including health, shield, agent, rank and player display controls.'],
  ['/blog/valorant-ability-esp/', 'Valorant Ability ESP | Character Visual Options', 'Explore Valorant Ability ESP options, including character-specific ability customization, icons and distance settings.'],
  ['/blog/valorant-trap-visuals/', 'Valorant Trap ESP | Trap Visual Options', 'Review the Valorant trap ESP option and the related display controls listed in the main product.'],
  ['/blog/valorant-spike-tracking/', 'Valorant Spike Tracking | Defuse Progress and Time', 'Explore Valorant spike tracking options, including the defuse progress and time fields listed in the product.'],
  ['/blog/valorant-aimbot-fov/', 'Valorant Aimbot FOV | Aim Display Controls', 'Review Valorant aimbot FOV and the Draw FOV and Draw Target Line options listed in the main product.'],
  ['/blog/valorant-config-management/', 'Valorant Config Settings | Save and Load Options', 'Learn about Valorant config settings, including the create, save, load and unload actions listed in the main product.'],
  ['/blog/cloud-dma-valorant/', 'Cloud DMA Valorant | Product and PC Specifications', 'Learn about Cloud DMA for Valorant, including its Hyper-V environment, Windows support and listed PC specifications.'],
  ['/blog/valorant-hwid-spoofer/', 'Valorant HWID Spoofer | Hardware Utility Features', 'Explore the Valorant HWID Spoofer listing, including its hardware utility, included cleaner, TPM 2.0 support and Windows specifications.'],
  ['/blog/game-skin-changer/', 'Game Skin Changer | Weapon and Character Cosmetics', 'Explore the game skin changer product, including its weapon skins, character outfits and rare knife cosmetics.'],
  ['/forum/', 'Valorant Hacks Forum | Feature Discussions', 'Explore Valorant hacks discussions covering aimbot controls, player visuals, spike information, configurations, Cloud DMA and additional tools.'],
  ['/forum/aimbot-smoothness-speed/', 'Valorant Aimbot Smoothness and Speed Discussion', 'Discuss the Smoothness and Speed controls listed in the Valorant aimbot menu, alongside its other named aim settings.'],
  ['/forum/esp-distance-options/', 'Valorant ESP Distance Options Discussion', 'Discuss Distance and Max Distance in Valorant player ESP, along with the player information fields listed in the product.'],
  ['/forum/world-visual-settings/', 'Valorant World Visual Settings Discussion', 'Discuss the Ability and Trap visual options, character customization, icons and distance settings in the Valorant product.'],
  ['/forum/spike-timer-display/', 'Valorant Spike Timer and Defuse Progress Discussion', 'Discuss the Valorant spike information options, including the listed Defuse Progress and Time fields.'],
  ['/forum/config-profiles/', 'Valorant Config Profiles and Settings Discussion', 'Discuss creating, saving, loading and unloading configurations in the main Valorant product.'],
  ['/forum/cloud-dma-setup/', 'Cloud DMA Setup for Valorant Discussion', 'Discuss Cloud DMA for Valorant, including its Hyper-V environment, Windows editions, processor virtualization and PC specifications.'],
  ['/forum/tpm-hwid-tool/', 'TPM 2.0 Hardware Spoofer Discussion', 'Discuss the HWID Spoofer hardware utility, including the included cleaner and TPM 2.0 support.'],
  ['/forum/skin-changer-options/', 'Weapon Skin Changer Options Discussion', 'Discuss the Game Skin Changer listing, including premium weapon skins, character outfits and rare knife variants.'],
  ['/about/', '[Page title] About | [Site name] placeholder', `[Page description] Summary placeholder for About. ${META_PAD}`],
  ['/privacy/', '[Page title] Privacy | [Site name] placeholder', `[Page description] Summary placeholder for Privacy. ${META_PAD}`],
  ['/terms/', '[Page title] Terms | [Site name] placeholder', `[Page description] Summary placeholder for Terms. ${META_PAD}`],
];

export const PAGE_SEO: Record<string, PageSeoEntry> = Object.fromEntries(
  routes.map(([path, title, description]) => [path, t(title, description)]),
);

export function getPageSeoEntry(path: string): PageSeoEntry | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  return PAGE_SEO[normalized];
}