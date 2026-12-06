---
name: component-creation
description: >
  Adds a new component to goode-ds or reworks an existing one — the CSS, the spec, the a11y spec,
  the capabilities.json contract, component tokens, the bundle import and the docs page — and
  releases it with a version bump. Use when asked to add, build, create or rework a component, a
  variant, a size, a slot or a state, or to write a component spec or a11y spec.
---

# Component creation

The reference implementation is `components/button/`. Every step below mirrors a file there.

## 0. Before writing anything

- The design comes from the owner (a Figma frame, a sketch, a description). If an axis, a value or
  a state is not in what the owner gave you, ask — never add one by analogy.
- Read `docs/agents/rules/component-authoring.md` and `docs/adr/0004-*`.
- Pick the id: kebab-case, singular (`text-field`, not `TextFields`).

## 1. Tokens (only if it needs its own)

`tokens/src/component/<id>.json` — sizes and values specific to this component. Alias semantic
tokens where one fits; never a primitive. Then `npm run tokens:build`. Colours stay semantic
roles: if no role fits, propose a new semantic role first (`token-authoring`).

## 2. CSS — `components/<id>/<id>.css`

Copy `button.css` and keep its order: header comment with the API → base rule (hooks first, then
declarations) → `@media (hover: hover)` → `:active` → `:focus-visible` → variants → sizes →
disabled. Then add `@import "../components/<id>/<id>.css";` to `styles/gds.css`.

## 3. Contract — `components/<id>/capabilities.json`

Every axis with its `data-*` attribute, values and default; states; slots; constraints; a11y.
Schema: `components/capabilities.schema.json`.

## 4. Specs

- `components/<id>/<id>.md` from `reference/spec-template.md`.
- `components/<id>/<id>-a11y.md` from `reference/a11y-template.md` — it is rendered verbatim as
  the page's Accessibility section, so write it for a reader.
- New colour pairings → rows in `tokens/contrast.json`.

## 5. Docs page — `site/pages/components/<id>.astro`

Copy `button.astro`: the seven sections in order, data from the collections and
`capabilities.json`, the a11y spec rendered in Accessibility.

## 6. Release

- Version: `0.1.0` for a new component; otherwise bump per `spec-conventions` — identically in
  the spec, the a11y spec and the contract.
- Changelog row in the spec + an entry under Unreleased in `CHANGELOG.md`.
- If it was on `docs/roadmap.md`, move it from Planned to the shipped list.
- `npm run check` and `npm run build` pass; look at the page in light and dark.
- Optional: run the `spec-reviewer` and `a11y-reviewer` subagents and fix what they find.
