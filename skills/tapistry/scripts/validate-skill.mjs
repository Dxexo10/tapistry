#!/usr/bin/env node
// Validates the skill against the Agent Skills standard and internal consistency.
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
  console.error('Missing SKILL.md in', skillDir);
  process.exit(1);
}

const raw = fs.readFileSync(skillFile, 'utf8');
const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
if (!fmMatch) {
  console.error('SKILL.md has no valid --- frontmatter.');
  process.exit(1);
}
const [, frontmatter, body] = fmMatch;

const allowedTopLevel = new Set(['name', 'description', 'license', 'metadata', 'allowed-tools']);
for (const line of frontmatter.split(/\r?\n/)) {
  const key = line.match(/^([A-Za-z0-9_-]+):/);
  if (key && !allowedTopLevel.has(key[1])) {
    errors.push(`Non-standard frontmatter field: \`${key[1]}\`.`);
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

if (!name) errors.push('Missing `name` in frontmatter.');
else {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name))
    errors.push(`Invalid \`name\`: "${name}" (lowercase, numbers, and hyphens).`);
  if (name.length > 64) errors.push('`name` exceeds 64 characters.');
  if (name !== dirName)
    errors.push(`\`name\` (${name}) does not match the folder (${dirName}).`);
}

if (!description) errors.push('Missing `description` in frontmatter.');
else {
  if (description.length > 1024)
    errors.push(`\`description\` exceeds 1024 characters (${description.length}).`);
  if (description.length < 40) warnings.push('`description` is too short.');
}

if (!field('license')) warnings.push('No `license` field in frontmatter.');
if (!version) errors.push('Missing `metadata.version` in frontmatter.');
else if (!/^\d+\.\d+\.\d+$/.test(version))
  errors.push(`\`metadata.version\` is not semver: "${version}".`);

if (fs.existsSync(marketplaceFile)) {
  try {
    const marketplace = JSON.parse(fs.readFileSync(marketplaceFile, 'utf8'));
    const mktVersion = marketplace?.metadata?.version;
    if (version && mktVersion !== version)
      errors.push(
        `Marketplace version (${mktVersion ?? 'missing'}) != skill version (${version}).`,
      );
  } catch (error) {
    errors.push(`Invalid marketplace.json: ${error.message}`);
  }
} else {
  warnings.push('No .claude-plugin/marketplace.json found.');
}

// Cross-check the version declared in SKILL.md against package.json, READMEs and CHANGELOG.
if (version) {
  const pkgFile = path.join(repoDir, 'package.json');
  if (fs.existsSync(pkgFile)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
      if (pkg.version !== version)
        errors.push(
          `package.json version (${pkg.version ?? 'missing'}) != skill version (${version}).`,
        );
    } catch (error) {
      errors.push(`Invalid package.json: ${error.message}`);
    }
  } else {
    warnings.push('No package.json found.');
  }

  for (const readme of ['README.md', 'README.en.md']) {
    const readmeFile = path.join(repoDir, readme);
    if (!fs.existsSync(readmeFile)) {
      warnings.push(`No ${readme} found.`);
      continue;
    }
    const found = fs.readFileSync(readmeFile, 'utf8').match(/\bv(\d+\.\d+\.\d+)\b/);
    if (!found) errors.push(`No vX.Y.Z version found in ${readme}.`);
    else if (found[1] !== version)
      errors.push(`${readme} version (v${found[1]}) != skill version (v${version}).`);
  }

  const changelogFile = path.join(repoDir, 'CHANGELOG.md');
  if (fs.existsSync(changelogFile)) {
    const changelog = fs.readFileSync(changelogFile, 'utf8');
    const declared = changelog.match(
      /Versión del plugin y de la skill:\s*`?(\d+\.\d+\.\d+)`?/,
    );
    if (!declared) errors.push('No declared version in CHANGELOG.md.');
    else if (declared[1] !== version)
      errors.push(`CHANGELOG.md version (${declared[1]}) != skill version (${version}).`);
    if (!new RegExp(`^## \\[${version}\\]`, 'm').test(changelog))
      errors.push(`CHANGELOG.md has no release section for ${version}.`);
  } else {
    warnings.push('No CHANGELOG.md found.');
  }
}

const bodyLines = body.split(/\r?\n/).length;
if (bodyLines > 500)
  errors.push(`SKILL.md body has ${bodyLines} lines (maximum 500).`);

const files = [];
(function walk(dir, rel = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    const r = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) walk(p, r);
    else files.push(r);
  }
})(skillDir);

// Every reference, preset, asset, and script must be mentioned in SKILL.md
for (const file of files) {
  const base = path.basename(file);
  if (file.startsWith('references/') && file.endsWith('.md')) {
    if (!body.includes(file)) errors.push(`Reference not linked in SKILL.md: ${file}`);
  }
  if (file.startsWith('presets/') && file.endsWith('.md')) {
    if (!body.includes(base.replace(/\.md$/, '')))
      errors.push(`Preset not mentioned in SKILL.md: ${base}`);
  }
  if ((file.startsWith('assets/') || file.startsWith('scripts/')) && base !== 'README.md') {
    if (!body.includes(base)) errors.push(`File not mentioned in SKILL.md: ${file}`);
  }
}

console.log(
  `Skill: ${name ?? '(no name)'} v${version ?? '?'} · ${files.length} files · ${bodyLines} body lines`,
);
console.log(
  `Links from SKILL.md: ${files.filter((f) => f.startsWith('references/')).length} references, ${files.filter((f) => f.startsWith('presets/')).length} presets`,
);
for (const w of warnings) console.warn('WARN', w);
for (const e of errors) console.error('ERROR', e);
console.log(errors.length === 0 ? 'OK: valid skill.' : `${errors.length} errors.`);
process.exit(errors.length === 0 ? 0 : 1);
