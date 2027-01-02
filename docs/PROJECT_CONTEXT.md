# Portfolio v5 — Project Context

Persistent knowledge for any engineering agent or session. Kept concise; details are linked, not duplicated.

## Product

Personal portfolio for CVS Charan (full-stack engineer): database-driven marketing site,
project case studies, blog, résumé (screen + print), credentials, admin CMS, and an optional
RAG chatbot. Live canonical host: `https://www.charan-cvs.dev`.

## Repository topology

| Path | Role |
|---|---|
| `portfolio-client-v5` (this repo, GitHub `CVSCharan/portfolio-v5`) | Next.js app, Prisma contract, CI |
| Working branch for S2 | `fix/portfolio-s2-qualification` (PR #1, draft) |
| Deployed baseline | `main` = `99ae9364eab8a49f6bd2e91a7e89330c8387041a` (Vercel production) |

## Stack

- Next.js 16 App Router (local S2 branch: 16.5.3; remote main: 16.3.3), TypeScript, Tailwind v4, Framer Motion
- PostgreSQL (Neon) with pgvector; Prisma 8 contract-first (`src/prisma/contract.prisma` is source of truth)
- NextAuth credentials (bcrypt, JWT), Vercel deployment
- Tests: Vitest + Testing Library, Playwright (chromium, firefox, webkit), axe
- AI: LangChain.js + Gemini (`GOOGLE_AI_API_KEY`), optional Upstash rate limiting

## Application architecture

- `app/(public)/*` — statically rendered public routes; ISR on `/projects/[slug]`, `/blog/[slug]`
- `app/(admin)/*` + `proxy.ts` — optimistic cookie redirect, server-side session check, `requireAdmin()` on every server action
- `app/api/` — chat (RAG), analytics pageview ingest, OG image generation (`next/og` ImageResponse)
- `components/` — public/client components; `lib/` — shared helpers (origin policy, DB URL guard, rate limit, motion)

## Database architecture and environment isolation

Connection policy is enforced in `lib/database-url.ts` (`portfolioDatabaseUrl()`), using the pinned
production compute hash in `lib/production-compute.ts`:

| Environment | Allowed destination | Control |
|---|---|---|
| Local development | `portfolio_dev` on loopback | role `portfolio_local`, no `VERCEL_ENV` |
| CI / E2E | disposable `portfolio_test` on loopback | `CI` restricts to `/portfolio_test`; `e2e/fixtures.sql` |
| Preview | dedicated Neon preview compute | explicit `PORTFOLIO_PREVIEW_HOST`, non-production |
| Production | pinned pooled compute, `/neondb`, TLS required | app usage only; maintenance blocked |

A local `.env` previously pointed at the separate trading checkout's Neon compute (P0 incident,
contained 2026-12-28). Historical impact on Groww remains unverified — see
[audits/database-isolation.md](audits/database-isolation.md).

## External integrations

Google AI (chat + embeddings), Upstash Redis (optional rate limit), Resend (contact email),
Microlink (project screenshots). All are optional; CI uses fixtures and no real keys.

## Deployment topology

Vercel project `portfolio-v5`; canonical `www.charan-cvs.dev` (200), apex 307→www, Vercel aliases.
Production runtime database identity is **unverified** (`verifiedProcessTarget: false`) — gate G3 / Workstream C.

## Engineering conventions

- Contract-first Prisma; never hand-edit `contract.json` / `contract.d.ts`
- Origin policy lives in `lib/site-url.ts` (`productionOrigin` fixed in production)
- Conventional commits; branch per change; PR required
- Definition of Done: code + tests + security/ECC + acceptance + evidence + docs + reconciled progress (see AGENTS.md)

## Security constraints

- Never commit credentials, tokens, connection strings, or production row data to docs
- Do not run production migrations, seeds, or destructive queries from local sessions
- Production remains NO-GO until S3 release acceptance and owner approval
- ECC adopted as read-only checklists at pin `88e768f5966094ce7ee163d205ce61c0a566ae31`; no executable install

## Key architectural decisions

| ADR | Decision |
|---|---|
| [0001](decisions/0001-database-isolation.md) | Fail-closed database URL guard + pinned production compute |
| [0002](decisions/0002-dependency-upgrade-next-16-5.md) | Next.js 16.3.3 → 16.5.3 and scoped transitive overrides |
| [0003](decisions/0003-canonical-origin.md) | Single canonical production origin module |
| [0004](decisions/0004-ci-fixture-and-browsers.md) | CI runs local Postgres fixtures; three browsers |
| [0005](decisions/0005-ec-read-only-adoption.md) | ECC adopted as read-only checklists |

## Known technical debt

- Production MySQL/Neon owner role privilege reduction pending; retrieval table missing on production
- 13 high + 3 moderate development-only npm advisories triaged, not all patched
- Vercel preview deployment currently fails (separate from CI); investigate before preview SEO sign-off
- Content duplicates exist in the configured database (education/experience/skills) — seed hardened; live cleanup pending branch test

## References

- Sprints: [sprints/](sprints/) · Handoffs: [handoffs/](handoffs/)
- Audits: [audits/](audits/) · Testing: [testing/](testing/) · Security: [security/](security/) · Deployment: [deployment/](deployment/)
- GitHub PR #1: https://github.com/CVSCharan/portfolio-v5/pull/1
