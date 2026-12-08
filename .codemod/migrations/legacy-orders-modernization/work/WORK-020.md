# Verify target behavior — Whole migration — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-020 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Final verification |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md); [WORK-018 — Prepare migration brief — System — Migration](WORK-018.md); [WORK-021 — Map final behavior and scenario coverage](WORK-021.md); [WORK-022 — Run integrated target verification](WORK-022.md); [WORK-025](WORK-025.md); [WORK-027](WORK-027.md); [WORK-028](WORK-028.md); [WORK-030](WORK-030.md); [WORK-031](WORK-031.md); [WORK-033](WORK-033.md); [WORK-034](WORK-034.md) |

**Procedure:** codemod:verify-target — skills/verify-target/SKILL.md and skills/verify-target/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Coordinate independent whole-migration verification for one integrated candidate against accepted intent, behaviors and brief; candidate is79842b32894a9d66cbabcce49d7524c262acad09 on published codemod/modernize.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Reconcile accepted inputs, implementation/phase issues, candidate and evidence; add direct blockers when actual issues exist.
2. Coordinate children; do not execute with unresolved gates or candidate.
3. Synthesize accepted child evidence for same candidate and map criteria to owner/result/resolution.
4. Route defects to Transform; save report only with substantive synthesis and obtain review.

## Required evidence

- Accepted child evidence for one candidate.
- Criteria/candidate/runtime/outcomes, cross-phase coverage, gaps/repairs and review.

## Result

**Outcome:** verified

**Role:** Whole-migration verification parent in Final verification.

**Migration brief:** [Accepted brief](../reports/migration-brief.md); all phase implementation/verification outcomes accepted through WORK-033.

## Current authorization and candidate

2026-12-08T22:46:46+00:00 — Codex: Requester explicitly authorized whole-target independent checks, in-scope repairs and report/README updates. Prior standing POC technical delegation supplies routine review/acceptance authority; no main merge, deploy or schedule change. Exact integrated/published candidate79842b32894a9d66cbabcce49d7524c262acad09; state baseline96eefc1. Independent non-author whole_target_verifier assigned task-only context. Coverage WORK-021 must be saved/reviewed/accepted before WORK-022 execution; parent synthesis waits on accepted children. Existing phase/hosted evidence is input, not final verification. Estimate Unknown; no elapsed effort inferred.

2026-12-08T22:49:56+00:00 — Codex: Candidate rebound to accepted doc-only840ce044c0fda0b171820d13c7c27fa76859158f, published codemod/modernize; WORK-034 Done. All executable/test/fixture/dependency/workflow bytes match accepted79842b3. Coverage identities refreshed before acceptance/execution; original phase evidence preserved with unchanged-runtime compatibility basis. Final execution still pending.

2026-12-08T23:00:59+00:00 — Codex: Both accepted children refer to exact840ce044; all implementation/phase/doc-followup prerequisites Done. Started substantive parent synthesis after accepted WORK-022. Final report technical verified, awaiting independent non-author synthesis review; standing authority applies only after that review.

## Accepted final verification

2026-12-08T23:03:23+00:00 — Codex: Accepted [parent final verification](../reports/target-verification.md) and per-criterion reconciliation after [independent synthesis review](../reports/final-synthesis-review.md) found no blockers/corrections on reviewed SHA256cc4f5d0e4f201e6d00315e701800cd205e0dc84d75c9db74813c2abada20c208. Exact candidate840ce044c0fda0b171820d13c7c27fa76859158f;58 unique required groups passed,11 unique controls effective; required gaps0. Standing POC delegation supplies native acceptance, not fabricated subsequent personal approval. Current remote/PR sameSHA, both hosted checks successful. Final evidence accepted; handed to Transform for PR readiness. Lifecycle/migration-wide completion and historical preflight stay separately owned. No merge/deploy or broader completion.
