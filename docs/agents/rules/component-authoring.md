---
description: How a component's files, CSS API, private hooks, layers and contract are built
alwaysApply: false
paths:
  - "components/**"
  - "styles/**"
globs:
  - "components/**"
  - "styles/**"
---

# Component authoring

Reference implementation: `components/button/`. Copy its structure.

## Files — one folder per component, all four together

```text
components/<id>/
├── <id>.css            the stylesheet — the only place the component is styled
├── <id>.md             the spec (frontmatter: id, name, version, status, summary, figma, updated)
├── <id>-a11y.md        the accessibility spec (frontmatter: component, version) — rendered on the docs page
└── capabilities.json   the machine contract (schema: components/capabilities.schema.json)
```

Plus: `tokens/src/component/<id>.json` if it needs its own tokens, an `@import` in
`styles/gds.css`, and a docs page `site/pages/components/<id>.astro`. `capabilities:validate`
fails if any of these is missing or disagrees.

## CSS API

- Root class `.gds-<id>`. Variants are **data attributes**, one per contract axis:
  `data-variant`, `data-size`, … The default value has no selector of its own.
- **Private hooks** `--_name` carry what variants change. Variants and sizes only re-point hooks;
  the declarations that read them appear once, in the base rule. A hook always holds
  `var(--gds-*)` or another hook.
- Everything inside `@layer gds.components { … }`.
- Hover only inside `@media (hover: hover)`. Focus with `:focus-visible` and the shared ring
  tokens. Disabled via `:disabled` and `[aria-disabled="true"]`, placed after the variants.
- A transparent border instead of `none` where the shape must survive forced-colours mode.
- Logical properties (`padding-inline`, `inset-block-start`, `inline-size`) — RTL-ready by default.
- No docs-only styles here: state simulation for the docs lives in `site/styles/docs.css`.

## Contract

`capabilities.json` lists every axis (attribute, values, default), the states, slots, constraints
and a11y basics. Change the CSS API → change the contract in the same commit, and bump the
version in the contract, the spec and the a11y spec together.

## Never

- A primitive token, a literal value, or a raw `transition` (the gates catch these).
- A state the design does not have — no "pressed" or "selected" by analogy.
- Opacity to dim a nested component: give it its own disabled state.
