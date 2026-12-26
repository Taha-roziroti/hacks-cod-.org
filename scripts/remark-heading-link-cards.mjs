import { cardIdForHref } from './content-link-cards-data.mjs';
import { cardsGridHtml } from './remark-content-cards.mjs';

function textFromNode(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.type === 'strong' || node.type === 'emphasis' || node.type === 'delete') {
    return (node.children ?? []).map(textFromNode).join('');
  }
  if (node.type === 'link') return node.children?.map(textFromNode).join('') ?? '';
  return '';
}

function soleCardLinkInHeading(node) {
  if (node.type !== 'heading' || node.depth !== 3) return null;
  const children = node.children ?? [];
  if (!children.length) return null;
  let link = null;
  for (const child of children) {
    if (child.type === 'link') {
      if (link) return null;
      link = child;
      continue;
    }
    const text = textFromNode(child).trim();
    if (text) return null;
  }
  if (!link?.url) return null;
  const id = cardIdForHref(link.url);
  return id ? { id, link } : null;
}

function isGuideBlurbParagraph(node) {
  if (node.type !== 'paragraph') return false;
  const children = node.children ?? [];
  if (!children.length) return false;
  for (const child of children) {
    if (child.type === 'link') return false;
    if (child.type !== 'text' && child.type !== 'emphasis' && child.type !== 'strong') return false;
  }
  return Boolean(textFromNode(node).trim());
}

/**
 * Turns legacy `### [Title](/blog/.../)` + blurb paragraphs into clickable card grids.
 */
export function remarkHeadingLinkCards() {
  return (tree) => {
    const parent = tree;
    if (!parent.children?.length) return;

    let i = 0;
    while (i < parent.children.length) {
      const start = i;
      const ids = [];
      let j = i;

      while (j < parent.children.length) {
        const heading = parent.children[j];
        const match = soleCardLinkInHeading(heading);
        if (!match) break;
        ids.push(match.id);
        j += 1;
        const maybeBlurb = parent.children[j];
        if (isGuideBlurbParagraph(maybeBlurb)) j += 1;
      }

      if (ids.length > 0) {
        const html = cardsGridHtml(ids);
        if (html) {
          parent.children.splice(start, j - start, { type: 'html', value: html });
          i = start + 1;
          continue;
        }
      }

      i += 1;
    }
  };
}