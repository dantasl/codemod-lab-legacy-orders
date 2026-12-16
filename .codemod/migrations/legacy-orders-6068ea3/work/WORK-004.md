# Source access — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-004 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md) |

**Procedure** — `codemod:preflight`, `skills/preflight/references/checks/source-access.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-004](WORK-004.md), parent [WORK-002](WORK-002.md).

## Scope

Verify the local repository and immutable source.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Compare Git root, origin and host with setup.
2. Resolve the SHA and compare current files, shallow history and unpublished records.

## Required evidence

- Exact commit, tree, checkout identity, differences and available history.

## Result

**Outcome:** passed

2026-12-16T02:16:46Z · Local macOS arm64 · checkout root · durations unmeasured.

pwd and git rev-parse --show-toplevel both resolve to the configured legacy-orders-6068ea3 under the existing workspace. Dedicated sidebar registration remains unverified. git remote -v matches the recorded HTTPS origin with push disabled. git rev-parse confirms the pinned SHA above and tree 436ea818de211b88bf840af647201d1f5c028f54. git ls-tree shows 14 regular files. Shallow repository. git log, status and diff show only local records after the pin (HEAD 15c83b2cf73bbf2ee61405bf1a64f018fd82c962, three local commits and two active record edits). No application differences. Local objects suffice without remote access.

## Activity

- 2026-12-15 · Codex · Confirmed the fixed source root and Git identity. Use the original SHA for every source read.
