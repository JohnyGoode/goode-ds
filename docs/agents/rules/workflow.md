---
description: Session lifecycle, git discipline and the done-checklist
alwaysApply: true
---

# Workflow

## Session

- **Start:** read `docs/session-log.md` — Long-lived notes + the latest entry. Not the whole file.
- **End:** `/sync` — add a session entry on top (keep the latest 5; delete older ones, git has
  them), promote anything that outlives the session into Long-lived notes.

## Git

- **Branches:** component and token work goes on `feat/<name>` / `fix/<name>` and lands through a
  PR, so CI runs. Typos and docs may go straight to `main`.
- **Stage files by name** — never `git add -A` or `git add .`.
- **Commits:** Conventional Commits, imperative, ≤ 72 chars, scope = component or area:
  `feat(button): add icon slot`, `fix(tokens): raise text.tertiary contrast`.
- **Push only when the owner asks.** Merge with a merge commit.
- **Never edit generated files** (`tokens/generated/*`) — change the source and rebuild.

## Structural changes

A change to a rule of the system itself (a new tier, a naming scheme, the component API, the docs
stack) gets an ADR in `docs/adr/` in the same change. Read the existing ADRs first.

## Before saying "done"

- [ ] Re-read the request — is this what was asked?
- [ ] `npm run check` passes; `npm run build` passes
- [ ] No literal design values; token names in prose are chips
- [ ] Component changed → its CSS, spec, a11y spec, `capabilities.json` and docs page agree, and
      the version is bumped in all three files that carry it
- [ ] New colour pairing → row in `tokens/contrast.json`
- [ ] `CHANGELOG.md` updated (Unreleased); component changelog row added
- [ ] The page renders in light and dark without console errors
- [ ] Then summarise and ask the owner to confirm
