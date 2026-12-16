# Verify target behavior — Whole migration — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-028 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Final verification |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-007](WORK-007.md), [WORK-021](WORK-021.md), [WORK-023](WORK-023.md), [WORK-024](WORK-024.md), [WORK-029](WORK-029.md), [WORK-030](WORK-030.md) |

**Procedure** — codemod:verify-target, skills/verify-target/references/execution.md and reporting.md. Local Git only. [Intent](../reports/intent.md), [approved brief](../reports/migration-brief.md) at 548cc55, [behaviors](../reports/behaviors.md) e059bc7 and [guidance](../reports/target-stack-guidance.md) eda4490. No comparison against running legacy code. No changes to production or accepted expectations.

Synthesize the reviewed [mapping](WORK-029.md) and [execution](WORK-030.md) only on one integrated local candidate. Resolve each required obligation with recorded technical outcome and gaps. The requester retains final acceptance.

**Estimated work** — 2

## Result

**Outcome:** verified · accepted by the requester on 2026-12-15

[Whole-target report](../reports/target-verification.md) · [Transformation](../reports/transformation.md) · [Execution](WORK-030.md). Entire local codex/codemod/legacy-orders-6068ea3 at 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f. 27 distinct tests passed. The restored 21/21 rerun passed. The isolated regression failed as intended. All 21 approved dispositions covered with no required technical gap. GitHub-hosted execution excluded. No PR, push or deployment.

**Try the migrated app** — [Instructions at 5092765](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md). Node 22, a POSIX shell, locked install, local HTTP, external key and temporary stores.

## Activity

- 2026-12-15 · Codex · Requester retains final acceptance. Please accept the tested local revision and [report](../reports/target-verification.md) or identify the requested change. No approval for publishing or deploying is sought.

## Final approval

2026-12-15 · Requester · Recorded at 2026-12-16T02:51:12Z.

> I accept the verified local proof of concept at 5092765. Record my final approval, close out the migration in the local Git records, and give me a short final status. Keep everything local.

The requester accepted the [verified local proof of concept](../reports/target-verification.md) at `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`. The local branch, worktree and 19 tracked files matched the verified candidate. The [coverage](WORK-029.md), [execution](WORK-030.md) and original checksums were unchanged. The approval applies to the local scope only. No exception or further action is required.
