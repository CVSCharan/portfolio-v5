# Testing strategy and verification evidence

## Commands (local, isolated fixtures)
```sh
npm ci
npm run contract:emit
npx --no-install prisma db init --yes
psql -X -v ON_ERROR_STOP=1 "$DATABASE_URL" -f e2e/fixtures.sql   # disposable portfolio_test
npm run lint
npx tsc --noEmit
npm run test
npx playwright test            # chromium, firefox, webkit (or --project=chromium)
npm audit --audit-level=moderate
```

## Evidence summary
| Check | Result | Source |
|---|---|---|
| Vitest | PASS (35 tests local snapshot) | S1 evidence |
| Playwright chromium | 38/38 PASS | S1 evidence |
| Playwright webkit | 38/38 PASS | S1 evidence |
| Playwright firefox (macOS) | BLOCKED — sandbox launch timeout | S1/S2 evidence |
| Playwright firefox (Linux CI) | PASS via `firefox_smoke` + E2E | CI run 52839259482 |
| Static build | 34/34 pages | S1 evidence |
| Axe scans | 0 tagged violations (39 scans) | S1 evidence |
| Route matrix | 65/65 combinations | S1 evidence |
| npm audit prod | 2 low | S2 local |
| npm audit full | 13 high + 3 moderate (dev-only) | S1/S2 |

## Notes
- Browser matrix runs with reduced motion; macOS Firefox failure classified as environment issue.
- Manual accessibility (screen reader, 200% zoom, real devices) remains open.
