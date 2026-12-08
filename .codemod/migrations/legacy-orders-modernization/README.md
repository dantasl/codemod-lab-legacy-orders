# Legacy orders modernization

Modernize the legacy-orders Node.js order service while preserving the HTTP API and invoice-job CLI contracts and producing identical invoices.

**Run closed — 2026-12-08T23:35:27+00:00.** Accepted repository-local scope is Completed:34/34 work records Done, preflight reconciled, whole-target verification accepted and documentation/handover complete. [Workflow closeout reconciliation](reports/target-verification.md#workflow-closeout-reconciliation). PR#1 remains open/unmerged; all phase branches are retained.

## Tracking configuration

| Field | Value |
| --- | --- |
| Provider | git |
| Repository | https://github.com/dantasl/codemod-lab-legacy-orders.git |
| State branch | codex/codemod/state/legacy-orders-modernization |
| Publication | Verified checkpoint pushes authorized by requester to origin/codex/codemod/state/legacy-orders-modernization; no force push |
| Migration ID | legacy-orders-modernization |
| Root | .codemod/migrations/legacy-orders-modernization/ |
| Report store | reports/ |
| Work mappings | Backlog; In Progress; In Review; Done (accepted); Canceled (not accepted) |
| Human action | User required: Yes on unfinished work |
| Lifecycle | Completed |

## Migration readiness

### Key issues

- [Define migration intent](work/WORK-001.md)
- [Run preflight checks](work/WORK-002.md)
- [Assess the migration](work/WORK-011.md)
- [Identify and approve source behaviors](work/WORK-016.md)
- [Prepare migration brief](work/WORK-018.md)

### Completion criteria

- Intent is Done, recording requester acceptance.
- Local execution is selected; cloud setup does not apply.
- Every preflight check is reviewed and complete; required failures, blockers, deferred decisions and unrun stages are resolved.
- Preflight summarizes readiness, coverage, gaps and follow-up.
- Source graph records exact baseline/boundary, relationships and coverage limits.
- Assessment investigations and synthesis are reviewed with recommendations and open decisions explicit.
- Behavior catalog is source-backed, coverage-reconciled and explicitly approved by the requester.
- Requester accepts the brief and prepared Migration breakdown with phases, criteria, evidence, validation, assumptions and entry conditions explicit. The accepted implementation breakdown has since been executed; see the Migration section.

Completion records reviewed readiness and does not authorize implementation.

## Migration

Implementation breakdown is tracked under the [migration brief](reports/migration-brief.md): P1 [WORK-025](work/WORK-025.md), P2 [WORK-028](work/WORK-028.md), P3 [WORK-031](work/WORK-031.md), each with one implementation slice and a separate independent verification record. All three implementation phases are integrated; independently verified snapshot840ce044c0fda0b171820d13c7c27fa76859158f is followed by README-only presentation commit84861e63d7946ecbf3411920c48a148e60bf5f8d. No runtime/test/fixture/workflow changes. P1/P2/P3 independent phase checks are complete. Whole-target verification is verified/accepted; cumulative PR#1 is ready for review, not merged. Migration lifecycle is Completed after the explicit requested closeout and complete34-record reconciliation; PR#1 stays unmerged and phase branches are preserved. Completion is not merge/deploy authorization.

### Completion criteria

- Agreed implementation and required phase verification are complete under agreed review.
- Required work is integrated into the migration branch with delivery evidence.
- Deviations and remaining verification needs are recorded for final verification.

## Final verification

- [Verify target behavior — Whole migration](work/WORK-020.md) — Done/verified on840ce04 after accepted mapping, independent execution and independent synthesis review; [final report](reports/target-verification.md).

### Completion criteria

- Required verification is tied to one exact candidate and accepted criteria.
- Whole-migration coverage and cross-phase interactions are checked.
- Documentation and handover requirements are complete.
- Final evidence maps required criteria to owners, current results and acceptance/resolution.

Verification acceptance does not authorize destination merge, deployment, cutover or release.

## Resources

| Purpose / phase | Record |
| --- | --- |
| Source and migration repository | https://github.com/dantasl/codemod-lab-legacy-orders.git |
| Migration intent | reports/migration-intent.md |
| Execution environment | reports/execution-environment.md |
| Migration assessment | [reports/migration-assessment.md](reports/migration-assessment.md) — Accepted |
| Source behaviors | [reports/migration-behaviors.md](reports/migration-behaviors.md) — Approved |
| Behavior technical review | [reports/behavior-source-review.md](reports/behavior-source-review.md) |
| Target-stack guidance | [reports/target-stack-guidance.md](reports/target-stack-guidance.md) |
| Migration brief | [reports/migration-brief.md](reports/migration-brief.md) — Accepted under standing POC authorization |
| P1 transformation | [reports/phase-1-transformation.md](reports/phase-1-transformation.md) — complete |
| P1 independent verification | [reports/phase-1-verification.md](reports/phase-1-verification.md) — verified |
| P2 transformation | [reports/phase-2-transformation.md](reports/phase-2-transformation.md) — complete |
| P2 independent verification | [reports/phase-2-verification.md](reports/phase-2-verification.md) — verified |
| Migration updates | updates.md |
| P3 transformation | [reports/phase-3-transformation.md](reports/phase-3-transformation.md) — complete |
| Cumulative draft review | [PR#1](https://github.com/dantasl/codemod-lab-legacy-orders/pull/1) — ready for review, final verification accepted |
| P3 independent verification | [reports/phase-3-verification.md](reports/phase-3-verification.md) — verified |
| Final coverage | [reports/final-behavior-coverage.md](reports/final-behavior-coverage.md) — accepted |
| Final execution | [reports/final-execution.md](reports/final-execution.md) — verified |
| Whole-target final report | [reports/target-verification.md](reports/target-verification.md) — verified/accepted |
| Synthesis review | [reports/final-synthesis-review.md](reports/final-synthesis-review.md) — no blockers |
| Repository presentation | [Main guide and branch map](https://github.com/dantasl/codemod-lab-legacy-orders#branch-guide) — main881ab0d, target84861e6; documentation only |
| Run closeout | [Existing final report — workflow reconciliation](reports/target-verification.md#workflow-closeout-reconciliation) — Completed;34/34 Done |
