# Remediation roadmap and release controls

Reviewed 2026-12-28 UTC · Local branch `fix/portfolio-env-isolation-and-canonical-seo` · Deployed baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`

**Current state: local remediation tested. Hold production.** The Vercel deployment at `99ae9364ea` is the observed baseline. The branch contains the owner’s prior uncommitted redesign and local fixes. Review the exact diff before opening a PR. No new deployment, push or production variable update was made during remediation.

| Priority | Owner | Next action | Exit evidence |
|---|---|---|---|
| P0 containment | Portfolio owner | Keep the loopback DB and fail-closed guard. Review developer shells, overrides and ignored scripts. | Runtime, CLI and maintenance refuse remote or unrelated targets locally. Completed on this machine. |
| P0 historical impact | Trading DBA | Request retained provider logs for the exposure window and compare table history to an authorized point-in-time snapshot offline. | Written disposition distinguishing confirmed, excluded and unknowable impact. Separate approval for recovery or credential rotation. |
| P0 dependencies | App maintainer | Triage the two image advisories first, then remaining critical paths. Update and pin Next.js and compatible tooling on a separate branch. | Fresh lockfile review, clean install, signed package verification, fresh dependency scan, no unexplained critical paths, OG/image and screenshot regression passes. |
| P1 SEO | Portfolio owner | Review the local origin, sitemap, crawler rules, dynamic metadata, shared links and regression tests. | Every eligible clean-preview URL resolves with the intended canonical, no localhost or draft exposure and no duplicate indexable origin. |
| P1 cutover | Release owner | Match deployment SHA to an uncached DB query and confirm branch/project in private diagnostics. Verify preview DB role and scope separately. | Release receipt proves actual runtime routing. Current metadata alone is insufficient. |
| P1 usability | QA | Retry Firefox in a clean supported environment. Check keyboard, screen reader, contrast, 200% zoom and axe incomplete items. | Signed QA sheet, backed by reproducible screenshots. Correct broken states before release. |
| P1 services | App owner | Confirm contact delivery, admin authorization and the chat product requirement. Throttle centrally. | Staging verification with controlled recipients and approved sandbox provider keys. No production test data. |
| P2 RAG | App and data owners | Decide whether to support retrieval. If enabled, review the historical migration and propose a small independent schema patch with synthetic vectors. | Test dimension, visibility, refresh, deletion, failure handling and cost ceiling on a disposable copy. Approval before table changes, branch creation or paid indexing. |
| P2 performance | Frontend | Profile the home page's largest paint, font loading, and client JS. | Three or more comparable runs plus real-user measurements after a separately approved release. |

## Local verification sequence

Use a clean checkout carrying the intended branch changes, PostgreSQL with a freshly created **portfolio_test** database owned by **portfolio_local**, and a shell scoped to that isolated test role. Keep all service keys empty, use a disposable NextAuth test secret and ensure no dev server owns Playwright's port. CI uses an ephemeral PostgreSQL service. Never run seed scripts as a substitute for the synthetic fixture.

```sh
npm ci
npm run contract:emit
npx --no-install prisma db init --yes
psql -X -v ON_ERROR_STOP=1 "$DATABASE_URL" -f e2e/fixtures.sql
npx --no-install prisma db verify
npm run lint
npx tsc --noEmit
npm test
npx playwright install chromium webkit
npx playwright test --project=chromium
npm audit --omit=dev
npm audit signatures
```

For a workstation, supply `DATABASE_URL` privately using the separate test role and database before executing the sequence. Confirm the target through SQL first. A local `db init` can update `migrations/app/refs/db.json`. Perform initialization in a temporary clean test copy, inspect generated differences and keep generated ref changes out of the release. The extra engine matrix, axe and Lighthouse checks were run separately. The checked-in project executes Chromium by default. GitHub-hosted CI is pending.

## Approval and rollback

1. Split or review inherited edits before staging. Inspect both tracked and untracked changes. Confirm no database strings, backups, temporary captures, environment files or generated workspace state are staged. Exclude unrelated scripts and redesign changes unless explicitly included by the owner.
2. Prepare a protected PR and clean preview only after authorizing that remote step. Check test DB, preview DB and production DB use different identities. Confirm Vercel system environment exposure and exact pooled host, username, TLS mode and database for the guard. Authorization for this audit does not authorize a production build or environment write.
3. On approval, configure only the public site origin described in [cutover verification](production-cutover-verification.md) and release the reviewed SHA once. Do not change database, auth or aliases as a side effect of the SEO patch. Verify the canonical root, robots, all sitemap locations, active projects, drafts, admin protection, screenshot behavior with an approved account, résumé print and private DB evidence. Re-submit the sitemap only after approval for that action.
4. Stop for redirects to unexpected hosts, wrong DB identity, SQL contract errors, missing project links, failed auth, indexing regressions or a blank résumé. Restore the last approved deployment that has a verified portfolio binding. If the remediation deployment fails, the baseline may serve as a temporary rollback only after independently confirming its database target. Restore any changed SEO variable to its recorded state using the approved procedure. Avoid routing traffic to an older deployment that used the trading database.
5. Roll back local source with a reviewed reverse patch or a clean checkout after saving current work. Keep local database isolation in place. Stop the private local cluster only if needed. No production database rollback accompanies SEO changes.

## Links

[Production gates](production-cutover-verification.md) · [Database isolation](database-isolation.md) · [Application audit](ecc-comprehensive-audit.md) · [ECC adoption review](ecc-installation-review.md) · [Engineering policy](../engineering/ecc-adoption-standard.md)

### Branch controls and scope

Local Git created the remediation branch without rewriting the original 12-commit history. The working tree inherited local portfolio and design edits. The earlier source included an active-only sitemap query and additional public routes, both absent from the live version. Preserve those dependencies in the release diff. Ensure `lib/public-projects.ts`, `lib/portfolio-records.ts` and their dependent components are included if the design is selected. Audit the ignored maintenance helpers individually. Two unrelated docs have pre-existing trailing spaces. Review them separately. Stage only specific approved files and use the source hash manifest for comparison.
