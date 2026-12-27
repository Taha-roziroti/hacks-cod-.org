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
      'Modern Warfare 4 PC product with aimbot, player ESP, triggerbot, 2D radar, No Recoil, No Spread, custom crosshair, and Hajin DMZ loot ESP.',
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
      'Hyper-V virtual environment on one gaming PC—listed CPU virtualization, memory, and broadband requirements for supported builds.',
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
      'Hardware identifier utility with included cleaner and TPM 2.0 support for 64-bit Windows 10 and Windows 11.',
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
      'Cosmetic product covering premium weapon skins, character outfits, and rare knife variants with Cloud DMA in its setup notes.',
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
      'Ready-made accounts in ranked, leveled, and starter categories with stock that rotates across supported titles.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: 'Browse Game Accounts',
    image: MW4_STILLS.gameplayMultiplayerWide.src,
    alt: MW4_STILLS.gameplayMultiplayerWide.alt,
    width: MW4_STILLS.gameplayMultiplayerWide.width,
    height: MW4_STILLS.gameplayMultiplayerWide.height,
  },
];