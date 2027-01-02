# ADR 0003 — Single canonical production origin

- **Status:** Accepted (local S2 branch)
- **Date:** 2026-12-29

## Context
Live production sitemap advertised 33 localhost URLs (of 34) and robots referenced localhost.
Multiple aliases (www, apex, vercel.app) existed; canonical origin was inconsistent across
metadata, JSON-LD, OG, links, robots and sitemap.

## Considered alternatives
1. Infer origin from request headers / preview alias — rejected: spoofable, produces duplicate indexable origins.
2. Per-route hardcoding — rejected: inconsistent.
3. Single origin module with production constant, dev-only override — chosen.

## Decision
`lib/site-url.ts` exports `productionOrigin = "https://www.charan-cvs.dev"`.
`siteOrigin()` forces production origin when `NODE_ENV=production`; allows validated HTTPS/local
override only outside production; rejects credentials/paths/queries. `lib/og-url.ts`, `app/robots.ts`,
`app/sitemap.ts`, metadata and JSON-LD consume it. Sitemap indexes active projects + published posts
only (16 unique links in fixture).

## Consequences
- Positive: one canonical host; no localhost leak; hidden/draft content excluded; tested in `lib/site-url.test.ts` and `e2e/canonical.spec.ts`.
- Negative: previews intentionally emit production canonical (noindex/crawler restrictions on preview must be handled at platform/review level).
- Production live validation still required post-deploy.
