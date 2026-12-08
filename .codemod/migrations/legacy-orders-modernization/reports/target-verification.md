# Whole-migration target verification

## Summary

**Technical outcome: verified** for exact integrated/published candidate `840ce044c0fda0b171820d13c7c27fa76859158f`, full repository boundary, after all required phase outcomes. Independent non-author verifier: **whole_target_verifier**, task-only context, authored neither production code nor committed tests. No target defects, required failures or unresolved required gaps. **Parent synthesis review: accepted 2026-12-08T23:03:23+00:00 under standing POC technical delegation after [independent review](final-synthesis-review.md) found no required corrections or blockers.** Technical result and native acceptance are distinct.

Contract: [accepted intent](migration-intent.md), [all15 approved behaviors](migration-behaviors.md) including fourD/threeDC contracts, [accepted brief/V1–V6](migration-brief.md), [target guidance](target-stack-guidance.md). Exact coverage/fixture/approval identities are bound by [accepted map](final-behavior-coverage.md) and [execution child](final-execution.md). No source run/golden regeneration or changed approved expectation. This establishes scoped target conformance; it is not exhaustive source-to-target parity or live finance continuity.

## Run evidence

[WORK-021](../work/WORK-021.md) map accepted before [WORK-022](../work/WORK-022.md) execution; all G1–G5/S1–S3 required checks complete on840ce04. [Full original sanitized output](final-output.txt), [12-group source](final-probes.cjs), [original11-group source](final-probes-initial.cjs), [five independent controls](final-controls.cjs), [static source](final-static.py), [manifest](final-manifest.json). Published artifact hashes equal verifier-returned originals; report/output list them in full.

Local Node22.23.2/npm10.9.8; installed77 locked packages with lifecycle scripts disabled. Resolved TS5.9.3, Express5.3.0, @types/node22.20.7, @types/express5.0.6. Fresh typecheck/build/policy passed; ordinary target command was `SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test` with generated unlogged fixture key. Readiness/network EPERM failures in first sandbox attempt were retained; authorized loopback retry passed actual required assertions.

| Run / case set | Collected | Executed | Passed | Failed | Errored/cancelled/skipped/pending/unknown/required unrun |
| --- | --- | --- | --- | --- | --- |
| Initial sandbox committed suite,22:50:46–22:50:54Z |46 |46 |28 |18 readiness/network | Complete original environment attempt; not final target result |
| Initial sandbox supplemental attempt,22:52:22–22:52:23Z |11 |11 |4 |7 network setup | Environment attempt, preserved |
| Authorized committed suite,22:52:45–22:52:50Z |46 |46 |46 |0 |0 in every category |
| Restored committed suite,22:54:14–22:54:18Z |46 |46 |46 |0 |0 in every category |
| Final independent supplemental suite,22:55:46–22:55:50Z |12 |12 |12 |0 |0 in every category |
| Final unique required groups |58 |58 |58 |0 |0 in every category |

All times2026-12-08 UTC, original timestamps in output; repeated runs are not added to unique coverage. Six committed controls execute per clean CI run, separate from test counts. Four independent application mutations execute successfully and fail intended threshold/tax/current-time/held-state assertions; restored same-check passes recorded. Fifth independent actual CI assertion produces47 executed/46 pass/1 expected fail, CI exit1 after successful build/policy and before later controls; restored full46/46 +6 controls. No compile/import failure is substituted for sensitivity.

After all mutations stopped, serialized manifest matched39/39 candidate files; removed scratch dist and rebuilt six compiled modules to identical hashes22:56:04–22:56:05Z. Final12 suite source is the exact executed file. Verifier corrected its own concurrent manifest sampling and wording-check issues; original diagnostics retained, no production/contract/fixture repair.

