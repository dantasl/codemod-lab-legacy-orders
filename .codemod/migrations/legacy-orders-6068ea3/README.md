# Legacy Orders — Node 22 invoice parity

Modernize the order service and invoice job as a local proof of concept. Keep nightly invoices identical for the simulated finance team. The full legacy-orders repository at `6068ea38722178b7ddae5ccffa89602c06ec437a` is the sole source.

[Run 2 lab report](../../../docs/LAB-REPORT.md) · [Comparison](../../../docs/COMPARISON.md) · [Public tree](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5)

This sanitized snapshot follows the completed local experiment. The table below describes the original run. [Public equivalents](../../../docs/LAB-REPORT.md#public-checkpoints) have the same application trees and separate Git metadata.

## Tracking configuration

| Field | Value |
| --- | --- |
| Provider | git |
| Repository | https://github.com/dantasl/codemod-lab-legacy-orders.git |
| State branch | `codex/codemod/state/legacy-orders-6068ea3` |
| Publication | Local only |
| Migration ID | `legacy-orders-6068ea3` |
| Root | `.codemod/migrations/legacy-orders-6068ea3/` |
| Migration home | [README.md](README.md) under this root on the state branch |
| Report store | Tracked Markdown in `reports/` under this root on the state branch |
| Work mappings | `work/WORK-NNN.md` moves from Backlog to In Progress, In Review and Done (accepted). Canceled leaves prerequisites unsatisfied. Blocked by lists direct prerequisites. |
| Human action | User required: Yes for pending human decisions or review. The requester approves intent. |
| Groups | Migration readiness, Migration, Final verification |
| Lifecycle | Completed |

## Migration readiness

Agree on the outcome and establish technical readiness before implementation.

### Scope

Define intent, check local readiness, assess the pinned source, review its behavior and prepare a phased brief. Scope includes both phases and local whole-target verification.

### Key issues

- [Define migration intent](work/WORK-001.md)
- [Run preflight checks](work/WORK-002.md)
- [Assess the migration](work/WORK-011.md)
- [Identify and approve source behaviors](work/WORK-016.md)
- [Prepare migration brief](work/WORK-019.md)

### Completion criteria

- The requester accepts the intent and its issue reaches Done.
- Preflight records reviewed checks, remaining limits and follow-up. No required check, decision or blocker remains unresolved. The source graph records the baseline, scope, relationships and coverage limits.
- The assessment and investigations have been reviewed, with recommendations and gaps documented.
- Source review and behavior extraction are complete. The requester approves every current behavior, with evidence and coverage limits recorded.
- The requester accepts the brief and queued breakdown with phase boundaries, dependencies, entry and completion criteria, evidence and validation plans. Implementation requires separate authorization.

## Migration

Local execution of the [two-phase brief](reports/migration-brief.md). [Plan approved](work/WORK-019.md). P1 accepted. P2 integrated locally at 5092765. [Final approval recorded](work/WORK-028.md#final-approval).

### Key issues

| Phase | Implementation | Integration and verification |
| --- | --- | --- |
| P1 · Invoicing and storage | [Pilot](work/WORK-022.md) | [Mixed-system integration](work/WORK-021.md) and [independent pilot check](work/WORK-023.md) |
| P2 · HTTP and CI | [Express API](work/WORK-025.md) then [workflow](work/WORK-026.md) | [Combined integration](work/WORK-024.md) |

### Completion criteria

The requester accepts all required work at the tested local revisions. The coordinator verifies each coding change reached its immediate parent and records its history. Both P1 gates precede P2. Record deviations and outstanding final verification needs separately. No PR, deployment or remote work is in scope.

## Final verification

[Whole migration](work/WORK-028.md) · [Coverage](work/WORK-029.md) · [Independent execution](work/WORK-030.md). The requester accepted the verified local target on 2026-12-15.

## Completion

**Completed locally on 2026-12-15** at `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f` on `codex/codemod/legacy-orders-6068ea3`. All 30 work items are Done. No pending decisions or required exceptions remain.

| Scope | Evidence and acceptance |
| --- | --- |
| Readiness · 21 items | [Approved intent](work/WORK-001.md), [preflight](work/WORK-002.md), [accepted assessment](work/WORK-011.md), [catalog approval](work/WORK-016.md) and [approved plan](work/WORK-019.md). Optional scanner limitations remain documented. |
| Implementation · 6 items | [P1 integration](work/WORK-021.md) and [independent verification](work/WORK-023.md) accepted before expansion. [P2 integration](work/WORK-024.md) covered the compiled API, CLI, storage, configuration, validation and local workflow. The [transformation report](reports/transformation.md) records review, checked instructions and handoff. |
| Final verification · 3 items | [Coverage](work/WORK-029.md) and [execution](work/WORK-030.md) support [requester acceptance](work/WORK-028.md#final-approval). All 21 catalog entries accounted for, 27 distinct tests passed and both invoice fixtures matched the recorded bytes. |

Only local Git delivery was requested. Hosted CI, publication, deployment and cutover remain outside scope.

## Resources

| Purpose / phase | Record |
| --- | --- |
| Shared source and migration repository | [dantasl/codemod-lab-legacy-orders](https://github.com/dantasl/codemod-lab-legacy-orders) |
| Baseline invoice job | [jobs/invoice.js](../../../jobs/invoice.js) |
| Initialization · intent | [Migration intent](reports/intent.md) |
| Initialization · local setup | [Execution environment](reports/execution-environment.md) |
| Source assessment | [Assessment](reports/assessment.md) · [Legacy test output](work/WORK-007.md) |
| Source behavior catalog | [Migration behaviors](reports/behaviors.md) · [Approval](work/WORK-016.md) |
| Brief · target decisions | [Target-stack guidance](reports/target-stack-guidance.md) |
| Planning | [Migration brief](reports/migration-brief.md) · [Queued work](#migration) |
| P1 · local candidate | [Pilot report](reports/p1-pilot.md) · [Independent verification](reports/p1-verification.md) |
| P2 · API and CI | [Local transformation and run instructions](reports/transformation.md) |
| Whole target | [Independent verification](reports/target-verification.md) · [Final review](work/WORK-028.md) |

[Migration updates](updates.md)
