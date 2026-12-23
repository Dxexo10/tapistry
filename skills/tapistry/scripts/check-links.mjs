#!/usr/bin/env node
// Comprueba que todos los enlaces relativos de los markdown del repo resuelvan.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');

const mdFiles = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.md')) mdFiles.push(p);
  }
})(root);

let broken = 0;
let checked = 0;
for (const file of mdFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const re = /\]\(([^)\s]+)\)/g;
  let match;
  while ((match = re.exec(text))) {
    const target = match[1];
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const clean = target.split('#')[0].split('?')[0];
    if (!clean) continue;
    checked++;
    const resolved = path.resolve(path.dirname(file), clean);
    if (!fs.existsSync(resolved)) {
      broken++;
      console.error(`ROTO ${path.relative(root, file)} -> ${target}`);
    }
  }
}

console.log(`${mdFiles.length} markdown · ${checked} enlaces relativos · ${broken} rotos`);
process.exit(broken === 0 ? 0 : 1);
