# Implement P3 — Actions workflow and migration handover

| Field | Value |
| --- | --- |
| ID | WORK-032 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-031](WORK-031.md) |
| State | In Progress |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-030](WORK-030.md) |

**Procedure:** codemod:transform.
**Phase:** P3. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Own .github/workflows/ci.yml, Jenkinsfile removal, scripts/check helpers, README.md, .env.example with empty placeholders, dependency/action pins and docs evidence. Keep original parity harness unchanged. Node22 npm ci/typecheck/build plus complete target parity/comparison/security/privacy checks, actual hosted workflow evidence when published. No deploy or live secrets. Update lab report with actual changed-file line counts and full output only after execution.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P3 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

Proposed issue branch `codemod/issue-032-ci-handover` → immediate parent `codemod/modernize`, via direct integration after scoped tests/review and expected-parent verification. No branch/PR created by planning; exact tested/integrated SHA is pending.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T22:32:48+00:00 — Codex: Started P3 from independently verified4b921e6. Direct integration feasible (push permission), no issue-ref/PR collision. Actions enabled; main branch protection absent (read-only observation, not changed). Official action release tags resolved before pinning. Work estimate Unknown; no production operations.
