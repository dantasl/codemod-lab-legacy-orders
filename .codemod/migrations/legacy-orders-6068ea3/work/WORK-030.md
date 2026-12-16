# Run integrated target verification

| Field | Value |
| --- | --- |
| ID | WORK-030 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Final verification |
| Parent | [WORK-028](WORK-028.md) |
| State | Done |
| Assignee | whole_verifier |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-007](WORK-007.md), [WORK-021](WORK-021.md), [WORK-023](WORK-023.md), [WORK-024](WORK-024.md), [WORK-029](WORK-029.md) |

**Procedure** — codemod:verify-target, skills/verify-target/references/execution.md and reporting.md. Local Git only. [Intent](../reports/intent.md), [approved brief](../reports/migration-brief.md) at 548cc55, [behaviors](../reports/behaviors.md) e059bc7 and [guidance](../reports/target-stack-guidance.md) eda4490. No comparison against running legacy code. No changes to production or accepted expectations.

Independent non-author executes the accepted map on an isolated archive of the integrated SHA, including error and boundary scenarios and a meaningful failing control. Restore, confirm original bytes and rerun clean. Retain scripts, versions, hashes, TAP, counts and findings. Coordinator reviews original evidence for synthesis.

**Estimated work** — 3

## Result

**Outcome:** verified · 27 distinct tests, 48 clean executions including 21 repeated after restoration. All passed. No errors, cancellations, skipped, pending, unrun or unknown cases. Control counts below.

Assigned entire target 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f and the [reviewed map](WORK-029.md) to whole_verifier. Local offline archive only.

### Independent run identity

The non-author whole_verifier used only a disposable Git archive at `5092765ee7abbe62d8c9677ad6e5a6bb85546e7f`, full tree 407793e9a0a5c98b14b52b912753c71d3412d942. No legacy code executed in verification. [Tracked blob identities](../evidence/final/candidate.txt) match git ls-tree. [Runner](../evidence/final/run.cjs) validates all 19 tracked files and the four emitted JavaScript files. [Plan and fixed expectations](WORK-029.md) use catalog e059bc7 and brief 548cc55 with guidance eda4490.

Local macOS arm64, Node 22.23.2 and npm 10.9.8 offline. npm ci --ignore-scripts, strict TypeScript 5.9.3, Express 5.3.0, both compiled commands and TAX_RATE=0.08. The working stores were temporary. No credentials, deployment or hosted execution required.

### Observed scenarios

[Clean run](../evidence/final/clean.txt) 02:45:51–55Z Dec 16 · [Isolated control and restored rerun](../evidence/final/control.txt) 02:46:01–07Z. All 21 committed cases passed on both clean runs. Each test below is identified by file and one-based TAP number in the [map](WORK-029.md). Expected values come from the approved cases and are asserted in the identified files.

| Scenario | Observation on clean candidate | Result |
| --- | --- | --- |
| P1 · INV-03–08, IO-02 | T1 1000 + 80 = 1080. T2 950.01 + 76 = 1026.01. Exact digest, flags and stdout counts 2 then 0. | Passed |
| P2 · INV-02,04,05 | Two 0.006 lines gave 0.02. Tax 76.03 for 1000.33, total 1026.71 for 1000.70, empty lines 0. | Passed |
| P3 · INV-01,06 | Unflagged and prior-invoice rows appended in order, held, closed and billed skipped. Release added one. | Passed |
| P4 · IO-01, INV-07 | Missing stores created as [] on count 0. | Passed |
| P5 · IO-01, INV-07,08 | Invalid files and a calculation failure left both inputs unchanged with no count. | Passed |
| P6 · INV-07 | Second write failed, order remained marked, no success line. | Passed |
| P7 · API-05 | IDs start above 1000 and skip gaps. | Passed |
| P8 · IO-01 | Alternate working directory used the application data path. | Passed |
| P9 · INV-04 | External zero and invalid rate paths behaved as expected. | Passed |
| A1 · API-01, OPS-01 | POST health ignored storage and query, admin page read succeeded, missing resource returned plain 404. | Passed |
| A2 · API-02,09 | List order retained, first exact duplicate selected, slash and query handling and 404 precedence correct. | Passed |
| A3 · API-03,05 | Created ORD-1043, open and both flags false, UTC timestamp, exact persistence and GET. | Passed |
| A4 · API-04 | Malformed, whitespace and null bodies returned 400. Empty or falsy defaults and unusual lines survived round trip. | Passed |
| A5 · API-06,07 | Missing order 404 before key, missing or wrong key 401 before conflict, authorized billed hold 409. Rejections left both files unchanged. | Passed |
| A6 · API-07–09, INV-01,06 | Repeat hold, skip, release, total 1080, conflict, repeated release, zero repeat. | Passed |
| A7 · API-01,06 | Missing key and invalid port failed startup. | Passed |
| H1 · JRN-order | Created order was open, unheld and uninvoiced. | Passed |
| H2 · JRN-hold | No key returned 401. | Passed |
| H3 · JRN-hold, JRN-night | Held order excluded then billed after release. | Passed |
| H4 · JRN-night | Totals 64.77 and 1231.20. Both clean runs gave the [recorded](WORK-007.md) 191 bytes, SHA-256 16a8d6c6f773ddf14ce5565ccc415e50d47c5e3291e48978569e1afb93289ee1. | Passed |
| H5 · JRN-hold | Attempted hold returned 409. Both rows remained open, unheld and invoiced. | Passed |
| Workflow · OPS-02 | Parsed YAML matched triggers, Node 22, read-only permissions, mandatory commands and external settings. Local test command propagated exit 1. | Passed |

