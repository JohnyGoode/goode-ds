// Shared core of the token pipeline: load the DTCG sources, validate them, resolve aliases,
// convert colours. Used by validate.mjs and build.mjs. No dependencies.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const SRC_DIR = join(ROOT, 'tokens/src');
export const OUT_DIR = join(ROOT, 'tokens/generated');
export const CONTRAST_FILE = join(ROOT, 'tokens/contrast.json');

export const PREFIX = 'gds';
/** Folder name under tokens/src = tier. Order matters: a tier may alias its own tier or the one before. */
export const TIERS = ['primitive', 'semantic', 'component'];
/** A file named *.light.json / *.dark.json belongs to that theme. The first theme is the default. */
export const THEMES = ['light', 'dark'];

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ALIAS_RE = /^\{([^{}]+)\}$/;

export const isAlias = (v) => typeof v === 'string' && ALIAS_RE.test(v);
export const aliasTarget = (v) => v.match(ALIAS_RE)[1];
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export const cssVar = (name) => `--${PREFIX}-${name.replaceAll('.', '-')}`;

// ---------------------------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------------------------

function walk(dir) {
  return readdirSync(dir)
    .sort()
    .flatMap((entry) => {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) return walk(full);
      return entry.endsWith('.json') ? [full] : [];
    });
}

/** Flatten every source file into a list of tokens: { name, type, value, description, tier, theme, file }. */
export function loadTokens() {
  const tokens = [];
  const errors = [];
  for (const file of walk(SRC_DIR)) {
    const rel = relative(SRC_DIR, file).split(sep).join('/');
    const tier = rel.split('/')[0];
    if (!TIERS.includes(tier) || !rel.includes('/')) {
      errors.push(`${rel}: a source file lives in one of tokens/src/{${TIERS.join(',')}}/`);
      continue;
    }
    const themeMatch = rel.match(/\.([a-z]+)\.json$/);
    const theme = themeMatch && THEMES.includes(themeMatch[1]) ? themeMatch[1] : null;
    let json;
    try {
      json = JSON.parse(readFileSync(file, 'utf8'));
    } catch (e) {
      errors.push(`${rel}: invalid JSON — ${e.message}`);
      continue;
    }
    flatten(json, [], undefined, { file: rel, tier, theme }, tokens, errors);
  }
  return { tokens, errors };
}

function flatten(node, path, inheritedType, src, out, errors) {
  const where = `${src.file}: ${path.join('.') || '(root)'}`;
  if (!isObj(node)) {
    errors.push(`${where} is neither a group nor a token`);
    return;
  }
  const type = node.$type ?? inheritedType;
  if ('$value' in node) {
    out.push({ name: path.join('.'), type, value: node.$value, description: node.$description ?? null, ...src });
    for (const key of Object.keys(node)) {
      if (!key.startsWith('$')) errors.push(`${where} is a token and cannot contain "${key}"`);
    }
    return;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (!NAME_RE.test(key)) errors.push(`${src.file}: "${[...path, key].join('.')}" — name segments are kebab-case (a-z, 0-9, -)`);
    flatten(child, [...path, key], type, src, out, errors);
  }
}

/** Per theme: a Map name → token holding the base tokens plus that theme's. */
export function buildLookups(tokens) {
  const lookups = {};
  for (const theme of THEMES) {
    const map = new Map();
    for (const t of tokens) if (t.theme === null || t.theme === theme) map.set(t.name, t);
    lookups[theme] = map;
  }
  return lookups;
}

// ---------------------------------------------------------------------------------------------
// Value checks (DTCG 2025.10 Format + Color modules, the subset this DS uses)
// ---------------------------------------------------------------------------------------------

const COMPOSITES = {
  typography: { fontFamily: 'fontFamily', fontSize: 'dimension', fontWeight: 'fontWeight', lineHeight: 'number', letterSpacing: 'dimension' },
  transition: { duration: 'duration', delay: 'duration', timingFunction: 'cubicBezier' },
  shadowLayer: { color: 'color', offsetX: 'dimension', offsetY: 'dimension', blur: 'dimension', spread: 'dimension' },
};

