# Changelog

All notable changes to goode-ds. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Components carry their own semver in their spec; this file records changes across the system.

## [Unreleased]

### Changed

- Palette built around the owner's reference — a white watch dial with blue print. `grey.50` is
  the sampled dial white (`#f0f2f4`, the light canvas), `blue.800` the sampled dial ink
  (`#1d3658`, primary text). The `accent` primitive ramp is now `blue`; shadows and the light
  scrim are tinted with the ink (`alpha.ink-*`). Dark theme = the blue dial: navy canvas,
  dial-white text, a white primary control. All 28 contrast pairs pass (ink on dial white 10.9:1).

### Added

- Token pipeline: DTCG 2025.10 sources in three tiers (primitive · semantic · component),
  light and dark themes, `tokens.css` + `tokens.json` output, validation with a contrast gate.
- Placeholder foundations: OKLCH palette, semantic colour roles, 4px space scale, radius, borders,
  focus ring, eleven text styles, three shadow levels, five named transitions.
- Button 0.1.0 (draft): primary / secondary, sizes s / m / l — CSS, spec, a11y spec, capabilities
  contract.
- Docs site on Astro: overview, Colors, Typography, Spacing & shape, Elevation, Motion, Button,
  `llms.txt`, `tokens.json`, light/dark/auto theme switch.
- Gates: `tokens:validate`, `tokens:check`, `lint:css` (Stylelint token rules),
  `capabilities:validate`; pre-commit hook; CI; GitHub Pages deploy on every push to `main`.
- Agent docs: `AGENTS.md` / `CLAUDE.md`, rules, skills, `/sync`, spec and a11y reviewers; ADRs.
