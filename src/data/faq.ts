import type { IconName } from '../components/icons/types';
import { SITE_DOMAIN } from '../config/site';
import { normalizeInternalPath } from '../utils/path';
import { SITE_ROUTES } from './placeholders';

export type FaqTopic =
  | 'all'
  | 'catalog'
  | 'esp'
  | 'scripts'
  | 'safety'
  | 'products'
  | 'blog'
  | 'setup';

export interface SiteFaqItem {
  id: string;
  topic: FaqTopic;
  icon: IconName;
  q: string;
  a: string;
  aHtml?: string;
  scopes?: string[];
}

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

export const siteFaqs: SiteFaqItem[] = [
  {
    id: 'features-meaning',
    topic: 'products',
    icon: 'faqStatus',
    q: 'What does the MW4 Hacks product include?',
    a: a(
      `The listing covers aimbot, player ESP, triggerbot, radar, and Hajin DMZ loot layers. Read the ${link('MW4 aimbot settings guide', SITE_ROUTES.blogMw4Aimbot)} for detail on aim controls.`,
    ),
  },
  {
    id: 'requirements',
    topic: 'setup',
    icon: 'faqDiscordHelp',
    q: 'Where are Windows and Cloud DMA requirements listed?',
    a: a(
      `Start with the ${link('MW4 Windows requirements guide', SITE_ROUTES.blogMw4Windows)} and the ${link('Cloud DMA requirements guide', SITE_ROUTES.blogMw4CloudDma)}. Forum notes live in the ${link('Cloud DMA discussion', '/forum/mw4-cloud-dma-discussion/')}.`,
    ),
  },
  {
    id: 'detection',
    topic: 'safety',
    icon: 'faqComparePlans',
    q: 'Does Cod Hacks guarantee undetected play?',
    a: a(
      `We document listed features and setup steps only. Compare the ${link('anti-cheat overview', SITE_ROUTES.blogGuideAntiCheat)} archive and the ${link('detection thread archive', SITE_ROUTES.forumThreadDetection)} before you enable anything in-game.`,
    ),
  },
];

export const SITE_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Frequently asked questions',
  subtitle: 'Quick answers about MW4 features, Windows setup, and companion products—with links to guides and forum threads.',
} as const;

export const CONTEXTUAL_FAQ_SECTION_COPY = {
  eyebrow: 'FAQ',
  title: 'Questions on this page',
  subtitle: 'Answers tied to the product or guide you are reading.',
} as const;

export const SITE_FAQ_FILTER_TOPICS = ['all', 'setup', 'products', 'safety'] as const;

export function faqFilterTopicsForItems(items: SiteFaqItem[]): FaqTopic[] {
  const present = new Set(items.map((item) => item.topic));
  const topics: FaqTopic[] = ['all'];
  for (const topic of SITE_FAQ_FILTER_TOPICS) {
    if (topic !== 'all' && present.has(topic)) topics.push(topic);
  }
  return topics;
}

const PRODUCT_EMBED_FAQ_SKIP = new Set(['risk-disclaimer', 'windows-reqs', 'feature-pages']);

export function getProductFaqs(slug: string, kind: 'tier' | 'utility'): SiteFaqItem[] {
  const scoped = siteFaqs.filter((f) => f.scopes?.includes(slug));
  const general = siteFaqs.filter((f) => !f.scopes && !PRODUCT_EMBED_FAQ_SKIP.has(f.id));
  const combined = kind === 'tier' ? [...scoped, ...general] : [...scoped, ...general.slice(0, 4)];
  const seen = new Set<string>();
  return combined.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

const blogTopicFaqs: Record<string, SiteFaqItem[]> = {};

export function faqItemsForBlogTag(tag: string): SiteFaqItem[] {
  return blogTopicFaqs[tag] ?? [];
}

export function getAllFaqs(): SiteFaqItem[] {
  return siteFaqs;
}

export function getLandingFaqs(): SiteFaqItem[] {
  return siteFaqs.slice(0, 4);
}

export function getContentPageFaqs(route: string): SiteFaqItem[] {
  return siteFaqs.filter((item) => item.scopes?.includes(route));
}

export function getBlogFaqs(_tag: string, _slug: string): SiteFaqItem[] {
  return [];
}