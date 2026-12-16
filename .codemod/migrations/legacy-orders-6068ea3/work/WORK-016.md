# Identify source behaviors — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-016 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-011](WORK-011.md) |

**Procedure** — `codemod:behaviors` · `skills/behaviors/SKILL.md`

[Approved intent](../reports/intent.md) · [Accepted assessment](../reports/assessment.md) · [Source relationships](WORK-010.md) · [Behavior catalog](../reports/behaviors.md)

## Scope

Capture the HTTP and invoice CLI contracts, including shared file and configuration effects, at dantasl/codemod-lab-legacy-orders `6068ea38722178b7ddae5ccffa89602c06ec437a`, boundary `.`. Use only the pinned sample and its local evidence. Exclude implementation, new tests, production systems and desired policy.

## Steps

1. Confirm source, intent, assessment and direct relationship evidence.
2. Plan bounded work, inspect all assigned units and verify findings before saving.
3. Reconcile cross-cutting conditions and gaps, then hand the catalog to the requester for approval.

## Required evidence

- Stable behaviors with conditions, exceptions, effects, immutable source citations and distinct execution evidence.
- Allocation, package checkpoints and coverage for components, journeys and flows.
- A verified saved catalog and the requester's explicit decision on all current descriptions before Done.

## Result

**Outcome:** extracted

[Catalog](../reports/behaviors.md) at local Git commit `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. Verified 2026-12-16T02:24:46Z. [Plan](WORK-017.md) and [PKG-orders](WORK-018.md) are technically complete. The 21 descriptions cover BEH-INV-01–08, BEH-API-01–09, BEH-IO-01–02 and BEH-OPS-01–02. One package owns the shared order flags and both files, with no duplicate or conflicting claims. See the catalog for observation limits. All 21 descriptions are approved.

## Activity

- 2026-12-15 · Codex · The requester should review the [saved catalog](../reports/behaviors.md) at e059bc70a6fe2b01a4cf098b0f4835c4a17567c0. Approve all descriptions or specify a subset, correct an extraction, propose a behavior change or flag a discussion item. Keep the parent open until every current behavior is approved.
- 2026-12-15 · Codex recorded the requester’s decision on the complete [catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0` verbatim. “I approve the catalog.”
