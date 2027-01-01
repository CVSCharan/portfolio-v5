# Deployment and release gates

## Topology
Vercel project `portfolio-v5`; canonical `https://www.charan-cvs.dev`; pine branch at
`fix/portfolio-s2-qualification`; deployed production baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`.

## Release gates (current)
| Gate | Status | Evidence |
|---|---|---|
| G1 Source/build | PASS | `npm run build` 34/34; lint/tsc/Vitest |
| G2 Active deployment | PASS | Vercel READY matches `99ae936` |
| G3 DB identity/runtime | **BLOCKED** | `runtime.json` verifiedProcessTarget:false |
| G4 Canonical/routing | PASS locally | canonical.spec.ts; 16 unique links |
| G5 Regression | PASS (chromium/webkit; firefox Linux CI) | 38/38; CI run |
| G6 ECC review | PASS | audits/ecc-* |
| G7 Application audit | PASS | audits/ecc-comprehensive-audit |
| G8 Documentation | PASS | this canonical set |
| G9 Cross-project isolation | **BLOCKED** | historical writes unresolved |
| G10 Remediation release | **BLOCKED** | DB identity + owner approval |

## Deployment authorization
- S2 feature branch + draft PR: AUTHORIZED
- Main merge: NOT AUTHORIZED
- Production promotion: NOT AUTHORIZED (NO-GO)

See [audits/production-cutover-verification.md](../audits/production-cutover-verification.md) for full procedure and rollback.
