# Define migration intent — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-001 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Open |
| User required | No |
| Blocked by | None |

Define and document the migration scope, outcomes, compatibility commitments, constraints, execution choices, and approval authority. Review [migration intent](../reports/migration-intent.md) and [execution environment](../reports/execution-environment.md). To accept, the requester may explicitly accept in Codex or set this work item's State to Done; acceptance records the intent approval and permits requested readiness work, but does not accept the behavior catalog or brief.

## Activity

- 2026-12-08 — Codex: Saved the intent draft and local execution choices from the request and verified Git metadata. The draft keeps the static admin page, source development policy, final destination branch, maintainers, and exact API/CLI edge cases open. Requester review is required before dependent technical work starts.

- 2026-12-08T23:33:55+00:00 — Codex: Cleared stale User required marker on already-Done intent. Acceptance remains requester's explicit intent/preflight instruction recorded at caf5eab; later standing delegation and current closeout instruction are not a fabricated new intent approval. Initial Open choices are resolved through accepted brief/standing POC scope or retained external nonrequirements.