/** Checks one value; pushes alias references into refs and problems into errs. */
function checkValue(type, v, label, ctx) {
  const { refs, errs, tier } = ctx;
  if (isAlias(v)) {
    refs.push({ target: aliasTarget(v), type, label });
    return;
  }
  switch (type) {
    case 'color': {
      if (tier !== 'primitive') {
        errs.push(`${label}: a ${tier} colour must alias a token — raw colours live in primitive/ only`);
        return;
      }
      if (!isObj(v) || !Array.isArray(v.components) || v.components.length !== 3 || !v.components.every(isNum)) {
        errs.push(`${label}: colour is { colorSpace, components: [3 numbers], alpha? }`);
        return;
      }
      const [a, b, c] = v.components;
      if (v.colorSpace === 'srgb') {
        if (![a, b, c].every((n) => n >= 0 && n <= 1)) errs.push(`${label}: srgb components are 0–1`);
      } else if (v.colorSpace === 'oklch') {
        if (a < 0 || a > 1) errs.push(`${label}: oklch lightness is 0–1`);
        if (b < 0) errs.push(`${label}: oklch chroma is ≥ 0`);
        if (c < 0 || c >= 360) errs.push(`${label}: oklch hue is 0–360`);
      } else {
        errs.push(`${label}: colorSpace must be "srgb" or "oklch"`);
      }
      if ('alpha' in v && !(isNum(v.alpha) && v.alpha >= 0 && v.alpha <= 1)) errs.push(`${label}: alpha is 0–1`);
      if ('hex' in v && !/^#[0-9a-f]{6}$/i.test(v.hex)) errs.push(`${label}: hex is #rrggbb`);
      return;
    }
    case 'dimension':
      if (!isObj(v) || !isNum(v.value) || !['px', 'rem'].includes(v.unit)) errs.push(`${label}: dimension is { value: number, unit: "px" | "rem" }`);
      return;
    case 'duration':
      if (!isObj(v) || !isNum(v.value) || v.value < 0 || !['ms', 's'].includes(v.unit)) errs.push(`${label}: duration is { value: number ≥ 0, unit: "ms" | "s" }`);
      return;
    case 'fontFamily':
      if (!(typeof v === 'string' || (Array.isArray(v) && v.length && v.every((s) => typeof s === 'string')))) errs.push(`${label}: fontFamily is a string or a list of strings`);
      return;
    case 'fontWeight':
      if (!(isNum(v) && v >= 1 && v <= 1000)) errs.push(`${label}: fontWeight is a number 1–1000`);
      return;
    case 'number':
      if (!isNum(v)) errs.push(`${label}: expected a number`);
      return;
    case 'cubicBezier':
      if (!(Array.isArray(v) && v.length === 4 && v.every(isNum) && v[0] >= 0 && v[0] <= 1 && v[2] >= 0 && v[2] <= 1)) errs.push(`${label}: cubicBezier is [x1, y1, x2, y2] with x in 0–1`);
      return;
    case 'shadow': {
      const layers = Array.isArray(v) ? v : [v];
      if (!layers.length) errs.push(`${label}: shadow needs at least one layer`);
      layers.forEach((layer, i) => {
        checkComposite('shadowLayer', layer, `${label}[${i}]`, ctx);
        if (isObj(layer) && 'inset' in layer && typeof layer.inset !== 'boolean') errs.push(`${label}[${i}].inset is a boolean`);
      });
      return;
    }
    case 'typography':
    case 'transition':
      checkComposite(type, v, label, ctx);
      return;
    case undefined:
      errs.push(`${label}: no $type on the token or any parent group`);
      return;
    default:
      errs.push(`${label}: $type "${type}" is not supported by this pipeline`);
  }
}

function checkComposite(kind, v, label, ctx) {
  if (!isObj(v)) {
    ctx.errs.push(`${label}: expected an object`);
    return;
  }
  const shape = COMPOSITES[kind];
  for (const [key, type] of Object.entries(shape)) {
    if (!(key in v)) ctx.errs.push(`${label}: missing "${key}"`);
    else checkValue(type, v[key], `${label}.${key}`, ctx);
  }
  for (const key of Object.keys(v)) {
    if (!(key in shape) && !(kind === 'shadowLayer' && key === 'inset')) ctx.errs.push(`${label}: unknown property "${key}"`);
  }
}

// ---------------------------------------------------------------------------------------------
// Resolution
// ---------------------------------------------------------------------------------------------

/** Deep-resolve every alias in a value against one theme's lookup. Throws on unknown alias or cycle. */
export function resolveValue(value, lookup, stack = []) {
  if (isAlias(value)) {
    const name = aliasTarget(value);
    if (stack.includes(name)) throw new Error(`alias cycle ${[...stack, name].join(' → ')}`);
    const target = lookup.get(name);
    if (!target) throw new Error(`unknown alias {${name}}`);
    return resolveValue(target.value, lookup, [...stack, name]);
  }
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, lookup, stack));
  if (isObj(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveValue(v, lookup, stack)]));
  return value;
}

// ---------------------------------------------------------------------------------------------
// Colour maths
// ---------------------------------------------------------------------------------------------

const gamma = (x) => (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055);
const clip = (x) => Math.min(1, Math.max(0, x));

