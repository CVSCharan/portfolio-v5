# ADR 0002 — Next.js 16.5.3 upgrade and scoped transitive overrides

- **Status:** Accepted (local S2 branch; remote main still 16.3.3 via PR #1)
- **Date:** 2026-12-29

## Context
Lockfile scan flagged critical advisories in Next.js image optimizer, `use cache` typed-array RCE,
`next/og` ImageResponse, plus transitive build deps (cross-spawn, mongodb, vite, hono, lodash, tar, etc.).
Portfolio imports `ImageResponse` in `app/api/og/project/v1/route.tsx`.

## Considered alternatives
1. Blanket `npm audit fix --force` — rejected: breaking jumps (e.g. mermaid 13) risk regressions.
2. Leave and mitigate at config — rejected: RCE advisories in used framework paths.
3. Targeted framework bump + scoped overrides for build-path transitives — chosen.

## Decision
- `next` + `eslint-config-next`: 16.3.3 → 16.5.3.
- Scoped `overrides` for Prisma/build transitives (postcss-selector-parser, @prisma/dev hono/node-server/valibot, chevrotain lodash, @vercel/nft, tar).
- Production findings: 41 → 2 low. Full tree: 48 → 18 (13 high + 3 moderate dev-only).

## Consequences
- Positive: all critical + high + moderate production advisories cleared; OG/image paths patched.
- Negative: 13 high + 3 moderate dev-only findings remain (hono/vite/cross-spawn/etc.); triaged as no production reachability, tracked as residual risk, not force-fixed.
- Recheck after any lock/registry change; keep lockfile synced (`package-lock.json` + `bun.lock`).
