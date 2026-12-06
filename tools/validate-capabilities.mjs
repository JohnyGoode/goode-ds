#!/usr/bin/env node
// Keep every component's contract honest against its living code.
// For each components/<id>/ it checks:
//   files      <id>.css, <id>.md, <id>-a11y.md, capabilities.json, and a docs page site/pages/components/<id>.astro
//   contract   capabilities.json shape; id = folder; version = spec frontmatter = a11y frontmatter
//   css        the root class exists; every non-default axis value has its [data-*="value"] selector;
//              no selector for a value the contract does not list
//   tokens     every var(--gds-*) the CSS reads exists in tokens/generated/tokens.css and is not a primitive;
//              every private hook (--_x: …) holds a var(--gds-*) or var(--_*)
//   bundle     styles/gds.css imports the component stylesheet
// Usage: npm run capabilities:validate
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const COMPONENTS = join(ROOT, 'components');
const errors = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);

const tokensCss = readFileSync(join(ROOT, 'tokens/generated/tokens.css'), 'utf8');
const tokensJson = JSON.parse(readFileSync(join(ROOT, 'tokens/generated/tokens.json'), 'utf8'));
const declared = new Set([...tokensCss.matchAll(/(--gds-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const primitiveVars = new Set();
for (const token of Object.values(tokensJson.tokens)) {
  if (token.tier !== 'primitive') continue;
  primitiveVars.add(token.cssVar);
  if (token.type === 'typography') for (const p of ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing']) primitiveVars.add(`${token.cssVar}-${p}`);
}
const bundle = readFileSync(join(ROOT, 'styles/gds.css'), 'utf8');

/** Flat `key: value` YAML frontmatter — enough for spec headers. */
function frontmatter(file) {
  const m = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  return Object.fromEntries(
    m[1]
      .split('\n')
      .filter((l) => l.includes(':'))
      .map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')];
      }),
  );
}

const SEMVER = /^\d+\.\d+\.\d+$/;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ids = readdirSync(COMPONENTS).filter((d) => statSync(join(COMPONENTS, d)).isDirectory() && !d.startsWith('_'));

for (const id of ids) {
  const dir = join(COMPONENTS, id);
  const need = { css: `${id}.css`, spec: `${id}.md`, a11y: `${id}-a11y.md`, caps: 'capabilities.json' };
  const missing = Object.values(need).filter((f) => !existsSync(join(dir, f)));
  if (missing.length) {
    err(id, `missing ${missing.join(', ')}`);
    continue;
  }
  if (!existsSync(join(ROOT, `site/pages/components/${id}.astro`))) err(id, `no docs page at site/pages/components/${id}.astro`);

  // Contract shape
  let caps;
  try {
    caps = JSON.parse(readFileSync(join(dir, need.caps), 'utf8'));
  } catch (e) {
    err(id, `capabilities.json is not valid JSON — ${e.message}`);
    continue;
  }
  for (const key of ['id', 'name', 'version', 'summary', 'element', 'class', 'css', 'axes', 'states', 'a11y']) {
    if (!(key in caps)) err(id, `capabilities.json lacks "${key}"`);
  }
  if (caps.id !== id) err(id, `capabilities.json id "${caps.id}" ≠ folder "${id}"`);
  if (!SEMVER.test(caps.version ?? '')) err(id, `version "${caps.version}" is not x.y.z`);
  if (caps.css !== need.css) err(id, `capabilities.json css should be "${need.css}"`);
  if (caps.a11y?.spec !== need.a11y) err(id, `capabilities.json a11y.spec should be "${need.a11y}"`);

  // Versions agree across contract, spec and a11y spec
  const spec = frontmatter(join(dir, need.spec));
  const a11y = frontmatter(join(dir, need.a11y));
  if (!spec) err(id, `${need.spec} has no frontmatter`);
  else {
    if (spec.id !== id) err(id, `${need.spec} frontmatter id "${spec.id}" ≠ "${id}"`);
    if (spec.version !== caps.version) err(id, `${need.spec} version ${spec.version} ≠ capabilities.json ${caps.version}`);
  }
  if (!a11y) err(id, `${need.a11y} has no frontmatter`);
  else if (a11y.version !== caps.version) err(id, `${need.a11y} version ${a11y.version} ≠ capabilities.json ${caps.version}`);

  // CSS against the contract
  const css = readFileSync(join(dir, need.css), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  if (!new RegExp(`\\.${caps.class}(?![a-z0-9-])`).test(css)) err(id, `the CSS never selects .${caps.class}`);
  const axes = Object.entries(caps.axes ?? {});
  for (const [axis, def] of axes) {
    if (!/^data-[a-z0-9-]+$/.test(def.attribute ?? '')) err(id, `axis ${axis}: attribute must be data-*`);
    if (!Array.isArray(def.values) || !def.values.length || !def.values.every((v) => KEBAB.test(v))) err(id, `axis ${axis}: values must be a non-empty list of kebab-case strings`);
    else if (!def.values.includes(def.default)) err(id, `axis ${axis}: default "${def.default}" is not one of its values`);
    for (const value of def.values ?? []) {
      if (value === def.default) continue;
      if (!css.includes(`[${def.attribute}="${value}"]`)) err(id, `axis ${axis}: no CSS for [${def.attribute}="${value}"]`);
    }
  }
  for (const [, attr, value] of css.matchAll(/\[(data-[a-z0-9-]+)="([^"]*)"\]/g)) {
    const axis = axes.find(([, d]) => d.attribute === attr);
    if (!axis) err(id, `CSS selects [${attr}] but no axis in capabilities.json uses it`);
    else if (!axis[1].values.includes(value)) err(id, `CSS selects [${attr}="${value}"], which capabilities.json does not list`);
  }

  // Tokens
  for (const [, name] of css.matchAll(/var\(\s*(--gds-[a-z0-9-]+)/g)) {
    if (!declared.has(name)) err(id, `${name} does not exist in tokens/generated/tokens.css`);
    else if (primitiveVars.has(name)) err(id, `${name} is a primitive — components read semantic or component tokens`);
  }
  for (const [, hook, value] of css.matchAll(/(--_[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    if (!/^var\(--(gds-|_)/.test(value.trim())) err(id, `private hook ${hook} holds "${value.trim()}" — it must read a token`);
  }

  // Bundle
  if (!bundle.includes(`../components/${id}/${need.css}`)) err(id, `styles/gds.css does not import ../components/${id}/${need.css}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} capabilities problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ ${ids.length} component contract(s) match their CSS, specs and tokens`);
