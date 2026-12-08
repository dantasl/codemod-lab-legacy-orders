# Verify target behavior — P3 CI and handover

| Field | Value |
| --- | --- |
| ID | WORK-033 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-031](WORK-031.md) |
| State | Done |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-031](WORK-031.md) |

**Procedure:** codemod:transform — independent phase verification.
**Phase:** P3. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Independent non-author verification of exact candidate workflow/config/lock/action pins, effective failed-check propagation, no credential/public-path exposure, complete recorded target command/output and hosted Actions result. Separate any unavailable hosted run from passing YAML inspection. Supply exact integrated candidate to final verification, not a whole-migration pass.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P3 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

No coding branch for this verification record. Exact accepted candidate and substantive original evidence are bound below.

## Result

**Outcome:** verified

## Activity

2026-12-08T22:40:15+00:00 — Codex: Implementation accepted on exact79842b32894a9d66cbabcce49d7524c262acad09. Separate task-only non-author verifier assigned; inspect originals/hosted execution, clean install, failure propagation and meaningful isolated controls. Final whole-target verification remains outside this assignment.

## Accepted verification result

2026-12-08T22:44:23+00:00 — Codex: Read/saved independent non-author verifier p3_phase_verifier original report and output; accepted under standing in-scope POC technical delegation. [Independent report](../reports/phase-3-verification.md), [full sanitized original output](../reports/p3-independent-output.txt). Exact published candidate79842b32894a9d66cbabcce49d7524c262acad09 verified, all39 tracked identities match restored/published candidate. Two clean candidate CI executions each46/46 tests plus six existing controls. Three verifier-owned expected regression/failure controls rejected with intended assertion/status and clean restoration. Independent hosted push48178783336 and48178611868 logs confirm exactSHA/success. Zero scoped target/contract/harness findings or unresolved runtime findings. Setup extraction/install/read failures preserved, corrected without candidate repair. Phase scope only; whole-target verification remains unrun. Estimate Unknown; no effort inferred from timestamps.
