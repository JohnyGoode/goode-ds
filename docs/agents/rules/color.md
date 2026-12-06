---
description: Colour invariants — semantic roles only, theming by name, alpha in the token, contrast gate
alwaysApply: true
---

# Colour

- **Components read semantic roles only** (`--gds-color-text-*`, `-bg-*`, `-border-*`, `-shadow-*`).
  Primitives (`--gds-color-grey-500`) appear only in `tokens/src/semantic/*` aliases and on the
  Colors docs page.
- **One name, a value per theme.** `color.light.json` and `color.dark.json` define the same names;
  the validator fails on any mismatch. Never branch colour by theme in CSS — set
  `data-theme="dark"` on an element and the roles re-resolve inside it.
- **Raw colours live in `primitive/` only.** A semantic or component colour is always an alias.
- **Alpha is baked into the token** (`--gds-color-alpha-black-40`). Never put `opacity` on top of
  an alpha token, and never fake a colour with `opacity`.
- **Contrast is a gate.** Every text/background or control/background pairing a component
  introduces gets a row in `tokens/contrast.json` (4.5:1 text, 3:1 large text and UI) in the same
  change. `npm run tokens:validate -- --verbose` prints the table.
- Primitives are authored in OKLCH; `tokens.json` carries an sRGB hex for every colour (Figma,
  tools).
