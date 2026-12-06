#!/usr/bin/env node
// Build tokens/generated/{tokens.css,tokens.json} from tokens/src. Validates first and stops on any error.
// Usage: npm run tokens:build          — write the files
//        npm run tokens:check          — fail if the committed files are stale (CI, pre-commit)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { validate, resolveValue, isAlias, aliasTarget, cssVar, toSrgb, toHex, THEMES, TIERS, OUT_DIR, ROOT, PREFIX } from './lib.mjs';

const CHECK = process.argv.includes('--check');
/** Dimension tokens under these top-level groups are emitted in rem (px ÷ 16) so they follow the reader's font size. */
const REM_GROUPS = ['space'];
const REM_BASE = 16;
/** Reduced motion collapses durations to this, not 0: transitionend still fires for scripts that wait on it. */
const REDUCED_DURATION = '0.01ms';

const { tokens, lookups, errors } = validate();
if (errors.length) {
  console.error(`✗ Token sources are invalid — run npm run tokens:validate for the list (${errors.length} problem(s)).`);
  process.exit(1);
}

// ---------------------------------------------------------------------------------------------
// CSS formatting
// ---------------------------------------------------------------------------------------------

const ref = (v) => `var(${cssVar(aliasTarget(v))})`;
const num = (n) => String(Number(n.toFixed(4)));

function dimension(v, { rem = false } = {}) {
  if (isAlias(v)) return ref(v);
  if (rem && v.unit === 'px') return v.value === 0 ? '0' : `${num(v.value / REM_BASE)}rem`;
  return v.value === 0 ? '0' : `${num(v.value)}${v.unit}`;
}

function color(v) {
  if (isAlias(v)) return ref(v);
  const [a, b, c] = v.components;
  const alpha = v.alpha ?? 1;
  if (v.colorSpace === 'oklch') return alpha < 1 ? `oklch(${num(a)} ${num(b)} ${num(c)} / ${num(alpha)})` : `oklch(${num(a)} ${num(b)} ${num(c)})`;
  if (v.hex && alpha === 1) return v.hex.toLowerCase();
  return `color(srgb ${num(a)} ${num(b)} ${num(c)}${alpha < 1 ? ` / ${num(alpha)}` : ''})`;
}

const GENERIC_FAMILIES = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji', 'fangsong']);
function fontFamily(v) {
  if (isAlias(v)) return ref(v);
  return (Array.isArray(v) ? v : [v]).map((f) => (GENERIC_FAMILIES.has(f) || /^[a-zA-Z-]+$/.test(f) ? f : `"${f}"`)).join(', ');
}

const duration = (v) => (isAlias(v) ? ref(v) : `${num(v.value)}${v.unit}`);
const cubicBezier = (v) => (isAlias(v) ? ref(v) : `cubic-bezier(${v.map(num).join(', ')})`);
const plain = (v) => (isAlias(v) ? ref(v) : String(v));

/** One token → list of [property, value] declarations (typography emits several). */
function declarations(t, value = t.value) {
  const name = cssVar(t.name);
  switch (t.type) {
    case 'color':
      return [[name, color(value)]];
    case 'dimension':
      return [[name, dimension(value, { rem: REM_GROUPS.includes(t.name.split('.')[0]) })]];
    case 'fontFamily':
      return [[name, fontFamily(value)]];
    case 'fontWeight':
    case 'number':
      return [[name, plain(value)]];
    case 'duration':
      return [[name, duration(value)]];
    case 'cubicBezier':
      return [[name, cubicBezier(value)]];
    case 'shadow': {
      if (isAlias(value)) return [[name, ref(value)]];
      const layers = Array.isArray(value) ? value : [value];
      const css = layers
        .map((l) => `${l.inset ? 'inset ' : ''}${dimension(l.offsetX)} ${dimension(l.offsetY)} ${dimension(l.blur)} ${dimension(l.spread)} ${color(l.color)}`)
        .join(', ');
      return [[name, css]];
    }
    case 'transition':
      if (isAlias(value)) return [[name, ref(value)]];
      return [[name, `${duration(value.duration)} ${cubicBezier(value.timingFunction)} ${duration(value.delay)}`]];
    case 'typography': {
      const parts = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'];
      if (isAlias(value)) {
        const target = cssVar(aliasTarget(value));
        return [...parts.map((p) => [`${name}-${p}`, `var(${target}-${p})`]), [name, `var(${target})`]];
      }
      return [
        [`${name}-font-family`, fontFamily(value.fontFamily)],
        [`${name}-font-size`, dimension(value.fontSize, { rem: true })],
        [`${name}-font-weight`, plain(value.fontWeight)],
        [`${name}-line-height`, plain(value.lineHeight)],
        [`${name}-letter-spacing`, dimension(value.letterSpacing, { rem: true })],
        [name, `var(${name}-font-weight) var(${name}-font-size)/var(${name}-line-height) var(${name}-font-family)`],
      ];
    }
    default:
      throw new Error(`no CSS formatter for ${t.type}`);
  }
}

