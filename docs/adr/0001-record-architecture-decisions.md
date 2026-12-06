# 0001. Record architecture decisions

- Status: Accepted
- Date: 2026-12-06

## Context

A design system lives for years and is edited by people and agents who were not there when its
rules were set. Without the reasons, a rule looks arbitrary and gets "simplified" away.

## Decision

Every decision that changes a rule of the system — a tier, a naming scheme, the component API,
the docs stack, a gate — is recorded in `docs/adr/` in the same change, using the template in
`docs/adr/README.md`.

## Consequences

- Agents read the ADRs before a structural change (`docs/agents/rules/workflow.md`).
- Small, reversible choices (a token value, a page layout) do not need a record.
