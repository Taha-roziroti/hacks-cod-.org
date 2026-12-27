import type { IconName } from '../components/icons/types';
import type { CheckoutProductId } from './checkoutProducts';
import { CHECKOUT_HUB_PATH } from '../config/checkout';
import { MW4_STILLS } from './mw4Showcase';

/** Single public catalog route — all SKUs are sections on this page. */
export const PRODUCTS_PAGE_PATH = '/review/';

export function productSectionHref(sectionId: string): string {
  return `${PRODUCTS_PAGE_PATH}#${sectionId}`;
}

export interface ProductShowcaseRow {
  id: string;
  checkoutProductId: CheckoutProductId;
  icon: IconName;
  title: string;
  description: string;
  detail: string;
  features: readonly string[];
  modules?: readonly string[];
  delivery?: string;
  platforms: string;
  detailHref: string;
  detailLinkLabel: string;
  buyHref: string;
  buyLabel: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  direct?: boolean;
}

export const PRODUCT_SHOWCASE_ROWS: ProductShowcaseRow[] = [
  {
    id: 'main-product',
    checkoutProductId: 'main-product',
    icon: 'crosshair',
    title: 'MW4 Hacks',
    description:
      'The primary Modern Warfare 4 PC cheat build—soft aim, trigger assistance, player ESP, 2D radar, weapon control, and a full Hajin DMZ loot layer on one Windows install.',
    detail:
      'MW4 Hacks is the combat-focused SKU in the catalog. The listing groups aimbot, triggerbot, Player ESP, radar, miscellaneous weapon options, and Hajin DMZ loot ESP under one launcher. You can save separate profiles for 6v6 playlists and DMZ so mode-specific toggles do not overwrite each other.',
    modules: [
      'Aimbot — adjustable aim circle, head / upper chest / closest targets, teammate and downed skips, distance cap, easing onto operators',
      'Triggerbot — crosshair-based firing, head or upper chest areas, hold-key activation, configurable shot delay',
      'Player ESP — boxes, corner boxes, skeleton, health, armor plates, distance, operator name, weapon, snaplines, squad colors',
      '2D radar — operator markers with range and zoom for map-style awareness beside on-screen ESP',
      'Hajin DMZ loot ESP — cash, bags, armor, ammo, contracts, vehicles, and extraction markers (disabled in 6v6)',
      'Miscellaneous — No Recoil, No Spread, stream-proof overlay notes, custom crosshair, Create / Save / Load / Unload configs',
    ],
    features: [
      'Covers launch 6v6, Ground War, Gunfight, and Hajin DMZ on PC',
      'One saved configuration profile for 6v6 and another for DMZ',
      'Operator information overlays for name, weapon, and squad color in multiplayer',
      'DMZ loot categories stay off in 6v6 so playlists keep a cleaner HUD',
      'Cloud DMA listed when the full feature stack requires the Hyper-V environment',
      'Checkout runs through the site product chooser with external billing on Zadeyo',
    ],
    delivery:
      'Select MW4 Hacks in the checkout chooser after you confirm Windows build and mode coverage on the long-form product page.',
    platforms: 'Windows 10 and Windows 11 64-bit · 6v6, Ground War, Gunfight, Hajin DMZ',
    detailHref: '/mw4-hacks/',
    detailLinkLabel: 'MW4 Hacks feature overview',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'Get MW4 Hacks',
    image: MW4_STILLS.uiVisualsPanel.src,
    alt: MW4_STILLS.uiVisualsPanel.alt,
    width: MW4_STILLS.uiVisualsPanel.width,
    height: MW4_STILLS.uiVisualsPanel.height,
  },
  {
    id: 'cloud-dma',
    checkoutProductId: 'cloud-dma',
    icon: 'monitor',
    title: 'Cloud DMA',
    description:
      'Infrastructure SKU that provisions a Hyper-V virtual machine on your gaming PC when an MW4 build lists Cloud DMA as required for the full cheat stack.',
    detail:
      'Cloud DMA is not a gameplay cheat module. It documents how to stand up the virtualized layer on one Windows box: CPU virtualization, RAM, disk, and broadband for activation. The SKU names GREENWARD, Static Server, and AWS as separate required components on supported listings.',
    modules: [
      'Hyper-V role on the same PC you use for MW4 multiplayer',
      'Intel VT-x or AMD-V plus firmware virtualization enabled',
      'Minimum 8 GB system RAM with 16 GB recommended in the listing',
      'Stable broadband for encrypted activation and update flows',
      'Windows security toggles aligned with MW4 setup articles (HVCI, isolation, TPM notes)',
    ],
    features: [
      'Paired with MW4 Hacks when the product page lists Cloud DMA for full depth',
      'Documented beside Skin Changer on SKUs that reference the VM layer',
      'Requirements article covers memory, CPU, and disk expectations',
      'Forum and blog threads explain how Cloud DMA relates to MW4 cheats',
      'Purchased through the same checkout chooser as other catalog products',
    ],
    delivery:
      'Choose Cloud DMA in the product chooser only after you read the MW4 Cloud DMA requirements article and confirm your CPU and Windows build.',
    platforms: 'Windows 10 / 11 64-bit with Hyper-V capable CPU',
    detailHref: '/blog/mw4-cloud-dma-requirements/',
    detailLinkLabel: 'Cloud DMA requirements article',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'View Cloud DMA',
    image: MW4_STILLS.uiMiscPanel.src,
    alt: MW4_STILLS.uiMiscPanel.alt,
    width: MW4_STILLS.uiMiscPanel.width,
    height: MW4_STILLS.uiMiscPanel.height,
  },
  {
    id: 'hwid-spoofer',
    checkoutProductId: 'hwid-spoofer',
    icon: 'shield',
    title: 'HWID Spoofer',
    description:
      'Standalone hardware ID utility with a bundled cleaner and TPM 2.0 notes for 64-bit Windows—sold beside MW4 Hacks for players who need a separate utility build.',
    detail:
      'The HWID Spoofer listing focuses on identifier tooling rather than in-game ESP or aim. Copy on the utility page describes spoofer behavior, the included hardware cleaner, and TPM 2.0 support. It does not replace reading ban-risk language on the site policy pages.',
    modules: [
      'Hardware ID spoofer module for supported Windows 10 and 11 installs',
      'Bundled hardware cleaner utility in the same package',
      'TPM 2.0 compatibility called out for modern motherboards',
      'Separate from MW4 aim, ESP, and radar cheat menus',
    ],
    features: [
      'Cataloged as a companion utility—not bundled inside MW4 Hacks by default',
      'Documented on its own product page with requirements and scope',
      'Selectable in the checkout chooser without mixing SKUs',
      'Useful when your setup path lists a spoofer before returning to MW4 multiplayer',
    ],
    delivery:
      'Pick HWID Spoofer in the chooser after you read the utility page for scope, cleaner behavior, and Windows build notes.',
    platforms: 'Windows 10 and Windows 11 64-bit',
    detailHref: '/hwid-spoofer/',
    detailLinkLabel: 'HWID Spoofer utility page',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'Explore HWID Spoofer',
    image: MW4_STILLS.uiArmory.src,
    alt: MW4_STILLS.uiArmory.alt,
    width: MW4_STILLS.uiArmory.width,
    height: MW4_STILLS.uiArmory.height,
  },
  {
    id: 'skin-changer',
    checkoutProductId: 'skin-changer',
    icon: 'layers',
    title: 'Skin Changer',
    description:
      'Cosmetic unlocker for premium weapon camos, operator outfits, and rare melee variants—separate from MW4 combat cheats but listed in the same Cod Hacks storefront.',
    detail:
      'Skin Changer targets in-game visuals only. The listing emphasizes weapon skins, outfits, and knife cosmetics on Windows 10 and 11. When the SKU references Cloud DMA, read the infrastructure article before purchase so your setup matches the published requirements.',
    modules: [
      'Premium weapon skin unlocks across supported weapon families',
      'Character outfit and operator cosmetic variants',
      'Rare knife and melee visual options where listed',
      'Cloud DMA cross-reference when the SKU requires the VM layer',
    ],
    features: [
      'Does not include aimbot, triggerbot, ESP, or radar modules from MW4 Hacks',
      'Documented separately so cosmetic shoppers do not confuse it with the combat build',
      'Redirect from legacy /utility/ routes points here in the public catalog',
      'Checkout chooser treats it as its own product line beside Game Accounts',
    ],
    delivery:
      'Use the Skin Changer section anchor, confirm cosmetic scope on the listing page, then continue through the checkout chooser.',
    platforms: 'Windows 10 and Windows 11 · Cloud DMA where listed',
    detailHref: '/skin-changer-cheats/',
    detailLinkLabel: 'Skin Changer cosmetic listing',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'View Skin Changer',
    image: MW4_STILLS.gameplayHajinLobby.src,
    alt: MW4_STILLS.gameplayHajinLobby.alt,
    width: MW4_STILLS.gameplayHajinLobby.width,
    height: MW4_STILLS.gameplayHajinLobby.height,
  },
  {
    id: 'game-accounts',
    checkoutProductId: 'game-accounts',
    icon: 'users',
    title: 'Game Accounts',
    description:
      'Delivery SKU for ranked, leveled, and starter accounts on rotating stock—useful when you want a leveled profile without grinding the MW4 playlists yourself.',
    detail:
      'Game Accounts is not a cheat loader. Each tier describes account progress, rank band, or starter status for supported titles as stock rotates. Read the Game Accounts page before checkout so you know which tier is live and what delivery window the listing quotes.',
    modules: [
      'Ranked tier — accounts positioned for higher-skill playlists where stock is available',
      'Leveled tier — progression-focused profiles for players skipping early grind',
      'Starter tier — baseline accounts for fresh multiplayer access on supported titles',
      'Stock rotates — titles and tiers change; the listing is the source of truth before payment',
    ],
    features: [
      'Sold beside MW4 Hacks but does not ship aim, ESP, or radar software',
      'Delivery categories are described separately from Cloud DMA or Skin Changer',
      'Checkout chooser routes account purchases through the same Zadeyo handoff',
      'Screenshots on this catalog row show multiplayer context—not account credentials',
    ],
    delivery:
      'Open the Game Accounts product page for live tiers, supported titles, and stated delivery timing before you select this SKU in checkout.',
    platforms: 'Account delivery per listing category · stock varies by title',
    detailHref: '/game-accounts/',
    detailLinkLabel: 'Game Accounts delivery tiers',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'Browse Game Accounts',
    image: MW4_STILLS.gameplayMultiplayerWide.src,
    alt: MW4_STILLS.gameplayMultiplayerWide.alt,
    width: MW4_STILLS.gameplayMultiplayerWide.width,
    height: MW4_STILLS.gameplayMultiplayerWide.height,
  },
];