# Plan behavior extraction

| Field | Value |
| --- | --- |
| ID | WORK-017 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-016](WORK-016.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-011](WORK-011.md) |

**Procedure** — `codemod:behaviors` · `skills/behaviors/references/extraction/partitioning.md`

[Approved intent](../reports/intent.md) · [Accepted assessment](../reports/assessment.md) · [Source relationships](WORK-010.md)

## Scope

Allocate the local source, contracts and assessed journeys at the approved revision per `skills/behaviors/references/records.md`. Keep technical findings separate from policy.

## Steps

1. Compare accepted inputs, source revision and relationships.
2. Assign unique primary responsibility and record context, exclusions and open questions.
3. Create the package assignments. Map all relevant components, flows, actors and journeys.
4. Verify dependencies and coverage before starting inspection.

## Completion criteria

- Every relevant area is allocated or explicitly excluded with reasons.
- Assignments and directed dependencies are valid and acyclic.
- Required gaps remain visible.

## Result

**Outcome:** extracted

One representative package, [PKG-orders](WORK-018.md), owns the full flow. The service and job share two JSON stores and four runtime modules. Keeping them together preserves the link between a hold and the next invoice.

| Source area | Allocation | Questions |
| --- | --- | --- |
| C1 · server.js and public/ · F1, F2 | PKG-orders · ACT-client, ACT-key · JRN-order, JRN-hold | Which requests, keys and states change orders? |
| C2 · jobs/invoice.js · F3 | PKG-orders · ACT-job, ACT-finance · JRN-night, JRN-hold | Which lines, thresholds, rounding steps and result fields affect finance? |
| C3 · config.js, lib/store.js, data/ · F1–F3 | PKG-orders · all three journeys | What defaults, file writes and failure effects cross processes? |
| C4 · package.json, test/ and Jenkinsfile · F4 | PKG-orders · verification context across journeys | Which commands and assertions actually run? |

README supplies usage context. Ignore rules, demo instructions and result notes are outside executable coverage. External consumers, schedules, environment and deployment are unavailable. No unassigned required units. No dependency cycles. Parent and plan directly require intent and assessment. Package also requires this plan.

## Activity

- 2026-12-15 · Codex · Checked the full allocation against the accepted inventory. One bounded package covers all four flows.
