# P1 — Integrate the invoice and storage pilot

| Field | Value |
| --- | --- |
| ID | WORK-021 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-027](WORK-027.md), [WORK-022](WORK-022.md) |

**Procedure** — `codemod:transform` · `skills/transform/SKILL.md`

**Migration brief** — [P1 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Brief approved](WORK-019.md). Local P1 only. Target capability scoped to [Node 22 and TypeScript](WORK-027.md).

## Implementation scope

C2, C3 and build support in C4. JRN-night and the JRN-order/JRN-hold handoff. Preserve BEH-INV-01–08 and BEH-IO-01–02 while the original API and imports remain intact. No Express or CI replacement.

## Plan and acceptance

After [the pilot](WORK-022.md) reaches proposed local branch `codex/codemod/legacy-orders-6068ea3`, confirm the exact integrated SHA and A–C evidence. Destination remains open in [intent](../reports/intent.md). Confirm Node 22, compiled job, local listener and isolated paths. Own criterion D. Run the unchanged harness with SERVER_CMD selecting the pinned server and JOB_CMD selecting the built CLI. Require five passes, no skips, and evidence of actual command selection and shared file handoff. Capture command, fixture identity, output and elapsed time in the phase report. Stop on mismatches and restore disposable fixtures.

The requester accepts this integration independently of [pilot verification](WORK-023.md). Both are required for P2 against the same revision.

**Estimated work** — 2

## Result

**Outcome:** passed · mixed harness 5/5.

[Candidate report](../reports/p1-pilot.md). The coordinator ran the mixed-system check on `4b4a955bdf2056419cfc979ed0bb34a41661af58` at 2026-12-16T02:35:07Z–02:35:10Z. The unchanged suite passed 5/5 with the compiled job, with the [same invoice bytes as the baseline](../evidence/p1/clean-build.txt). Reconfirm the revision before applying this evidence to integration.

## Activity

- 2026-12-15 · Codex recorded the explicitly requested pre-integration candidate checks. Acceptance remains pending. Confirm the exact revision and refresh evidence if it changes.

- 2026-12-15 · Requester independently accepted this result in [the continuation decisions](../reports/intent.md). At 02:40:09Z Dec 16 the coordinator verified the direct local fast-forward of codex/codemod/legacy-orders-6068ea3 from 6068ea3 to 4b4a955bdf2056419cfc979ed0bb34a41661af58 from its invoice-store branch. Identical to the tested revision with unchanged runner, settings and fixtures. Original mixed harness 5/5 evidence applies without a rebuild. No remote action.
