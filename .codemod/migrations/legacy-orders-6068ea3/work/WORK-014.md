# Maintainability and verification — Legacy Orders — Node 22 invoice parity

| Field | Value |
| --- | --- |
| ID | WORK-014 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-004](WORK-004.md), [WORK-005](WORK-005.md), [WORK-008](WORK-008.md) |

**Procedure** — `codemod:assess`, `skills/assess/references/investigations/maintainability-and-verification.md`.

**Intent** — [Approved migration intent](../reports/intent.md)

**Migration context** — Local Git, `codex/codemod/state/legacy-orders-6068ea3`, [home](../README.md), [report store](../reports/), [environment](../reports/execution-environment.md), [WORK-014](WORK-014.md), parent [WORK-011](WORK-011.md).

## Scope

Measure scale, locate coupling and check evidence for finance parity.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders | Pinned SHA | `6068ea38722178b7ddae5ccffa89602c06ec437a` | `.` |

**Limits** — Pinned local sample only. No remote runs, external source inputs, remediation or application edits.

## Steps

1. Read verified tools, test baseline, package, documentation and source.
2. Measure physical lines and trace assertions.
3. Prioritize structural choices and missing evidence without changing tests.

## Required evidence

- Reproducible counts, contract coverage, debt, alternatives and limits.

## Result

**Outcome:** limited

2026-12-16T02:18:40Z · Local macOS arm64 · checkout root · Git 2.54.0. Reviewed the pin and boundary above via git show against [source relationships](WORK-010.md) and [execution evidence](WORK-007.md). Application diff empty. Direct inspection, no index.

## Maintainability and verification

**Scale** — git ls-tree -r --name-only at the pin, then git show for each blob piped to /usr/bin/wc -l. Physical newline counts include blank lines and comments. Application JavaScript 155 lines across four files (server 87, job 37, store 25, config 6). Test JavaScript 95. Other tracked files include package.json 14, data JSON 5, HTML 2, Jenkinsfile 13, Markdown 162 and ignore rules 6. No generated/vendor tree. No complexity, dead-code or duplicate scan. [Tool limits](WORK-006.md). Direct review covers all runtime modules and test assertions.

### Behavioral evidence and verification

| Contract | Executed evidence | Gap or proposed check |
| --- | --- | --- |
| F3 invoice arithmetic | [Harness](../../../../test/parity.test.js) 82–88 checks two totals using subtotal lookups. Separate CLI probe covers 1000 and 1000.01. | Match by order ID and compare whole invoice bytes, count, flags and exit. Include fractional cents and mixed eligibility. |
| F3 repeated execution | Harness 73–79 runs twice with a release in between. Separate no-change rerun preserved bytes. | Require no duplicates, stable sequence and zero count with no state change. |
| F2 control | Lines 63–80 and 90–95 exercise missing key on hold, successful hold/release and 409. | Also check release with invalid credentials, unknown order, response bodies and state after rejection. |
| F1 service | Lines 43–61 and 91 check health readiness, creation and listing. | Compare individual lookup, response shapes and validation decisions for empty lines, malformed input and missing fields. |
| F4 CI | Existing npm suite passed locally. | Jenkinsfile 7 ignores failure. Verify that future CI reflects a failing test. No hosted CI evidence. |

### Structural improvement opportunities

| Evidence and locations | Components | Proposal | Preserve | Tradeoff |
| --- | --- | --- | --- | --- |
| [Job](../../../../jobs/invoice.js) 5–17 | C2 | Highest priority. Keep the pricing function separate and readable. | Existing numeric sequence and threshold, including rounding after discount. | A decimal rewrite may shift pennies. Require exact comparisons before changing math. |
| [Server](../../../../server.js) 14–20,46–65,68–79 | C1, C3 | Separate validation from route and persistence work. | Defaults, lookup before authorization, status codes and JSON. | Narrower inputs may break callers. Resolve policy first. |
| [Store](../../../../lib/store.js) 4–19 and job 31–32 | C2, C3 | Keep one mapping of configured file paths. Review failure recovery separately. | Two-space JSON, append order, flags and path overrides. | Compiled layouts may redirect defaults. Transactional changes could alter recovery semantics. |

[README](../../../../README.md) 17,30–37 gives useful commands but its broad assurance exceeds the assertions. The harness shares state across tests and assumes the first generated ID. Engine floor, Jenkins version and README disagree. A repeatable local comparison should pin Node 22, use fresh files and point both command overrides at the intended candidate. Retain the original suite. No threshold for new validation failures has been accepted.

## Activity

- 2026-12-15 · Codex · Reconciled 155 runtime lines and 95 harness lines. The suite does not detect an inclusive discount threshold. The separate CLI observation does.
