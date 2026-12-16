# Legacy Orders — Independent pilot verification

**The threshold assertion caught the inclusive comparison.** Changing only `>` to `>=` in the disposable copy reduced the invoice at 1,000.00 by **54.00**. After restoration all nine checks passed and the invoice bytes matched the approved baseline again.

| Local build | T1 total at 1,000.00 | T2 total at 1,000.01 | Focused assertions | Test exit |
| --- | ---: | ---: | --- | ---: |
| [Original strict comparison](../evidence/p1/initial.tap) | 1,080.00 | 1,026.01 | 9 passed | 0 |
| [Disposable inclusive comparison](../evidence/p1/probe.tap) | 1,026.00 | 1,026.01 | 8 passed, 1 expected failure | 1 |
| [Restored strict comparison](../evidence/p1/restored.tap) | 1,080.00 | 1,026.01 | 9 passed | 0 |

At `pilot/checks.cjs:58`, the check “T1: no discount at exactly 1000.00” raised `ERR_ASSERTION` from strictEqual. **Actual 1026, expected 1080**. The mutated build and CLI both exited successfully. The amount assertion alone failed. Each run collected and executed nine tests with no skips, cancellations, pending cases or runner errors.

## Candidate and independence

- Local Git `dantasl/codemod-lab-legacy-orders`, [P1 scope](migration-brief.md), approved catalog `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`, [guidance](target-stack-guidance.md), [review item](../work/WORK-023.md). Candidate `4b4a955bdf2056419cfc979ed0bb34a41661af58`, tests `6aafd7893326b07d1dbd43e9fc6f890b41fac984`.
- A separate Codex verifier with no implementation role archived that commit into disposable local storage. 2026-12-16T02:35:42Z–02:35:50Z, macOS arm64, Node 22.23.2, npm 10.9.8, TypeScript 5.9.3 and @types/node 22.20.7. Offline dependencies matched the locked local build. No legacy runtime or network calls.
- [Verifier script](../evidence/p1/verify.py) and [timestamped trace](../evidence/p1/verification.txt). From an empty scratch directory, invoke the script with Python 3 and the absolute pilot checkout path after the documented local install. The public script uses Node 22 on PATH and archives the public pilot tree and confines edits to its own new run directory. Text logs omit scratch paths and trailing spaces. Data files preserve original bytes.

## What the verifier checked

| Scenario | Action and expected outcome | Result |
| --- | --- | --- |
| A · BEH-IO-01–02, INV-07–08 | Clean compilation, default data path from another working directory, environment overrides, missing stores, ID selection, invalid JSON, pre-save error and second-write failure. | Passed. A separate [first-write failure](../evidence/p1/first-write-error.txt) exited 1, printed no count and left the existing invoice file untouched. |
| B · BEH-INV-02–05 | Use [two open orders](../evidence/p1/input-orders.json) at quantity 1, unheld and uninvoiced, [empty invoices](../evidence/p1/input-invoices.json) and TAX_RATE=0.08. Check each field by order ID and the exact digest. Check two 0.006 lines, tax at 1000.33, total at 1000.70 and zero lines separately. | Passed. T1 subtotal/tax 1000/80 became 950/76 only in the control. T2 stayed 950.01/76. A missing-price line produced three null amounts and marked its order as observed in the contract. |
| C · BEH-INV-01,06–08 | Run `npm run invoice --silent` twice per build. Assert exact stdout, successful exits, empty stderr, all fields and order flags. Check eligibility, release, append and repeat separately. | [First run](../evidence/p1/1-orders.json) printed `invoiced 2 orders`. [Repeat](../evidence/p1/2-orders.json) printed `invoiced 0 orders`. Both flags remained true. |
| E · Independent control | Rebuild after changing the single comparison in src/jobs/invoice.ts line 14. Require the intended monetary failure. Restore in a finally block, rebuild with no old output, repeat the suite and both CLI calls. | Detected and restored. Only the job source and emitted job changed during the probe. All 13 checked file hashes returned to their initial values, including fixtures, test code and compiler output. |

## Restoration evidence

[Initial hashes](../evidence/p1/initial-sha256.json) · [Control hashes](../evidence/p1/probe-sha256.json) · [Restored hashes](../evidence/p1/restored-sha256.json)

- [Strict invoice bytes](../evidence/p1/1-invoices.json) and [repeat](../evidence/p1/2-invoices.json) matched both restored runs and the approved T1/T2 digest `42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34`.
- [Control invoice bytes](../evidence/p1/probe-1-invoices.json) and [repeat](../evidence/p1/probe-2-invoices.json) instead produced `d98f870af221c13e8e95c7e322ff79615a04dabfa4e4cd651b52dc863b2ae377`.

**Scope limit** — The requested technical checks cover the candidate before formal human acceptance. The coordinator owns [the mixed HTTP check](p1-pilot.md). Acceptance and integration remain separate. This result does not establish parity for untested inputs or authorize P2.

**Subsequent decision** — The requester separately accepted [this evidence](../work/WORK-023.md) and [integration](../work/WORK-021.md) at the same revision. The [continuation](intent.md) authorized P2.
