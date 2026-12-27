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
      'The core Modern Warfare 4 PC product—aim, visuals, radar, and Hajin DMZ layers in one Windows build.',
    detail:
      'MW4 Hacks groups aimbot, triggerbot, Player ESP, 2D radar, No Recoil, No Spread, custom crosshair, and Hajin DMZ loot ESP. Saved configs split 6v6 and DMZ profiles. Cloud DMA is listed for full functionality on supported builds.',
    features: [
      'Adjustable aim circle with target selection and operator exclusions',
      'Player ESP with boxes, skeleton, health, armor, distance, and operator info',
      'Triggerbot with target areas, delay, and hold-key activation',
      '2D radar with operator markers, zoom, and range controls',
      'Hajin DMZ loot ESP for cash, bags, contracts, vehicles, and extractions',
    ],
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
      'Infrastructure layer that provisions a Hyper-V virtual environment on your gaming PC for supported MW4 builds.',
    detail:
      'Cloud DMA documents the Hyper-V-based setup on one Windows machine: CPU virtualization, system memory, storage, and broadband requirements. It is listed alongside MW4 Hacks when full feature depth requires the virtual environment.',
    features: [
      'Hyper-V virtual machine on the same PC you game on',
      'Listed CPU with virtualization enabled',
      'Memory and disk requirements for the VM layer',
      'Broadband connectivity for encrypted activation flows',
      'Documented alongside MW4 Windows security toggles',
    ],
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
      'Hardware identifier utility with an included cleaner and TPM 2.0 support for 64-bit Windows installs.',
    detail:
      'The HWID Spoofer listing covers hardware ID features, a bundled hardware cleaner, and TPM 2.0 support. It sits in the companion catalog next to MW4 Hacks for players who need a separate utility build.',
    features: [
      'Hardware ID spoofer for supported Windows builds',
      'Included hardware cleaner utility',
      'TPM 2.0 support on 64-bit Windows 10 and 11',
      'Documented separately from MW4 gameplay features',
      'Purchased through the same product chooser as MW4 Hacks',
    ],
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
      'Cosmetic unlocker for premium weapon skins, character outfits, and rare knife variants on supported titles.',
    detail:
      'Skin Changer focuses on in-game cosmetics rather than MW4 combat features. Its listing notes Windows 10 and Windows 11 plus Cloud DMA in the setup path when the SKU requires the infrastructure layer.',
    features: [
      'Premium weapon skin unlocks',
      'Character outfit variants',
      'Rare knife cosmetic options',
      'Cloud DMA noted in setup for supported builds',
      'Separate from MW4 aim and ESP modules',
    ],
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
      'Ready-made accounts in ranked, leveled, and starter tiers with rotating stock across supported games.',
    detail:
      'Game Accounts covers delivery categories shown on the listing—ranked, leveled, and starter profiles. Stock rotates; read the product page before purchase for the titles and tiers currently available.',
    features: [
      'Ranked account tier',
      'Leveled account tier',
      'Starter account tier',
      'Rotating stock across supported titles',
      'Delivery windows described on the listing',
    ],
    platforms: 'Account delivery per listing category',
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