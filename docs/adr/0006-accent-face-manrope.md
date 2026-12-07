# 0006. Accent face: Manrope for headings

- Status: Accepted — the owner chose Manrope (2026-12-07). Its role (headings) is superseded by 0007: Manrope became the body face.
- Date: 2026-12-07

## Context

ADR 0005 set headings in the platform system font as an interim. The owner wanted an accent face
of its own and narrowed it in knockout rounds, each showing four candidates over IBM Plex Mono
body text on the dial palette (all open-licensed, all with Cyrillic, verified in google/fonts
METADATA):

| Round | Shown | Owner |
|---|---|---|
| 1 | Playfair Display, Unbounded, Tektur, Cormorant Garamond | only Unbounded |
| 2 | Unbounded, Roboto Flex 151%, Days One, Montserrat 800 | "something's off" |
| 3 | Monomakh, Oswald, Sofia Sans Extra Condensed, Alumni Sans ("gothic") | none |
| 4 | Plex Serif, Plex Sans, Spectral, Literata — all Light | the Plex relatives look good |
| 5 | Plex Serif; Plex Sans at 90% / 80% width; Fira Sans Condensed | — |
| 6 | Owner's references: **Satoshi** (Latin only — Fontshare reports `script: latin`) and **Involve** (OFL, Cyrillic); compared with Manrope and Onest | **Manrope** |

What the rounds showed: the owner rejects heavy, decorative and condensed display faces next to
the mono — the accent has to share Plex Mono's open, engineered construction and read refined.
Satoshi was the target look; Manrope is its closest open-licensed counterpart with Cyrillic.

## Decision

- **Headings (display, heading-1, heading-2, heading-3) in Manrope**, `font.family.accent`.
  Reading text stays in IBM Plex Mono.
- **Weights:** Medium 500 for display and heading-1/2 (`weight.heading`), SemiBold 600 for
  heading-3 (`weight.subheading`). The same in both themes.
- **Tracking tightens as size grows:** display −0.02em, heading-1 −0.015em, heading-2 −0.01em,
  heading-3 0. Manrope has no optical tracking of its own, unlike the system font.
- **Files:** Manrope is OFL with no reserved font name, so the WOFF2 subsets (latin, latin-ext,
  cyrillic, cyrillic-ext, greek, vietnamese, and "symbols" for every remaining glyph) are built from
  the official variable font — google/fonts
  `ofl/manrope/Manrope[wght].ttf`, upstream github.com/googlefonts/manrope v4.505 — with
  Google Fonts' unicode ranges, keeping every layout feature. A Russian heading costs ~38 KB for
  every weight. The docs preload the Latin subset.
- **Fallbacks:** metric-matched local faces, one per Manrope weight they stand in for (Manrope
  widens with weight): Helvetica Neue Regular/Medium/Bold, Arial Regular/Bold, Segoe UI and Roboto
  (regular only) — then the system stack. Never inline font files into the CSS.

## Alternatives

- **Involve** (owner's reference) — OFL 1.1 from the author's repository, but derived from
  Evolventa (GPLv2/LPPL) and URW Gothic; its geometric Λ-shaped Л read more mannered than Satoshi.
- **Onest** — close, slightly denser; Manrope's open rounds are nearer to Satoshi.
- **IBM Plex Sans / Plex Serif** — the best harmony by construction, but no accent of their own.
- **Satoshi** — the reference, but Latin only and not OFL.

## Consequences

- Two web fonts on every page (~62 KB Plex + ~38 KB Manrope for Russian text, all weights).
- The system font is no longer a token; it remains only at the tail of the accent stack.