/** DTCG colour → { rgb: [0–1 ×3] (gamma-encoded sRGB, clipped), alpha, inGamut }. */
export function toSrgb(color) {
  const alpha = color.alpha ?? 1;
  const [a, b, c] = color.components;
  if (color.colorSpace === 'srgb') return { rgb: [a, b, c], alpha, inGamut: true };
  const h = (c * Math.PI) / 180;
  const A = b * Math.cos(h);
  const B = b * Math.sin(h);
  const l = (a + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (a - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (a - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  const inGamut = lin.every((x) => x >= -1e-4 && x <= 1 + 1e-4);
  return { rgb: lin.map((x) => clip(gamma(clip(x)))), alpha, inGamut };
}

export const toHex = ({ rgb }) => '#' + rgb.map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');

const linear = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const luminance = (rgb) => 0.2126 * linear(rgb[0]) + 0.7152 * linear(rgb[1]) + 0.0722 * linear(rgb[2]);

/** WCAG 2.x contrast ratio; a translucent foreground is composited over the background first. */
export function contrastRatio(fg, bg) {
  const over = fg.rgb.map((x, i) => x * fg.alpha + bg.rgb[i] * (1 - fg.alpha));
  const [hi, lo] = [luminance(over), luminance(bg.rgb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// ---------------------------------------------------------------------------------------------
// Full validation
// ---------------------------------------------------------------------------------------------

/** Returns { tokens, lookups, errors, contrast } — errors empty means the sources are valid. */
export function validate() {
  const { tokens, errors } = loadTokens();
  const lookups = buildLookups(tokens);

  // Duplicates: a name may appear once in the base set and once per theme, never in both.
  const seen = new Map();
  for (const t of tokens) {
    for (const scope of t.theme ? [t.theme] : THEMES) {
      const key = `${scope}:${t.name}`;
      if (seen.has(key)) errors.push(`${t.file}: ${t.name} is already defined in ${seen.get(key)}`);
      else seen.set(key, t.file);
    }
  }

  // Theme parity: every themed name exists in every theme, with the same type.
  const themed = tokens.filter((t) => t.theme);
  const byName = new Map();
  for (const t of themed) {
    if (!byName.has(t.name)) byName.set(t.name, {});
    byName.get(t.name)[t.theme] = t;
  }
  for (const [name, perTheme] of byName) {
    for (const theme of THEMES) {
      if (!perTheme[theme]) errors.push(`${name}: defined for ${Object.keys(perTheme).join(', ')} but missing in the ${theme} theme`);
    }
    const types = new Set(Object.values(perTheme).map((t) => t.type));
    if (types.size > 1) errors.push(`${name}: themes disagree on $type (${[...types].join(' vs ')})`);
  }

  // Values, alias targets, tier direction.
  for (const t of tokens) {
    const ctx = { refs: [], errs: [], tier: t.tier };
    checkValue(t.type, t.value, `${t.file}: ${t.name}`, ctx);
    errors.push(...ctx.errs);
    const scopes = t.theme ? [t.theme] : THEMES;
    for (const ref of ctx.refs) {
      for (const scope of scopes) {
        const target = lookups[scope].get(ref.target);
        if (!target) {
          errors.push(`${ref.label}: {${ref.target}} does not exist${scopes.length > 1 ? ` (${scope} theme)` : ''}`);
          continue;
        }
        if (target.type !== ref.type) errors.push(`${ref.label}: expects a ${ref.type} but {${ref.target}} is a ${target.type}`);
        const from = TIERS.indexOf(t.tier);
        const to = TIERS.indexOf(target.tier);
        if (to > from) errors.push(`${ref.label}: a ${t.tier} token cannot alias the ${target.tier} tier`);
        if (t.tier === 'component' && target.tier === 'primitive') errors.push(`${ref.label}: component tokens alias semantic tokens, never primitives`);
      }
    }
    for (const scope of scopes) {
      try {
        resolveValue(t.value, lookups[scope]);
      } catch (e) {
        if (e.message.startsWith('alias cycle')) errors.push(`${t.file}: ${t.name} — ${e.message}`);
      }
    }
  }

  // Contrast gate.
  const contrast = [];
  if (existsSync(CONTRAST_FILE) && errors.length === 0) {
    const { pairs } = JSON.parse(readFileSync(CONTRAST_FILE, 'utf8'));
    for (const pair of pairs) {
      for (const theme of THEMES) {
        const lookup = lookups[theme];
        const fgTok = lookup.get(pair.fg);
        const bgTok = lookup.get(pair.bg);
        if (!fgTok || !bgTok) {
          errors.push(`contrast.json: ${!fgTok ? pair.fg : pair.bg} does not exist`);
          continue;
        }
        const fg = toSrgb(resolveValue(fgTok.value, lookup));
        const bg = toSrgb(resolveValue(bgTok.value, lookup));
        if (bg.alpha < 1) {
          errors.push(`contrast.json: ${pair.bg} is translucent — check it against an opaque background instead`);
          continue;
        }
        const ratio = contrastRatio(fg, bg);
        const pass = ratio >= pair.min;
        contrast.push({ ...pair, theme, ratio, pass });
        if (!pass) errors.push(`contrast: ${pair.fg} on ${pair.bg} (${theme}) is ${ratio.toFixed(2)}:1, needs ${pair.min}:1`);
      }
    }
  }

  // A base token is checked once per theme, so the same problem can be reported twice.
  return { tokens, lookups, errors: [...new Set(errors)], contrast };
}
