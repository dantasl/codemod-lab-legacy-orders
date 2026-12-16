# Security assessment — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-015 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-004](WORK-004.md), [WORK-005](WORK-005.md), [WORK-008](WORK-008.md), [WORK-009](WORK-009.md) |

**Procedure** — `codemod:assess`, `skills/assess/references/investigations/security.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-015](WORK-015.md), parent [WORK-011](WORK-011.md).

## Scope

Review local trust boundaries and operational concerns.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Inspect inputs, authorization, persistence, configuration and pipeline boundaries.
2. Separate observed controls, migration risks and unknowns. No live or external scans.

## Required evidence

- Source references, redacted findings, coverage and validation needs.

## Result

**Outcome:** limited

2026-12-16T02:18:40Z · Local macOS arm64 · checkout root · Git 2.54.0. Reviewed the pin and boundary above via git show against [source relationships](WORK-010.md) and [execution evidence](WORK-007.md). Application diff empty. Direct inspection, no index.

## Security and operational risks

Local defensive review of the pinned application, fixture handling and CI only. No network assessment, secret extraction, scanner run, advisory lookup or hosted results. No vulnerability rating or claim of security.

| Boundary | Source observation | Migration implication and check |
| --- | --- | --- |
| Key and authorization | [Config](../../../../config.js) 4 and [Jenkinsfile](../../../../Jenkinsfile) 4 embed a demo key (redacted). [Server](../../../../server.js) 68–78 checks it only for hold/release after lookup. | Supply the key externally and separately verify missing, wrong and valid key cases for both actions. Review missing configuration behavior. Preserve client-visible status order pending approval. |
| Request and invoice data | Server 14–18,50–61 collects and parses a body with no visible size or line schema check. [Job](../../../../jobs/invoice.js) 5–11 expects an iterable of priced lines. | Agree on validation and response semantics before introducing stricter behavior. Check that rejected input leaves data intact. Type declarations alone do not validate a request. |
| Files and data integrity | Server 31–39 handles a public asset separately. [Store](../../../../lib/store.js) 4–19 reads and writes configurable JSON. Job 31–32 makes two separate saves. | Keep public assets isolated from private configuration and data. Restrict writable paths and define recovery for interrupted saves. Current persistence is shared, with no demonstrated multi-process coordination. |
| CI and dependencies | Jenkinsfile 7–10 ignores test exit and includes deployment. [Manifest](../../../../package.json) lists no dependencies. | Keep the local CI proposal limited to build and verification. Review actual target dependencies once selected. No evidence for hosted pipeline controls. |

No live environment, scheduler, operator permissions or target dependency versions available. Review focused on expected controls and failure impact.

## Activity

- 2026-12-15 · Codex · Checked configuration, authorization, inputs, storage and pipeline boundaries. No remediation or external scan performed.
