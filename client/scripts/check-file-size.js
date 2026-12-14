#!/usr/bin/env node
/**
 * check-file-size.js
 *
 * Ensures no source file exceeds the 400-line limit specified in AGENTS.md §7.
 * Exits with code 1 if any file is over the limit, printing the offending files.
 */

import { readFileSync } from 'fs';
import { readdirSync } from 'fs';
import { join } from 'path';

const MAX_LINES = 400;
const ROOT = join(process.cwd(), 'src');
const EXTENSIONS = ['.js', '.jsx'];

let failed = false;

function countLines(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  return content.split('\n').length;
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (EXTENSIONS.includes(entry.name.slice(-4))) {
      const lines = countLines(fullPath);
      if (lines > MAX_LINES) {
        failed = true;
        console.error(`✗ ${fullPath} exceeds ${MAX_LINES} lines (${lines} lines)`);
      }
    }
  }
}

walk(ROOT);

if (failed) {
  console.error(`\nOne or more source files exceed the ${MAX_LINES}-line limit.`);
  process.exit(1);
}

console.log(`✓ All source files are within the ${MAX_LINES}-line limit.`);
process.exit(0);
