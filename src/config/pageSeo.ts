/**
 * Central titles/descriptions (mirrors content/pages frontmatter where applicable).
 */

export interface PageSeoEntry {
  title: string;
  description: string;
}

const t = (title: string, description: string): PageSeoEntry => ({ title, description });

const routes: Array<[string, string, string]> = [
  ['/', 'Call of Duty Hacks | Modern Warfare 4 PC', 'Explore Call of Duty hacks for MW4 PC with aimbot, ESP, radar, DMZ features, and companion products.'],
  ['/faq/', 'MW4 Hacks FAQ | Cod Hacks', 'Answers about MW4 features, Windows requirements, Cloud DMA, and companion utilities.'],
  ['/cloud-dma/', 'Cloud DMA for MW4 | Cod Hacks', 'Hyper-V Cloud DMA infrastructure requirements and setup notes for supported Modern Warfare 4 builds.'],
  ['/hwid-spoofer/', 'HWID Spoofer | Cod Hacks', 'Hardware ID spoofer with cleaner and TPM 2.0 support for Windows 10 and 11.'],
  ['/utility/', 'Utility overview | Cod Hacks', 'Companion utility listings that sit beside the core MW4 product catalog.'],
  ['/addon/', 'Add-on overview | Cod Hacks', 'Add-on products documented next to the MW4 Hacks core listing.'],
  ['/review/', 'MW4 product catalog | Cod Hacks', 'Compare MW4 Hacks, Cloud DMA, HWID Spoofer, Skin Changer, and Game Accounts.'],
  ['/blog/', 'Modern Warfare 4 Blogs | Cod Hacks', 'MW4 blogs for aimbot, ESP, radar, triggerbot, DMZ loot, saved configs, and Windows setup.'],
  ['/blog/guide-anti-cheat/', 'MW4 Windows security notes | Cod Hacks', 'Archived notes on Windows security settings listed for MW4 PC builds.'],
  ['/blog/guide-policy/', 'Guide publishing policy | Cod Hacks', 'How Cod Hacks publishes independent MW4 guides and product documentation.'],
  ['/blog/guide-module-a/', 'MW4 aim archive | Cod Hacks', 'Legacy route—see the MW4 aimbot settings guide for current aim documentation.'],
  ['/blog/guide-module-b/', 'MW4 visuals archive | Cod Hacks', 'Legacy route—see the MW4 Player ESP settings guide for current visual documentation.'],
  ['/blog/guide-hosting/', 'Cloud DMA archive | Cod Hacks', 'Legacy route—see the MW4 Cloud DMA requirements guide for hosting details.'],
  ['/blog/guide-account-risk/', 'Game Accounts notes | Cod Hacks', 'Account listing context and risk notes for the Game Accounts product.'],
  ['/forum/', 'MW4 Forum | Cod Hacks', 'Site-authored forum threads about MW4 features, settings, and utilities.'],
  ['/forum/thread-detection/', 'Detection discussion archive | Cod Hacks', 'Legacy forum archive—see MW4 feature discussions for current threads.'],
  ['/forum/thread-compat-a/', 'ESP discussion archive | Cod Hacks', 'Legacy forum archive—see MW4 Player ESP discussions for current threads.'],
  ['/forum/thread-compat-b/', 'World visuals archive | Cod Hacks', 'Legacy forum archive—see DMZ loot and radar discussions for current threads.'],
  ['/forum/thread-accounts/', 'Accounts discussion archive | Cod Hacks', 'Legacy forum archive about Game Accounts and related utilities.'],
  ['/about/', 'About Cod Hacks | Modern Warfare 4 publishers', 'Who publishes Cod Hacks and how we maintain MW4 product documentation.'],
  ['/privacy/', 'Privacy Policy | Cod Hacks', 'How Cod Hacks handles analytics, email, and purchase sessions.'],
  ['/terms/', 'Terms of Service | Cod Hacks', 'Terms governing use of Cod Hacks product pages and guides.'],
];

export const PAGE_SEO: Record<string, PageSeoEntry> = Object.fromEntries(
  routes.map(([path, title, description]) => [path, t(title, description)]),
);

export function getPageSeoEntry(path: string): PageSeoEntry | undefined {
  const normalized = path.endsWith('/') || path === '/' ? path : `${path}/`;
  return PAGE_SEO[normalized];
}