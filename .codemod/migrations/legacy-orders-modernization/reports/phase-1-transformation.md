# P1 — Invoice/storage transformation

**Brief:** [Accepted brief](migration-brief.md), P1 at72190959ead133d561f417446c445a1ea0efc9ab. **Implementation:** [WORK-026](../work/WORK-026.md). **Aggregate:** [WORK-025](../work/WORK-025.md).
**Candidate:** d709c019b9d725e0014a6a6bd8f72e8918e06df8, published on codemod/modernize and pilot issue branch. **Scope:** C-02/C-03/C-04/C-06, approved invoice/store/CLI behaviors and mixed API→job journey.
**Implementation status:** transformed/accepted; **phase exit:** complete after independent [WORK-027](../work/WORK-027.md) verification and standing-authorized acceptance.

## Changes and implementation evidence

Typed src/jobs/invoice.ts, src/lib/store.ts and invoice-only config/types preserve legacy operation order, eligibility, serialization and paths. Existing jobs/invoice.js is a thin launcher; build required. Source server.js/config.js/lib/store.js, original test/parity.test.js and seed data remain byte-identical to6068ea3; API/CI/security changes remain later phases. No runtime API key dependency on job.

Source baseline6068ea38722178b7ddae5ccffa89602c06ec437a was characterized on isolated synthetic stores; committed observations are linked from the code candidate. Initial capture before port inb65d514; tax-base refinement and stronger observation fields recaptured later from the same fixed source, not target-generated. Exact success stderr/stdout/store bytes retained; native failing stacks normalized to exception class/filesystem code.

Node22.23.2/npm10.9.8, TypeScript5.9.3/@types-node22.20.7; strict typecheck/build passed. Final development mixed command SERVER_CMD="node server.js" JOB_CMD="node dist/jobs/invoice.js" npm test:26 passed,0 failed/skipped. Four disposable executing regressions rejected (tax, stderr, ignored override, cwd-default). [Original output](p1-development-output.txt), [initial independent code review](p1-code-review-initial.md), [resolved affected re-review](p1-code-rereview.md). No duration estimate; exact active timing coverage incomplete.

## Pilot findings and limits

CR-P1-01 andCR-P1-02 were meaningful test-assertion gaps, repaired and re-reviewed; no production math/storage defect found. Captured1000.33 case discriminates tax76.03 from an incorrect rounded-subtotal tax76.02. Path decoys/othercwd distinguish configured/default semantics. These are source-attributed examples, not proof for every possible input.

Known two-file crash/concurrency limitation remains; no transaction/lock was added. Tests use disposable sequential copies; no live finance job, scheduler, deployment or actual Actions run. P1 is not full API modernization, secret remediation or whole-target verification.

## Phase-exit reconciliation

Implementation-owned criteria accepted as above; separate independent verification is now [verified](phase-1-verification.md). Phase exit accepted at 2026-12-08T22:08:13+00:00 under standing POC authority. All P1 criteria reconciled below; exact candidate unchanged since review and published.

| P1 criterion | Evidence / owner / disposition |
| --- | --- |
| Strict typed job/store foundation | WORK-026 implementation; Node22 typecheck/build; independent verification passes |
| Exact invoice/order/state/CLI observations |9 captured baseline scenarios, both launchers, complete output strings and failure classifications; independent checks pass |
| Default/env/relative path behavior |Distinct app/caller/override paths and decoy store assertions; independent challenge demonstrates regression detection |
| Original job CLI/import and no key dependency |Root/compiled invocations and imports with API_KEY unset; implementation and independent checks pass |
| Mixed API→job interaction |Unchanged5-test parity harness plus21 pilot checks; independent26-check run passes |
| Required assertion controls/review |CR-P1-01/02 repaired and re-reviewed; independent meaningful regression challenge passed as an expected rejection; no unresolved required finding |
| Boundaries, integration and publication |Source API/parity/seed data unchanged; d709c01 integrated/published on code branch; records remain separate |

P2 is eligible only as the next separately scoped phase; P1 execution does not establish its API/security criteria or whole-migration completion.

## Try the pilot

[Candidate run instructions](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d709c019b9d725e0014a6a6bd8f72e8918e06df8/README.md#phase-1-pilot): Node22; npm ci --ignore-scripts; npm run typecheck; npm run build; npm run test:invoice. Mixed harness uses legacy server.js + dist/jobs/invoice.js; there is no migrated server yet. Do not use a live data directory for experiments.
