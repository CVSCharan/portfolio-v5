# Portfolio application and regression audit

Reviewed 2026-12-28 UTC · Local branch `fix/portfolio-env-isolation-and-canonical-seo` · Deployed baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`

**Hold the next deployment.** The working branch passed the local build and the final browser regression suite. The security scan and database investigation require follow-up. Review the active build separately from this workspace, which initially contained 54 tracked edits and 14 untracked entries. The local remediation ran on a snapshot of those edits. The release branch must include the files it references. No synthetic tester used a production login.

## Verification record

| Local check | Evidence |
|---|---|
| Production-mode app | Next.js build passed on the isolated PostgreSQL contract, 34/34 generated pages. Missing public origin previously emitted localhost. An empty value previously failed to parse. |
| Application checks | ESLint pass, TypeScript no emit pass, six Vitest files and 35 passing tests. The local dev and fixture schemas passed Prisma verification. |
| Initial suite | 34/36. Two serious axe failures on experience labels/timeline and Lab fallback tile contrast. |
| First correction | 37/38. Axe blockers cleared. The new canonical assertion compared the two equivalent serialized spellings of the root URL. It now resolves both as URLs. |
| Final Playwright | 38/38 Chromium tests passed. Includes visit, filter, navigation, sitemap and robots, canonical and Open Graph coverage, 404, API boundaries, keyboard, contact and admin checks. |
| Extended matrix | 65/65 browser, width and route combinations. No horizontal overflow, unexpected browser runtime errors or failed same-origin responses in this matrix. |
| Accessibility | 39 automated axe scans in Chromium, zero reported tagged violations. 24 scan instances had at least one incomplete rule. Human review remains required. |
| Admin | Anonymous access redirected. Invalid credentials returned a generic response. A temporary synthetic admin signed in, loaded protected projects and exercised the screenshot server action. The mocked capture URL and timestamp reached PostgreSQL and were cleared locally, along with the temporary admin. |
| Delivery and hardware | No credentials for real mail, model calls or screenshot services entered the fixture build. Chromium and WebKit ran. Firefox timed out on initial launch and retry. VoiceOver, actual iOS Safari, hardware printers and field metrics remain untested. |

### Browser matrix and evidence

`/` · `/about` · `/projects` · `/skills` · `/experience` · `/resume` · `/contact` · `/blog` · `/lab` · `/credentials` · `/admin/login` · `/projects/local-test` · `/blog/test-post`

Chromium used 1440 × 960 and 390 × 844 in light mode plus 820 × 1100 in dark mode. WebKit used desktop light and phone dark. Axe-core scanned every Chromium view against WCAG tags covering 2.0, 2.1 and 2.2 AA. Three viewport sizes do not establish full compliance. Manually assess focus order, zoom, alternative text quality, layout under font override and the incomplete review items.

The first correction exposed an unnamed fallback card link in Lab. A mobile article table-of-contents toggle also lacked a name and state. The updated version gives the card an accessible name, improves text contrast, exposes the mobile toggle's name and state and retains keyboard navigation. The E2E suite covers focus return for the assistant, mobile navigation and terminal. Contact form checks exercised validation and fake delivery. The résumé produced a visible 129,661-byte Chromium PDF containing the synthetic work record. The mobile screenshot shows the heading and download action. Screenshot pairs cover home, project archive and résumé before the edits and on final mobile and desktop. These are local snapshots with synthetic content.

The fixture sitemap had sixteen unique links. Each returned 200. Every tested public document matched the expected canonical and Open Graph address. Inactive project and draft article URLs returned 404. Unknown project status tests passed for browser and bot user agents. Unauthenticated admin requests redirected to login. Session/provider endpoints responded, invalid chat returned 400, a cross-origin analytics request returned 403 and a bot request returned 200. External provider behavior and end-user delivery were intentionally outside this run.

### Lighthouse lab samples

| Route | Performance | Accessibility | Best practices | SEO | LCP ms | CLS | TBT ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| / | 96 | 100 | 100 | 100 | 2774.93 | 0 | 44 |
| /projects | 98 | 100 | 100 | 100 | 2408.59 | 0 | 14 |
| /resume | 99 | 100 | 100 | 100 | 2257.8 | 0 | 11 |

Local Lighthouse lab samples against a production build with synthetic content. Network and cache behavior will differ on real devices. The home LCP was the slowest sample. Prioritize the hero's font and element timing, reduce below-fold JavaScript, then repeat at least three runs per target with a cold cache. No field INP was measured. TBT is a lab indicator. Obtain field LCP, CLS and INP at the 75th percentile after an approved rollout.

## Engineering findings

| Priority | Surface | Evidence and action |
|---|---|---|
| P0 | Dependency security | Lockfile scan flagged Next.js and its OG/image paths. The portfolio imports ImageResponse in `app/api/og/project/v1/route.tsx` and takes URL parameters. Upgrade to a supported, patched release in a dedicated local change, bound OG input lengths and rerun build, image, auth and route checks. Presence in the graph does not establish reachability of every advisory. |
| P0 | Database isolation | Wrong local project reference confirmed and replaced. Branch-specific validation blocks unsafe local targets. No portfolio-only signatures found on the trading branch. Historical writes remain unknown. [Incident report](database-isolation.md). |
| P1 | Canonicals and search discovery | Verified localhost output in production. One canonical origin now drives metadata, JSON-LD, OG image URLs, links, robots and sitemap. The working tree includes Lab and credentials and restricts active projects and published posts. Hidden data and missing slugs tested. Production approval still required. |
| P1 | Application security | Reviewed cookie-based proxy, server session checks, credential throttling and explicit admin guards. The login route now restricts its callback to an admin path. Review session revocation on owner changes, per-record authorization and redirect regression tests. Authenticated write checks used a temporary local identity only. |
| P1 | API and privacy | Request origin, malformed chat and anonymous endpoints received contract tests. Upstash is optional. A process-local fallback cannot enforce a global quota across serverless workers. Validate forwarded identity with the hosting provider. Contact debug logging includes message content when mail configuration is absent. Prevent PII logging and avoid reporting a production email as sent until the provider accepts it. |
| P1 | Content and browser security | Published-only article tag queries avoid draft leakage. Markdown rendering uses sanitization. The current CSP still allows broad script sources and inline evaluation. Prepare a report-only, nonce-compatible policy in an approved preview, then test admin and rendering. Reject private, credentialed and non-web demo URLs before sending data to the capture vendor. |
| P2 | Architecture and SQL | Next App Router, server actions and contract-backed reads are a viable fit. Some archive/tag paths fetch every article before slicing. Bound page size and query at the database, deduplicate requested fields and measure before adding indexes. Review duplicated résumé queries and selective invalidation. Avoid an unnecessary runtime tool dependency. |
| P2 | Deployment and tests | A dummy DB URL in CI did not guarantee a working build. The local workflow now defines PostgreSQL, test-only guarded credentials, contract setup and guarded fixtures. Exercise this on a clean PR with no production secrets. Third-party workflow actions still reference version tags. Pin reviewed SHAs. |
| P2 | Accessibility and design | The experience stats and lab placeholders were hard to read. New local states passed the tagged scans. Maintain accessible names even without media. Review tablet dark mode, browser zoom, reading order and interactive dialogs manually. |

## AI assistant and retrieval

The RAG path is implemented. `app/api/chat/route.ts` calls `lib/rag/retrieve.ts`. `lib/rag/ingest.ts` and the authorized admin indexing action implement ingestion. The app migration `20260905T2243_add_portfolio_embeddings` declares `portfolio_embeddings`, 768-dimensional vectors and a cosine HNSW index, plus unrelated project changes. Never replay this historical migration directly against the restored database.

A read-only production check confirmed the extension and missing retrieval table. The current ORM contract can verify successfully without that raw-SQL table. The local branch handles missing retrieval with an insufficient-context reply. A configured provider can still receive the question and charge for embeddings before the query fails. Missing credentials, no content, retrieval failure and unavailable services require separate observability. The deployed baseline and working branch have different fallbacks. Keyboard and invalid request tests do not establish correct grounded answers. Classify as **P1 if advertised**, otherwise P2. No indexing, table changes, real prompt submissions or embedding spend occurred.

## Dependencies and review limits

At the recorded scan date, the full lockfile returned 48 findings, including 8 critical and 20 high. The production-selected graph returned 41, including 3 critical and 24 high. These are npm package-level counts and may include several paths to the same root. `npm audit signatures` returned zero missing and zero invalid signatures. Signature checks and advisory status measure different properties.

[Next OG advisory](https://github.com/advisories/GHSA-vcvr-r3jv-pc5j) and [image optimizer advisory](https://github.com/advisories/GHSA-2464-fhr4-w9xw) identify affected version ranges. Investigate the complete Next, Zod, Prisma tooling and transitive build graph, including Vite and child process tooling. Keep dependency changes separate from the SEO patch. No blanket forced dependency update was applied.

The local deployment exercised SSR, static paths, metadata generation, fixtures and isolated API calls. No active offensive tests, paid AI operations, production writes, load generation against the public site or changes to unrelated repositories occurred. Review manual findings before considering accessibility or security sign-off.

The sanitized audit package contains the route matrix, public HTTP observations, local test summaries, package findings and nine screenshots. File hashes identify the working copy, including its pre-existing edits. The package contains synthetic browser evidence.

## Accessibility follow-up and reproducibility

The extended matrix was captured with reduced motion. A zero-violation axe scan can still require manual review. Inspect animated content at normal speed and ensure focus remains visible on both themes. Check the label of the lab tile and the expanded state of the article outline with a screen reader. Additional validation should include real long titles, non-Latin slugs, real device printing and actual deployment alias routing.

Screenshots use local PostgreSQL test records. Prior route screenshots cover three representative mobile pages. The final desktop and mobile images use the same fixture family. The axes and viewport results are in `routes.json` in the accompanying package. Contact delivery and screenshot generation are only local checks. The fixture server had no real integration keys.
