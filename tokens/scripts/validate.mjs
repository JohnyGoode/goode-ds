#!/usr/bin/env node
// Validate tokens/src against DTCG 2025.10, the tier rules, theme parity and tokens/contrast.json.
// Usage: npm run tokens:validate [-- --verbose]
import { validate, THEMES } from './lib.mjs';

const verbose = process.argv.includes('--verbose');
const { tokens, errors, contrast } = validate();

if (verbose && contrast.length) {
  console.log('Contrast:');
  for (const c of contrast) {
    console.log(`  ${c.pass ? '✓' : '✗'} ${c.ratio.toFixed(2).padStart(5)}:1 (min ${c.min})  ${c.theme.padEnd(5)}  ${c.fg} on ${c.bg}`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} token problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const themed = new Set(tokens.filter((t) => t.theme).map((t) => t.name)).size;
console.log(`✓ ${tokens.length} token definitions valid (${themed} themed × ${THEMES.length} themes); ${contrast.length} contrast checks pass`);
