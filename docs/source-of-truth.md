# Source of truth — layer by layer

Each layer has one owner. The other side reads it and catches up through a named path; it never
edits the owned thing by hand.

| Layer | Owner | Lives in | Catches up through | Checked by |
|---|---|---|---|---|
| Visual language — palette, type, shape, motion character | **Owner's design files** (Figma file: not set up yet) | `tokens/src/**` | Values copied into the DTCG sources; later a Figma Variables export | `tokens:validate` · contrast gate |
| Token output | **Generated** | `tokens/generated/*` | `npm run tokens:build` | `tokens:check` (CI) |
| Component visuals and variants | **Owner's design files** | `components/<id>/<id>.css` · spec §§ 2–4, 6–8 | Built from the design when the component is made | `capabilities:validate` |
| Component contract — axes, states, slots | **Repo** | `capabilities.json` | — | `capabilities:validate` |
| Behaviour and accessibility | **Repo** | spec § 5 · `<id>-a11y.md` | — | `spec-reviewer` · `a11y-reviewer` |
| Versions and history | **Repo** | spec frontmatter · spec changelog · `CHANGELOG.md` | — | `capabilities:validate` (versions agree) |
| Docs site and agent index | **Repo** | `site/` → `dist/` · `llms.txt` endpoint | — | `astro build` (schema) |

## Rules

1. A generated file is never edited by hand.
2. When the design leads (a new value, a new variant), the repo catches up through the path above.
   A value the design does not have is not invented in the repo — ask the owner.
3. When the repo leads (a behaviour, an a11y decision, a new motion token), the spec records it
   with the date; the design files get a follow-up.
4. What a machine can check, CI checks: a layer that gains a rule gains a gate in the same change.
