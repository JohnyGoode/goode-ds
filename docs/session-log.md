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
  light primary text; dark theme = the blue dial. Type (owner, 2026-12-07): Manrope for text, IBM Plex Mono as the accent —
  headings, numerals, overlines, code (ADR 0007). Shape and motion still placeholders.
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

- Owner switched direction: system font for headings + a monospace for body. Knockout tournament
  on the opening of "The Twelve Chairs" (Wikisource, public domain): kept Plex across 3 rounds,
  final pick "Plex and PT Mono". Three agents (font forensics, research, independent proposal)
  fed ADR 0005: Plex Mono for reading, PT Mono as the macOS fallback, weight roles + a polarity weight.
- Agent disagreements resolved by measurement: PT Mono's zero is slashed (not plain); Plex Text
  450 is too dense for body; a self-built subset would break the "Plex" reserved name.
- Three independent reviewers (visual, technical, accessibility) checked the result; all findings
  fixed: light tertiary text 3.3 → 4.7:1 (gate minimum now 4.5), no double thinning in dark (weights
  are roles; dark compensates with antialiasing only; polarity weight for the primary label), label
  tracking actually applied and emitted in rem, reflow at 320px, static TOC on mobile, anchors clear
  the sticky bar, ink-tinted neutrals, translucent chips, Russian typesetting (NBSP).
- Branch renamed `feat/visual-language` (palette + type); not pushed.
- ChatGPT's "Font Design Agent" advice reviewed with the owner: an own "Goode Mono" (OFL fork of
  Plex) is parked as a separate project (roadmap: Idea).

- Merged `feat/visual-language` into `main` (fdd119a) with the owner's go; CI and Pages deploy green.
- Own typeface parked by the owner. Accent face found in knockout rounds (bold, gothic and condensed
  directions rejected; the owner wanted refined, Plex-like construction, then pointed at Satoshi and
  Involve): **Manrope** (ADR 0006), branch `feat/accent-manrope`.
- After seeing Manrope, the owner swapped the roles: Manrope for text, Plex Mono as the accent
  (ADR 0007). Measure 56ch; Button 0.1.2 (labels in Manrope).

**Next**

1. Merge `feat/accent-manrope` after the owner's go (deploys the docs).
2. Shape and motion character (radius scale, motion feel).
3. Button: icon slot; then Link and Icon.
