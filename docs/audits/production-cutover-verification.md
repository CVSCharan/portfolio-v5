# Production cutover verification

Reviewed 2026-12-28 UTC · Local branch `fix/portfolio-env-isolation-and-canonical-seo` · Deployed baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`

**Release decision: hold.** Vercel’s current release is Ready. The current public sitemap advertises 33 localhost URLs. The working branch corrects that defect in an isolated production-mode build. Its existing redesign edits require separate review. This audit did not push, change production settings, move a domain or run a production migration.

## Release evidence

Vercel project `portfolio-v5`, deployment `dpl_EneQgxNeTE41E9ictJa6V7yi8XMY`, state `READY`, target `production`. Its Git SHA matched local HEAD and origin/main at the start of remediation. [Baseline commit](https://github.com/CVSCharan/portfolio-v5/commit/99ae9364eab8a49f6bd2e91a7e89330c8387041a). G1 below covers the tested source snapshot, including local edits that predate this audit. A clean build of a future PR must repeat it.

| Gate | Result | Acceptance evidence |
|---|---|---|
| G1 Source and build | PASS | Next build, strict typecheck, ESLint, unit and contract checks passed locally. |
| G2 Active deployment | PASS | Vercel target, Ready state and full Git SHA agreed. |
| G3 Database identity and runtime | BLOCKED | Intended production branch confirmed directly. The current process’s effective database has no independently verified identity signal. |
| G4 Routing and canonical configuration | FAIL | Five aliases reconciled. Canonical www served localhost SEO references on public GET. |
| G5 Regression | PASS | 38 Playwright tests and 65 matrix checks on isolated fixtures across Chromium and WebKit. Firefox startup and manual checks remain open. |
| G6 ECC adoption review | PASS | Read-only, pinned checklist review. No package, hooks, installer or MCP registration. |
| G7 Application audit | PASS | Findings and triage recorded, including critical dependency advisories. |
| G8 Documentation | PASS | Five requested reports, incident supplement and evidence packet prepared. |
| G9 Cross-project isolation | BLOCKED | Local isolation passed. Groww lacks a usable historical statement ledger for closing the investigation. |
| G10 Remediation release | BLOCKED | Dependency fixes, clean release diff, runtime proof, incident disposition and user approval required. |

## Domain inventory

The previous four-domain check counted two custom names and two Vercel aliases. The deployment currently has a fifth alias. The table uses direct GETs with automatic redirects disabled.

| Host | HTTP | Observation |
|---|---:|---|
| `portfolio-v5-eta.vercel.app` | 200 | Public Vercel alias, check canonical output |
| `portfolio-v5-cvs-charans-projects.vercel.app` | 302 | Vercel access redirect, destination content untested |
| `portfolio-v5-git-main-cvs-charans-projects.vercel.app` | 302 | Vercel access redirect, destination content untested |
| `charan-cvs.dev` | 307 | Redirect to canonical www host |
| `www.charan-cvs.dev` | 200 | Canonical public deployment |

The canonical hostname returned HTTP 200 for the homepage and the ten additional paths in the evidence, including the login screen. An absent project returned 404. URL availability cannot establish which database served a cached page. No production login, form submission or screenshot regeneration was performed.

## Database and runtime

The SQL check verified the pooled host against the approved Neon target before connecting. Server settings identified project `twilight-leaf-01001166`, branch `br-twilight-pine-bizunuj8`. The transaction was read-only. Counts were 13 public tables, 23 projects (22 active and 10 featured), 61 skills, 73 distinct skill-category links across 11 categories, 3 education records, 6 experiences and 3 posts. Both screenshot columns exist. Vector extension present, retrieval table absent.

The sensitive production database setting was updated before the observed deployment. Environment metadata cannot reveal a sensitive value or establish the database that served a specific request. G3 requires a private runtime trace or provider query correlation matching both Neon IDs and this deployment. Inspect uncached reads with an approved internal diagnostic trace. Keep identifiers and connection details off public API responses.

## Canonical configuration

| Check | Live baseline | Isolated local build after edits |
|---|---|---|
| Sitemap | 34 entries, 33 on localhost, 23 project entries. Lab and credentials missing. | 16 unique URLs from 10 static routes, five active fixtures and one published article. Hidden project and draft excluded. |
| Robots | Localhost sitemap reference | Exact `https://www.charan-cvs.dev/sitemap.xml` |
| Canonicals | Local fallback confirmed on the representative local baseline | All 16 destinations returned 200 with matching canonical and Open Graph URL, including root URL normalization |
| Invalid documents | Missing project returned 404 | Missing route, inactive project and draft returned 404 |

Counts reflect different inputs. Prove origin, status and content eligibility on each release, independent of row totals. Configure **Production** `NEXT_PUBLIC_SITE_URL=https://www.charan-cvs.dev` with no trailing slash on approval, then rebuild. Keep the separately verified authentication setting scoped to its own environment. No additional production variable is required for SEO. The production origin is pinned to this exact HTTPS host in a production build. A change of canonical domain requires updating the trusted origin in `lib/site-url.ts`, tests and hosting configuration. Preview requests should stay protected. Do not assign canonical authority to a deployment alias.

The current site’s SEO defects remain live. See [database incident](database-isolation.md), [test report](ecc-comprehensive-audit.md) and [release gates](remediation-roadmap.md).
