# Implement P1 pilot — Invoice/storage and TypeScript foundation

| Field | Value |
| --- | --- |
| ID | WORK-026 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-025](WORK-025.md) |
| State | In Progress |
| Assignee | Codex; independent non-author verifier for checks |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-018](WORK-018.md); [WORK-016](WORK-016.md); [WORK-004](WORK-004.md); [WORK-010](WORK-010.md) |

**Procedure:** codemod:transform.
**Phase:** P1. **Migration brief:** [Current brief](../reports/migration-brief.md), prepared checkpoint 2026-12-08T21:52:59+00:00; execution must use its accepted content identity.
**Behaviors:** [Approved catalog](../reports/migration-behaviors.md), source snapshot125ce8d and explicit approval on WORK-016.
**Target guidance:** [Guidance](../reports/target-stack-guidance.md).

## Scope and criteria

Own typed invoice/store/tax/path modules, TypeScript build/lockfile and job launcher. Primary planned paths: src/jobs/invoice.ts, src/lib/store.ts, src/config.ts, src/types.ts, jobs/invoice.js, package.json, package-lock.json, tsconfig.json, .nvmrc, separate invoice comparison tests. Source server.js and seed data unchanged in this phase. Capture baseline fixture observations before porting; exact bytes/count/flags and mixed legacyAPI+targetjob harness are required. Pilot resolves money/path/serialization uncertainty; expansion waits on WORK-027.

All entry/exit criteria, V deltas, behavior/journey mappings, exclusions, fixture isolation and rollback limits in phase P1 of the brief apply. Development checks belong to implementation; aggregate checks follow slice integration; independent verification follows accepted implementation. Do not treat parenthood or a queued issue as execution approval. No production data/schedule/deployment/main merge. All output subject to privacy restrictions.

**Estimated work:** Unknown; no duration or effort estimate made.

## Review and Git delivery

Standing in-scope POC technical acceptance delegated to Codex; independent required checks remain. Implementation reviewer must not be its author; verifier is independent of implementation. Code integration: codemod/modernize; destination main for later cumulative review only, not merge. Authoritative records stay on the separate state branch.

Proposed issue branch `codemod/issue-026-invoice-pilot` → immediate parent `codemod/modernize`, via direct integration after scoped tests/review and expected-parent verification. No branch/PR created by planning; exact tested/integrated SHA is pending.

## Result

**Outcome:** not_run

## Activity

- 2026-12-08T21:57:12+00:00 — Codex: Started P1 pilot. Verified direct integration feasible via repository push permission and empty remote pilot/integration refs. Baseline and integration parent6068ea3; preserved source checkout untracked packages. Work estimate Unknown. Capture source observations before target edits, then implement and independently review.