### Control and restoration

The inclusive comparison compiled. P1 at pilot/checks.cjs line 58 raised ERR_ASSERTION with 1026 actual against 1080 expected. T2 stayed 1026.01. The disposable run passed 8/9, failed 1, and returned 1. The runner restored the original source in a finally block, checked all tracked identities, rebuilt into a clean output directory, matched four compiled hashes and reran 21/21. Negative-control counts are separate from the clean result.

### Supplemental execution

[Assertions](../evidence/final/additional.cjs) · [Observed inputs, results, stores and times](../evidence/final/supplement.txt) 02:46:49–51Z, 6/6.

| Scenario | Observation | Result |
| --- | --- | --- |
| V1 · INV-03–08, IO-02 | Keyless CLI, 189 bytes on each run matching the approved digest, both flags true, exit 0 twice. | Passed |
| V2 · INV-07–08 | First write ENOENT, exit 1, no count and compact ledger unchanged. | Passed |
| V3 · API-01, OPS-01 | Default 3000 served PATCH health with broken order data. Admin and missing bytes matched exactly. | Passed |
| V4 · API-08–09 | Explicit port, generic JSON 404 with unchanged files. Release twice on a closed held billed order preserved all other fields. No repeat invoice. | Passed |
| V5 · API-03–04, INV-02 | UTF-8 and octet-stream accepted with bounded timestamps. Normal shape silent, unusual customer and missing price produced two sanitized warnings. Missing price still serialized null amounts. | Passed |
| V6 · API-04 | Valid POST without a writable parent returned 400 bad json. No row or ledger write. | Passed |

### Reproduction and custody

The original bundle stays private. [Public checksums](../evidence/final/SHA256SUMS) cover the sanitized logs and verifier files. The runner checks the same 19 Git blobs as the accepted local build. Use Node 22.23.2, local npm cache, Ruby YAML, loopback access and free ports 3000, 31471–31473 and a harness port. Run from this records branch after fetching the Run 2 target branch with a fresh disposable directory. The control modifies only the extracted app.

```sh
set -e
scratch=$(mktemp -d)
mkdir "$scratch/app" "$scratch/evidence" "$scratch/fixtures"
git archive b056cf2d0dbb54db023a79642130f85281bb36f5 | tar -x -C "$scratch/app"
cp .codemod/migrations/legacy-orders-6068ea3/evidence/final/* "$scratch/evidence/"
cd "$scratch"
(cd evidence && shasum -a 256 -c SHA256SUMS)
node evidence/run.cjs clean
node evidence/run.cjs control
node evidence/run.cjs supplement
```

## Activity

- 2026-12-15 · whole_verifier independently found all mapped obligations satisfied. The coordinator reviewed original TAP and supplemental assertions, control failure, timestamps, SHA-256 and Git identities and accepted this technical evidence for synthesis. No scope change, exception or publication.
