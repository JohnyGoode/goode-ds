---
description: Typography invariants — whole text styles, rem sizes, minimum size, heading order, links
alwaysApply: true
---

# Typography

- **Whole text styles only:** `font: var(--gds-text-body-m)`. The parts
  (`--gds-text-body-m-font-size` …) exist for the rare case that needs one — never assemble a
  style from parts.
- `letter-spacing` is not part of the `font` shorthand: where a style has tracking (display,
  heading-1), also set `letter-spacing: var(--gds-text-<style>-letter-spacing)`.
- **Sizes are rem** (the build converts px). Space is rem too, so layouts scale with the reader's
  font-size setting.
- **Nothing below `--gds-text-caption` (12px).**
- **One `heading-1` per page.** `heading-3` is never a page's primary heading.
- **Links always carry an underline** — colour alone is not an affordance.
- The type family is a placeholder (system UI stack) until the brand typeface is chosen; change
  it in `primitive/font.json` only.
