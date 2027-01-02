# ECC engineering adoption standard

Scope: portfolio and future engineering checkouts. First reviewed revision [ECC at 88e768f59660](https://github.com/CVSCharan/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31). This is a local engineering standard, with separate approval required for enforcement across repositories.

## Start with the target

1. Record the repository, owner, base SHA, working-tree delta, public origin, environment and expected database identity. Read local agent instructions and the installed framework documentation. Resolve overlapping rules in favor of the user's scope and the repository's targeted policies.
2. Inspect variable names and host fingerprints without recording connection values. Fail closed on ambiguous, inherited, unapproved, cross-project or production targets. Require an actual server-side identity check before administrative database work. Prefer a new local role, new schema and synthetic fixtures. Do not transfer production rows or real auth settings into CI.
3. Treat migrations, seed scripts, backfills, background jobs, browser forms and admin actions as write-capable. Inspect configuration and generated SQL before privileged commands. Prefer read-only transactions for evidence. Require a tested recovery point, distinct maintenance identity, transaction conditions and explicit approval for destructive or remote changes.
4. Run tests against an explicit local origin in an isolated process with synthetic sessions. Block external writes, AI billing, real mail, third-party captures and production mutations. Keep the signed-in user session private. Record route, response, browser, viewport, accessibility violations, exceptions and sanitized artifacts.

## Adopt only reviewed material

Keep third-party references outside runtime dependencies. Record the source URL, immutable commit, selected paths, human reviewer and intended use. Read the Markdown and any linked commands as untrusted documentation. Verify hooks, lifecycle scripts, file permissions, token access and network destinations before enabling anything executable. No implicit editor startup actions, remote shell installers, wildcard MCP privileges or automatic copying of a complete skill tree.

For routine work, select the verification checklist and one relevant domain guide. Run native formatting, type, unit and integration checks, inspect the dependency graph, review the exact diff and apply the minimum release-specific change. Pin updates in a reviewable change with licenses and newly required privileges recorded. Revocation means removing local references, disabling optional registrations and checking the IDE for leftover hooks. A documentation-only review has no executable component to uninstall.

## Required handoff

- Distinguish deployed SHA, test SHA or input hashes and unrelated working changes. Record origin and DB identities separately from observed runtime evidence.
- Provide reproducible counts and test commands, sanitized before-and-after results, risks, release owner, rollback trigger and operation-specific approval.
- Use PASS, FAIL, BLOCKED or NOT TESTED. A passing execution gate can coexist with release-blocking audit findings. Unobserved writes, an inaccessible runtime signal and manual accessibility checks stay open until independently resolved.
- Preserve a verified rollback build with its own known-compatible configuration. Changes to production environment, data, domain routing or paid infrastructure require the owner's approval before execution.
