#!/usr/bin/env node
// Valida el contraste WCAG de los presets, su sincronía con tokens.ts y
// example/styles.css, y con --write genera references/contraste-medido.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(here, '..');
const repoDir = path.resolve(skillDir, '../..');
const presetsDir = path.join(skillDir, 'presets');
const tokensTs = path.join(skillDir, 'assets', 'tokens.ts');
const stylesCss = path.join(repoDir, 'example', 'styles.css');
const reportPath = path.join(skillDir, 'references', 'contraste-medido.md');
const writeReport = process.argv.includes('--write');

const checks = [
  ['ink', 'background', 4.5, 'Texto principal sobre fondo'],
  ['ink', 'surface', 4.5, 'Texto principal sobre superficie'],
  ['inkSecondary', 'background', 4.5, 'Texto de apoyo/placeholder sobre fondo'],
  ['inkSecondary', 'surface', 4.5, 'Texto de apoyo/placeholder sobre superficie'],
  ['inkTertiary', 'background', 3, 'Tercero/disabled sobre fondo (≥3:1)'],
  ['inkTertiary', 'surface', 3, 'Tercero/disabled sobre superficie (≥3:1)'],
  ['accent', 'background', 4.5, 'Acento como texto sobre fondo'],
  ['accent', 'surface', 4.5, 'Acento como texto sobre superficie'],
  ['accentInk', 'accent', 4.5, 'Texto sobre acento'],
  ['danger', 'surface', 4.5, 'Error sobre superficie'],
  ['danger', 'background', 4.5, 'Error sobre fondo'],
  ['warning', 'surface', 4.5, 'Advertencia sobre superficie'],
  ['warning', 'background', 4.5, 'Advertencia sobre fondo'],
  ['success', 'surface', 4.5, 'Éxito sobre superficie'],
  ['success', 'background', 4.5, 'Éxito sobre fondo'],
  ['focus', 'background', 3, 'Anillo de foco sobre fondo'],
  ['focus', 'surface', 3, 'Anillo de foco sobre superficie'],
  ['fieldBorder', 'surface', 3, 'Borde de campo sobre superficie'],
  ['fieldBorder', 'background', 3, 'Borde de campo sobre fondo'],
];

function luminance(hex) {
  const c = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrast(a, b) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function parsePresetTokens(file) {
  const tokens = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/\|\s*`([a-zA-Z-]+)`\s*\|\s*`(#[0-9A-Fa-f]{6})`\s*\|/);
    if (m) tokens[m[1]] = m[2].toUpperCase();
  }
  return tokens;
}

function parseTsTokens(file) {
  const text = fs.readFileSync(file, 'utf8');
  const block = text.match(/color:\s*\{([\s\S]*?)\n\s*\}/);
  if (!block) return {};
  const tokens = {};
  for (const m of block[1].matchAll(/([a-zA-Z]+):\s*'(#[0-9A-Fa-f]{6})'/g)) {
    tokens[m[1]] = m[2].toUpperCase();
  }
  return tokens;
}

const cssNameMap = {
  bg: 'background',
  surface: 'surface',
  ink: 'ink',
  ink2: 'inkSecondary',
  ink3: 'inkTertiary',
  border: 'border',
  'field-border': 'fieldBorder',
  accent: 'accent',
  'accent-ink': 'accentInk',
  danger: 'danger',
  success: 'success',
  warning: 'warning',
  focus: 'focus',
};

function parseCssPresets(file) {
  const text = fs.readFileSync(file, 'utf8');
  const result = {};
  for (const m of text.matchAll(/:root\[data-preset='([a-z]+)'\]\s*\{([\s\S]*?)\}/g)) {
    const tokens = {};
    for (const v of m[2].matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)) {
      const role = cssNameMap[v[1]];
      if (role) tokens[role] = v[2].toUpperCase();
    }
    result[m[1]] = tokens;
  }
  return result;
}

