---
description: Every design value comes from a --gds-* token; how to name one in prose; what to do when one is missing
alwaysApply: true
---

# Token usage

Before writing any value, name the token it comes from — and read it in
`tokens/generated/tokens.json`. If there is none, stop (see the last section).

| Value | Source | Form |
|---|---|---|
| Colour | semantic roles | `var(--gds-color-text-*)` · `var(--gds-color-bg-*)` · `var(--gds-color-border-*)` |
| Space | `semantic/space.json` | `var(--gds-space-N)` (N = px value) |
| Radius · border · focus | `semantic/shape.json` | `var(--gds-radius-*)` · `var(--gds-border-width-*)` · `var(--gds-focus-ring-*)` |
| Type | `semantic/typography.json` | `font: var(--gds-text-*)` — the whole style |
| Shadow | `semantic/elevation.json` | `var(--gds-shadow-s/m/l)` |
| Motion | `semantic/motion.json` | `transition: <prop> var(--gds-motion-*)` |
| Component-specific | `component/<id>.json` | `var(--gds-<id>-*)` |

## Tiers

`primitive → semantic → component`, one way. Components read **semantic and component** tokens,
never primitives. The validator enforces the direction inside `tokens/src`; `capabilities:validate`
enforces it in component CSS.

## Enforced by

- `npm run lint:css` — no hex, no colour functions, no length units, no raw `transition`, `font-family` or `font-weight`.
- `npm run capabilities:validate` — every `var(--gds-*)` in a component exists and is not a primitive; private hooks read tokens.

## Naming a token in content

A token shown as content — prose, a table cell, a caption — is a chip, never bare text:
`<Tok name="--gds-space-16" />` on the site, a code span in Markdown. A value that is not a token
(`200ms`, `48 × 48`) stays plain, so it does not pass for one.

## When a token does not exist

1. Do not write a literal and do not reuse a token for a meaning it does not have.
2. Propose the token to the owner: name, tier, value, why — then wait.
3. Once agreed, add it with the `token-authoring` skill and use it.
