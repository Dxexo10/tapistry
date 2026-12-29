#!/usr/bin/env node
// Syntax-checks every ```ts / ```tsx fence in the references.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from '@babel/parser';

const here = path.dirname(fileURLToPath(import.meta.url));
const referencesDir = path.resolve(here, '../references');

const files = fs
  .readdirSync(referencesDir)
  .filter((name) => name.endsWith('.md'))
  .sort();

let fences = 0;
let filesWithFences = 0;
let errors = 0;

for (const file of files) {
  const fullPath = path.join(referencesDir, file);
  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  let opened = null;
  let collected = [];
  let fileFences = 0;

  const check = (kind, startLine, code, endLine) => {
    fences++;
    fileFences++;
    try {
      parse(code, {
        sourceType: 'module',
        allowReturnOutsideFunction: true,
        allowAwaitOutsideFunction: true,
        plugins: kind === 'tsx' ? ['jsx', 'typescript'] : ['typescript'],
      });
    } catch (error) {
      errors++;
      const loc = error?.loc?.line;
      const line = loc ? startLine + loc - 1 : startLine;
      const message = String(error?.message ?? error).split('\n')[0];
      console.error(`SYNTAX ${file}:${line} (fence ${startLine}–${endLine}): ${message}`);
    }
  };

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const lineNumber = index + 1;
    if (opened === null) {
      const match = line.match(/^```(ts|tsx)\s*$/);
      if (match) {
        opened = { kind: match[1], startLine: lineNumber };
        collected = [];
      }
      continue;
    }
    if (/^```\s*$/.test(line)) {
      check(opened.kind, opened.startLine, collected.join('\n'), lineNumber);
      opened = null;
      continue;
    }
    collected.push(line);
  }

  if (opened !== null) {
    errors++;
    console.error(`UNCLOSED ${file}:${opened.startLine} (${opened.kind} fence never closes)`);
  }
  if (fileFences > 0) filesWithFences++;
}

console.log(`${fences} snippets across ${filesWithFences} files · ${errors} syntax errors`);
process.exit(errors === 0 ? 0 : 1);
