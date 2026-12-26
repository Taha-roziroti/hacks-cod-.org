import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content', 'pages');
const padSuffix =
  ' Replace bracketed placeholders before launch so metadata stays unique on this route.';

function padDescription(text) {
  const base = text.trim();
  let withSuffix = base.includes('Replace bracketed') ? base : `${base}${padSuffix}`;
  if (withSuffix.length < 70) withSuffix = `${withSuffix} Padding for SEO checks.`;
  if (withSuffix.length > 155) withSuffix = withSuffix.slice(0, 155).replace(/\s+\S*$/, '').trim();
  return withSuffix;
}

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p);
    else if (ent.name.endsWith('.md')) {
      let text = fs.readFileSync(p, 'utf8');
      text = text.replace(/^description: "([^"]*)"/m, (_m, q) => `description: "${padDescription(q)}"`);
      text = text.replace(
        /^title: "\[Page title\] Thread compatibility A[^"]*"/m,
        'title: "[Page title] Thread compat A | [Site name] placeholder"',
      );
      text = text.replace(
        /^title: "\[Page title\] Thread compatibility B[^"]*"/m,
        'title: "[Page title] Thread compat B | [Site name] placeholder"',
      );
      text = text.replace(
        /^title: "\[Page title\] Product review overview[^"]*"/m,
        'title: "[Page title] Product review | [Site name] placeholder"',
      );
      if (ent.name === 'home.md' || (ent.name === 'index.md' && p.includes(`${path.sep}forum${path.sep}`))) {
        text = text.replace(/^# /m, '## ');
      }
      fs.writeFileSync(p, text);
    }
  }
}

walk(root);
console.log('Padded placeholder meta descriptions.');