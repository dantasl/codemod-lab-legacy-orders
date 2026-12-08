# Implement P2 — API validation and external configuration

| Field | Value |
| --- | --- |
| ID | WORK-029 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration |
| Parent | [WORK-028](WORK-028.md) |
| State | Done |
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

Proposed issue branch `codemod/issue-029-api` → immediate parent `codemod/modernize`, via direct integration after scoped tests/review and expected-parent verification. Planning created no branch; actual tested/integrated delivery is recorded below.

## Result

**Outcome:** transformed

**Corrected implementation candidate:**4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c on codemod/issue-029-api; independently re-reviewed, accepted and direct-integrated/published unchanged.

**Source characterization:**21 HTTP steps captured before port in db9400efd1d1755df8eba73c7191946fcc41319c from fixed6068ea3 in an isolated runtime; exact status/content-type/body/stored bytes/stderr, normalizing only generated ISO timestamps for those fixtures. Target oracle is committed API baseline data, not target output. Two entrypoint comparisons exercise preserved behavior; V1–V5 policy tests are separate expected deltas.

**Implementation:** Express5.3.0 + types5.0.6; strict TS shared store/config wrappers. API validation is pure/no-coercion/no-write on rejection with finite arithmetic, byte cap1MiB, original auth/error/method/tail contracts except explicit deltas, runtime-only key, bounded500, allowlisted known staticbytes. Invoice/store algorithm and original test/static/seed bytes unchanged. Root/compiled commands and imports preserved.

**Development evidence:** Node22.23.2/npm10.9.8, TS5.9.3; typecheck/build pass. Exact command SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test:42 collected/executed/passed,0 failed/skipped.16 API/policy tests +21 P1 checks +5 unchanged harness tests. [Full output](../reports/p2-development-output.txt). Six executing disposable regression controls (health, validation and prior invoice controls) rejected as intended; not target failures. Actual active duration Unknown; original command start/stop times were not separately captured.

**Independent findings:** [Initial review](../reports/p2-code-review-initial.md) at79814b5 reproduced P2-CR-01 unguarded exported listen andP2-CR-02 file/directory symlink static escape on synthetic Node22 copies. Repaired in c6383a8b8804ce865050a8d53b1306d23fdd5feb and4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c; [Affected re-review](../reports/p2-code-rereview.md) at2026-12-08T22:21:30Z resolves both findings; no remaining finding. Added root/compiled missing/empty-key bind assertions (exit1/no callback/value-free diagnostic), file+dirsymlink404, and retained normalasset/sourceparity. No new policy beyond V3/V4; no adversarial local-writer race guarantee.

**Scope limits:** No Jenkins/Actions implementation, live data, real secrets, scheduler/finance delivery, main merge or final whole-target verification. No test skipping or oracle weakening. Public records omit machine paths/package installation identifiers; review's approximate probe duration omitted from public copy, substantive result unchanged.

## Activity

- 2026-12-08T22:11:25+00:00 — Codex: Started P2 from independently verified code parent d709c019b9d725e0014a6a6bd8f72e8918e06df8. Verified code integration parent/remote and no pilot-ref collision. Preserve untracked packages and source baseline. Estimate Unknown; no production operations.

- 2026-12-08T22:21:40+00:00 — Codex: Corrected candidate development complete; handed to independent re-review. Work estimate/active split Unknown; review waiting not counted as active.

## Git delivery history

- Repository https://github.com/dantasl/codemod-lab-legacy-orders.git; issue head codemod/issue-029-api → immediate parent codemod/modernize. Direct integration chosen in intent, no issue PR required. Expected parent d709c019b9d725e0014a6a6bd8f72e8918e06df8 was clean/unchanged; fast-forward produced exact tested/re-reviewed 4b921e6e0e2dc8b176ce9dcd8e2ac2a18d546c7c. Both issue and integration refs published; remote integrated SHA verified. No source baseline advance, record-history inheritance, main merge or deployment.
- 2026-12-08T22:23:37+00:00 — Codex: Accepted implementation under standing technical delegation after scoped tests, independent review/repair probes and publication. Independent WORK-030 remains required for phase exit.
