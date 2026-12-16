# Build toolchain — P1 local TypeScript capability

| Field | Value |
| --- | --- |
| ID | WORK-027 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-003](WORK-003.md) |

**Procedure** — `codemod:preflight` · `skills/preflight/references/checks/build-toolchain.md`

[Intent](../reports/intent.md) · [Local environment](../reports/execution-environment.md) · [Source access](WORK-004.md)

## Scope

Separate P1 build capability from the [combined check](WORK-007.md). Same pinned source, local Node 22 and TypeScript only.

## Steps

Verify the selected runtime, strict compiler and real Node test execution in disposable space. Keep the Express check with P2.

## Required evidence

Command, UTC time, runtime, versions and passing nonempty test. No application edits.

**Estimated work** — Unknown

## Result

**Outcome:** passed

[Current P1 probe](WORK-007.md#activity) at 2026-12-16T02:32:22Z verified offline setup, TypeScript 5.9.3 strict build and 1/1 Node 22.23.2 tests. Local runtime and dependencies match this request. No Express result claimed.

## Activity

- 2026-12-15 · Codex · Separated the verified P1 capability from the remaining P2 work. No setup prerequisite waived.
