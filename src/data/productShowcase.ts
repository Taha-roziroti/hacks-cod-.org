import type { IconName } from '../components/icons/types';
import type { CheckoutProductId } from './checkoutProducts';
import { checkoutPathForProductId } from '../config/checkout';
import { PRODUCT_STILLS } from './productImages';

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

const main = PRODUCT_STILLS.mainProductMenu;
const cloud = PRODUCT_STILLS.cloudDmaDashboard;
const hwid = PRODUCT_STILLS.hwidSpooferUi;
const skin = PRODUCT_STILLS.skinChangerPromo;
const accounts = PRODUCT_STILLS.gameAccountsPromo;

export const PRODUCT_SHOWCASE_ROWS: ProductShowcaseRow[] = [
  {
    id: 'main-valorant',
    checkoutProductId: 'main-product',
    icon: 'crosshair',
    title: 'Valorant Hacks (main product)',
    description:
      'Aimbot settings, player information, world visuals, and configuration management in one interface for Windows 10 and Windows 11.',
    buyHref: checkoutPathForProductId('main-product'),
    buyLabel: 'Continue to Valorant Hacks checkout',
    image: main.src,
    alt: main.alt,
    width: main.width,
    height: main.height,
  },
  {
    id: 'cloud-dma',
    checkoutProductId: 'cloud-dma',
    icon: 'monitor',
    title: 'Cloud DMA',
    description:
      'Hyper-V-based virtual environment on one gaming PC, with activation handled through an encrypted service connection.',
    buyHref: checkoutPathForProductId('cloud-dma'),
    buyLabel: 'Continue to Cloud DMA checkout',
    image: cloud.src,
    alt: cloud.alt,
    width: cloud.width,
    height: cloud.height,
  },
  {
    id: 'hwid-spoofer',
    checkoutProductId: 'hwid-spoofer',
    icon: 'shield',
    title: 'HWID Spoofer',
    description:
      'Hardware utility with a spoofer, included cleaner, and TPM 2.0 support for Windows 10 and Windows 11, 64-bit.',
    buyHref: checkoutPathForProductId('hwid-spoofer'),
    buyLabel: 'Continue to HWID Spoofer checkout',
    image: hwid.src,
    alt: hwid.alt,
    width: hwid.width,
    height: hwid.height,
  },
  {
    id: 'skin-changer',
    checkoutProductId: 'skin-changer',
    icon: 'layers',
    title: 'Skin Changer',
    description:
      'Cosmetics client with weapon skins, character outfits, and knife variants across supported game titles.',
    buyHref: checkoutPathForProductId('skin-changer'),
    buyLabel: 'Continue to Skin Changer checkout',
    image: skin.src,
    alt: skin.alt,
    width: skin.width,
    height: skin.height,
  },
  {
    id: 'game-accounts',
    checkoutProductId: 'game-accounts',
    icon: 'users',
    title: 'Game Accounts',
    description:
      'Ready-made gaming accounts with ranked, leveled, and starter options for supported titles.',
    buyHref: checkoutPathForProductId('game-accounts'),
    buyLabel: 'Continue to Game Accounts checkout',
    image: accounts.src,
    alt: accounts.alt,
    width: accounts.width,
    height: accounts.height,
  },
];