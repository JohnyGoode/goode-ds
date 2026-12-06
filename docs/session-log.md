# Session log

Agents read **Long-lived notes** and the **latest** session only. Keep the latest 5 sessions;
delete older ones (git keeps history).

## Long-lived notes

- Personal project of the owner (GitHub `JohnyGoode`). Public repository: never commit employer
  material — no code, tokens, fonts, icons, specs or names from work projects.
- Working name `goode-ds`, prefix `gds` (classes and `--gds-*`). Renaming: search-and-replace +
  `PREFIX` in `tokens/scripts/lib.mjs` + `base` in `astro.config.mjs`.
- All visual values are placeholders until the owner defines the visual language.
- The owner writes in Russian; replies in Russian, repo content in English.
- The portfolio site (`JohnyGoode/portfolio`) is meant to consume this DS as a package.

## Sessions

### 2026-12-06 — Scaffold

- Repository created with the full structure: DTCG token pipeline (three tiers, light/dark,
  contrast gate), Button as the reference component with spec, a11y spec and capabilities
  contract, Astro docs site (overview, five foundation pages, Button page, `llms.txt`,
  `tokens.json`), agent docs (rules, skills, `/sync`, reviewers), ADRs 0001–0004, CI.
- Decisions (owner): separate repo from the portfolio; Astro for the docs site; working name
  `goode-ds`.
- GitHub Pages deploy workflow exists but runs manually until Pages is enabled in the repo
  settings.

**Next**

1. Define the visual language: palette, typeface, radius character, motion character — then
   replace the placeholders.
2. Enable GitHub Pages and switch the deploy workflow to run on push.
3. Button: icon slot; then Link and Icon.
