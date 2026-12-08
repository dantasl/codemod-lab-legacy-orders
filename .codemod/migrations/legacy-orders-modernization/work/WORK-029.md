# Implement P2 — API validation and external configuration

| Field | Value |
| --- | --- |
| ID | WORK-029 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-028](WORK-028.md) |
| State | In Progress |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-027](WORK-027.md) |

**Procedure:** codemod:transform.
**Phase:** P2. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Own src/server.ts, src/validation.ts and relevant shared types/config/wrappers, server.js, config.js, lib/store.js, separate API/CLI/config/static tests; package changes coordinated here. Consume P1 typed store; do not duplicate it. Implement V1–V5 with pure/no-write API-only validation; retain job semantics. Preserve public/admin.html and test/parity.test.js bytes. Both compiled target commands must pass unchanged harness and invoice comparisons; launcher/import/default-path/custom-key cases required.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P2 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

Proposed issue branch `codemod/issue-029-api` → immediate parent `codemod/modernize`, via direct integration after scoped tests/review and expected-parent verification. No branch/PR created by planning; exact tested/integrated SHA is pending.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T22:11:25+00:00 — Codex: Started P2 from independently verified code parent d709c019b9d725e0014a6a6bd8f72e8918e06df8. Verified code integration parent/remote and no pilot-ref collision. Preserve untracked packages and source baseline. Estimate Unknown; no production operations.
