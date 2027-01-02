# Architecture overview

## Application
- Next.js 16 App Router; public routes statically rendered with ISR for project/blog detail.
- Admin is layered-protected (`proxy.ts` → server session → `requireAdmin()`).
- API: `/api/chat` (RAG stream), `/api/analytics/pageview` (same-origin ingest), `/api/og/project/v1` (ImageResponse).

## Data
- PostgreSQL via Prisma 8 contract-first (`src/prisma/contract.prisma`).
- 13 models: Admin, User, Project, Experience, Skill, Education, BlogPost, Certification, Language, VolunteerWork, PageView, ResumeSection, ResumeSettings.
- Optional pgvector `portfolio_embeddings` table for RAG (not present in configured production DB).

## Environment isolation
- `lib/database-url.ts` enforces environment-specific DB targets (local/CI/preview/production).
- `lib/site-url.ts` fixes the canonical production origin.

## Key flows
- Request → proxy/route → server component/data query → rendered page.
- Admin write → server action (zod) → `revalidatePath`.
- Chat request → rate limit → embed query → pgvector similarity → LLM stream; explicit insufficient-context fallback when retrieval unavailable.

See `decisions/` for ADRs and `audits/` for deeper review.
