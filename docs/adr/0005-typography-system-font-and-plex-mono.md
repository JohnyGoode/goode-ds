# 0005. Typography: system font for headings, IBM Plex Mono for reading

- Status: Accepted; the roles are superseded by 0007 (Plex Mono became the accent, Manrope the body face). Scale, weight roles and fallbacks still apply.
- Date: 2026-12-06

## Context

The visual reference is a white chronograph dial with blue print: precision, scales, restraint.
The owner chose the direction — headings in the platform system font, body text in a monospace —
and narrowed the monospace by a knockout tournament on long Russian text (the opening of "The
Twelve Chairs", 15px, 1.65, ~70 characters per line):

| Round | Shown | Kept |
|---|---|---|
| 1 | Menlo (system), JetBrains Mono, IBM Plex Mono, Geist Mono | Plex, Geist |
| 2 | Plex, Geist, Source Code Pro, Overpass Mono | Plex, Source Code Pro |
| 3 | Plex, Source Code Pro, PT Mono, Victor Mono | **Plex, PT Mono** |

Measured from the font files and renders (three independent analyses):
- The kept fonts share "book" proportions — x-height 0.50–0.52 em, ~25% ink — while every
  dropped one reads as a code editor (taller x-height, denser texture, or off-standard width).
- PT Mono Regular and Plex Regular have the same colour (stems 77 vs 80 units, ink 18.2% vs
  17.9%); PT's warmth is in its shapes, not its weight. Plex Text (450) is 13–16% heavier — the
  density the owner rejected — so it is not a body weight.
- PT Mono's open-licensed release is Regular only: no bold, no italic. A design system needs both.
- Plex Mono ships 8 weights with true italics, plus a variable version (wght 100–700), with the
  full Russian alphabet, Ё, №, ₽ and Bulgarian `locl` forms.

## Decision

- **Headings:** the system font stack `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
  "Noto Sans", …, system-ui, sans-serif` (named faces before `system-ui`, which can resolve to a
  font with poor Cyrillic on CJK-locale systems). No tracking except display (−0.01em): the system
  font tracks itself at large sizes.
- **Reading — body, labels, captions, code:** IBM Plex Mono, variable, from IBM's official split
  WOFF2 files, **unmodified** (the OFL reserves the name "Plex", so no self-made subsets under that
  name). Unicode-range subsets load on demand; the docs preload Latin only.
- **PT Mono as the first fallback**: it ships with macOS and has Plex's exact 0.6 em cell. Every
  fallback face is metric-matched (`size-adjust`, `ascent/descent-override`) to Plex, so the swap
  never reflows text. `font-display: swap`.
- **Weights are roles, the same in both themes** (`weight.text` 400, `text-small` 450, `label`
  500, `strong` 600, `heading` 600). The dark theme's compensation for light-on-dark is greyscale
  antialiasing alone: measured on macOS it already renders one step lighter, and a lighter weight on
  top thinned text twice (stems below a pixel at 12px). Only flipped polarity is themed:
  `weight.on-accent.label` — 450 in light (dial-white on ink), 550 in dark (ink on the dial-white
  control, thinned by the dark theme's antialiasing).
- **Scale** (px / line / tracking): display 48/52/−0.48 · h1 36/40 · h2 28/32 · h3 20/26 (all
  semibold) · numeral 40/44 (mono figures) · body-l 17/28 · body-m 15/24 · body-s 13/20/+0.26 ·
  label-l 15/20 · label-m 14/20/+0.14 · label-s 13/18/+0.13 · overline 12/16/+0.72 (capitals) ·
  caption 12/18/+0.24 · code 15/24. Tracking is emitted in rem, so it follows the reader's font
  size: 0 from 15px, +0.02em at 12–13px (IBM Carbon's value for Plex Mono), +0.01em on labels,
  +0.06em on capitals; never negative. Minimum 12px.
- **Measure:** 64ch. Emphasis is `<strong>` at 600, not 700 (dense Cyrillic clogs a mono cell);
  italic only for titles — Plex's Cyrillic italic is cursive. The default dotted zero stays;
  `slashed-zero` only for codes and IDs. `font-synthesis: none`, with a bold fallback face (PT Mono
  Bold) so weights survive while Plex loads.

## Alternatives

- **PT Mono for body** — rejected for the missing bold/italic; kept as the fallback.
- **PT Mono in a secondary role** — same width, colour and x-height within 3% of Plex: next to it
  it reads as a mistake, not a contrast.
- **Plex Text (450) as the body weight** — too dense (see above); used for small text in light.
- **A combined self-built Russian subset** — smaller, but a modified file may not carry the
  reserved name; IBM's split files are used instead.
- **An own typeface ("Goode Mono")** — an OFL fork of Plex Mono tuned towards PT Mono's shapes is
  legal (renamed, released under OFL) and feasible for a monospace (no kerning). Parked as a
  separate project; swapping it in is one token (`font.family.mono`).

## Consequences

- Plain Russian text costs ~62 KB (Latin + Cyrillic, all weights). ₽ pulls Latin Extended
  (+24 KB), № and arrows the symbols subset (+22 KB), italic its own subsets on first use.
- The combining acute (U+0301, Russian stress marks) is in no IBM subset and falls back to another
  font.
- Reviewed by three independent agents (visual, technical, accessibility) before merge; their
  fixes are part of this decision: tertiary text raised to 4.5:1, no double thinning in dark,
  polarity weight for the primary button, tracking in rem, reflow at 320px.
- Code looks like body text — set it apart with a tinted chip or block.
- Figma: Google Fonts' Plex lacks the Text weight — install IBM's desktop release.
- Headings vary by platform by design (SF Pro, Segoe UI, Roboto).
