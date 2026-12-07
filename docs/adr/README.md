# Architecture decision records

One file per decision that shapes the system: why it is built this way, what was rejected, what
it costs. Records are append-only — a reversed decision gets a new record that supersedes the old
one, and the old one is marked `Superseded by NNNN`.

| # | Decision | Status |
|---|---|---|
| [0001](0001-record-architecture-decisions.md) | Record architecture decisions | Accepted |
| [0002](0002-docs-site-on-astro.md) | The docs site is built with Astro; the DS does not depend on it | Accepted |
| [0003](0003-dtcg-tokens-and-own-pipeline.md) | DTCG 2025.10 tokens in three tiers, built by a small own pipeline | Accepted |
| [0004](0004-component-structure-and-css-api.md) | Co-located component folders; class + data-attribute API; cascade layers; `gds` prefix | Accepted |
| [0005](0005-typography-system-font-and-plex-mono.md) | IBM Plex Mono for reading; scale, weight roles, fallbacks (headings part superseded by 0006) | Accepted |
| [0006](0006-accent-face-manrope.md) | Manrope chosen; its role superseded by 0007 | Accepted |
| [0007](0007-type-roles-manrope-body-plex-accent.md) | Roles swapped: Manrope for text, IBM Plex Mono as the accent | Accepted |

## Template

```markdown
# NNNN. Title

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context
What forces are at play.

## Decision
What we do.

## Consequences
What becomes easier, what becomes harder, what we will revisit and when.
```
