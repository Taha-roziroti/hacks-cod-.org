import { visit } from 'unist-util-visit';
import { cardIdForHref } from './content-link-cards-data.mjs';
import { cardsGridHtml } from './remark-content-cards.mjs';

const DIRECTIVE_RE = /^\[\[(cards?|pills?)\s+([a-z0-9,-]+)\]\]$/i;

function paragraphText(children, endIndex = children.length) {
  let out = '';
  for (let i = 0; i < endIndex; i++) {
    out += textFromNode(children[i]);
  }
  return out;
}

function textFromNode(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.type === 'strong' || node.type === 'emphasis' || node.type === 'delete') {
    return (node.children ?? []).map(textFromNode).join('');
  }
  if (node.type === 'link') return node.children?.map(textFromNode).join('') ?? '';
  return '';
}

function firstCardLinkIndex(children) {
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (child.type === 'link' && cardIdForHref(child.url)) return i;
  }
  return -1;
}

function collectCardLinkIds(children) {
  const ids = [];
  visit({ type: 'root', children }, 'link', (link) => {
    const id = cardIdForHref(link.url);
    if (id) ids.push(id);
  });
  return ids;
}

function paragraphHasNonCardLink(children) {
  let hasNonCard = false;
  visit({ type: 'root', children }, 'link', (link) => {
    if (!cardIdForHref(link.url)) hasNonCard = true;
  });
  return hasNonCard;
}

/** Keep complete intro sentences; drop trailing "The …" lead-ins to the link tile. */
function introBeforeLinks(children, linkIndex) {
  let raw = paragraphText(children, linkIndex).trim();
  if (!raw) return '';

  const ctaLead =
    /^(.+?\.)[\s]*(?:The|For the|Visit the|See the|You can find(?: it)?(?: directly)?|For the complete|For the wider|For the other|The main|Browse the)\s*$/i;
  const m = raw.match(ctaLead);
  if (m) return m[1].trim();

  if (/^(?:The|For the|Visit the|See the|You can find|For the complete|For the wider|Browse the)\b/i.test(raw) && !raw.includes('.')) {
    return '';
  }

  if (/\bvisit the\s*$/i.test(raw) || /\bon the\s*$/i.test(raw)) {
    return '';
  }

  if (raw.endsWith('.')) return raw;
  if (raw.length > 120) {
    const lastDot = raw.lastIndexOf('.');
    if (lastDot > 0) return raw.slice(0, lastDot + 1).trim();
  }
  return '';
}

function isDirectiveParagraph(node) {
  const text = node.children
    ?.filter((c) => c.type === 'text')
    .map((c) => c.value)
    .join('')
    .trim();
  return Boolean(text?.match(DIRECTIVE_RE));
}

export function remarkLinkCards() {
  return (tree) => {
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index == null || isDirectiveParagraph(node)) return;

      const children = node.children ?? [];
      const linkIndex = firstCardLinkIndex(children);
      if (linkIndex < 0) return;
      if (paragraphHasNonCardLink(children)) return;

      const cardIds = collectCardLinkIds(children);
      if (!cardIds.length) return;

      const intro = introBeforeLinks(children, linkIndex);
      const gridHtml = cardsGridHtml(cardIds);
      if (!gridHtml) return;

      const replacement = [];
      if (intro) {
        replacement.push({
          type: 'paragraph',
          children: [{ type: 'text', value: intro }],
        });
      }
      replacement.push({ type: 'html', value: gridHtml });
      parent.children.splice(index, 1, ...replacement);
    });
  };
}