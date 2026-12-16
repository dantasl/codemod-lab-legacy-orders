# Legacy Orders — Migration brief

**Approved** · [Plan and queued work](../work/WORK-019.md) · [Intent](intent.md) · [Assessment](assessment.md) · [Approved behaviors](behaviors.md) · [Target guidance](target-stack-guidance.md)

## Summary

**P1 pilots the TypeScript invoice CLI and shared JSON storage on Node.js 22.** Keep the original HTTP service running against disposable files for the pilot. Expand to **P2, the Express 5 API and GitHub Actions definition**, only after the pilot passes independent verification and the requester accepts the results.

### Pilot acceptance at the discount threshold

Use the [recorded two-order fixture and output](../work/WORK-007.md#extra-legacy-cli-observation). Start with an empty invoice array. Both orders are open, unheld and uninvoiced, with one line of quantity 1 and tax at 8%. Run the built job via `npm run invoice --silent`.

| Case | Unit price | Discount | Expected subtotal | Tax | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| T1 · ORD-1001, exactly at the cutoff | 1,000.00 | **None** | **1,000.00** | **80.00** | **1,080.00** |
| T2 · ORD-1002, one cent above | 1,000.01 | 5% | 950.01 | 76.00 | 1,026.01 |

Assert the fields by order ID and the exact output bytes. [The comparison on line 10](../../../../jobs/invoice.js#L10) is strict. If T1 gets the discount, its total becomes 1,026.00, a 54.00 shortfall. The independent verifier must show T1 fails on that isolated regression, then rerun the clean candidate.

### Pilot acceptance criteria

| Gate | Required evidence before expansion | Owner |
| --- | --- | --- |
| A · Build and storage | Clean Node 22 TypeScript build. CLI starts without the API. Both default and overridden paths resolve correctly in isolated directories. Missing files load empty. Malformed JSON fails without a success count. Existing records and order are preserved. | [Pilot implementer](../work/WORK-022.md) |
| B · Prices | T1 and T2 match every value. Preserve line-first rounding, discount before tax and separate subtotal and total rounding. Include a multi-line fractional-cent case and an eligible empty order. | Pilot implementer |
| C · State and output | For T1/T2, exit 0, print `invoiced 2 orders` plus newline, set both flags, then exit 0 with `invoiced 0 orders` on repeat. Both invoice files match the recorded bytes and SHA-256 below. Separately verify held, released, closed and previously invoiced rows, append order, save sequence and failure effects. | Pilot implementer |
| D · Mixed system | All five unchanged black-box tests pass, none skipped, with the legacy HTTP service and built job. Verify both processes use the intended files and preserve hold, release and post-invoice conflict behavior. | [Integration coordinator](../work/WORK-021.md) |
| E · Independent check | A non-author checks A–C on the accepted pilot revision using fixed expectations and isolated data. Record actual inputs, output, state, exit codes, assertion results and regression probe. No unresolved mismatch or required skipped check. The requester accepts integration and verification separately. | [Independent verifier](../work/WORK-023.md) and requester |

Expected T1/T2 invoice file SHA-256 after **each** run, including whitespace and field order, from the recorded CLI observation.

```text
42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34
```

## Evidence base

| Input | Identity and coverage | Planning implication |
| --- | --- | --- |
| [Intent](intent.md) and [environment](execution-environment.md) | e200da243798f66aaad1eb4254c764e1a5a0beb5, accepted in [WORK-001](../work/WORK-001.md) | Local proof of concept. HTTP and CLI contracts, identical invoices. |
| [Preflight](../work/WORK-002.md) and [direct relationships](../work/WORK-010.md) | cf6efa2ea5bf2ab281c86039e30ae8e4062ba894. Node 22.23.2, npm 10.9.8, 5/5 on legacy plus T1/T2 and repeat. | F1–F3 share files. The suite alone misses the threshold. Target tooling was unavailable. |
| [Assessment](assessment.md) | d8e30593950eb338259d99b800374adee90066ac, accepted in [WORK-011](../work/WORK-011.md) | C1–C4, shared path risk and separate writes. No external scheduler, live CI or concurrency evidence. |
| [Catalog](behaviors.md) | 21 entries, details and contracts at e059bc70a6fe2b01a4cf098b0f4835c4a17567c0. [Approval](../work/WORK-016.md) recorded in 63ce3b8. | Preserve observed contract details except the explicitly requested technology and configuration changes. |
| [Guidance](target-stack-guidance.md) | eda4490b80c01fc2f9cc46685ede3be42c68afe8 · [technical review](../work/WORK-020.md) | Proposed local methods. No target execution, external implementation or framework research. |

## Scope, constraints, and decisions

**Binding decisions** — The requester requires invoicing and storage first, exact invoices, the threshold check, and the stack in the accepted intent. Keep HTTP and CLI observables compatible. No new client rejection, financial policy, schema redesign, live data, scheduled execution, publication or deployment is authorized. The requester owns acceptance, exceptions and disputed requirements.

**Implementation approach** — Use the [guidance](target-stack-guidance.md) as an adaptable proposal. Isolate pricing from I/O, centralize path resolution, keep the JSON format and preserve write order. Defer transactional redesign because it changes failure behavior. The proposed byte check and independent pilot gate are part of this review.

**Git delivery** — Plan one local integration branch `codex/codemod/legacy-orders-6068ea3` from the pin. Issue branches feed it sequentially. [Intent](intent.md#migration-repository) leaves the integration method and destination open. Propose direct local integration, with no PR or push. Resolve these choices through Initialize before coding. The state branch holds records only.

## Ongoing source development

Use only `dantasl/codemod-lab-legacy-orders`, boundary `.`, at `6068ea38722178b7ddae5ccffa89602c06ec437a`. Later source changes require revised agreement. No monitoring or source freeze.

## Source-to-target mapping

| Source | Target responsibility | Transition |
| --- | --- | --- |
| C2 · [jobs/invoice.js](../../../../jobs/invoice.js) | TypeScript pricing and CLI | P1 keeps the command, amounts, sequence, flags and count. |
| C3 · [store](../../../../lib/store.js), [configuration](../../../../config.js), data/ | Shared typed store and external settings | P1 owns paths, IDs and tax. P2 adds port and key settings and consumes the same store. No data conversion. |
| C1 · [server](../../../../server.js), public/ | Express 5 service and existing asset | P1 leaves the legacy server and its imports intact. P2 changes dispatch, preserving defaults, errors and authorization order. |
| C4 · [scripts](../../../../package.json), [tests](../../../../test/parity.test.js), [Jenkins](../../../../Jenkinsfile) | Build, tests, GitHub Actions and local run instructions | P1 adds build support. P2 selects both built commands and replaces the pipeline. Keep the five original assertions intact. |

## Journey and flow impact

| Journey / actor / flow | Observable outcome | Components and phases |
| --- | --- | --- |
| JRN-night · ACT-job, ACT-finance · F3 | Invoke CLI, append eligible invoices once, retain prior entries, report new count. | C2/C3 · P1, recheck in P2 |
| JRN-order · ACT-client · F1 | Submit, save and retrieve an open order with the same ID and defaults. | C1/C3 · P1 coexistence, P2 ownership |
| JRN-hold · ACT-key · F2 → F3 | Authorized hold excludes a row. Release restores eligibility only when other conditions pass. Holding an invoiced order conflicts. | C1–C3 · both phases |
| F4 · verification | Exercise both programs and expose failures. | C4 · P1 mixed harness, P2 full target |

## Applicable compatibility changes

| Usage | Required transition | Risk and evidence |
| --- | --- | --- |
| Node CommonJS and npm | Node 22 with compiled TypeScript | Manifest, Jenkins and README list different runtime expectations. Build from clean files. Confirm compiled path defaults and actual process identities. |
| Built-in HTTP | Express 5 | Check method/path variants, body handling, response shapes and lookup before key checks against the catalog. No untested framework default is assumed equivalent. |
| Embedded rate and demo key | External settings | Supply 8% for comparison and an isolated test key for P2. Never commit credentials. Verify overrides separately. |
| Jenkins and harness | Local GitHub Actions definition | Exercise declared commands locally. Preserve the harness overrides. The replacement must propagate failures and omit deployment. |

## Behavior and verification contract

All references use the approved catalog version above. Checks are required unless explicitly marked optional. The implementer captures missing characterization evidence on isolated copies of the pin before changing the affected behavior. Independent verification uses the approved contract and fixed fixtures on the candidate alone.

| Behavior references | Commitment | Checks and owners |
| --- | --- | --- |
| BEH-INV-01–08 · DC-invoice | Exact finance outputs and CLI semantics, including zero counts and errors. | P1 A–C and E. Use EV-run and EV-edge. Add missing fractional-cent, mixed eligibility, zero-line, existing invoice, failure and repeat cases. P2 reruns these cases. |
| BEH-IO-01–02 · DC-order | Preserve file selection, missing/invalid handling, complete array replacement and two-space serialization. | P1 A/C/D/E and P2 integrated read/write round trip. Characterize partial-save effects only in disposable data. |
| BEH-API-01–05, 09 · DC-order/DC-error | Preserve health, reads, ID assignment, defaults, accepted payloads, JSON and route/error semantics. | P2 API implementer checks single reads, IDs with gaps, empty and malformed bodies, supplied state, validation and path variants. |
| BEH-API-06–08 · F2 | Preserve key checks, lookup precedence, hold conflict and asymmetric release. Key sourcing changes under intent. | P1 D covers existing cases. P2 checks both actions, missing and incorrect keys, missing IDs, already released/invoiced rows and unchanged state on rejection. |
| BEH-OPS-01–02 | Keep static response behavior. Replace Jenkins under intent. Propose dropping its failure suppression and deploy step. | P2 checks asset success and missing-file response, local workflow definition and failing-test propagation. Hosted execution excluded. |

## Phases

### P1 — Invoicing and storage pilot

- **Scope and ownership** — [Pilot slice](../work/WORK-022.md) owns A–C through `codemod:transform`. [Integration](../work/WORK-021.md) owns D. [Independent pilot verification](../work/WORK-023.md) owns E. No Express or CI rewrite here.
- **Entry** — Human acceptance of this plan and breakdown, separate execution request, verified delivery settings, [toolchain evidence](../work/WORK-007.md) for Node 22 and TypeScript, access to temporary files and local HTTP. Keep the original server, config and store available unchanged.
- **Transition and exit** — Point the legacy service and compiled job at the same disposable paths in sequence, with one writer at a time. Pass A–E on the same revision. If integration changes it, repeat affected checks. Expand only after requester acceptance.
- **Recovery** — Stop on any difference, retain evidence, discard the isolated data and restore both files from the same starting snapshot. Re-select the legacy command. A code switch cannot undo a partially written pair.

### P2 — Express API and local CI

- **Scope and ownership** — [API slice](../work/WORK-025.md) handles C1 and remaining C3 behavior. [CI slice](../work/WORK-026.md) handles C4 after the API commands stabilize. [Integration](../work/WORK-024.md) checks all journeys through `codemod:transform`.
- **Entry** — Accepted P1 integration and independent pilot evidence, Express 5 build and local startup capability, fresh isolated stores. Preserve current input handling unless a separate change is approved.
- **Transition and exit** — Switch both harness commands to the compiled target. Require clean build, 5/5 unchanged tests with zero skips, all focused checks above, identical T1/T2 bytes and repeat results, and local proof that failed tests propagate. Review the workflow and reproduction instructions. Retain exact commit, environment, fixtures, output, counts and review decisions.
- **Recovery** — If routing, validation, files or CI diverge, stop and return to the accepted P1 combination with fresh fixture copies. No production changes to reverse.

A separate whole-migration verification would independently check all required obligations on one final revision. It is outside this planning request. No phase result substitutes for it.

## Open decisions and prerequisites

| Item | Effect | Owner and required resolution |
| --- | --- | --- |
| [Build tooling](../work/WORK-007.md) | P1 needs TypeScript. P2 also needs Express 5. | Initialize prepares dependencies. Preflight verifies only applicable capabilities. Split the shared record before clearing an individually resolved prerequisite. Missing optional analysis tools do not block manual work. |
| Git destination and issue integration | Both phases | Requester and Initialize resolve local delivery before Transform creates refs. No publication. |
| New validation or write recovery policy | Only changes beyond current contracts | Requester decides through intent review. Preserve current behavior in the meantime. |

## Review and revision history

2026-12-15 · [Requester approved the brief and linked work](../work/WORK-019.md#activity) at 548cc5518a6c2971d5a13067f8d6cae03fcc09c9. Only the P1 pilot and its local checks were requested.
