# 0002. The docs site is built with Astro; the DS does not depend on it

- Status: Accepted
- Date: 2026-12-06

## Context

The DS ships CSS and tokens; it needs a documentation site that doubles as the showcase of its
visual language. Options considered:

| Option | Why not (or why) |
|---|---|
| Eleventy + Nunjucks | Static and simple, but no component model: specimens are copied between pages and pages grow huge |
| **Astro** | Static HTML with zero JS by default, components for specimens, typed content collections, MDX available |
| Storybook | The standard component workbench, but a tool rather than a showcase; large DS repos pair it with a separate site |
| Next.js | A full React app — more than a static docs site needs |
| Gatsby / Docusaurus / VitePress | Opinionated docs themes to fight against for a custom visual language |

## Decision

- The docs site is an Astro project with `srcDir: ./site`; it is a consumer of the DS, not part
  of it. `tokens/`, `components/` and `styles/` have no Astro dependency.
- Specs live next to their component and are read by the site as content collections with a
  schema, so a broken frontmatter fails the build.
- The Accessibility section renders the a11y spec itself, so the page cannot drift from it.
- `llms.txt` and `tokens.json` are build-time endpoints, generated from the same sources.

## Consequences

- The portfolio site can use the same stack and import the DS as a package.
- A Storybook can be added later next to the site if a component workbench is needed.
- Revisit if components move to a JS framework (Astro can host React/Svelte islands).