Current exact-head [hosted push48180485607](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180485607) actually checked out840ce04, passed46/46 plus6 controls on Node22.23.5/npm10.9.9, contents:read. [Run identity](final-integrated-run.json), [complete hosted output with declared runner-path redactions](final-integrated-hosted-output.txt). [PR event48180495321](https://github.com/dantasl/codemod-lab-legacy-orders/actions/runs/48180495321) metadata success is separate; synthetic-merge execution is not substituted for exact checkout evidence. Registry npm audit reports0 vulnerabilities on this run, not exhaustive security assurance.

## Verification reconciliation

Case numbers below refer to the execution child's exact per-case tables. All source descriptions apply with accepted V1–V6 target differences. Every row is required; no accepted exception is needed and no required case is silently optional.

| Behavior / approved criterion | Disposition | Technical evidence | Owner / acceptance |
| --- | --- | --- | --- |
| BEH-http-001 | met | Committed cases1–2; supplemental case3 dispatch/health before corrupt store | WORK-022; API oracle and final-probes.cjs:31; child evidence accepted under standing POC delegation |
| BEH-http-002 | met | Committed cases1–2; supplemental cases1–3 exact reads, duplicate-first/list ordering | WORK-022; final-probes.cjs:13,31; child evidence accepted under standing POC delegation |
| BEH-http-003 + D-003/DC-order | met | Committed cases3/41/42; supplemental cases1–3 create/persist/current timestamp/IDs | WORK-022; final-probes.cjs:13,31; child evidence accepted under standing POC delegation |
| BEH-http-004 + D-004 | met | Committed cases3/14/15; supplemental case5 UTF8 bytes/media/chunks/no-write; V1/V2/V5 | WORK-022; final-probes.cjs:49; child evidence accepted under standing POC delegation |
| BEH-http-005 + D-005 | met | Committed cases1–2/4; supplemental case3 error/lookup/dispatch ordering | WORK-022; final-probes.cjs:31; child evidence accepted under standing POC delegation |
| BEH-http-006 | met | Committed cases4/43/44/46; supplemental cases1–2 shared-state journey and12 repeated saves | WORK-022; final-probes.cjs:13,84; child evidence accepted under standing POC delegation |
| BEH-http-007 | met | Committed cases5/16; supplemental case3 pre-store asset dispatch, baseline asset identity | WORK-022; S1; V4; child evidence accepted under standing POC delegation |
| BEH-config-001 | met | Committed cases8/11; supplemental case8 defaults/key matrix and9–11 actual startup/job independence | WORK-022; final-probes.cjs:74,77; V3; child evidence accepted under standing POC delegation |
| BEH-store-001 | met | Committed cases6–11/25–32; supplemental cases6–7 load/failure semantics | WORK-022; final-probes.cjs:56,67; child evidence accepted under standing POC delegation |
| BEH-store-002 + DC-json | met | Committed cases21–38 exact observation bytes; supplemental cases1–2/6–7/12 | WORK-022; final-probes.cjs:13,56,67,84; child evidence accepted under standing POC delegation |
| BEH-invoice-001 + D-INV/DC-invoice | met | Committed cases21–22/37–38/45; literal supplemental cases1–2/6 values and threshold/tax controls | WORK-022; final-controls.cjs; unchanged captured oracle; child evidence accepted under standing POC delegation |
| BEH-invoice-002 | met | Committed cases23–24/44; supplemental cases1–2 exact mixed persisted/API hold→job→release→rerun | WORK-022; final-probes.cjs:13; held-state control; child evidence accepted under standing POC delegation |
| BEH-invoice-003 | met | Committed cases21–38; supplemental case6 sequencing/count0/failures and7 real corrupt-invoice CLI | WORK-022; final-probes.cjs:56,67; child evidence accepted under standing POC delegation |
| BEH-cli-001 | met | Committed cases39–40/8/11; supplemental cases8–11 root/compiled/import/npm commands/logs/shutdown | WORK-022; final-probes.cjs:74,77; child evidence accepted under standing POC delegation |
| BEH-ci-001 with accepted V6 | met | Committed17–20; actual failing-test control and exact hosted push success | WORK-022; S2/S3; final-integrated-run.json; child evidence accepted under standing POC delegation |
| V1 validation/finite arithmetic/purity/no coercion | met | Committed cases3/13; supplemental cases4–5 independent schema/nonfinite/frozen/no-write | WORK-022; final-probes.cjs:42,49; child evidence accepted under standing POC delegation |
| V2 1MiB byte cap/media-independent body/abort | met | Committed cases3/15; supplemental case5 UTF8 exact/+1/split-byte observations | WORK-022; final-probes.cjs:49; child evidence accepted under standing POC delegation |
| V3 external HTTP-only key/fail-before-listen | met | Committed cases8/11; supplemental cases8–11 startup matrix and keyless actual npm invoice | WORK-022; S1; final-probes.cjs:74,77; child evidence accepted under standing POC delegation |
| V4 allowlisted known static bytes/containment | met | Committed cases5/16 symlink/traversal/error/bytes; supplemental case3; baseline identity | WORK-022; S1; child evidence accepted under standing POC delegation |
| V5 preserved routing and bounded500 | met | Committed cases1–4/12/14; supplemental case3 corrupt-store precedence and exact errors | WORK-022; final-probes.cjs:31; child evidence accepted under standing POC delegation |
| V6 fail-closed check-only Actions replacing Jenkins | met | Actual check pipeline and real failing test, pinned minimal YAML, current hosted originals | WORK-022; S2/S3; final-output.txt; child evidence accepted under standing POC delegation |
| Node22, strict TS runtime logic, Express5, pinned dependencies | met | Fresh npm ci/typecheck/build, exact resolved versions, thin JS wrappers/one shared implementation | WORK-022; S1; final-manifest.json; child evidence accepted under standing POC delegation |
| Identical scoped invoice artifacts + HTTP/job CLI contracts; all phase obligations | met | 46 committed cases plus12 cross-phase/edge cases; unchanged baseline oracles; exact persisted bytes/counts/eligibility | WORK-021 map and WORK-022 execution; original P1–P3 reports retained under actual SHAs; child evidence accepted under standing POC delegation |
| No runtime/pipeline secrets or checked public-path leakage | met | Empty example, generated unlogged test keys, direct review + bounded policy + error/no-disclosure checks; sanitized publication | WORK-022 S1/S2 and coordinator privacy review; not exhaustive external audit; child evidence accepted under standing POC delegation |
| Original harness/static/seeds, fixed source and fixture isolation | met | All39 candidate identities + baseline Git object comparisons; source not executed; no production writes | WORK-022 S1/final-manifest.json; child evidence accepted under standing POC delegation |
| Evidence/handover/independence/current candidate identity | met | Accepted mapping before independent execution, original outputs/controls, WORK-034 reviewed README update | WORK-021/022/034; independent parent report review accepted; child evidence accepted under standing POC delegation |

**Verification completion:** all required local target criteria met; failed/blocked/unrun/pending/unknown0. Independent synthesis review and native parent acceptance are complete, recorded on WORK-020. This acceptance will not create a new behavior approval or change required outcomes.

## Findings and handoff

Target findings0; unresolved required contract/harness/runtime findings0. Only target-branch edit in this iteration is independently reviewed documentation-only [WORK-034](../work/WORK-034.md),7 added/6 deleted over79842b3. Initial EPERM environment attempts and verifier-only sampling/wording corrections remain separately visible in execution originals. Earlier P1/P2 security and assertion findings remain in their original reports; no prior failure is erased.

**Delivery history:** [P1 transformation](phase-1-transformation.md), [P2 transformation](phase-2-transformation.md), [P3 transformation](phase-3-transformation.md) and owning issues retain exact integrations/reviews. Unchanged-runtime compatibility reuse after documentation-only840ce04 is explicit; final execution is fresh on840ce04, not old evidence renamed.

**Destination PR:** [PR#1 codemod/modernize→main](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1), exact head840ce04, **ready for review** after accepted verification was handed to Transform coordinator, current head/checks rechecked and ready-state read back. [Readiness evidence](final-pr-readiness.json). No destination merge, deployment, schedule or production-data operation is authorized.

**Try the migrated app:** [exact candidate README](https://github.com/dantasl/codemod-lab-legacy-orders/blob/840ce044c0fda0b171820d13c7c27fa76859158f/README.md#migrated-service-and-verification) and [handover](https://github.com/dantasl/codemod-lab-legacy-orders/blob/840ce044c0fda0b171820d13c7c27fa76859158f/docs/HANDOVER.md). Use Node22, `npm ci --ignore-scripts`, `npm run ci:check`; ordinary API/job commands write configured stores, tests use isolated fixtures. HTTP needs externally supplied API_KEY; invoice does not. No populated .env file is committed or loaded automatically.

**Separately owned limits:** production scheduler/finance receipt/secret stores/external consumers and crash/concurrent-writer guarantees remain outside accepted repository-local POC scope. Main is observed unprotected; no settings were changed. Historical privacy cache/third-party-copy removal is unverified. The migration lifecycle remains In Progress; historical preflight WORK-002/007 and migration-wide completion are not owned or changed by this final-verification stage, even though target capabilities were directly proven here. This report does not declare migration-wide completion. No new approval gate is invented.

## Review acceptance

2026-12-08T23:03:23+00:00 — Codex: Accepted substantive reconciliation after independent synthesis review of SHA256cc4f5d0e4f201e6d00315e701800cd205e0dc84d75c9db74813c2abada20c208. This edit updates only acceptance/readiness metadata; approved contract and executed candidate unchanged. Current PR/head/check readback840ce04/success. Handoff to Transform owner for PR readiness, no main merge.

2026-12-08T23:04:23+00:00 — Transform coordinator: current exact head and both successful hosted checks re-read, PR#1 marked ready and isDraft:false verified. No candidate change or destination merge.
