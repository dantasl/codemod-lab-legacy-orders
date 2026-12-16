# Verify target behavior — P1 invoice and storage pilot

| Field | Value |
| --- | --- |
| ID | WORK-023 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | None |
| State | Done |
| Assignee | independent_pilot |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-027](WORK-027.md), [WORK-022](WORK-022.md) |

**Procedure** — `codemod:transform` · `skills/transform/references/records.md`

**Migration brief** — [P1 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Brief approved](WORK-019.md). Local P1 only. Target capability scoped to [Node 22 and TypeScript](WORK-027.md).

**Scope** — Criterion E. Wait for the accepted [pilot](WORK-022.md) on the local integration branch. Bind the exact SHA, Node 22, emitted program, runner, locked settings and disposable inputs. No dependency on the integration aggregate or API rewrite. Do not run the legacy service or modify candidate code.

**Verification** — A verifier independent of implementation follows `skills/codemod/references/independent-verification.md`. Check A–C against the approved obligations, frozen T1/T2 bytes and fixed expectations. Verify amount fields by ID, order, state, CLI exit and counts, rerun, invalid data and save effects. Change the threshold operator to inclusive in a throwaway copy. Require the T1 amount assertion to fail with 1,026.00 instead of 1,080.00. Confirm the original is unchanged and rerun it clean. Report actual counts, negative control, commands, hashes and residual gaps in a dedicated local pilot verification report when evidence exists.

**Review and acceptance** — Requester separately accepts this evidence. No required missing or skipped check permits expansion. A changed candidate requires revalidation.

**Estimated work** — 3

## Result

**Outcome:** passed · independent 9/9, injected defect detected, restored 9/9.

[Independent report](../reports/p1-verification.md) for `4b4a955bdf2056419cfc979ed0bb34a41661af58`. The independent verifier checked A–C on a disposable archive at 2026-12-16T02:35:42Z–02:35:50Z. The comparison mutation failed exactly the T1 assertion, 1026 actual versus 1080 expected. All 9 passed after restoration. Technical evidence is available for requester review.

## Activity

- 2026-12-15 · Codex recorded the explicitly requested pre-integration candidate checks. Acceptance remains pending. Confirm the exact revision and refresh evidence if it changes.

- 2026-12-15 · Requester independently accepted this result in [the continuation decisions](../reports/intent.md). At 02:40:09Z Dec 16 the coordinator verified the direct local fast-forward of codex/codemod/legacy-orders-6068ea3 from 6068ea3 to 4b4a955bdf2056419cfc979ed0bb34a41661af58 from its invoice-store branch. Identical to the tested revision with unchanged runner, settings and fixtures. Original independent 9/9, injected defect detected, restored 9/9 evidence applies without a rebuild. No remote action.
