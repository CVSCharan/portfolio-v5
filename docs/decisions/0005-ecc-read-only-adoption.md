# ADR 0005 — ECC adopted as read-only checklists

- **Status:** Accepted
- **Date:** 2026-12-28 (carried into S2)

## Context
ECC (`CVSCharan/ECC`) provides verification, security, postgres, e2e, frontend, deployment guidance.
Its hooks can execute commands on startup/tool events; installing could read checkouts or inherit env.

## Considered alternatives
1. Install ECC package/hooks globally — rejected: executable automation risk, unnecessary runtime dependency.
2. Ignore ECC — rejected: loses useful checklists.
3. Adopt pinned revision as read-only Markdown references; apply via native tools — chosen.

## Decision
- Pin `88e768f5966094ce7ee163d205ce61c0a566ae31` (v2.2.3).
- No package, hook, installer, MCP server, or postinstall entry.
- Use verification-loop, security-review, postgres-patterns, e2e-testing, frontend-patterns, deployment-patterns as checklists explicitly through native commands.
- Maintain local adoption standard in `docs/engineering/ecc-adoption-standard.md`.

## Consequences
- Positive: no supply-chain/runtime exposure; consistent review criteria; auditable pin.
- Negative: no automated ECC enforcement; manual checklist discipline required; upstream updates require re-review and re-pin.