const block = (selector, list, indent = '  ', extra = []) => {
  const lines = [...extra.map((l) => `${indent}  ${l}`)];
  let lastGroup = null;
  for (const t of list) {
    const group = `${t.tier} · ${t.name.split('.')[0]}`;
    if (group !== lastGroup) {
      if (lastGroup !== null || extra.length) lines.push('');
      lines.push(`${indent}  /* ${group} */`);
      lastGroup = group;
    }
    for (const [p, v] of declarations(t)) lines.push(`${indent}  ${p}: ${v};`);
  }
  return `${indent}${selector} {\n${lines.join('\n')}\n${indent}}`;
};

const byTier = (a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier);
const base = tokens.filter((t) => !t.theme).sort(byTier);
const themedFor = (theme) => tokens.filter((t) => t.theme === theme);
const [defaultTheme, ...otherThemes] = THEMES;
const durations = base.filter((t) => t.type === 'duration');

const css = [
  `/* Generated by tokens/scripts/build.mjs from tokens/src — do not edit by hand. */`,
  `/* Base tokens are re-declared on every [data-theme] element so values that alias themed roles re-resolve there. */`,
  `@layer ${PREFIX}.tokens {`,
  block(':root,\n  [data-theme]', base),
  '',
  block(`:root,\n  [data-theme="${defaultTheme}"]`, themedFor(defaultTheme), '  ', [`color-scheme: ${defaultTheme};`]),
  ...otherThemes.flatMap((theme) => [
    '',
    block(`[data-theme="${theme}"]`, themedFor(theme), '  ', [`color-scheme: ${theme};`]),
    '',
    `  @media (prefers-color-scheme: ${theme}) {`,
    block(`:root:not([data-theme])`, themedFor(theme), '    ', [`color-scheme: ${theme};`]),
    '  }',
  ]),
  '',
  `  @media (prefers-reduced-motion: reduce) {`,
  `    :root,\n    [data-theme] {`,
  ...durations.map((t) => `      ${cssVar(t.name)}: ${REDUCED_DURATION};`),
  '    }',
  '  }',
  '}',
  '',
].join('\n');

// ---------------------------------------------------------------------------------------------
// JSON (for the docs site, tooling and a future Figma import)
// ---------------------------------------------------------------------------------------------

function describe(t, theme) {
  const lookup = lookups[theme];
  const resolved = resolveValue(t.value, lookup);
  const entry = { alias: isAlias(t.value) ? aliasTarget(t.value) : null, value: resolved };
  if (t.type === 'color') {
    const srgb = toSrgb(resolved);
    entry.hex = toHex(srgb);
    if (srgb.alpha < 1) entry.alpha = srgb.alpha;
    if (!srgb.inGamut) entry.outOfGamut = true;
  }
  return entry;
}

const json = { prefix: PREFIX, themes: THEMES, tokens: {} };
for (const t of [...base, ...themedFor(defaultTheme)]) {
  const entry = { cssVar: cssVar(t.name), type: t.type, tier: t.tier, file: `tokens/src/${t.file.replace(/\.(light|dark)\.json$/, '.<theme>.json')}`, description: t.description };
  if (t.theme) entry.themes = Object.fromEntries(THEMES.map((theme) => [theme, describe(lookups[theme].get(t.name), theme)]));
  else Object.assign(entry, describe(t, defaultTheme));
  json.tokens[t.name] = entry;
}
const jsonText = JSON.stringify(json, null, 2) + '\n';

// ---------------------------------------------------------------------------------------------
// Write or check
// ---------------------------------------------------------------------------------------------

const outputs = [
  [join(OUT_DIR, 'tokens.css'), css],
  [join(OUT_DIR, 'tokens.json'), jsonText],
];

if (CHECK) {
  const stale = outputs.filter(([file, text]) => !existsSync(file) || readFileSync(file, 'utf8') !== text);
  if (stale.length) {
    console.error(`✗ Stale: ${stale.map(([f]) => relative(ROOT, f)).join(', ')} — run npm run tokens:build and commit the result.`);
    process.exit(1);
  }
  console.log('✓ tokens/generated is up to date');
} else {
  mkdirSync(OUT_DIR, { recursive: true });
  for (const [file, text] of outputs) writeFileSync(file, text);
  console.log(`✓ Wrote ${outputs.map(([f]) => relative(ROOT, f)).join(', ')} (${Object.keys(json.tokens).length} tokens)`);
}
