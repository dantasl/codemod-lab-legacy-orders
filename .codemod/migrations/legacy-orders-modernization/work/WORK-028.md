# Transform P2 — Express API and configuration

| Field | Value |
| --- | --- |
| ID | WORK-028 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | None |
| State | Done |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-027](WORK-027.md); [WORK-029](WORK-029.md) |

**Procedure:** codemod:transform.
**Phase:** P2. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

C-01/C-03/C-04/C-05/C-07; integrate WORK-029 and check API/job interaction. Accepted P1 implementation and independent WORK-027 evidence required. Full phase exit additionally needs WORK-030.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P2 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

No coding branch for this aggregate; executed candidate/report linked below.

## Result

**Outcome:** transformed

**Transformation report:** [P2 API/configuration report](../reports/phase-2-transformation.md).
**Implementation acceptance checkpoint:** 2026-12-08T22:23:37+00:00 (UTC).

Accepted WORK-029 integrates exact candidate4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c on codemod/modernize. One slice, no additional cross-slice code. Scoped implementation/integration obligations reconciled: Express5 API/sharedstore, V1–V5, both launchers/imports,42 full-target checks, preserved P1 oracle, controls, original harness/static/seed bytes and reviewed repairs. Aggregate acceptance is implementation-only; full phase exit complete after verified/accepted independent WORK-030; see phase report.

## Phase exit

- 2026-12-08T22:29:22+00:00 — Codex: Reconciled all required implementation and independent criteria against exact published4b921e6. P2 complete. This does not complete migration or start P3.
