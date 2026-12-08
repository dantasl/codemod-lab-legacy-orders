# P1 affected independent code re-review

Reviewed at **2026-12-08T22:02:50Z (UTC)**. Exact corrected candidate: `d709c019b9d725e0014a6a6bd8f72e8918e06df8`. Previous reviewed candidate: `65b999e2f5e1f02c557cd59663fbc0ae275535eb`. Fixed source baseline: `6068ea38722178b7ddae5ccffa89602c06ec437a`.

Outcome: **both required code-review corrections resolved; no new material finding in the affected changes**. The prior full-diff production review remains applicable because production code is byte-unchanged. This is code-review acceptance of the corrections, not independent WORK-027 execution or phase acceptance.

## CR-P1-01 — Resolved

`support/invoice-scenarios.cjs:53` now retains successful stderr verbatim and explicitly uses null only for normalized failing-process diagnostics. Every successful baseline observation records `stderr:""`; the existing deepStrictEqual at `test/invoice-pilot.test.cjs:15` therefore rejects any additional successful stderr bytes. Failure class/code, stdout, exit and storage checks remain intact; native failure stack normalization has not been widened into successful-output normalization.

`scripts/probe-invoice-comparison.cjs:21`–`27` restores the tax mutation, appends an executing diagnostic to the disposable root launcher, requires successful execution, and requires the comparison to throw AssertionError. The temporary launcher is restored before independent path controls. This control targets the previously missing observation mechanism rather than an import or build failure. Reviewer inspected the control; execution is left to the separately assigned verifier.

## CR-P1-02 — Resolved

`support/invoice-scenarios.cjs:20`–`46` now separates temporary app root from caller cwd, stores override fixtures in caller/fixtures, preserves default stores in app/data, and plants decoy stores in both app/data and caller/data. Default-path execution uses app/data while child cwd remains caller. Relative overrides stay relative to caller cwd, which differs from app root. Both orders and invoices have observable fixture bytes, default decoy bytes (when not the intended target), and caller decoy bytes at lines54–59. An ignored override, project-relative interpretation of a cwd-relative override, or cwd-relative default now changes meaningful assertions or fails execution.

`scripts/probe-invoice-comparison.cjs:29`–`45` restores the diagnostic mutation, removes ORDERS_DB handling in a disposable compiled store, checks successful execution and rejected comparison, then derives a cwd-default mutation from the clean original store text and requires the same meaningful rejection on the default-path case. The second path control does not accidentally retain the ignored-override mutation. Finally cleanup removes the entire disposable runtime on success or error. These are adequate scoped controls for the path mechanism; checking the corresponding invoice bytes and distinct decoys supplies coverage of both stores without requiring a separate control for every property.

## Scope, provenance and validation

- Confirmed clean tracked worktree and HEAD equal to the exact corrected candidate.
- Independently inspected the complete previous-candidate-to-corrected-candidate diff: only `scripts/probe-invoice-comparison.cjs`, `support/invoice-scenarios.cjs`, and `test/fixtures/invoice-baseline.json` changed. TypeScript production modules, root launcher, package/lock/compiler settings, scenario inputs, capture script and test definitions are unchanged.
- Inspected all updated baseline observations. A read-only JSON projection check removed only the five new observation fields (`stderr`, `defaultOrders`, `defaultInvoices`, `callerOrders`, `callerInvoices`) and deep-compared the remaining entire record with the previous committed baseline fixture: equal. Existing arithmetic, persistence, failure outcomes and source/runtime identities were not changed to make the repaired harness pass. Nine scenario identities are retained.
- The unchanged baseline capture script still extracts only config/store/job from the fixed source SHA with Git into a disposable source runtime before calling the shared helper. Added observation fields therefore have an attributable source-capture route; this review does not independently execute or establish capture-run timing.
- No source/production execution, behavioral tests, installs, builds, security scans or code/record writes were performed by this reviewer. The JSON projection check reads committed fixture bytes and does not execute service code. Coordinator-reported 26 mixed passing checks and four rejected executing controls remain reported development evidence; the separately assigned phase verifier must execute and judge the corrected candidate independently.

No required code-review findings remain. Optional limitations from the initial review remain: no exhaustive malformed-data/permission matrix, no stronger transaction/concurrency guarantee, and no external scheduler/finance/deployment claim. Independent phase verification remains outstanding and must bind this exact candidate and its original run evidence.
