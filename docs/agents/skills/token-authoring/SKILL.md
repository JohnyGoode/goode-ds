---
name: token-authoring
description: >
  Adds, renames, retunes or removes design tokens in goode-ds — palette ramps, semantic colour
  roles, themes, space, radius, text styles, shadows, motion — and rebuilds the generated CSS and
  JSON. Use when asked to change a colour, set the brand palette, add a token or a theme, change
  the typeface or the type scale, adjust spacing or motion, or when a component needs a value that
  has no token yet.
---

# Token authoring

## The model

| Tier | Folder | Holds | May alias |
|---|---|---|---|
| primitive | `tokens/src/primitive/` | Raw values: OKLCH ramps, alpha, font families and weights, durations, easings | primitive |
| semantic | `tokens/src/semantic/` | Meaning: colour roles (per theme), space, shape, text styles, shadows, transitions | primitive, semantic |
| component | `tokens/src/component/` | Values specific to one component | semantic, component — **never primitive** |

A file named `*.light.json` / `*.dark.json` is a theme; both must define exactly the same names.
Format: DTCG 2025.10 (`$value`, `$type`, `$description`; aliases `{group.token}`; colours
`{ colorSpace, components, alpha? }`; dimensions `{ value, unit }`).

## Steps

1. Edit the source JSON. Names are kebab-case segments; the CSS variable is
   `--gds-<path-joined-by-dashes>`.
2. A new colour role or a changed alias → check the pairs in `tokens/contrast.json`; add a pair
   for any new text/background or control/background combination.
3. `npm run tokens:validate -- --verbose` — types, aliases, tier direction, theme parity, contrast.
4. `npm run tokens:build` — rewrites `tokens/generated/tokens.css` and `tokens.json`.
5. `npm run check`, then look at the Colors / Typography / Spacing pages in both themes.
6. `CHANGELOG.md` → Unreleased: what changed and why.

## Setting the palette

The ramps are placeholders. Replace the OKLCH components step by step (L falls 0.985 → 0.22 across
50–950). Keep chroma inside sRGB: `tokens.json` marks an out-of-gamut colour with
`"outOfGamut": true`. Then re-point the semantic roles if a step no longer passes contrast.

## Renaming or removing

Search the whole repo for the CSS variable before removing a token
(`components/`, `styles/`, `site/`). `capabilities:validate` fails on a component that reads a
token that no longer exists; the docs pages fail the build when a page reads a missing name.

## Never

- Edit `tokens/generated/*` by hand.
- Put a raw colour outside `primitive/`.
- Alias a primitive from a component token.
