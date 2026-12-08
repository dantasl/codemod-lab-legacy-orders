# Verify target behavior — P1 invoice/storage pilot

| Field | Value |
| --- | --- |
| ID | WORK-027 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-025](WORK-025.md) |
| State | Done |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-025](WORK-025.md) |

**Procedure:** codemod:transform — independent phase verification.
**Phase:** P1. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Independently check P1 exact candidate against invoice/store/CLI criteria. Not authored by implementer. Check complete bytes/count/flags, threshold/fractional/eligibility/rerun/path/import cases and mixed harness evidence. The executed candidate and results are recorded below.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P1 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

No coding branch for this record. Execution evidence now identifies candidate d709c019b9d725e0014a6a6bd8f72e8918e06df8 and linked substantive reports below.

## Result

**Outcome:** verified

**Verification report:** [Independent P1 verification](../reports/phase-1-verification.md).
**Original output:** [Independent execution log](../reports/p1-independent-output.txt).
**Exact candidate:** d709c019b9d725e0014a6a6bd8f72e8918e06df8, published codemod/modernize. Independent non-author verifier p1_phase_verifier executed Node22 checks and meaningful disposable regressions against this candidate and its captured fixed-source oracle; no source was executed in verification. Report binds scope, versions, timestamps, assertions and limitations. Coordinator read original review/output before accepting under standing technical authority. No whole-target or production continuity claim.

**Acceptance checkpoint:** 2026-12-08T22:08:13+00:00 (UTC). Full P1 phase criteria are satisfied; P2 gate resolves. This does not start P2 or final verification.

## Activity

- 2026-12-08T22:04:36+00:00 — Codex: Accepted implementation aggregate Done; assigned exact published d709c01 candidate for independent phase execution/judgment. No inherited source execution or target success assumed.

- 2026-12-08T22:08:13+00:00 — Codex: Saved/read independent evidence and accepted scoped phase verification under standing delegation. WORK-027 Done.
