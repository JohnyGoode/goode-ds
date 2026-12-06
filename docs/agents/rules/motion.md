---
description: Motion invariants — named transitions only, compositor-friendly properties, reduced motion at the token
alwaysApply: true
---

# Motion

- **Named transitions only:** `transition: background-color var(--gds-motion-state)`. Never a
  hand-written duration or curve — stylelint rejects `ms`, `s`, `cubic-bezier()` and any
  `transition` that does not read `--gds-motion-*`.
- **Durations and easings are primitives.** They are read only through the `motion.*` transitions.
- **Move with `transform` and `opacity`.** Colour, border and shadow change only as state
  transitions, never as enter/exit movement.
- **Reduced motion is handled at the token:** `tokens.css` collapses every duration to `0.01ms`
  under `prefers-reduced-motion: reduce`. A component needs no override — add one only for an
  animation that is not driven by a token (there should be none).
- **Budget:** state 150ms · move/enter 250ms · exit shorter than its entrance · surfaces 400ms.
- A new kind of movement → propose a new `motion.*` token (see `token-usage`), don't reuse one
  for a different meaning.
