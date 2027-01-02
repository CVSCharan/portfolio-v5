# Database isolation and incident record

Reviewed 2026-12-28 UTC · Local branch `fix/portfolio-env-isolation-and-canonical-seo` · Deployed baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`

**P0 containment complete locally. Historical impact unknown.** Before testing, the ignored portfolio `.env` resolved to the same Neon compute as the separate trading checkout. No shadowing database variable was exported in this shell. The checkout contained only .env and its example. I removed the trading value first, kept the other local variables, then configured the dedicated loopback database. No production record was copied. The replacement file is owner-readable and owner-writable only, and Git ignores it.

## What was checked

- Compared the two endpoint identities in memory, normalizing the pooler suffix. A process scan excluding the checker found no running Node, Next, Prisma or PostgreSQL client with the portfolio working directory. This check cannot identify every external client or old IDE shell.
- Scanned the workspace for the trading compute identifier and checked tracked configuration history. Only the ignored environment originally matched. A follow-up workspace scan found zero remaining occurrences. The audited shell had no inherited database override. A limited shell history check found database commands from multiple contexts, with zero portfolio-specific write commands on a line naming the portfolio checkout and zero trading endpoint literals. The shell history does not establish the working directory, effective environment, success or destination of standalone commands.
- The earlier read-only portfolio database report referred to a third, legacy source instance. Its row counts cannot identify the current local target. The portfolio Neon profile listed only production. No Neon branch or billable resource was created. Account quota was not established. The database isolation remedy uses local PostgreSQL.
- Groww reads used TLS, checked the server-side Neon project identity and used explicit `BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY`, followed by `ROLLBACK`. The PostgreSQL transaction reported read-only mode on. No customer row contents, SQL statement text, connection strings, keys or passwords are included.
- Of **34** visible application tables, only `user` matched a portfolio table name. Its seven columns had zero portfolio-only profile columns. No project, portfolio education, résumé, skill, cached screenshot signature, Prisma contract metadata or migration ledger was found. PostgreSQL statement logging reported `none`, duration logging `-1`, with no available statement statistics or audit extension. The inspection covered catalog metadata in the configured database. Neon provider log retention and historical admin events are unverified.
- No evidence currently attributes portfolio writes to Groww. A past update or deleted object could escape this snapshot. No trading row data was inspected or changed. No corrective SQL is justified by these findings. Review provider logs, shell timeline and dated snapshots read-only with the trading owner before closing the incident. If a mismatch is found, preserve timestamps and affected object identities, compare backup snapshots offline and prepare a separate, owner-approved recovery plan. Do not replay or reset a trading database.

## Connection policy

| Environment | Allowed destination | Control |
|---|---|---|
| Local development | Dedicated `portfolio_dev` on loopback | `portfolio_local` is a dedicated non-superuser with database ownership limited to this local cluster. |
| CI and E2E | Fresh disposable `portfolio_test` on loopback | Create from the application contract, then use `e2e/fixtures.sql`. External integrations use fake credentials or remain disabled. |
| Preview | Dedicated approved Neon preview compute | Explicit `PORTFOLIO_PREVIEW_HOST` and separate preview-scoped URL. Leave blocked until identity and independent membership are verified. |
| Staging | No approved branch identified | Disabled. Require a separate identity and policy test before provisioning. |
| Production | Pinned portfolio pooled compute, correct database and role, TLS, production environment only | App path only. Owner role remains a target for privilege reduction. Maintenance is denied. |

The new guard validates the URL before ORM construction, Prisma CLI configuration, seed, example-project insertion and local maintenance helpers. It rejects missing URLs, unlisted connection options and local remote targets without echoing secrets. Configure explicit local credentials only. `process.env` overrides files. Next loads `.env.$NODE_ENV.local`, then `.env.local` except in test, then `.env.$NODE_ENV`, then `.env`. The Prisma entry points use dotenv and read `.env` by default. Restart terminals and local servers after clearing any exported database variables. Never pull a production connection into the workspace.

This URL check cannot validate forwarding behind a localhost port, custom DNS, arbitrary command-line override flags or separate SQL clients. Verify the database, server address, application role and branch identity before privileged tasks. A hostname alone does not prove organization membership. Avoid direct CLI URL overrides. The two ignored scripts under `scripts/` are locally guarded and must be independently reviewed before any distribution.

## Local operation

Homebrew PostgreSQL 18 runs on a dedicated loopback port. The data directory is local and private. No OS service or autostart entry was added. No production data or credentials were copied into it. A fresh Prisma initialization and direct `db verify` in the real checkout succeeded. `portfolio_dev` contains thirteen app tables and zero projects and admins at handoff. Empty content is expected. Fixtures and temporary sign-in checks ran on an independent test cluster.

```sh
PGDATA_PORTFOLIO="$HOME/Library/Application Support/portfolio-client-v5/pgdata"
/opt/homebrew/opt/postgresql@18/bin/pg_ctl -D "$PGDATA_PORTFOLIO" status
# On a later restart only, if stopped:
/opt/homebrew/opt/postgresql@18/bin/pg_ctl -D "$PGDATA_PORTFOLIO" -l "$PGDATA_PORTFOLIO/../postgres.log" start
node_modules/.bin/prisma db verify
```

Stop the dedicated instance using `pg_ctl -D "$PGDATA_PORTFOLIO" stop -m fast` only after local work finishes. Keep the local role password in the ignored environment and the private cluster owner key in the local application-support directory. If a wrong target resurfaces, stop the local process, unset inherited URLs, leave the local URL empty and investigate. Never restore the old shared value. A local mock role for CI is separate from the credentials on this machine.

### Outstanding incident actions

The hosting service owns historical log retention. Ask for a read-only review or sanitized export from the Groww owner. Limit the search to the period from the first known local configuration through containment. Compare independently retained DDL, application names and role activity. Determine whether profile, education, project, admin, analytics or migration writes occurred. Resolve uncertainty explicitly when retention is insufficient. Preserve the record and involve the trading owner for recovery.

For source control, keep the original local connection outside the recovery path. Review shared or pasted access secrets for owner-approved rotation. Recheck existing services and sessions after any rotation. A database script that bypasses the shared guard can bypass this protection. The read-only checks did not inspect every schema on other branches.
