# Transform P1 — Typed invoice/storage pilot

| Field | Value |
| --- | --- |
| ID | WORK-025 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | None |
| State | Backlog |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-026](WORK-026.md) |

**Procedure:** codemod:transform.
**Phase:** P1. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

C-02/C-03/C-04/C-06; typed invoice/storage pilot; accepted implementation candidate only. Slices: WORK-026. Full phase exit additionally requires independent WORK-027. Do not depend on that downstream verifier.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P1 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

No coding branch for this record. Candidate, tests and report are undefined until execution; do not create empty phase/verification reports.

## Result

**Outcome:** not_run
