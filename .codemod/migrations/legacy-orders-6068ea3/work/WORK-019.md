# Prepare migration brief — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-019 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-011](WORK-011.md), [WORK-016](WORK-016.md), [WORK-020](WORK-020.md) |

**Procedure** — `codemod:brief` · `skills/brief/SKILL.md`

[Migration brief](../reports/migration-brief.md) · [Queued work](../README.md#migration)

## Scope

Plan the complete local proof of concept from [intent](../reports/intent.md), [assessment](../reports/assessment.md) and [approved behaviors](../reports/behaviors.md). Invoicing and storage go first, including an order at the exact threshold. The requester reviews the brief and its work breakdown. No code changes or publication.

## Steps

1. Reconcile input revisions, relationships and [guidance work](WORK-020.md).
2. Plan the pilot, later work, verification ownership, prerequisites and rollback. Queue the records behind this decision.
3. Verify the saved plan, links and dependencies. Request human acceptance and stop.

## Required evidence

- Source-to-target mapping, behavior coverage, scope, acceptance criteria and owners.
- Verified phase dependencies, integration and independent pilot checks with measurable outcomes.
- Reviewable local plan, complete queued work and declared setup limits.

## Result

**Outcome:** prepared

[Brief draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`. The [work breakdown](../README.md#migration) covers both phases. Input revisions and limitations are in the brief. Approved descriptions match the e059bc7 snapshot. The recorded threshold fixture, amounts and digest were checked against [WORK-007](WORK-007.md).

| Phase | Coding work | Integration and exit |
| --- | --- | --- |
| P1 | [Invoice and store pilot](WORK-022.md) | [Integration](WORK-021.md) and [independent pilot verification](WORK-023.md) |
| P2 | [API](WORK-025.md) then [CI](WORK-026.md) | [Combined integration](WORK-024.md) after both P1 gates |

All six records were queued at review. No cycles. [Toolchain](WORK-007.md) and local Git delivery settings remain execution prerequisites. No code or new target evidence.

## Activity

- 2026-12-15 · Codex · The requester should review the [brief](../reports/migration-brief.md) and [queued work](../README.md#migration) together. Explicitly accept both in chat or mark this item Done, or request revisions. Acceptance does not start implementation.
- 2026-12-15 · Codex recorded the requester’s decision on the brief and linked breakdown at 548cc5518a6c2971d5a13067f8d6cae03fcc09c9. “I approve the brief.” Only P1 implementation and local independent checks are requested.
