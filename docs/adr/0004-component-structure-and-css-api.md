# 0004. Co-located component folders; class + data-attribute API; cascade layers; `gds` prefix

- Status: Accepted
- Date: 2026-12-06

## Context

Components must be easy to find, impossible to half-update, framework-agnostic, and safe to drop
into another codebase.

## Decision

- **Co-location:** everything about a component lives in `components/<id>/` — CSS, spec, a11y
  spec, `capabilities.json`. No global stylesheet holds component CSS.
- **API:** a root class `.gds-<id>` and one `data-*` attribute per axis
  (`data-variant="secondary"`, `data-size="l"`). Attributes map 1:1 to the contract's axes and to
  future framework props; the default value has no selector.
- **Private hooks:** variants re-point `--_*` custom properties; the declarations that read them
  are written once. A hook always holds a token.
- **Contract:** `capabilities.json` is the machine view of the component (axes, states, slots,
  constraints, a11y). `npm run capabilities:validate` checks it against the CSS, the specs, the
  tokens, the bundle and the docs page.
- **Cascade layers:** `@layer gds.tokens, gds.base, gds.components` — declared once in
  `styles/gds.css`. Unlayered app CSS always wins without `!important`.
- **Prefix:** `gds` on classes (`.gds-button`) and custom properties (`--gds-*`), so the DS never
  collides with a consumer's names. `goode-ds` / `gds` is a working name — renaming is a
  search-and-replace plus `PREFIX` in `tokens/scripts/lib.mjs`.
- **Lint:** Stylelint with built-in rules only enforces the token rule in every stylesheet.

## Consequences

- Adding a component touches one folder plus three registrations (token file, bundle import,
  docs page) — and the validator lists any that are missing.
- Data-attribute selectors are slightly more specific than single classes; the layer keeps
  overrides easy regardless.
