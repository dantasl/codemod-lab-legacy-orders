# Define migration intent — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-001 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | None |

**Procedure** — `codemod:initialize`, `skills/initialize/references/records.md#intent-work-and-acceptance`.

Define the [migration intent](../reports/intent.md) covering the pinned source, invoice guarantee, public contracts, target and local delivery limits. The requester reviews the intent and can request revisions or explicitly accept it in Codex. Setting State to Done records acceptance.

## Activity

- 2026-12-15 · Codex verified the requested commit and [invoice source](../../../../jobs/invoice.js) in a new checkout. Started intent capture on the local state branch.
- 2026-12-15 · Codex saved the [intent](../reports/intent.md) and [local setup](../reports/execution-environment.md). The requester should review the proposed byte comparison and validation limits, then accept the intent or request edits. Approval remains pending.
