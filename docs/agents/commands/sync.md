---
description: Record the session in the log, run the gates, commit
---

# /sync

1. **Gates.** `npm run check` and `npm run build`. Stop and report if either fails.
2. **Versions.** For every component touched this session: the version is identical in `<id>.md`,
   `<id>-a11y.md` and `capabilities.json`, and the spec's Changelog has a row for it.
3. **Changelog.** `CHANGELOG.md` → Unreleased lists every user-visible change of the session.
4. **Session log.** Add an entry at the top of the Sessions list in `docs/session-log.md`:
   date · what was done · decisions (with who decided) · Next. Keep the latest 5 entries; delete
   older ones. Move anything that outlives the session into Long-lived notes.
5. **Commit.** Stage the files by name, Conventional Commit message. Push only if the owner asks.
6. Report: what was committed, what is pending.
