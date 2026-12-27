import { visit } from 'unist-util-visit';
import {
  CONTENT_CARD_GROUPS,
  CONTENT_LINK_CARDS,
  CONTENT_PILL_GROUPS,
  escapeHtml,
  iconHtml,
} from './content-link-cards-data.mjs';
import { CARD_IMAGES } from './content-card-images.mjs';

const DIRECTIVE_RE = /^\[\[(cards?|pills?)\s+([a-z0-9,-]+)\]\]$/i;

function cardHtml(id, options = {}) {
  const card = CONTENT_LINK_CARDS[id];
  if (!card) return `<!-- unknown card: ${escapeHtml(id)} -->`;
  const tone = card.tone ?? 'primary';
  const image = CARD_IMAGES?.[id];
  const hasMedia = Boolean(image);
  const spotlight = Boolean(options.spotlight);
  const pill = `<span class="content-link-card__pill">${escapeHtml(card.pill)}</span>`;
  const pillOnMedia = `<span class="content-link-card__pill content-link-card__pill--on-media">${escapeHtml(card.pill)}</span>`;
  const mediaBlock = hasMedia
    ? `<span class="content-link-card__media">${pillOnMedia}<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="400" height="225" loading="lazy" decoding="async" /></span>`
    : '';
  const icon = `<span class="content-link-card__icon" aria-hidden="true">${iconHtml(card.icon)}</span>`;
  const arrow = `<span class="content-link-card__arrow" aria-hidden="true">${iconHtml('arrow')}</span>`;
  const headline = hasMedia
    ? `<span class="content-link-card__title">${escapeHtml(card.title)}</span>`
    : `<span class="content-link-card__headline">${pill}<span class="content-link-card__title">${escapeHtml(card.title)}</span></span>`;
  return `<a class="content-link-card content-link-card--${escapeHtml(tone)}${hasMedia ? ' content-link-card--has-media' : ''}${spotlight ? ' content-link-card--spotlight' : ''}" href="${escapeHtml(card.href)}">
  ${mediaBlock}
  <span class="content-link-card__body">
    <span class="content-link-card__main">
      ${icon}
      <span class="content-link-card__text">
        ${headline}
        <span class="content-link-card__desc">${escapeHtml(card.desc)}</span>
      </span>
    </span>
    ${hasMedia ? arrow : ''}
  </span>
  ${hasMedia ? '' : arrow}
</a>`;
}

export function cardsGridHtml(ids) {
  const unique = [...new Set(ids)].filter((id) => CONTENT_LINK_CARDS[id]);
  if (!unique.length) return '';
  const spotlight = unique.length === 1;
  const compact = spotlight ? ' content-link-grid--single content-link-grid--spotlight' : '';
  const quad = unique.length === 4 ? ' content-link-grid--quad' : '';
  const lineup = unique.length === 5 ? ' content-link-grid--lineup' : '';
  const body = unique.map((id) => cardHtml(id, { spotlight })).join('\n');
  return `<div class="content-link-grid${compact}${quad}${lineup}" role="list">${body}</div>`;
}

function pillsHtml(groupId) {
  const pills = CONTENT_PILL_GROUPS[groupId];
  if (!pills) return '';
  const body = pills
    .map(
      (p) =>
        `<a class="content-pill" href="${escapeHtml(p.href)}"><span class="content-pill__icon" aria-hidden="true">${iconHtml(p.icon)}</span><span>${escapeHtml(p.label)}</span></a>`,
    )
    .join('');
  return `<div class="content-pill-row" role="navigation" aria-label="Related links">${body}</div>`;
}

function resolveIds(token) {
  const trimmed = token.trim();
  if (CONTENT_CARD_GROUPS[trimmed]) return CONTENT_CARD_GROUPS[trimmed];
  return trimmed.split(',').map((s) => s.trim());
}

function expandDirective(type, token) {
  const kind = type.toLowerCase();
  if (kind === 'pill' || kind === 'pills') {
    return pillsHtml(token.trim());
  }
  const ids = resolveIds(token);
  if (kind === 'card') {
    const single = token.trim();
    const list = CONTENT_LINK_CARDS[single] ? [single] : ids;
    return cardsGridHtml(list.slice(0, 1));
  }
  return cardsGridHtml(ids);
}

export function remarkContentCards() {
  return (tree) => {
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index == null) return;
      const text = node.children
        ?.filter((c) => c.type === 'text')
        .map((c) => c.value)
        .join('')
        .trim();
      if (!text) return;
      const match = text.match(DIRECTIVE_RE);
      if (!match) return;

      const html = expandDirective(match[1], match[2]);
      parent.children[index] = {
        type: 'html',
        value: html,
      };
    });
  };
}