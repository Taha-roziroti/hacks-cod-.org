/**
 * One-shot neutral placeholder pass (no game-specific copy or images).
 * Does not commit. Re-run build + leak scan after.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pages = path.join(root, 'content', 'pages');
const blogDir = path.join(pages, 'blog');
const forumDir = path.join(pages, 'forum');
const showcase = path.join(root, 'public', 'images', 'showcase');
const hero = path.join(root, 'public', 'images', 'hero');

const PLACEHOLDER_IMG = '/images/showcase/placeholder-16x9.webp';

const SHOWCASE_KEEP = new Set([
  'placeholder-16x9.webp',
  'placeholder-16x9-1920.webp',
  'placeholder-16x9-2560.webp',
  'placeholder-16x9-3840.webp',
  'slot-16x9.svg',
]);

const HERO_KEEP = new Set([
  'placeholder-16x9.webp',
  'placeholder-16x9-1920.webp',
  'placeholder-16x9-2560.webp',
  'placeholder-16x9-3840.webp',
]);

function bodyFor(label, slug) {
  const paras = [];
  for (let i = 1; i <= 8; i += 1) {
    paras.push(`[Section paragraph ${i}] Placeholder copy for **${label}** (${slug}). Replace before launch.`);
  }
  return `${paras.join('\n\n')}

## [H2 section title]

[Section paragraph] Supporting detail for ${label}.

### [H3 subsection title]

[Section paragraph] Additional placeholder text for scanners and layout checks.

![[Image description]](${PLACEHOLDER_IMG})
`;
}

function writeMd(filePath, { title, description, slug, h1, label }) {
  const md = `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# ${h1}

${bodyFor(label, slug)}

[Button label](AFFILIATE_LINK_PLACEHOLDER)
`;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, md, 'utf8');
}

function clearDirExcept(dir, keep) {
  if (!fs.existsSync(dir)) return 0;
  let removed = 0;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (keep.has(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) fs.rmSync(p, { recursive: true, force: true });
    else fs.unlinkSync(p);
    removed += 1;
  }
  return removed;
}

const removedShowcase = clearDirExcept(showcase, SHOWCASE_KEEP);
const removedHero = clearDirExcept(hero, HERO_KEEP);
console.log(`Removed ${removedShowcase} showcase + ${removedHero} hero non-placeholder images.`);

for (const f of fs.readdirSync(pages)) {
  if (f.endsWith('.md')) fs.unlinkSync(path.join(pages, f));
}
if (fs.existsSync(blogDir)) {
  for (const f of fs.readdirSync(blogDir)) {
    if (f.endsWith('.md')) fs.unlinkSync(path.join(blogDir, f));
  }
}
if (fs.existsSync(forumDir)) {
  for (const f of fs.readdirSync(forumDir)) {
    if (f.endsWith('.md')) fs.unlinkSync(path.join(forumDir, f));
  }
}

const mk = (file, meta) => writeMd(path.join(pages, file), meta);

mk('home.md', {
  title: '[Page title] Home overview | [Site name] placeholder',
  description: '[Page description] Summary placeholder for Home.',
  slug: '/',
  h1: '[H1 headline] Home',
  label: 'Home',
});

mk('faq.md', {
  title: '[Page title] FAQ | [Site name] placeholder',
  description: '[Page description] Summary placeholder for FAQ.',
  slug: '/faq/',
  h1: '[H1 headline] FAQ',
  label: 'FAQ',
});

for (const [file, slug, label] of [
  ['cloud-dma.md', '/cloud-dma/', 'Add-on A'],
  ['hwid-spoofer.md', '/hwid-spoofer/', 'Utility B'],
  ['utility.md', '/utility/', 'Utility C'],
  ['addon.md', '/addon/', 'Add-on D'],
  ['review.md', '/review/', 'Product review'],
  ['about.md', '/about/', 'About'],
]) {
  mk(file, {
    title: `[Page title] ${label} overview | [Site name] placeholder`,
    description: `[Page description] Summary placeholder for ${label}.`,
    slug,
    h1: `[H1 headline] ${label}`,
    label,
  });
}

mk(path.join('blog', 'index.md'), {
  title: '[Page title] Guides hub | [Site name] placeholder',
  description: '[Page description] Summary placeholder for Guides.',
  slug: '/blog/',
  h1: '[H1 headline] Guides',
  label: 'Guides',
});

const guides = [
  ['guide-anti-cheat.md', '/blog/guide-anti-cheat/', 'Guide anti-cheat'],
  ['guide-policy.md', '/blog/guide-policy/', 'Guide policy'],
  ['guide-module-a.md', '/blog/guide-module-a/', 'Guide module A'],
  ['guide-module-b.md', '/blog/guide-module-b/', 'Guide module B'],
  ['guide-hosting.md', '/blog/guide-hosting/', 'Guide hosting'],
  ['guide-account-risk.md', '/blog/guide-account-risk/', 'Guide account risk'],
];
for (const [file, slug, label] of guides) {
  writeMd(path.join(blogDir, file), {
    title: `[Page title] ${label} | [Site name] placeholder`,
    description: `[Page description] Summary placeholder for ${label}.`,
    slug,
    h1: `[H1 headline] ${label}`,
    label,
  });
}

mk(path.join('forum', 'index.md'), {
  title: '[Page title] Forum hub | [Site name] placeholder',
  description: '[Page description] Summary placeholder for Forum.',
  slug: '/forum/',
  h1: '[H1 headline] Forum',
  label: 'Forum',
});

const threads = [
  ['thread-detection.md', '/forum/thread-detection/', 'Thread detection'],
  ['thread-compat-a.md', '/forum/thread-compat-a/', 'Thread compatibility A'],
  ['thread-compat-b.md', '/forum/thread-compat-b/', 'Thread compatibility B'],
  ['thread-accounts.md', '/forum/thread-accounts/', 'Thread accounts'],
];
for (const [file, slug, label] of threads) {
  writeMd(path.join(forumDir, file), {
    title: `[Page title] ${label} | [Site name] placeholder`,
    description: `[Page description] Summary placeholder for ${label}.`,
    slug,
    h1: `[H1 headline] ${label}`,
    label,
  });
}

console.log('Wrote neutral placeholder markdown for all content routes.');