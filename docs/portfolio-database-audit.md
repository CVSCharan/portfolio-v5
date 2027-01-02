# Portfolio database audit

24 December 2026. Checked the database configured by `portfolio-client-v5` using a read-only, repeatable-read transaction. The audit inspected the public tables, declared keys, normalized content identities, repeated values within content arrays, the blog author relationship, project visibility, and the assistant’s embedding table. No live rows or schema were changed.

| Area | Finding |
|---|---|
| Education | 12 rows represent 3 entries. Each entry appears four times. The 9 extra rows match existing content after excluding housekeeping fields and display order. |
| Experience | 17 rows represent 6 role identities. One role appears four times, four roles appear three times, and one appears once. The 11 extra rows match existing content outside display order and IDs. Senexxel lists both Technical Lead and Project Lead for the same period. Both titles are retained. |
| Skills | 81 rows include 17 duplicate name pairs and 3 additional alias pairs, giving 61 distinct identities with the aliases checked. Eight same-name pairs match across all content fields checked. Nine pairs have different category sets. All same-name pairs use the same skill level. |
| Projects | 23 rows. No duplicate normalized slugs, titles, or demo URLs. There are 22 active projects, including 10 marked featured, and 1 inactive project. |
| Blog, credentials, languages, résumé sections | No duplicate identities under the checked fields. No orphaned blog author references. |
| Profile and admin | One row each. Unique constraints protect profile email and admin username. |
| Analytics | 856 page-view rows at audit time. Visits are events, so repeat visits were excluded from the content-duplicate count. |
| Résumé settings and volunteer work | No rows. The résumé uses application defaults. |
| Assistant | The configured database does not have a public `portfolio_embeddings` table. The repository contains the migration that creates it. Live retrieval requires the migration and a populated index. |

## Changes applied in the app

- Experience and résumé render one entry per normalized identity. Recognized date periods sort chronologically, with current roles first.
- Skills normalize the observed aliases, merge categories, and retain the highest stored level when multiple records represent the same skill.
- The content seed inserts missing identities and preserves existing live content. It previously contained table-wide deletes followed by separate inserts. Its education loop always inserted, so repeating that loop could create the observed copies. A failed seed could also leave partial work.
- Inactive projects are excluded from the archive, detail pages, résumé, skills evidence, Lab, and sitemap. Assistant retrieval checks project visibility and blog publication state when the embedding table is available.

## Live cleanup review

The candidate reduction is 9 education rows, 11 experience rows, and 20 skill rows. The read-only merge preflight checked full education and experience content outside IDs and display order. It also checked for incoming foreign keys and enabled user triggers. Preserve skill category unions, then test the merge and normalized uniqueness constraints on a Neon branch before applying them to the configured instance. Include pre- and post-merge counts and verify public pages and the admin editor. The seed safeguards handle repeated runs, while database constraints are needed to prevent duplicates from concurrent writers.

The live database identified Neon project `sweet-violet-81694040` and branch `br-quiet-wind-azwgki2f`. The signed-in Neon CLI returned “project not found” for this branch. The operation stopped before branch creation or any write. The preflight predicts 3 education, 6 experience, and 61 skill records after the merge.
