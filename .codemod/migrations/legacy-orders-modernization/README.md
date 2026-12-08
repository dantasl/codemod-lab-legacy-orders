# Legacy orders modernization

Modernize the legacy-orders Node.js order service while preserving the HTTP API and invoice-job CLI contracts and producing identical invoices.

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
| Lifecycle | In Progress |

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
- Requester accepts the brief and prepared Migration breakdown with phases, criteria, evidence, validation, assumptions and entry conditions explicit. Implementation remains queued.

Completion records reviewed readiness and does not authorize implementation.

## Migration

Implement only the accepted brief. No execution issues exist until brief planning prepares them.

### Completion criteria

- Agreed implementation and required phase verification are complete under agreed review.
- Required work is integrated into the migration branch with delivery evidence.
- Deviations and remaining verification needs are recorded for final verification.

## Final verification

- [Verify target behavior — Whole migration](work/WORK-020.md) coordinates final mapping and integrated target verification after upstream acceptance.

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
| Source behaviors | [reports/migration-behaviors.md](reports/migration-behaviors.md) — Awaiting requester approval |
| Behavior technical review | [reports/behavior-source-review.md](reports/behavior-source-review.md) |
| Migration updates | updates.md |
