# P1 pilot — Port the invoice CLI and shared JSON store

| Field | Value |
| --- | --- |
| ID | WORK-022 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | [WORK-021](WORK-021.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-027](WORK-027.md) |

**Procedure** — `codemod:transform` · `skills/transform/references/implementation.md`

**Migration brief** — [P1 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Brief approved](WORK-019.md). Local P1 only. Target capability scoped to [Node 22 and TypeScript](WORK-027.md).

## Scope and contract

P1-S1 · C2/C3, C4 build support · F3, JRN-night and JRN-hold. Port jobs/invoice.js, lib/store.js and batch settings to TypeScript. Write only the target job, typed store and configuration under src/, build settings, package files, focused fixtures/tests and local instructions. Keep legacy runtime files, data and test/parity.test.js unchanged. No API conversion, database replacement or CI work.

This vertical slice tests whether compiled paths, arithmetic and persisted state preserve BEH-INV-01–08, BEH-IO-01–02 and DC-order/DC-invoice. Preserve the ID algorithm for the API consumer.

## Planned checks and acceptance

1. Require Node 22, verified TypeScript build/test capability and isolated data. Reuse the recorded EV-edge fixture and characterize missing cases on a disposable pin before translation.
2. Meet A–C in the brief. Check path defaults, overrides, missing and malformed files, ID gaps, serialized bytes, existing records, both save calls and second-write failure. Do not change failure policy.
3. Run T1 and T2 together. Require 1,000.00 → no discount, subtotal 1,000.00, tax 80.00, total 1,080.00. Require 1,000.01 → 950.01, 76.00, 1,026.01. Compare exact bytes to EV-edge after both runs, counts 2 then 0, order flags and successful exits.
4. Check fractional-cent line order, an empty order, eligible versus held, released, closed and already-invoiced rows, existing invoices without matching flags and repeat behavior. Inspect the emitted commands and review the translation diff.
5. Stop if results differ. Retain outputs, restore the two disposable stores together. [Integration D](WORK-021.md) and [verification E](WORK-023.md) follow this accepted slice. Both gate expansion.

**Review and acceptance** — A reviewer other than the author checks the diff, commands, fixtures and assertions. The requester accepts the tested revision. The Transform coordinator owns shared-file ordering and integration. Save the exact tested commit, results, remaining gaps and resulting parent revision.

## Git delivery plan

[Issue integration](../reports/intent.md#migration-repository) was resolved by the requester. Local branch `codex/codemod/legacy-orders-6068ea3-invoice-store` feeds `codex/codemod/legacy-orders-6068ea3` directly after acceptance. Verify parent and refresh relevant checks if it changes. No publication.

**Estimated work** — 5

## Result

**Outcome:** passed · requester accepted the reviewed pilot.

**Candidate** — Pilot implementation and development checks passed. Accepted for local integration. Independent testing was explicitly requested on a disposable copy. No approval has been inferred from test results.

### Inputs and ownership

[Approved P1](../reports/migration-brief.md) A–C covers the CLI and JSON store. Baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, relationships [WORK-010](WORK-010.md), approved behaviors e059bc7 and [guidance](../reports/target-stack-guidance.md) eda4490. Local Node 22.23.2, npm 10.9.8, TypeScript 5.9.3. Started 2026-12-16T02:32:41Z. Pinned scripts, server, original store, invoice code, config, data, five tests, public and CI files remain unchanged.

### Test and implementation revisions

- `6aafd7893326b07d1dbd43e9fc6f890b41fac984` defines the assertions and synthetic fixtures in pilot/checks.cjs. Before translation, a disposable git archive of the pin ran the first seven scenarios with build set to the original module root. At 2026-12-16T02:33:38Z node --test pilot/checks.cjs passed 7/7, no skips, 834.408083 ms. The last two cases exercise the target output layout and new configuration. The existing [EV-edge run](WORK-007.md#extra-legacy-cli-observation) supplies T1/T2 expected bytes.
- `4b4a955bdf2056419cfc979ed0bb34a41661af58` adds src/jobs/invoice.ts, src/lib/store.ts, src/config.ts, build and package files and pilot/README.md. The CLI selects the built job. The unchanged legacy server uses its original modules. Each process can read the same isolated JSON. TAX_RATE defaults to 0.08 and accepts zero. Invalid rate configuration stops before writes.
- A non-author Codex reviewer checked this exact diff through 2026-12-16T02:35:01Z. No blocking findings. The review identified missing numeric fields as an additional edge worth checking.

### Check evidence

[Clean build, TAP, hashes and documented commands](../evidence/p1/clean-build.txt) · 2026-12-16T02:35:07Z–02:35:10Z. Fresh archive of the candidate, offline locked install, clean build, local HTTP permission and temporary data. 9/9 focused and 5/5 original tests passed with zero skips. The original harness selected node server.js and node dist/jobs/invoice.js. Its invoice file matched the legacy digest 16a8d6c6f773ddf14ce5565ccc415e50d47c5e3291e48978569e1afb93289ee1. Default npm test and the documented sample also passed at 02:35:30Z. The sample issued one invoice then zero.

| Criterion | Scenario and observations |
| --- | --- |
| A · BEH-IO-01–02, BEH-INV-07–08 | Cases 4–9 exercise creation of both missing stores, invalid input and computation failures before writes, failed second write after saving orders, nextId, isolated application defaults, zero tax and invalid rate. |
| B · BEH-INV-02–05 | Cases 1–2 check the fixed T1/T2 outputs, two 0.006 lines giving 0.02, 1000.33 giving tax 76.03, 1000.70 giving total 1026.71 and empty lines giving zero. |
| C · BEH-INV-01,06–08, BEH-IO-02 | Cases 1 and 3–6 check CLI stdout, exits, flags, exact ordering and bytes, repeat counts, closed/held/released rows, missing flags, prior invoice without a flag and interruption. |
| D · Mixed development check | Legacy service and compiled job exercised JRN-order, JRN-hold and JRN-night. The exact tested revision must remain unchanged for evidence reuse. |

### Git delivery history

Local `dantasl/codemod-lab-legacy-orders` · `codex/codemod/legacy-orders-6068ea3-invoice-store` at `4b4a955bdf2056419cfc979ed0bb34a41661af58`. Initial parent `codex/codemod/legacy-orders-6068ea3` at `6068ea38722178b7ddae5ccffa89602c06ec437a`. Separate local state branch. No PR, push or destination merge. See WORK-021 for the accepted parent. Run instructions are in `pilot/README.md` at the candidate. No Phase 2 work.

## Activity

- 2026-12-15 · Codex · Implementation and development checks 2026-12-16T02:32:41Z–02:35:30Z. The requester can accept the tested local revision `4b4a955bdf2056419cfc979ed0bb34a41661af58` for direct local integration or request changes. [Pilot report](../reports/p1-pilot.md) and [independent results](../reports/p1-verification.md) are available for review. Phase exit remains separate.

- 2026-12-15 · Requester accepted pilot integration on 4b4a955. [Decision](../reports/intent.md#continuation--2026-12-15).
