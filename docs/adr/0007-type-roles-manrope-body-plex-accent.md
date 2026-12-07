# 0007. Type roles: Manrope for text, IBM Plex Mono as the accent

- Status: Accepted (owner, 2026-12-07). Supersedes the roles in ADR 0005 and 0006.
- Date: 2026-12-07

## Context

ADR 0005 set all reading text in IBM Plex Mono; ADR 0006 added Manrope for headings. Seeing
Manrope on its own, the owner swapped the roles: Manrope reads as the text face, and the mono —
precise, scale-like — works best as the accent, the way a dial's numerals and scale markings
accent its plain face.

## Decision

- **Manrope — the reading face** (`font.family.sans`): body-l/m/s, labels (buttons, tabs, chips),
  captions.
- **IBM Plex Mono — the accent** (`font.family.mono`): display, heading-1…3, numeral, overline,
  code. Headings keep the weights and tracking of ADR 0006 (Medium 500, SemiBold 600 at heading-3;
  −0.02em → 0), now on the mono's 0.6 em cell.
- **Primitive names describe fonts, not roles**: `font.family.sans` and `font.family.mono`. The
  roles live in the text styles, so a future swap is a text-style change, not a rename.
- **Measure 56ch**: in Manrope `ch` is the width of "0" (0.61 em) and an average Russian letter is
  0.52 em, so 56ch ≈ 66 characters — the middle of the 60–75 range. (64ch was right only for the
  mono, where `ch` equals every glyph.)
- **Tracking**: text 0 from 15px, +0.01em at 13px and on labels, +0.02em at 12px; overline (mono
  capitals) +0.06em. Code drops to 14px — under the 15px body, so inline code doesn't shout.
- **Italic**: Manrope has none. The base layer allows a synthesized oblique
  (`font-synthesis: style`) for titles; weight synthesis stays off. Plex keeps its true italic.
- Fonts, subsets, fallbacks and preloads are unchanged from ADR 0005 / 0006; the Manrope fallback
  faces are renamed `gds-sans-fallback-*`.

## Consequences

- Body text is proportional again: denser lines, the classic measure, a familiar texture; the
  mono becomes a deliberate voice instead of the default one.
- Button labels move to Manrope (Button 0.1.2).
- Two web fonts on every page, as before (~38 KB Manrope + ~62 KB Plex for Russian text).
