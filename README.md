# goode-ds

A personal design system: [DTCG](https://www.designtokens.org/) tokens in three tiers,
framework-agnostic component CSS with a machine-readable contract per component, and an
[Astro](https://astro.build) docs site.

> **Status:** structure in place. Colour is set — built around a white watch dial with blue print.
> Type is set — Manrope for headings, IBM Plex Mono for reading. Shape and motion are still
> neutral placeholders.

Docs: <https://johnygoode.github.io/goode-ds/> — redeployed on every push to `main`.

## Structure

```text
goode-ds/
├── tokens/
│   ├── src/                     DTCG 2025.10 sources — the only place values are written
│   │   ├── primitive/           raw palette (OKLCH), font families/weights, durations, easings
│   │   ├── semantic/            colour roles (*.light / *.dark), space, shape, type, shadow, motion
│   │   └── component/           values specific to one component
│   ├── contrast.json            colour pairs checked in every theme (build gate)
│   ├── scripts/                 validate.mjs · build.mjs · lib.mjs (no dependencies)
│   └── generated/               tokens.css · tokens.json — never edit by hand
├── components/
│   ├── capabilities.schema.json the contract format
│   └── button/                  button.css · button.md · button-a11y.md · capabilities.json
├── styles/                      gds.css (bundle + layers) · fonts.css (@font-face) · base.css (opt-in defaults)
├── fonts/manrope/               Manrope variable WOFF2 subsets (built from the official font) + OFL.txt
├── fonts/ibm-plex-mono/         IBM's official Plex Mono variable WOFF2 + OFL.txt (unmodified)
├── site/                        Astro docs site (pages, layout, docs components, docs.css)
├── tools/                       validate-capabilities.mjs
├── docs/
│   ├── agents/                  agent docs: rules, skills, commands, subagents (CLAUDE.md → here)
│   ├── adr/                     architecture decision records
│   ├── source-of-truth.md       who owns which layer
│   ├── roadmap.md               what comes next
│   └── session-log.md           working memory between sessions
├── AGENTS.md · CLAUDE.md        → docs/agents/agents.md
└── CHANGELOG.md
```

## Commands

```bash
npm install
npm run dev                 # docs at http://localhost:4321/goode-ds/
npm run check               # every gate (also runs on pre-commit and in CI)
npm run tokens:build        # regenerate tokens/generated after editing tokens/src
npm run build               # tokens + static site into dist/
```

| Gate | Catches |
|---|---|
| `tokens:validate` | invalid DTCG values, broken or cyclic aliases, wrong tier direction, light/dark mismatch, contrast below the minimum |
| `tokens:check` | committed `tokens/generated` out of date |
| `lint:css` | hex, colour functions, length units, raw `transition` / `font-family` in any stylesheet |
| `capabilities:validate` | a component's contract, CSS, specs, tokens, bundle and docs page disagreeing |

## Using it

```bash
npm install github:JohnyGoode/goode-ds
```

```css
@import "goode-ds/gds.css";       /* tokens + base + components */
```

```html
<button class="gds-button" data-variant="secondary" data-size="l">Cancel</button>
```

Theme with `data-theme="light" | "dark"` on any element; without it the OS preference applies.
Everything sits in the cascade layers `gds.tokens`, `gds.base`, `gds.components`, so unlayered app
CSS overrides it without `!important`.

## Working on it

Agents start at [`AGENTS.md`](AGENTS.md). Humans: [`docs/agents/README.md`](docs/agents/README.md)
explains the agent docs; [`docs/adr/`](docs/adr/) explains why things are the way they are.
