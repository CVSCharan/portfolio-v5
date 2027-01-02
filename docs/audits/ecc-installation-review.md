# ECC installation and permissions review

Reviewed 2026-12-28 UTC · Local branch `fix/portfolio-env-isolation-and-canonical-seo` · Deployed baseline `99ae9364eab8a49f6bd2e91a7e89330c8387041a`

**Decision: adopt the reviewed checklists as local, read-only references.** No installation is required to use these checks. The portfolio build has no need for the ECC runtime. I reviewed [the fork at this immutable revision](https://github.com/CVSCharan/ECC/tree/88e768f5966094ce7ee163d205ce61c0a566ae31) (`88e768f5966094ce7ee163d205ce61c0a566ae31`) through the GitHub connector. The package manifest identifies version 2.2.3. The pin applies to this review only. A branch name or version string alone is insufficient to trust a later download.

## Components examined

| Source at the pin | Scope used | Adoption decision |
|---|---|---|
| [README](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/README.md), [manifest](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/package.json), [agent guide](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/AGENTS.md) | Packaging, editor support, breadth of executable automation | Read as documentation. No project dependency or global install. |
| [Hooks](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/hooks/hooks.json) | Includes command execution before tools, after tool calls, session startup and shutdown | Block activation. An automatic hook could read a developer checkout or run with inherited environment permissions. |
| [Verification loop](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/verification-loop/SKILL.md) | Build, types, lint, tests, security and diff review | Use the checks explicitly through native tools. |
| [Security review](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/security-review/SKILL.md) and [API design](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/api-design/SKILL.md) | Secrets, validation, protected mutations, failure contracts | Review prompts only. No third-party data exchange. |
| [Postgres patterns](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/postgres-patterns/SKILL.md) | Role boundaries, index selection, data access | Require project identity checks and owner-controlled migrations. |
| [E2E](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/e2e-testing/SKILL.md) and [frontend](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/frontend-patterns/SKILL.md) | Test target, fixtures, browser regressions, component behavior | Use local Playwright and axe. Keep browser credentials synthetic. |
| [Deployment patterns](https://github.com/CVSCharan/ECC/blob/88e768f5966094ce7ee163d205ce61c0a566ae31/skills/deployment-patterns/SKILL.md) | Rollback, release identity and monitoring | Use as a release review checklist. Deployment tools require explicit authorization. |

No ECC shell command, hook, remote configuration, background process, editor agent or MCP server was installed or executed. The review covers the selected sources. It does not attest to every transitive package or all components of the upstream project. Existing tracked skills predate this audit. Treat the 71 tracked items in the existing assistant skills directory as a separate cleanup decision. Avoid deleting user-authored rules during remediation.

## Supply chain decision

A trusted operator should compare fork history, license and selected file hashes when refreshing the pin. Start with local read-only Markdown and a narrow file allowlist. Separate any future executable review into another PR with filesystem, network and secret-access boundaries, IDE startup tests and rollback. Never install agents as part of Next.js postinstall or a deployment. See the [adoption standard](../engineering/ecc-adoption-standard.md).

The portfolio dependency scan identified independent critical advisories. No ECC dependency was added to the lockfile. The results and the patch gate are in the [comprehensive review](ecc-comprehensive-audit.md).
