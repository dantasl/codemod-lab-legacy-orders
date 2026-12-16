# Map final behavior and scenario coverage

| Field | Value |
| --- | --- |
| ID | WORK-029 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Final verification |
| Parent | [WORK-028](WORK-028.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md) |

**Procedure** — codemod:verify-target, skills/verify-target/references/execution.md and reporting.md. Local Git only. [Intent](../reports/intent.md), [approved brief](../reports/migration-brief.md) at 548cc55, [behaviors](../reports/behaviors.md) e059bc7 and [guidance](../reports/target-stack-guidance.md) eda4490. No comparison against running legacy code. No changes to production or accepted expectations.

Map all 21 behavior dispositions, journeys, data contracts and scoped operational requirements to fixed assertions and inspections. Independent verifier reviews coverage before executing.

**Estimated work** — 2

## Result

**Outcome:** prepared

Independent reviewer whole_verifier reviewed the 78922e0 map against the committed tests and candidate. Additional V checks accepted for execution include the generic 404 content type and unchanged files, creation timestamp bounds, raw asset bytes, synchronous creation-save failure and default and explicit port startup. No gaps left unassigned. Technical mapping accepted by the coordinator on 2026-12-15. This is a plan only.

### Candidate and assertion map

Local codex/codemod/legacy-orders-6068ea3 at 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f · entire application. P = pilot/checks.cjs, A = checks/api.cjs, H = unchanged test/parity.test.js. Numbers are one-based TAP case numbers in those committed files. Fixed amounts, counts, fixture bytes and error expectations come from the approved catalog and brief. V = additional independent checks in the verifier’s isolated archive. Independent execution owns every row.

| BEH or criterion | Required observation and method |
| --- | --- |
| INV-01 | P3, A6, H3 · held, closed and billed skipped, missing flags eligible, released eligible in file order |
| INV-02 | P2, P5, V · line-first rounding gives 0.02, empty gives zero, calculation errors abort, missing price gives null amounts |
| INV-03 | P1, A6, V · T1 1080, T2 1026.01 and strict threshold mutation with clean restoration |
| INV-04 | P1–2, P9, H4 · tax values 80, 76 and 76.03, 8% baseline and override |
| INV-05 | P1–2, H4 · independent rounding gives 1026.71, correct fields and bytes |
| INV-06 | P1, P3, A6 · preserve old rows, append by flag, state change and repeat |
| INV-07 | P4–6, V · both zero writes, failures before save, first and second save effects, ordered reads by inspection |
| INV-08 | P1, P3–6 · count 2 then 0 with newline, status and failed runs without count |
| IO-01 | P4–5, P8, A3, H · missing, malformed, default paths from another directory and overrides |
| IO-02 | P1, P3, A3, A6 · two spaces, no extra newline, complete replacement with same files consumed across processes |
| API-01 | A1, H startup, V · npm start, port, health version and storage independence |
| API-02 | A2–3, H5 · ordered list, first exact ID, no key and 404 |
| API-03 | A3, H1 · forced flags, timestamp, generated ID and exact saved order |
| API-04 | A4, V · empty, missing/falsy lines, invalid and null 400, content type independence, warning without data on nonstandard fields and silence for normal fields |
| API-05 | P7, A3, H2 · initial ID, gaps and partial numeric suffix |
| API-06 | A5, A7, H2 · missing ID before key, 401 before conflict, externally supplied key, no unexpected writes |
| API-07 | A5–6, H3, H5 · repeated hold and 409 after invoice |
| API-08 | A6, V · release, repeat and clear a seeded held, invoiced row while preserving status and invoice flag |
| API-09 | A1–2, A5–6 · exact errors and precedence, extra segments, slash and query variants |
| OPS-01 | A1 · raw bundled admin page and plain missing response |
| OPS-02 replacement | V · inspect local YAML, no key or masking, run locked install, build and each required command, observe failed test propagating nonzero and restored pass. No hosted job. |
| Stack and journeys | V · Node 22, strict TypeScript, Express 5, CLI independent of key. H1–5 and A6 cross F1–F3. P1 digest 42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34 for both runs. DC-order, DC-invoice and DC-error covered above. |

Required configuration, authorization, write failure and workflow checks stay with execution. No separate UI, hosted, concurrency, deployment, performance or security certification is in the contract. Record each gap explicitly.

## Activity

- 2026-12-15 · Independent review found four precision gaps. Added the explicit V observations above to the agreed run before opening execution.
