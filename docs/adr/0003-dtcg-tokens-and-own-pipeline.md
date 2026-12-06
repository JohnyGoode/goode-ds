# 0003. DTCG 2025.10 tokens in three tiers, built by a small own pipeline

- Status: Accepted
- Date: 2026-12-06

## Context

Tokens are the source every other layer reads. They must be portable (Figma, other platforms
later), validated, and themeable without component changes.

## Decision

- **Format:** DTCG 2025.10 (Format + Color modules). Colours are authored in OKLCH; the build adds
  an sRGB hex to `tokens.json` for tools without OKLCH support.
- **Tiers:** `primitive → semantic → component`, folders under `tokens/src/`. A tier may alias
  its own tier or the one before; component tokens never alias primitives. Raw colours exist only
  in `primitive/`.
- **Themes:** `*.light.json` / `*.dark.json` with identical names. CSS: `:root` + `[data-theme]`
  blocks and a `prefers-color-scheme` block for `:root:not([data-theme])`. Base tokens are
  re-declared on every `[data-theme]` element so values that alias themed roles re-resolve in a
  nested theme.
- **Output:** one `tokens.css` (custom properties with `var()` aliases kept, in
  `@layer gds.tokens`) and one `tokens.json` (resolved values per theme). Space and font sizes are
  emitted in rem. Reduced motion collapses every duration to `0.01ms` at the token.
- **Pipeline:** two dependency-free scripts (`validate.mjs`, `build.mjs`) sharing `lib.mjs`.
  Validation covers types, aliases, cycles, tier direction, theme parity and the contrast pairs in
  `tokens/contrast.json`. `--check` fails CI when the committed output is stale.

## Alternatives

- **Style Dictionary** — the industry default, multi-platform output. Not chosen yet: the web is
  the only target, and the custom rules (tier direction, theme parity, contrast gate) would be
  plugins anyway. Revisit when iOS or Android output is needed.
- **Generate at build time, do not commit output** — simpler, but consumers installing from git
  would need the build; committing plus `--check` keeps both.

## Consequences

- Changing a value is a JSON edit + `npm run tokens:build`; the gates catch broken aliases and
  contrast regressions before review.
- The pipeline supports the DTCG types the DS uses today; a new `$type` needs a validator and a
  formatter case in `lib.mjs` / `build.mjs`.
