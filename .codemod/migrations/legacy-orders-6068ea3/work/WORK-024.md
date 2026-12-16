# P2 — Integrate the Express service and local CI definition

| Field | Value |
| --- | --- |
| ID | WORK-024 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-007](WORK-007.md), [WORK-021](WORK-021.md), [WORK-023](WORK-023.md), [WORK-025](WORK-025.md), [WORK-026](WORK-026.md) |

**Procedure** — `codemod:transform` · `skills/transform/SKILL.md`

**Migration brief** — [P2 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Approved plan](WORK-019.md) and [local continuation](../reports/intent.md). The requester authorizes passing, independently reviewed local fast-forwards through verification and retains final acceptance.

## Implementation scope

C1–C4, F1–F4 and all three journeys. Confirm [P1 integration](WORK-021.md) and [independent verification](WORK-023.md) cover the same revision. Require Express 5 startup and toolchain evidence. Verify [API](WORK-025.md) and [CI](WORK-026.md) both reached the proposed local integration branch `codex/codemod/legacy-orders-6068ea3`. Local handoff only, no publication or deployment.

## Plan and acceptance

The coordinator runs the clean Node 22 build at the integrated SHA, then sets both harness commands to compiled target programs. Require 5/5 with no skips, all focused API, storage and job checks, T1/T2 and the zero-count repeat matching saved bytes. Review local workflow commands, failure propagation and instructions. Record the exact build, versions, fixtures, commands, counts, review decisions and open limits against all 21 behavior dispositions.

If results diverge, pause, preserve evidence and return to the accepted P1 combination with fresh stores. The requester accepts phase integration. Whole-migration verification remains separately owned and unrun.

**Estimated work** — 2

## Result

**Outcome:** passed

[Integrated clean run](../evidence/p2/integration.txt) · 2026-12-16 02:44:31–37Z · Node 22.23.2, npm 10.9.8. Locked offline install and strict build of 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f on codex/codemod/legacy-orders-6068ea3. Verified ancestry through the accepted [pilot](WORK-021.md), [API](WORK-025.md) and [CI](WORK-026.md). Unchanged original tests, data and asset. Both compiled commands served all three journeys. P 9/9, A 7/7, H 5/5, zero skips. T1/T2 1080 and 1026.01, digest and repeat passed. Local workflow failure control and restoration apply on this identical SHA. [All 21 dispositions](WORK-029.md) covered by development suites and workflow review, with additional independent probes separately assigned.

**Try the migrated app** — README.md at the SHA above. With Node 22, local HTTP and disposable stores, the documented npm start, health, create and read requests returned 200/201/200. After shutdown the job issued 1 invoice totaling 1080 and 0 on repeat.

[Transformation report](../reports/transformation.md) · Direct local integration only. No PR or hosted workflow.

## Activity

- 2026-12-15 · Codex · Technical P2 integration accepted under the requester’s reviewed, passing fast-forward authorization. Whole-target execution follows. The requester retains final acceptance.
