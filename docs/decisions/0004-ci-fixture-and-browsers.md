# ADR 0004 — CI uses local Postgres fixtures and three browsers

- **Status:** Accepted (S2 branch)
- **Date:** 2026-12-30

## Context
CI previously used a dummy `DATABASE_URL: postgres://mock:mock@localhost:5432/mock` and installed
only Chromium. Firefox could not start on local macOS arm64 (sandbox extension/framebuffer timeout).
Builds passed without a working DB; browser coverage was incomplete.

## Considered alternatives
1. Keep mock URL + Chromium only — rejected: does not exercise DB-backed routes; no Firefox evidence.
2. Keep debugging macOS Firefox — rejected: sandbox/host issue, not app; wastes cycles.
3. Provision real local Postgres service + fixture SQL; install chromium+firefox+webkit; precede E2E with a blank-page Firefox smoke probe on Linux — chosen.

## Decision
- GitHub Actions `services.postgres` (postgres:18) with test-only credentials; `prisma db init` + `e2e/fixtures.sql` (guarded to empty `portfolio_test` as `portfolio_local`, no neon.project_id).
- `npm audit --audit-level=moderate` gate; `npm ci --ignore-scripts`; Node 22; `timeout-minutes: 35`; `permissions: contents: read`.
- Install chromium/firefox/webkit; `firefox_smoke` step launches blank `data:` page before app E2E; Playwright config runs all three projects.
- Reduced-motion + `127.0.0.1` hostname; webServer timeout 240s; retries 1 in CI.

## Consequences
- Positive: CI exercises real DB-backed fixtures; Firefox qualified on supported Linux env; browser matrix in CI.
- Negative: CI longer (~3m1s job plus build); macOS Firefox remains locally blocked (documented, not app defect).
- Reliability: Firefox macOS timeout classified as infrastructure, not application incompatibility.