function compareTokens(label, left, right, failures) {
  for (const [role, value] of Object.entries(left)) {
    if (right[role] !== value) {
      failures++;
      console.error(
        `DESALINEADO ${label}: ${role} = ${value} (preset: ${right[role] ?? 'falta'})`,
      );
    }
  }
}

const presetFiles = fs
  .readdirSync(presetsDir)
  .filter((f) => f.endsWith('.md'))
  .sort();

const presets = {};
for (const file of presetFiles) {
  presets[file.replace('.md', '')] = parsePresetTokens(path.join(presetsDir, file));
}

let failures = 0;
let total = 0;
const reportLines = [
  '# Contraste medido',
  '',
  'Generado automáticamente por `skills/tapistry/scripts/check-contrast.mjs` (`--write`).',
  'No editar a mano: cambia los presets y vuelve a ejecutar el script.',
  '',
  'Mínimos: **4.5:1** texto normal y **3:1** texto grande, componentes, bordes de campo y placeholder.',
  '`inkTertiary` se reserva para disabled/decorativo y se mide con mínimo 3:1.',
  'Los ratios están redondeados a dos decimales.',
  '',
];

for (const file of presetFiles) {
  const name = file.replace('.md', '');
  const tokens = presets[name];
  console.log(`\n${name}`);
  reportLines.push(`## ${name}`, '', '| Par | Ratio | Mínimo | Estado | Uso |', '| --- | --- | --- | --- | --- |');

  for (const [fg, bg, min, label] of checks) {
    total++;
    if (!tokens[fg] || !tokens[bg]) {
      failures++;
      const line = `FALTA TOKEN ${fg} o ${bg}`;
      console.log('  FAIL', line);
      reportLines.push(`| ${fg}/${bg} | — | ${min}:1 | ❌ falta token | ${label} |`);
      continue;
    }
    const ratio = contrast(tokens[fg], tokens[bg]);
    const ok = ratio >= min;
    if (!ok) failures++;
    console.log(`  ${ok ? 'OK  ' : 'FAIL'} ${fg}/${bg} ${ratio.toFixed(2)}:1 (min ${min})`);
    reportLines.push(
      `| \`${fg}\`/\`${bg}\` | ${ratio.toFixed(2)}:1 | ${min}:1 | ${ok ? 'OK' : 'FALLA'} | ${label} |`,
    );
  }
  reportLines.push('');
}

// Sincronía entre presets, tokens.ts y la demo
const tsTokens = parseTsTokens(tokensTs);
if (!Object.keys(tsTokens).length) {
  failures++;
  console.error('DESALINEADO assets/tokens.ts: no se pudo leer el bloque color');
} else {
  compareTokens('assets/tokens.ts vs tinta-minimal', tsTokens, presets['tinta-minimal'], failures);
}

const cssPresets = parseCssPresets(stylesCss);
const cssToPreset = {
  tinta: 'tinta-minimal',
  papel: 'papel-calido',
  nocturno: 'nocturno-suave',
};
for (const [cssName, presetName] of Object.entries(cssToPreset)) {
  const cssTokens = cssPresets[cssName];
  if (!cssTokens) {
    failures++;
    console.error(`DESALINEADO example/styles.css: falta el bloque ${cssName}`);
    continue;
  }
  compareTokens(`example/styles.css ${cssName} vs ${presetName}`, cssTokens, presets[presetName], failures);
}

reportLines.push(
  '## Sincronía',
  '',
  '- `assets/tokens.ts` y los tres bloques de `example/styles.css` deben coincidir con los presets; el script falla si divergen.',
  '',
  '## Resumen',
  '',
  `- Pares comprobados: **${total}**`,
  `- Fallos: **${failures}**`,
  '',
  'Si un preset o token cambia, ejecuta `node skills/tapistry/scripts/check-contrast.mjs --write`.',
  '',
);

console.log(`\n${total} pares · ${failures} fallos`);

if (writeReport) {
  fs.writeFileSync(reportPath, reportLines.join('\n'), 'utf8');
  console.log('Escrito:', path.relative(skillDir, reportPath));
}

process.exit(failures === 0 ? 0 : 1);
