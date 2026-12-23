#!/usr/bin/env node
// Valida el contraste WCAG de los presets y, con --write, genera
// skills/tapistry/references/contraste-medido.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillDir = path.resolve(here, '..');
const presetsDir = path.join(skillDir, 'presets');
const reportPath = path.join(skillDir, 'references', 'contraste-medido.md');
const writeReport = process.argv.includes('--write');

const checks = [
  ['ink', 'background', 4.5, 'Texto principal sobre fondo'],
  ['ink', 'surface', 4.5, 'Texto principal sobre superficie'],
  ['inkSecondary', 'background', 4.5, 'Texto de apoyo sobre fondo'],
  ['inkSecondary', 'surface', 4.5, 'Texto de apoyo sobre superficie'],
  ['accent', 'background', 4.5, 'Acento como texto sobre fondo'],
  ['accent', 'surface', 4.5, 'Acento como texto sobre superficie'],
  ['accentInk', 'accent', 4.5, 'Texto sobre acento'],
  ['danger', 'surface', 4.5, 'Error sobre superficie'],
  ['warning', 'surface', 4.5, 'Advertencia sobre superficie'],
  ['success', 'surface', 4.5, 'Éxito sobre superficie'],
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

function parseTokens(file) {
  const tokens = {};
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/\|\s*`([a-zA-Z-]+)`\s*\|\s*`(#[0-9A-Fa-f]{6})`\s*\|/);
    if (m) tokens[m[1]] = m[2].toUpperCase();
  }
  return tokens;
}

const presetFiles = fs
  .readdirSync(presetsDir)
  .filter((f) => f.endsWith('.md'))
  .sort();

let failures = 0;
let total = 0;
const reportLines = [
  '# Contraste medido',
  '',
  'Generado automáticamente por `skills/tapistry/scripts/check-contrast.mjs` (`--write`).',
  'No editar a mano: cambia los presets y vuelve a ejecutar el script.',
  '',
  'Mínimos: **4.5:1** texto normal y **3:1** texto grande, componentes y bordes de campo.',
  'Los ratios están redondeados a dos decimales.',
  '',
];

for (const file of presetFiles) {
  const name = file.replace('.md', '');
  const tokens = parseTokens(path.join(presetsDir, file));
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

reportLines.push(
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
