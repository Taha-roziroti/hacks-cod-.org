import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const re = /\r?\nImage alt-text pattern:\r?\n[^\r\n]+(?:\r?\n[^\r\n#[]+)?$/im;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out;
}

let count = 0;
for (const file of walk(path.join(ROOT, 'content'))) {
  const text = fs.readFileSync(file, 'utf8');
  if (!/Image alt-text pattern:/i.test(text)) continue;
  const next = text.replace(re, '').trimEnd() + '\n';
  if (next !== text) {
    fs.writeFileSync(file, next);
    count += 1;
  }
}

console.log(`strip-alt-text-pattern: cleaned ${count} markdown file(s)`);