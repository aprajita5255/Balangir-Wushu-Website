#!/usr/bin/env node
/**
 * check-file-size.mjs
 *
 * Ensures no source file exceeds the 400-line limit specified in AGENTS.md §7.
 * Scans client/src and server/src for .js, .jsx, and .css files.
 * Exits with code 1 if any file is over the limit, printing the offending files.
 */

import { readFileSync } from 'fs';
import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const MAX_LINES = 400;
const EXTENSIONS = new Set(['.js', '.jsx', '.css']);
const SKIP_DIRS = new Set([
  'node_modules',
  'dist',
  'build',
  '.next',
  'out',
  '.git',
  '.vite',
  'coverage',
]);

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..'); // client/
const CLIENT_SRC = join(ROOT, 'src');
const SERVER_SRC = join(ROOT, '..', 'server', 'src');

let failed = false;
let scanned = 0;

function countLines(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/);
  return lines.length - (lines[lines.length - 1] === '' ? 1 : 0);
}

function isSkippedDir(name) {
  return SKIP_DIRS.has(name);
}

function walk(dir, dirLabel) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.warn(`! Directory not found, skipping: ${dirLabel} (${dir})`);
      return;
    }
    console.error(`! Unexpected error reading directory ${dirLabel} (${dir}): ${err.message}`);
    failed = true;
    return;
  }

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    try {
      if (entry.isDirectory()) {
        if (isSkippedDir(entry.name)) {
          continue;
        }
        walk(fullPath, `${dirLabel}/${entry.name}`);
      } else if (entry.isFile() && EXTENSIONS.has(fullPath.slice(fullPath.lastIndexOf('.')))) {
        scanned += 1;
        const lines = countLines(fullPath);
        if (lines > MAX_LINES) {
          failed = true;
          console.error(`✗ ${fullPath} exceeds ${MAX_LINES} lines (${lines} lines)`);
        }
      }
    } catch (err) {
      console.error(`! Unexpected error processing ${fullPath}: ${err.message}`);
      failed = true;
    }
  }
}

walk(CLIENT_SRC, 'client/src');
walk(SERVER_SRC, 'server/src');

console.log(`\nScanned ${scanned} source file(s) across client/src and server/src.`);

if (failed) {
  console.error(`\nOne or more source files exceed the ${MAX_LINES}-line limit.`);
  process.exit(1);
}

console.log(`✓ All source files are within the ${MAX_LINES}-line limit.`);
process.exit(0);
