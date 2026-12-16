# Legacy Orders — Whole-migration target verification

**Verified locally and accepted on 2026-12-15.** Independent verifier `whole_verifier` passed **27 distinct tests** on `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`, the integrated head of `codex/codemod/legacy-orders-6068ea3`. All 21 catalog entries were addressed, including the agreed local replacement of Jenkins. No required case was skipped or left unresolved.

[Approved brief](migration-brief.md) · [Behavior catalog](behaviors.md) · [Transformation and Git delivery](transformation.md) · [Review decision](../work/WORK-028.md)

## Finance results

| Order value | Discount | Subtotal | Tax | Total |
| --- | ---: | ---: | ---: | ---: |
| 1,000.00 | None | 1,000.00 | 80.00 | **1,080.00** |
| 1,000.01 | 5% | 950.01 | 76.00 | **1,026.01** |

The [threshold fixture](../evidence/final/supplement.txt) issued two invoices, then zero. Both files matched the 189-byte baseline exactly. The [original five-test scenario](../evidence/final/clean.txt) produced the same 191 bytes as its [recorded legacy result](../work/WORK-007.md). These observations apply to the exercised fixtures and settings.

In an [isolated regression check](../evidence/final/control.txt), changing `>` to `>=` reduced the first total by 54.00. The build succeeded and the amount assertion failed at 1,026.00 against 1,080.00. The second total stayed at 1,026.01. The command returned 1. All tracked files and all four compiled hashes matched after restoration and rebuild.

## Run evidence

[Coverage map](../work/WORK-029.md) · [Execution, observations and reproduction](../work/WORK-030.md) · [Public evidence and checksums](../evidence/final/). State commit c3a2d112fe3be7d87f7af984aa04f8c2c5b21235. The verifier used a disposable archive on macOS arm64, Node 22.23.2, npm 10.9.8, TypeScript 5.9.3 and Express 5.3.0 with cached locked dependencies. Original runs span 2026-12-16 02:45:51–02:46:51 UTC.

| Run | Collected and executed | Passed | Failed |
| --- | ---: | ---: | ---: |
| Clean invoice/store, API and original harness | 9 + 7 + 5 | 21 | 0 |
| Restored rerun of the same tests | 21 | 21 | 0 |
| Supplemental checks owned by the verifier | 6 | 6 | 0 |
| Separate inclusive control | 9 | 8 | 1 expected |

The 48 successful executions include the 21 repeats. Zero runner errors, cancellations, skipped, pending, unrun or unknown cases. The six supplemental checks are stored with verification evidence and are outside the 21-test workflow.

## Verification reconciliation

The [independent execution record](../work/WORK-030.md#observed-scenarios) owns the technical observations below. Case IDs refer to its tables and [assertion map](../work/WORK-029.md). Each result is scoped to this revision, approved behavior version e059bc7, brief 548cc55 and guidance eda4490. No exceptions were used.

| Obligation | Checked outcome | Independent evidence | Disposition |
| --- | --- | --- | --- |
| INV-01 | Eligibility and release | P3, A6, H3, V4 | Passed · met |
| INV-02 | Line rounding, empty lines and malformed inputs | P2, P5, V5 | Passed · met |
| INV-03 | Strict discount boundary | P1, V1, control | Passed · met |
| INV-04 | Unrounded tax base, 8% and overrides | P1–2, P9, H4 | Passed · met |
| INV-05 | Separate rounding and invoice fields | P1–2, H4, V1 | Passed · met |
| INV-06 | Append, flags, old rows and repeat | P1, P3, A6, V1 | Passed · met |
| INV-07 | Write order and partial failure | P4–6, V2, CLI inspection | Passed · met |
| INV-08 | Counts, newline and exit status | P1, P3–6, V1–2 | Passed · met |
| IO-01 | File selection, missing and invalid JSON | P4–5, P8, A3 | Passed · met |
| IO-02 | Exact bytes and complete replacement | P1, A3, V1, V4 | Passed · met |
| API-01 | Health and ports | A1, V3–4 | Passed · met |
| API-02 | List and first exact match | A2–3, H5 | Passed · met |
| API-03 | Generated state and timestamp | A3, H1, V5 | Passed · met |
| API-04 | JSON errors, defaults, compatible validation | A4, V5–6 | Passed · met |
| API-05 | ID gaps and suffix parsing | P7, A3, H2 | Passed · met |
| API-06 | Key after lookup, before conflict | A5, A7, H2 | Passed · met |
| API-07 | Hold, repeat and conflict | A5–6, H3, H5 | Passed · met |
| API-08 | Release without rebilling | A6, V4 | Passed · met |
| API-09 | Raw routes and error precedence | A2, A5–6, V4 | Passed · met |
| OPS-01 | Admin asset and plain missing response | A1, V3 | Passed · met |
| OPS-02 | Local Actions replacement and failure propagation | YAML inspection, control | Passed · met |
| Runtime | Node 22, strict TypeScript and Express 5 | Clean install, compiler and startup | Passed · met |
| Configuration | Key, port, paths, rate and keyless job | A7, P8–9, V1, V3–4 | Passed · met |
| Journeys | Order, hold and nightly batch across both programs | H1–5, A6, V4–5 | Passed · met |

**Verification completion** — The requester [accepted the verified revision](../work/WORK-028.md#final-approval). All required criteria were met. No exceptions or open checks remain.

## Findings and handoff

- **Local closeout** — The [migration home](../README.md#completion) records acceptance across both phases, documentation and handoff.
- **Compatibility limits** — Nonstandard input receives a sanitized warning. A missing price still produced null amounts. A second-write failure can still leave a flagged order without its invoice. Stricter rejection or transaction changes would require a separate decision.
- **Delivery** — The [transformation report](transformation.md) links the issue branches and local integration history. No newer target commit, PR, push, deployment or cutover. The workflow was parsed and its commands run locally. Hosted Actions, concurrent writers, live scheduling and production data were outside scope. Optional source analysis tools were unavailable.
- **Try the migrated app** — [Local README at 5092765](https://github.com/dantasl/codemod-lab-legacy-orders/blob/b056cf2d0dbb54db023a79642130f85281bb36f5/README.md). Use Node 22, a POSIX shell, locked dependencies, permission for local HTTP and disposable files. The [integrated example](../evidence/p2/integration.txt) passed. No running preview.
