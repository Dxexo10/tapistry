// Runs the demo smoke test (the same script used by Playwright CLI) in headless
// Chromium and asserts the result. Usage:
//   node example/smoke-runner.mjs          # run and assert (exit 1 on failure)
//   node example/smoke-runner.mjs --print  # print the raw result JSON
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const serverScript = path.join(here, 'server.mjs');
const smokeScript = path.join(here, 'smoke-test.js');
const PORT = '4173';
const printOnly = process.argv.includes('--print');

function startServer() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [serverScript], {
      env: { ...process.env, PORT },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        child.kill();
        reject(new Error('Demo server did not start within 10s'));
      }
    }, 10000);
    child.stdout.on('data', (chunk) => {
      if (!settled && String(chunk).includes('Tapistry demo:')) {
        settled = true;
        clearTimeout(timer);
        resolve(child);
      }
    });
    child.stderr.on('data', (chunk) => process.stderr.write(chunk));
    child.on('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(`Demo server exited early (code ${code ?? '?'})`));
      }
    });
  });
}

const assertions = [
  ['initial', '3 tasks, 2 pending', (v) => v.tasks === 3 && v.pending === '2'],
  ['afterToggle', 'task checks and pending drops', (v) => v.checked === 'true' && v.pending === '1'],
  [
    'sheetOpen',
    'add sheet opens with scrim and focus',
    (v) => v.open === true && v.scrim === true && v.focus === 'task-title',
  ],
  [
    'afterAdd',
    'task is added and sheet closes',
    (v) => v.tasks === 4 && v.firstTitle === 'Comprar pan' && v.firstWhen === 'Mañana' && v.sheetOpen === false,
  ],
  ['escapeClosesSheet', 'Escape closes the sheet', (v) => v === true],
  [
    'afterAccept',
    'card is accepted and Undo shows',
    (v) => v.counter === '2 de 5' && v.undoHidden === false && v.topTitle === 'App de notas premium',
  ],
  ['afterUndo', 'Undo restores the card', (v) => v.counter === '1 de 5' && v.topTitle === 'Música en streaming'],
  [
    'onboardingStep2',
    'second step is announced and active',
    (v) => v.label === 'Siguiente' && v.activeDot === 1 && v.live === 'Paso 2 de 3',
  ],
  ['onboardingStep3', 'third step shows the finish label', (v) => v.label === 'Empezar' && v.activeDot === 2],
  ['afterFinish', 'onboarding lands on home', (v) => v.screen === 'home' && v.tabbarHidden === false],
  ['preset', 'papel preset applies', (v) => v === 'papel'],
  ['preset2', 'nocturno preset applies', (v) => v === 'nocturno'],
  [
    'system',
    'alert, feature card and accordion render',
    (v) =>
      v.alert === 'Demo visual: componentes con variantes y estados de ejemplo.' &&
      v.card === true &&
      v.accordionExpanded === 'true',
  ],
  ['accordionToggle', 'second accordion expands', (v) => v.expanded === 'true' && v.panelHidden === false],
  ['subpage', 'subpage opens with inert background and focus', (v) => v.open === true && v.inert === true && v.focus === 'detail-title'],
  ['subpageClosed', 'Escape closes the subpage', (v) => v === true],
];

function assertResult(result) {
  const failures = [];
  for (const [key, label, fn] of assertions) {
    if (!fn(result[key])) failures.push(`${key} (${label}): ${JSON.stringify(result[key])}`);
  }
  return failures;
}

const server = await startServer();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const source = await readFile(smokeScript, 'utf8');
  const runSmoke = new Function(`return (${source})`)();
  const result = JSON.parse(await runSmoke(page));

  if (printOnly) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    const failures = assertResult(result);
    if (failures.length) {
      console.error(`SMOKE FAIL: ${failures.length} assertion(s)`);
      for (const f of failures) console.error('  -', f);
      process.exitCode = 1;
    } else {
      console.log(`SMOKE OK: ${assertions.length} assertions`);
    }
  }
} finally {
  await browser.close();
  server.kill();
}
