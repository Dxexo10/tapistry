#!/usr/bin/env node
// Valida la skill según el estándar Agent Skills y la coherencia interna.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(here, '..');
const repoDir = path.resolve(skillDir, '..', '..');
const skillFile = path.join(skillDir, 'SKILL.md');
const marketplaceFile = path.join(repoDir, '.claude-plugin', 'marketplace.json');
const errors = [];
const warnings = [];

if (!fs.existsSync(skillFile)) {
  console.error('Falta SKILL.md en', skillDir);
  process.exit(1);
}

const raw = fs.readFileSync(skillFile, 'utf8');
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
if (!fmMatch) {
  console.error('SKILL.md no tiene frontmatter --- válido.');
  process.exit(1);
}
const [, frontmatter, body] = fmMatch;

const allowedTopLevel = new Set(['name', 'description', 'license', 'metadata', 'allowed-tools']);
for (const line of frontmatter.split(/\r?\n/)) {
  const key = line.match(/^([A-Za-z0-9_-]+):/);
  if (key && !allowedTopLevel.has(key[1])) {
    errors.push(`Campo de frontmatter no estándar: \`${key[1]}\`.`);
  }
}

const field = (name) => {
  const m = frontmatter.match(new RegExp(`^${name}:\\s*(.*)$`, 'm'));
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : null;
};

const metadataVersion = (() => {
  const meta = frontmatter.match(/^metadata:\s*\n([\s\S]*?)(?=\n[A-Za-z]|$)/m);
  if (!meta) return null;
  const v = meta[1].match(/^\s+version:\s*(.+)$/m);
  return v ? v[1].trim().replace(/^["']|["']$/g, '') : null;
})();

const name = field('name');
const description = field('description');
const dirName = path.basename(skillDir);
const version = metadataVersion;

if (!name) errors.push('Falta `name` en el frontmatter.');
else {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name))
    errors.push(`\`name\` inválido: "${name}" (minúsculas, números y guiones).`);
  if (name.length > 64) errors.push('`name` supera 64 caracteres.');
  if (name !== dirName)
    errors.push(`\`name\` (${name}) no coincide con la carpeta (${dirName}).`);
}

if (!description) errors.push('Falta `description` en el frontmatter.');
else {
  if (description.length > 1024)
    errors.push(`\`description\` supera 1024 caracteres (${description.length}).`);
  if (description.length < 40) warnings.push('`description` muy corta.');
}

if (!field('license')) warnings.push('Sin campo `license` en el frontmatter.');
if (!version) errors.push('Falta `metadata.version` en el frontmatter.');
else if (!/^\d+\.\d+\.\d+$/.test(version))
  errors.push(`\`metadata.version\` no es semver: "${version}".`);

if (fs.existsSync(marketplaceFile)) {
  try {
    const marketplace = JSON.parse(fs.readFileSync(marketplaceFile, 'utf8'));
    const mktVersion = marketplace?.metadata?.version;
    if (version && mktVersion !== version)
      errors.push(
        `Versión del marketplace (${mktVersion ?? 'falta'}) != versión de la skill (${version}).`,
      );
  } catch (error) {
    errors.push(`marketplace.json inválido: ${error.message}`);
  }
} else {
  warnings.push('No se encontró .claude-plugin/marketplace.json.');
}

const bodyLines = body.split(/\r?\n/).length;
if (bodyLines > 500)
  errors.push(`Cuerpo de SKILL.md con ${bodyLines} líneas (máximo 500).`);

const files = [];
(function walk(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    const r = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) walk(p, r);
    else files.push(r);
  }
})(skillDir);

// Toda referencia, preset, asset y script debe estar mencionado en SKILL.md
for (const file of files) {
  const base = path.basename(file);
  if (file.startsWith('references/') && file.endsWith('.md')) {
    if (!body.includes(file)) errors.push(`Referencia no enlazada en SKILL.md: ${file}`);
  }
  if (file.startsWith('presets/') && file.endsWith('.md')) {
    if (!body.includes(base.replace(/\.md$/, '')))
      errors.push(`Preset no mencionado en SKILL.md: ${base}`);
  }
  if ((file.startsWith('assets/') || file.startsWith('scripts/')) && base !== 'README.md') {
    if (!body.includes(base)) errors.push(`Archivo no mencionado en SKILL.md: ${file}`);
  }
}

console.log(
  `Skill: ${name ?? '(sin name)'} v${version ?? '?'} · ${files.length} archivos · ${bodyLines} líneas de cuerpo`,
);
console.log(
  `Enlaces desde SKILL.md: ${files.filter((f) => f.startsWith('references/')).length} referencias, ${files.filter((f) => f.startsWith('presets/')).length} presets`,
);
for (const w of warnings) console.warn('WARN', w);
for (const e of errors) console.error('ERROR', e);
console.log(errors.length === 0 ? 'OK: skill válida.' : `${errors.length} errores.`);
process.exit(errors.length === 0 ? 0 : 1);
