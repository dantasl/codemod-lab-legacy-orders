# Verify target behavior — P3 CI and handover

| Field | Value |
| --- | --- |
| ID | WORK-033 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-031](WORK-031.md) |
| State | In Progress |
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

No coding branch for this record. Candidate, tests and report are undefined until execution; do not create empty phase/verification reports.

## Result

**Outcome:** not_run

## Activity

2026-12-08T22:40:15+00:00 — Codex: Implementation accepted on exact79842b32894a9d66cbabcce49d7524c262acad09. Separate task-only non-author verifier assigned; inspect originals/hosted execution, clean install, failure propagation and meaningful isolated controls. Final whole-target verification remains outside this assignment.
