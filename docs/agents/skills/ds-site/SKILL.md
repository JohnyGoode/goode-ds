---
name: ds-site
description: >
  Builds and edits the goode-ds Astro docs site — foundation pages, component pages, the Docs
  layout, docs-only components (Tok, Section, Canvas, ThemeToggle), docs.css, llms.txt and the
  tokens.json endpoint. Use when asked to add or change a docs page, the sidebar, the page layout,
  the theme switcher, or how tokens and components are presented on the site.
---

# Docs site

## Layout

```text
site/                     Astro srcDir (astro.config.mjs) — served under /goode-ds
├── content.config.ts     collections: components (components/*/<id>.md), a11y (*-a11y.md)
├── layouts/Docs.astro    shell: sidebar (foundations list + components from the collection),
│                         page header, sticky "On this page" bar, theme toggle
├── components/           Tok (token chip) · Section · Canvas (centred specimen) · ThemeToggle
├── lib/                  url() for links · tokens.ts (reads tokens/generated/tokens.json)
├── pages/                index · foundations/* · components/<id> · llms.txt.ts · tokens.json.ts
└── styles/docs.css       all chrome CSS (docs- prefix)
```

## Recipes

- **Show tokens:** `group('color.text')` from `site/lib/tokens.ts` returns name, `cssVar`, tier,
  resolved value, hex and per-theme aliases. Render the specimen with an inline
  `style={`background-color: var(${t.cssVar})`}` and the name with `<Tok name={t.cssVar} />`.
- **Show the dark value on a light page:** wrap the specimen in an element with
  `data-theme="dark"` — tokens re-resolve inside it.
- **Show a pseudo-state statically:** `data-docs-state="hover|pressed|focus-visible"` on the
  component; the simulation rules live in `docs.css`.
- **Component page:** copy `pages/components/button.astro` — seven sections in order, data from
  `getEntry('components', id)`, `capabilities.json`, and `render(getEntry('a11y', id))` for
  Accessibility.

## Check

`npm run dev` → http://localhost:4321/goode-ds/. Look at the page in Auto, Light and Dark, at a
narrow width, and with the console open. `npm run build` must pass — it also validates the
frontmatter of every spec.
