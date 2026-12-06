---
description: Spec and a11y-spec frontmatter, versioning, changelog, language
alwaysApply: false
paths:
  - "components/**/*.md"
globs:
  - "components/**/*.md"
---

# Spec conventions

- **Frontmatter is a schema** (`site/content.config.ts`) — the site build fails on a bad field.
  Spec: `id`, `name`, `version`, `status` (`draft` · `in-review` · `stable` · `deprecated`),
  `summary`, `figma` (URL or `null`), `updated`. A11y spec: `component`, `version`.
- **Semver per component:** patch = wording, a fixed value; minor = a new variant, size, slot or
  state; major = a removed or renamed axis value, a changed default, a changed DOM structure.
  The version is identical in `<id>.md`, `<id>-a11y.md` and `capabilities.json`.
- **Status:** `draft` → `in-review` → `stable` is the owner's call, never the agent's.
- **Changelog:** a row in the spec's own Changelog table *and* an entry under Unreleased in the
  root `CHANGELOG.md`.
- **Sections:** follow `skills/component-creation/reference/spec-template.md`. A section that
  does not apply says so in one line — it is never dropped.
- **States:** a component without a state axis has a single "Rest" state. Do not invent states.
- **English only.** Token names in code spans: `` `var(--gds-space-16)` ``.
