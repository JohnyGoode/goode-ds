---
description: How docs pages are built — chrome CSS location, the seven component sections, token chips, links
alwaysApply: false
paths:
  - "site/**"
globs:
  - "site/**"
---

# Site authoring

- **Chrome CSS lives in `site/styles/docs.css` only** — no `<style>` blocks in `.astro` files (the
  linter cannot see them). Classes are prefixed `docs-`. Component styles never go here, except the
  docs-only state simulation block.
- **Same token rule as the DS.** Layout constants of the chrome are file-private custom properties
  declared once at the top of `docs.css`.
- **Data comes from the sources:** token tables read `site/lib/tokens.ts` (→ `tokens.json`),
  component metadata reads the `components` collection, the Accessibility section renders the
  `a11y` collection. Never hard-code a token list or a version on a page.
- **Component page = seven sections, in this order:** Overview · States · Anatomy · Layout ·
  Animation · Usage · Accessibility. The `sections` prop of `Docs.astro` lists the same seven.
- **Point lists are token-first:** the chip(s), then the description — one token meaning per row.
- **Canvas:** the specimen sits centred in `<Canvas>`; a caption names what is shown.
- **Links** go through `url()` from `site/lib/url.ts` (the site is served under `/goode-ds`).
- New foundation page → add it to `foundations` in `site/layouts/Docs.astro`. Component pages are
  listed automatically from the collection.
