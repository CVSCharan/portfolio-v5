# Security controls and risk register

## Controls in place
- **Database isolation:** `lib/database-url.ts` fail-closed URL guard + pinned production compute hash (`lib/production-compute.ts`).
- **Origin policy:** `lib/site-url.ts` fixed production origin; no header inference.
- **Auth:** NextAuth credentials + bcrypt; `proxy.ts` optimistic redirect; server-side session check; `requireAdmin()` on mutating actions.
- **Rate limiting:** Upstash when configured; bounded in-memory fallback (not globally enforced across serverless workers).
- **Dependency gate:** `npm audit --audit-level=moderate`; Next.js 16.5.3; scoped overrides.
- **CI security:** `permissions: contents: read`; test-only fixture credentials; `npm ci --ignore-scripts`.
- **ECC:** read-only checklists only; no executable install.

## Residual risk register

| ID | Risk | Likelihood | Impact | Status | Mitigation / owner |
|---|---|---|---|---|---|
| R1 | Production DB identity unverified | Medium | High | OPEN | Neon owner read-only runtime observation (S2-C) |
| R2 | 13 high + 3 moderate dev-only npm advisories | Low | Low-Med | OPEN | Triaged, no prod reachability; monitor; patch selectively |
| R3 | Historical cross-project write investigation incomplete | Medium | High | OPEN | Trading owner log/snapshot review |
| R4 | Live SEO not re-validated in production | Low | Medium | OPEN | Verify post-deploy |
| R5 | Vercel preview deployment failing | Med | Med | OPEN | Investigate pipeline |
| R6 | Production provider/owner role privilege | Low | Medium | OPEN | Privilege reduction target |

Never store credentials or connection strings here.
