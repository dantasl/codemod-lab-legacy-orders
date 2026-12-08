# Implement P1 pilot — Invoice/storage and TypeScript foundation

| Field | Value |
| --- | --- |
| ID | WORK-026 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-025](WORK-025.md) |
| State | Done |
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

Proposed issue branch `codemod/issue-026-invoice-pilot` → immediate parent `codemod/modernize`, via direct integration after scoped tests/review and expected-parent verification. Planning created no branch; execution delivery and exact tested/integrated SHA are recorded below.

## Result

**Outcome:** transformed

**Implementation candidate:** `d709c019b9d725e0014a6a6bd8f72e8918e06df8` on codemod/issue-026-invoice-pilot; independently reviewed and direct-integrated/published at the same SHA.

**Source evidence:** Initial9 isolated scenario observations captured from fixed6068ea3 before target port in b65d5148adac6e21a0b8b44671c9dfe9999ded51. Additional1000.33 tax-base boundary and refined stderr/path observations were subsequently recaptured from that same pinned source, not derived from target. Capture script/fixtures/golden strings are in candidate Git. Successful stdout/stderr and store bytes are exact; failed-process native stack text is normalized to exception class/filesystem code, with exit/stdout/state retained. No raw machine paths published.

**Development:** Node22.23.2/npm10.9.8; TypeScript5.9.3, @types/node22.20.7 installed from locked package manifest. Strict typecheck/build passed. Nine scenarios through root+compiled job, two import-no-side-effect checks, one nextId check =21 focused tests; unchanged original harness contributes5 mixed legacyAPI+compiledjob tests,26 total passed/0 failed/0 skipped. [Full final development output](../reports/p1-development-output.txt) records actual runner timings; original start/stop command timestamps were not separately captured, so no active-duration estimate is derived.

**Meaningful controls:** Disposable running copies with9%tax, successful stderr diagnostic, ignored ORDERS_DB and cwd-relative default all completed job execution and triggered the intended exact-output assertion. Original compiled candidate remained untouched; real checks passed after the controls. These expected failures are not target regressions.

**Independent review findings:** [Initial review](../reports/p1-code-review-initial.md) at65b999e identified CR-P1-01 discarded successful stderr and CR-P1-02 coincident path fixtures. Repaired in af9ddd58a3a031be8c3c45ffcd5742318a07993c and d709c019b9d725e0014a6a6bd8f72e8918e06df8; [Affected re-review](../reports/p1-code-rereview.md) resolved both findings at2026-12-08T22:02:50Z; no production defect/new material finding. No production arithmetic/storage defect was found. Application code unchanged by these test-mechanism repairs.

**Boundaries:** API server/source store/config, original parity harness and tracked seed data are byte-unchanged against baseline. P1 adds typed store/config-independent job, compile tooling/lockfile, original-path launcher, synthetic characterization/comparison/control checks and P1 README. No Express/API/security/CI implementation, production writes, scheduler execution or whole-target verification.

## Activity

- 2026-12-08T21:57:12+00:00 — Codex: Started P1 pilot. Verified direct integration feasible via repository push permission and empty remote pilot/integration refs. Baseline and integration parent6068ea3; preserved source checkout untracked packages. Work estimate Unknown. Capture source observations before target edits, then implement and independently review.

- 2026-12-08T22:03:12+00:00 — Codex: Closed implementation work checkpoint and handed corrected candidate for independent review. Exact active/idle split Unknown; waiting on review is not treated as active coding.

## Git delivery history

- Repository https://github.com/dantasl/codemod-lab-legacy-orders.git. Head codemod/issue-026-invoice-pilot; immediate parent codemod/modernize. Source/base6068ea38722178b7ddae5ccffa89602c06ec437a. Tested/reviewed candidate d709c019b9d725e0014a6a6bd8f72e8918e06df8. Scoped issue branch published; direct integration used, no issue PR required. Expected-parent check passed, fast-forward integration produced the identical d709c01 candidate and remote result matched. No state-record history inherited, no main merge or deployment.
- 2026-12-08T22:04:36+00:00 — Codex accepted implementation under standing delegation after tests/review and verified publication. WORK-026 Done. Independent WORK-027 still required for phase exit.
