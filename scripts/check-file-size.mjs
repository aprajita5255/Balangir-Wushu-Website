import { readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const MAX_LINES = 400;
const REPO_ROOT = join(import.meta.dirname, '..');
const ROOTS = [join(REPO_ROOT, 'client/src'), join(REPO_ROOT, 'server/src')];
const EXTENSIONS = new Set(['.js', '.jsx', '.css']);

function collectFiles(dir, results = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, results);
    } else if (EXTENSIONS.has(join('.', entry.name).split('.').pop())) {
      results.push(full);
    }
  }
  return results;
}

function countLines(file) {
  const content = readFileSync(file, 'utf8');
  return content.split('\n').length;
}

const violations = [];
for (const root of ROOTS) {
  collectFiles(root).forEach((file) => {
    const lines = countLines(file);
    if (lines > MAX_LINES) {
      violations.push({ file, lines });
    }
  });
}

if (violations.length > 0) {
  console.error(`File size limit exceeded (max ${MAX_LINES} lines):`);
  for (const { file, lines } of violations) {
    console.error(`  ${file}: ${lines} lines`);
  }
  process.exit(1);
}

console.log(`All source files are within the ${MAX_LINES}-line limit.`);
