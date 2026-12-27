import { visit } from 'unist-util-visit';
import { cardIdForHref } from './content-link-cards-data.mjs';
import { cardsGridHtml } from './remark-content-cards.mjs';

function linkText(node) {
  if (!node?.children) return '';
  return node.children.map((c) => (c.type === 'text' ? c.value : linkText(c))).join('');
}

function listItemCardId(item) {
  if (item.type !== 'listItem' || !item.children?.length) return null;
  const paras = item.children.filter((c) => c.type === 'paragraph');
  if (paras.length !== 1) return null;
  const p = paras[0];
  const kids = p.children ?? [];
  if (kids.length !== 1 || kids[0].type !== 'link') return null;
  const link = kids[0];
  if (linkText(link).trim() === '') return null;
  return cardIdForHref(link.url);
}

/**
 * Replace bullet lists of registered internal links with card grids.
 */
export function remarkListLinkCards() {
  return (tree) => {
    visit(tree, 'list', (node, index, parent) => {
      if (!parent || index == null) return;
      const ids = [];
      for (const item of node.children ?? []) {
        const id = listItemCardId(item);
        if (!id) return;
        ids.push(id);
      }
      if (!ids.length) return;

      const gridHtml = cardsGridHtml(ids);
      if (!gridHtml) return;

      parent.children[index] = { type: 'html', value: gridHtml };
    });
  };
}