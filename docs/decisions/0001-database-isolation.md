# ADR 0001 — Database URL isolation guard

- **Status:** Accepted (local; production verification blocked)
- **Date:** 2026-12-29 (S1), carried into S2

## Context
A local `.env` pointed at the separate trading checkout's Neon compute (P0 incident, contained
2026-12-28). Historically a single shared database value could route portfolio tooling to an
unrelated project. Need fail-closed enforcement and environment isolation.

## Considered alternatives
1. Convention only (documentation) — rejected: not enforced, easy to regress.
2. Runtime guard rejecting unapproved targets before ORM/CLI construction — chosen.
3. Cloud-only network policy — insufficient alone; local/CI paths still need guard.

## Decision
`lib/database-url.ts::portfolioDatabaseUrl(usage)` validates the URL before any DB client is built:
- allows loopback `portfolio_dev`/`portfolio_test` with role `portfolio_local` (CI restricts to `/portfolio_test`, no `VERCEL_ENV`);
- production only for `app` usage: `/neondb`, `neondb_owner`, TLS `require`/`verify-full`, and hostname matching pinned compute in `lib/production-compute.ts` (SHA-256 `5d1e9a57…`);
- preview requires explicit distinct `PORTFOLIO_PREVIEW_HOST`; maintenance denied on prod/preview;
- rejects unlisted libpq query options, credentials in URL echo, and remote local-looking hosts; never logs the URL.

## Consequences
- Positive: unapproved/cross-project targets refused without leaking secrets.
- Negative: production compute rotation requires updating the hash; CI/E2E require explicit local Postgres; owner role still privileged (reduction pending).
- Residual: URL check cannot validate forwarding, custom DNS, CLI override flags, or separate SQL clients.
