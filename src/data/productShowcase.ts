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
    title: '[Card title] Main product',
    description: '[Section paragraph] Placeholder summary for the main product listing.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: '[Button label] Main product',
    image: MW4_STILLS.uiVisualsPanel.src,
    alt: MW4_STILLS.uiVisualsPanel.alt,
    width: MW4_STILLS.uiVisualsPanel.width,
    height: MW4_STILLS.uiVisualsPanel.height,
  },
  {
    id: 'cloud-dma',
    checkoutProductId: 'cloud-dma',
    icon: 'monitor',
    title: '[Card title] Add-on A',
    description: '[Section paragraph] Placeholder summary for add-on A.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: '[Button label] Add-on A',
    image: MW4_STILLS.uiMiscPanel.src,
    alt: MW4_STILLS.uiMiscPanel.alt,
    width: MW4_STILLS.uiMiscPanel.width,
    height: MW4_STILLS.uiMiscPanel.height,
  },
  {
    id: 'hwid-spoofer',
    checkoutProductId: 'hwid-spoofer',
    icon: 'shield',
    title: '[Card title] Utility B',
    description: '[Section paragraph] Placeholder summary for utility B.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: '[Button label] Utility B',
    image: MW4_STILLS.uiArmory.src,
    alt: MW4_STILLS.uiArmory.alt,
    width: MW4_STILLS.uiArmory.width,
    height: MW4_STILLS.uiArmory.height,
  },
  {
    id: 'skin-changer',
    checkoutProductId: 'skin-changer',
    icon: 'layers',
    title: '[Card title] Add-on C',
    description: '[Section paragraph] Placeholder summary for add-on C.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: '[Button label] Add-on C',
    image: MW4_STILLS.gameplayHajinLobby.src,
    alt: MW4_STILLS.gameplayHajinLobby.alt,
    width: MW4_STILLS.gameplayHajinLobby.width,
    height: MW4_STILLS.gameplayHajinLobby.height,
  },
  {
    id: 'game-accounts',
    checkoutProductId: 'game-accounts',
    icon: 'users',
    title: '[Card title] Add-on D',
    description: '[Section paragraph] Placeholder summary for add-on D.',
    buyHref: CHECKOUT_HUB_PATH,
    buyLabel: '[Button label] Add-on D',
    image: MW4_STILLS.gameplayMultiplayerWide.src,
    alt: MW4_STILLS.gameplayMultiplayerWide.alt,
    width: MW4_STILLS.gameplayMultiplayerWide.width,
    height: MW4_STILLS.gameplayMultiplayerWide.height,
  },
];