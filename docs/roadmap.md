# Roadmap

Status of shipped components lives in each spec's frontmatter and on the site's overview page —
not here. This file is what comes next.

## Foundations

| Item | State | Notes |
|---|---|---|
| Palette | Done | grey and blue around the reference: dial white (canvas) and dial ink (text); red/green status ramps still neutral |
| Typeface | Done | Manrope for headings (ADR 0006), IBM Plex Mono for reading (ADR 0005) |
| Own typeface "Goode Mono" | Idea | OFL fork of Plex Mono tuned towards PT Mono's shapes; separate repo; one-token swap |
| Shape and motion character | **Next** | Radius and motion values are still neutral placeholders |
| Figma Variables ↔ `tokens/src` sync | Planned | Export script + drift check, once the Figma library exists |
| Icon set (`icons/` + Icon component) | Planned | SVG sources, one size grid |
| Adaptive scaling modes (e.g. 100 / 130 / 150%) | Idea | Decide after the type scale is set |
| Visual regression (Playwright screenshots of the docs pages) | Idea | Once there are 3+ components |
| Publish to npm + Changesets | Idea | Only if another project outside GitHub installs needs it |

## Components

| Component | State | Notes |
|---|---|---|
| Button | Shipped (draft 0.1.0) | Reference implementation; icon slot next |
| Link | Planned | |
| Icon | Planned | Needs the icon set |
| Text field | Planned | |
| Checkbox · Radio · Switch | Planned | |
| Card | Planned | |
| Tag / Chip | Planned | |
| Dialog · Sheet | Planned | First user of `motion.surface` and `color.bg.overlay` |

## Composition (later)

Patterns (reusable blocks of components) and templates (screens) with a registry for agents —
after the core components exist.
