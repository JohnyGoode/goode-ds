# Agent documentation system

**Agents:** read `agents.md` (= `CLAUDE.md` = `AGENTS.md`), not this file. This page explains the
system to humans.

## One source, many entry points

```text
CLAUDE.md          → docs/agents/agents.md
AGENTS.md          → docs/agents/agents.md
.claude/rules      → docs/agents/rules
.claude/skills     → docs/agents/skills
.claude/commands   → docs/agents/commands
.claude/agents     → docs/agents/subagents
```

Edit files under `docs/agents/`; every tool that reads `CLAUDE.md`, `AGENTS.md` or `.claude/`
sees the change through the symlinks.

## Context budget

| Layer | Loaded |
|---|---|
| `agents.md` | Always — keep it a thin map |
| `rules/*.md` with `alwaysApply: true` | Always — short invariants only |
| `rules/*.md` with `paths:` | When a matching file is touched |
| `skills/*/SKILL.md` | On demand, matched by its description |
| `skills/*/reference/*` | From inside a skill, when needed |

Facts that a machine can check belong in a validator, not in a rule: a rule says *why*, the gate
makes sure. Every rule here points at the gate that enforces it.

## Adding things

- **Rule** — `rules/<name>.md` with frontmatter `description` + `alwaysApply` or `paths`/`globs`; add its row to `agents.md`.
- **Skill** — `skills/<name>/SKILL.md` with `name` + `description` (the description is the trigger); add its row to `agents.md`.
- **Command** — `commands/<name>.md`.
- **Subagent** — `subagents/<name>.md` with `name`, `description`, `tools`.
