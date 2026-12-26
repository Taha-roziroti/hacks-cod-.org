import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content', 'pages');

function labelFor(file) {
  const base = file.replace(/\.md$/, '');
  if (base === 'home') return 'Home';
  return base.split(/[/\\]/).pop().replace(/-/g, ' ');
}

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith('.md')) {
      const lab = labelFor(path.relative(root, p));
      let text = fs.readFileSync(p, 'utf8');
      text = text.replace(
        '[Button label](AFFILIATE_LINK_PLACEHOLDER)',
        `[Button label] ${lab} CTA](AFFILIATE_LINK_PLACEHOLDER)`,
      );
      fs.writeFileSync(p, text);
    }
  }
}

walk(root);
console.log('Unique markdown button labels applied.');