---
description: Typography invariants — two families and their roles, whole text styles, optical weights, measure, sizes, tracking, links
alwaysApply: true
---

# Typography

Decisions and reasons: `docs/adr/0007-type-roles-manrope-body-plex-accent.md` (current roles), with the history in ADR 0005 (scale, weights, fallbacks) and 0006 (Manrope).

- **Two families, fixed roles.** Manrope (`--gds-font-family-sans`) is the reading face — body,
  labels, captions. IBM Plex Mono (`--gds-font-family-mono`) is the accent — headings (display,
  heading-1…3), numerals, overlines, code. Never a third family; never mix the roles.
- **Whole text styles only:** `font: var(--gds-text-body-m)`. The parts exist for the rare case
  that needs one — never assemble a style from parts. `letter-spacing` is not in the shorthand:
  where a style has tracking, also set `letter-spacing: var(--gds-text-<style>-letter-spacing)`.
- **Weights are roles** — `--gds-weight-text`, `-text-small`, `-label`, `-strong`, `-heading`, `-subheading` —
  never a raw number. They are the same in both themes (dark compensates with antialiasing).
  Text whose polarity flips between themes (ink on a light control in dark) uses a themed role:
  `--gds-weight-on-accent-label`.
- **Emphasis is `<strong>`**; italic only for titles (`<cite>`). Manrope has no italic — the base layer
  allows a synthesized oblique (`font-synthesis: style`), never a faux bold.
- **Measure 56ch** for body text (≈ 66 Russian characters in Manrope). Never justify text.
- **Sizes are rem** (the build converts px). **Nothing below `--gds-text-caption` (12px).**
- **Tracking** (emitted in rem): text 0 from 15px, +0.01em at 13px and on labels, +0.02em at 12px;
  mono capitals (overline) +0.06em; mono headings tighten as they grow (display −0.02em,
  heading-1 −0.015em, heading-2 −0.01em, heading-3 0).
- **One `heading-1` per page.** `heading-3` is never a page's primary heading.
- **Links always carry an underline** — colour alone is not an affordance.
- **Fonts:** Manrope subsets are built from the official variable font (OFL, no reserved name) —
  rebuild them with the ranges in `styles/fonts.css`, never hand-edit. Plex Mono files are IBM's, unmodified (`fonts/ibm-plex-mono/`, OFL with reserved name
  "Plex") — never subset or edit them in place; `@font-face` lives in `styles/fonts.css` only.
- **Figures:** default dotted zero; `font-variant-numeric: slashed-zero` only for codes and IDs.
- **Russian text:** «ёлочки» outside, „лапки“ inside, a non-breaking space (U+00A0) after one- and
  two-letter words and before a mid-sentence dash. No thin spaces in mono text.
