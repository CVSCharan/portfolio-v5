# Portfolio v5 — Roadmap

Future scope and milestones beyond the active S2 sprint.

## Milestones

| Milestone | Goal | Status |
|---|---|---|
| S1 — Security remediation | Dependency + DB isolation fixes | Local GO |
| S2 — Release qualification | Browser, DB, deps, SEO, ECC, docs, draft PR | In progress |
| S3 — Release acceptance | Independent review + owner approval | In progress — lockfile remediation complete; DB identity BLOCKED; Vercel preview pending `@effect` peer dep resolution |
| Production promotion | Deploy reviewed SHA to production | NO-GO |

## Post-release backlog (from audits)

- [ ] **RAG retrieval**: decide whether to support live retrieval; if enabled, add independent schema patch for `portfolio_embeddings` with synthetic-vector tests and cost ceiling (P2/source: remediation-roadmap).
- [ ] **Performance**: profile home LCP, font loading, client JS; 3+ comparable runs + field LCP/INP/CLS on approved rollout (P2).
- [ ] **Content cleanup**: branch-test then live-apply duplicate merge for education/experience/skills; add normalized uniqueness constraints (source: portfolio-database-audit).
- [ ] **CSP hardening**: report-only nonce-compatible policy in approved preview; test admin + rendering (P1).
- [ ] **API/privacy**: prevent PII logging in contact debug path; confirm provider acceptance before reporting sent (P1).
- [ ] **Live cleanup incident**: resolve historical cross-project write investigation with trading owner (P0 historical impact).
- [ ] **Accessibility manual**: screen-reader journey, 200% zoom, reduced-motion animated content review (P1/P2).
- [ ] **Deployment hardening**: pin GitHub Actions to reviewed SHAs (P2 from audits).

## Out of scope (S2)

- New feature design/redesign
- Broad re-audit of whole application
- Production deployment or branch merge
