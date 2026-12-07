# Changelog

All notable changes to goode-ds. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Components carry their own semver in their spec; this file records changes across the system.

## [Unreleased]

### Changed

- Type roles (ADR 0006, 0007): **Manrope** for text — body, labels, captions; **IBM Plex Mono** as
  the accent — headings (Medium 500, SemiBold 600 at heading-3, tightening −0.02em → 0), numerals,
  overlines, code (14px). Body measure 56ch. **Breaking:** `font.family.system` /
  `--gds-font-family-system` is removed — primitives are named after fonts: `font.family.sans`
  (Manrope) and `font.family.mono` (Plex). New role `weight.subheading`. Base layer allows a
  synthesized oblique for Manrope, which has no italic.
- Button 0.1.2: labels in Manrope.
- Palette built around the owner's reference — a white watch dial with blue print. `grey.50` is
  the sampled dial white (`#f0f2f4`, the light canvas), `blue.800` the sampled dial ink
  (`#1d3658`, primary text). The `accent` primitive ramp is now `blue`; shadows and the light
  scrim are tinted with the ink (`alpha.ink-*`). Dark theme = the blue dial: navy canvas,
  dial-white text, a white primary control. All 28 contrast pairs pass (ink on dial white 10.9:1).
- Typography (ADR 0005): headings in the system font (semibold), all reading text in IBM Plex
  Mono (variable, IBM's official split WOFF2, self-hosted). Scale — display 48 · h1 36 · h2 28 ·
  h3 20 · numeral 40 · body 17 / 15 / 13 · labels 15 / 14 / 13 · overline 12 · caption 12 · code 15
  — with whole-pixel line heights; tracking emitted in rem. Primitive weights are named by value
  (`font.weight.400`…); `font.family.sans` is now `font.family.system`.
- Text colours: neutrals carry a diluted ink (hue 258); light tertiary text raised to 4.5:1 (it
  carries small text); dark primary text softened to `grey.100`; chips and disabled fills are
  translucent (`alpha.ink-8` / `alpha.white-8`) so they show on any surface.
- Button 0.1.1: labels in IBM Plex Mono via the label styles (13 / 14 / 15px) with their tracking;
  the primary label weight follows polarity.

### Added

- Manrope variable WOFF2 subsets (latin, latin-ext, cyrillic, cyrillic-ext, greek, vietnamese,
  symbols) built from the official font, with per-weight metric-matched fallback faces (Helvetica
  Neue, Arial, Segoe UI, Roboto). The docs preload the Latin subset; fonts are never inlined into CSS.
- Weight roles (`weight.text`, `text-small`, `label`, `strong`, `heading`) and a polarity weight
  for labels on the accent surface (`weight.on-accent.label`); greyscale antialiasing in dark only.
- `styles/fonts.css`: Plex Mono `@font-face` by unicode-range, plus metric-matched fallback faces
  (PT Mono regular and bold, Menlo / DejaVu Sans Mono, Cascadia Mono, Liberation Mono) so the font
  swap never reflows text. The docs preload Plex's Latin subset. Package exports `fonts.css` and
  `base.css`.
- `text.overline`, `text.label-l`, `text.numeral` styles; base layer: `font-synthesis: none`,
  themed subtrees reset their text colour, balanced headings, pretty paragraphs, `<strong>` on
  `weight.strong` (inherited inside headings), scrolling `pre`.
- Typography page: families, a Russian reading sample in both themes (typeset with non-breaking
  spaces), weights, figures. Docs: tables scroll inside themselves and the TOC is static below
  48rem (no sideways scroll at 320px), anchors clear the sticky bar, chips and badges keep an
  outline in forced colours, code blocks framed.
- Token pipeline: DTCG 2025.10 sources in three tiers (primitive · semantic · component),
  light and dark themes, `tokens.css` + `tokens.json` output, validation with a contrast gate.
- Placeholder foundations: OKLCH palette, semantic colour roles, 4px space scale, radius, borders,
  focus ring, eleven text styles, three shadow levels, five named transitions.
- Button 0.1.0 (draft): primary / secondary, sizes s / m / l — CSS, spec, a11y spec, capabilities
  contract.
- Docs site on Astro: overview, Colors, Typography, Spacing & shape, Elevation, Motion, Button,
  `llms.txt`, `tokens.json`, light/dark/auto theme switch.
- Gates: `tokens:validate`, `tokens:check`, `lint:css` (Stylelint token rules),
  `capabilities:validate`; pre-commit hook; CI; GitHub Pages deploy on every push to `main`.
- Agent docs: `AGENTS.md` / `CLAUDE.md`, rules, skills, `/sync`, spec and a11y reviewers; ADRs.
