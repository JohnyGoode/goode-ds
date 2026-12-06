# Session log

Agents read **Long-lived notes** and the **latest** session only. Keep the latest 5 sessions;
delete older ones (git keeps history).

## Long-lived notes

- Personal project of the owner (GitHub `JohnyGoode`). Public repository: never commit employer
  material — no code, tokens, fonts, icons, specs or names from work projects.
- Working name `goode-ds`, prefix `gds` (classes and `--gds-*`). Renaming: search-and-replace +
  `PREFIX` in `tokens/scripts/lib.mjs` + `base` in `astro.config.mjs`.
- Visual direction (owner, 2026-12-06): a white watch dial with blue print. The palette is
  anchored on two sampled colours — `grey.50` dial white = light canvas, `blue.800` dial ink =
  light primary text; dark theme = the blue dial. Typeface, shape and motion still placeholders.
  Never name the watch brand in the repo.
- The owner writes in Russian; replies in Russian, repo content in English.
- The portfolio site (`JohnyGoode/portfolio`) is meant to consume this DS as a package.

## Sessions

### 2026-12-06 — Scaffold

- Repository created with the full structure: DTCG token pipeline (three tiers, light/dark,
  contrast gate), Button as the reference component with spec, a11y spec and capabilities
  contract, Astro docs site (overview, five foundation pages, Button page, `llms.txt`,
  `tokens.json`), agent docs (rules, skills, `/sync`, reviewers), ADRs 0001–0004, CI.
- Decisions (owner): separate repo from the portfolio; Astro for the docs site; working name
  `goode-ds`.
- GitHub Pages enabled (source: GitHub Actions, owner's go); the deploy workflow runs on every
  push to `main`. Docs: https://johnygoode.github.io/goode-ds/

- Palette from the owner's reference photo (branch `feat/dial-palette`): dial white and ink sampled
  by pixel median in OKLCH, grey/blue ramps built around them, roles re-pointed, contrast passes.
- Font pairs shown to the owner (all OFL with Cyrillic, verified in google/fonts METADATA):
  A Martian Mono Expanded + Inter · B Unbounded + Onest · C Tenor Sans + Manrope. Archivo was
  dropped — no Cyrillic.

**Next**

1. Owner picks the font pair → self-host the woff2 files (`fonts/`), `@font-face`, point
   `font.family.*` and the text styles at them; then merge `feat/dial-palette`.
2. Shape and motion character (radius scale, motion feel).
3. Button: icon slot; then Link and Icon.
