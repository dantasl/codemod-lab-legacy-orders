# Transform P1 — Typed invoice/storage pilot

| Field | Value |
| --- | --- |
| ID | WORK-025 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | None |
| State | Done |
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

No coding branch for this record. Execution evidence now identifies candidate d709c019b9d725e0014a6a6bd8f72e8918e06df8 and linked substantive reports below.

## Result

**Outcome:** transformed

**Transformation report:** [P1 invoice/storage pilot](../reports/phase-1-transformation.md).
**Implementation acceptance checkpoint:** 2026-12-08T22:04:36+00:00 (UTC).

WORK-026 is Done with checks/review/integration evidence; exact integrated candidate d709c019b9d725e0014a6a6bd8f72e8918e06df8. Aggregate reconciles all P1 implementation-owned criteria: typed job/store, original job launcher/default paths, source observation provenance, strict build,26 mixed checks, four meaningful controls, unchanged API/parity/seed files and code publication. No extra cross-slice code exists (one slice). Accepted under standing POC authority. Aggregate Done denotes accepted implementation only; phase exit is complete after independently verified/accepted WORK-027; see phase report. No whole-migration success claimed.

## Phase exit

- 2026-12-08T22:08:13+00:00 — Codex: Independent WORK-027 verified same published candidate; full implementation and independent criteria reconciled in phase report. P1 complete. No main merge/deploy/whole-migration verification.
