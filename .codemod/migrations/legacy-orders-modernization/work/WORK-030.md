# Verify target behavior — P2 API and configuration

| Field | Value |
| --- | --- |
| ID | WORK-030 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-028](WORK-028.md) |
| State | Done |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-028](WORK-028.md) |

**Procedure:** codemod:transform — independent phase verification.
**Phase:** P2. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Independent non-author verification of exact integrated API/job candidate: approved HTTP/action behavior plus V1–V5, target harness, invoice regression, missing/custom key and job independence, byte-identical known static asset and rejected paths.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P2 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

No coding branch for this verification record; exact executed candidate and substantive evidence are linked below.

## Result

**Outcome:** verified

**Report:** [Independent P2 verification](../reports/phase-2-verification.md).
**Original output:** [Independent run log](../reports/p2-independent-output.txt).
**Exact candidate:**4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c, published on codemod/modernize. Verifier p2_phase_verifier authored neither implementation nor tests. Read and executed target against approved obligations and saved source oracles, without source execution/golden regeneration. Report/log bind actual runtime, commands, times, counts, controls and restoration. Coordinator read originals, verified publication and accepted scoped result under standing technical delegation.

**Acceptance checkpoint:** 2026-12-08T22:29:22+00:00 UTC. P2 full phase exit satisfied; P3 gate resolves, no P3/final work started. No live scheduler/finance/deployment/main-merge claim.

## Activity

- 2026-12-08T22:23:37+00:00 — Codex: Accepted implementation aggregate Done; assigned exact published4b921e6 for separate independent phase execution. No source execution/fixture regeneration or whole-migration result implied.

- 2026-12-08T22:29:22+00:00 — Codex: Saved/read independent phase evidence, accepted under standing authorization; WORK-030 Done.
