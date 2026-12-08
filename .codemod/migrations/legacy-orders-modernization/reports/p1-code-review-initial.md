# P1 independent code review

Reviewed at 2026-12-08T22:01:21Z (UTC). Exact candidate: `65b999e2f5e1f02c557cd59663fbc0ae275535eb`. Fixed source: `6068ea38722178b7ddae5ccffa89602c06ec437a`.

Outcome: **required corrections before implementation acceptance**. Two material assertion-quality findings; no production arithmetic or storage implementation defect found in the reviewed diff. This is independent code review, not WORK-027 phase verification, source-parity execution, or phase acceptance.

## Required corrections

### CR-P1-01 — Successful stderr is discarded by the exact-output harness

Priority: medium. Location: `support/invoice-scenarios.cjs:38`–`43`; consumed by `test/invoice-pilot.test.cjs:15`. Related claim: `README.md:23`.

`runCase` converts stderr to exception class/code and records neither its bytes nor an explicit empty-stderr assertion. Any successful job that emits an ordinary warning, debugging text, or sensitive diagnostic to stderr still produces `errorName:null,errorCode:null`; all current scenario comparisons therefore pass. Import tests check stderr, but they do not execute `run()` and cannot detect run-time-only diagnostics. The README explicitly claims successful stderr is empty, while the actual tests do not establish that claim. The tax mutation validates invoice comparisons only.

Required correction: preserve/assert exact successful stderr, using fixed-source empty output as the oracle. Keep failure normalization explicitly separate because native stack paths are not a promised byte interface. Add a bounded executing control that emits extra stderr during an otherwise successful run and require the intended stderr assertion to reject it. Refresh fixture observations and affected checks on the corrected exact revision.

### CR-P1-02 — Path fixtures cannot distinguish several required path semantics

Priority: medium. Location: `support/invoice-scenarios.cjs:22`, `31`–`36`; named fixtures `default-paths` and `relative-overrides` in `test/fixtures/invoice-cases.json`.

Every orders override resolves to the same project `data/orders.json` that the default would use; every child executes with project root as cwd. Thus a target that entirely ignores `ORDERS_DB` passes all these invoice scenarios, and a target that incorrectly uses cwd-relative default paths passes the default-path scenario. The relative override case also cannot distinguish resolving relative paths against cwd from resolving them against the project root. Most invoice overrides coincide likewise; second-save-failure does discriminate the missing-parent INVOICES_DB override, so that boundary is not wholly untested.

These are named P1 path-risk and BEH-store-001 obligations. The current production implementation appears correct by inspection, but coincident fixture locations do not supply meaningful regression protection for this accepted criterion.

Required correction: use separate nondefault configured locations and distinct decoy default stores; run default-path cases from a different isolated cwd; exercise relative overrides with cwd different from project root and prove decoy stores remain unchanged. Both order and invoice stores need observable assertions. Refresh attributable fixed-source observations and affected target checks; demonstrate at least the affected path mechanism rejects a meaningful isolated regression.

## Reviewed implementation and evidence

- Read WORK-026, WORK-010 source relationships, standing POC authority, accepted P1 brief, approved BEH-invoice-001/002/003, BEH-store-001/002, BEH-cli-001, relevant D-INV/DC contracts and target guidance. Applied transformation implementation review guidance; kept independent phase-verification scope separate.
- Inspected the full 16-file baseline-to-candidate diff, including lockfile, scenario data, baseline outputs, capture script, disposable tax-control script and retained launchers. Read baseline store/API/parity relationships directly from the repository evidence and unchanged code.
- `src/jobs/invoice.ts:5`–`33` retains per-line Number/Math.round operation order, strict >1000 discount boundary, unrounded discounted tax base, field insertion order, strict status/truthy eligibility, append-before-mark/count semantics, full-loop-before-save behavior and orders-then-invoices persistence. No sorting, deduplication, currency library or normalization was introduced.
- `src/lib/store.ts:6`–`15` correctly anchors compiled defaults two levels up to project data, passes truthy overrides unchanged, preserves missing-file empty arrays, JSON parse exceptions, two-space JSON serialization with no newline and synchronous overwrite. `nextId` preserves permissive parseInt/floor logic; the assertion is compile-time only. Record types describe expected data while casts preserve runtime permissiveness; this is consistent with P1's explicit persisted-data boundary.
- `jobs/invoice.js` is a thin CommonJS launcher that invokes only when direct; compiled job likewise uses require.main. Import tests meaningfully assert named exports, silence and no data directory creation. TypeScript strict/noUncheckedIndexedAccess/noEmitOnError, Node16/CommonJS module settings and ES2022 target fit accepted guidance. No API-key dependency was introduced into the invoice config.
- `git diff --exit-code` confirmed zero changes to `server.js`, `lib/store.js`, `config.js`, `test/parity.test.js`, tracked `data/`, `public/` and Jenkinsfile. Legacy duplicate API store/config remain intentional P1 boundaries; P2 owns consolidation/externalization.
- Nine scenario definitions each run root and compiled entries; two import checks and one nextId check make 21 focused test definitions. Money fixtures distinguish per-line rounding, exactly1000/above1000, fractional quantities/prices, empty lines and unrounded tax base (1000.33). Eligibility fixture covers strict status, truthy/falsy flags, existing duplicate invoice rows, append order, string coercion and negative data; money/eligibility repeat and assert zero-count reruns. Missing stores, corrupt orders, calculation failure after an earlier eligible row, second-save failure and nonfinite-to-null output are present. Stored order/invoice strings and stdout/newline/exit are compared directly, giving meaningful serialization/state assertions for those cases.
- Failure normalization preserves exception class and filesystem code, exit, stdout and resulting store strings. This is consistent with the brief's exclusion of native stack bytes; no wrong production failure behavior was identified. It deliberately does not establish identical exception messages or stack formatting.
- Baseline provenance is structurally attributable: `scripts/capture-invoice-baseline.cjs:7`–`14` materializes only the pinned legacy config/store/job with `git show`, then executes isolated fixtures; it does not derive expected outputs from target code. Initial capture is separately committed at `b65d5148adac6e21a0b8b44671c9dfe9999ded51` before the port. The seventh money row and corresponding baseline output were added in the implementation commit; this review establishes script attribution and inspected arithmetic, not independent proof of the time/order of that additional source execution. Independent phase verification must bind original run evidence and published bytes.

## Execution and limits

This bounded code review executed Git/read-only inspection commands only; it did not rerun the source, install packages, mutate code/fixtures/records, perform security scans, build, run behavioral tests or execute the supplied negative control. Shell default runtime observed as v26.8.1; the committed fixture identifies v22.23.2. Coordinator-reported 26/26 mixed, 21 focused, typecheck/build and tax-control results were treated as leads and were not accepted as reviewer-owned proof. Independent WORK-027 execution remains required on the corrected candidate.

Optional limits: no exhaustive arbitrary malformed-record or filesystem-permission matrix was reviewed as a separate requirement; existing broad JSON permissiveness and known second-save/concurrency risk remain the accepted scoped limits. No production scheduler, external finance handoff, deployment or whole-migration success is established. The two required findings above concern contract assertions, not a request to change financial semantics.
