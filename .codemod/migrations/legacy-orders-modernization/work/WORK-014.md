# Investigate maintainability and verification

| Field | Value |
| --- | --- |
| ID | WORK-014 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/maintainability-and-verification.md and source-quality.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Identify migration-relevant maintainability/documentation findings and evidence gaps for API, CLI, storage, invoice and CI.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read principles, stack and available checks.
2. Cite coupling, deprecated/duplicated behavior, config assumptions and documentation gaps.
3. Trace contracts to tests/fixtures/outputs/CI, distinguishing present from executed/covered.
4. Recommend verification without writing tests or starting a test campaign in this investigation.

## Required evidence

- Source-cited findings tied to components/contracts.
- Behavior evidence and test/coverage limits; justified measurements if used.

## Result

**Outcome:** limited

**Analysis time:** 2026-12-08T21:18:39Z (UTC). **Source:** baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, boundary `.`. **Runtime evidence:** Node 22.23.2, npm 10.9.8; reused WORK-007 and the explicit-command 5/5 legacy parity run captured in docs/LAB-REPORT.md. No new test campaign, scan, installation or source change in this investigation.

**Method:** Git baseline file reads, numbered source inspection, physical line counts through Python stdlib (`len(git show <baseline>:<path>.splitlines())`). WORK-006 found no required extra analysis tools and no installed scc/cloc/jscpd/Lizard. Direct inspection answers the coupling/verification questions; no duplication percentage, function-complexity metric, code-only LOC or dead-code conclusion is claimed. Source relationships reuse WORK-010. This is a limited source-inspection fallback, with no scanner result.

### Measured physical size

Counts include comments and blank lines; they are not language-aware LOC or effort estimates.

| Component | File | Physical lines |
| --- | --- | ---: |
| C-01 | server.js | 87 |
| C-02 | jobs/invoice.js | 37 |
| C-03 | lib/store.js | 25 |
| C-04 | config.js | 6 |
| C-05 | public/admin.html | 2 |
| C-06 | package.json | 14 |
| C-06 | Jenkinsfile | 13 |
| C-07 | test/parity.test.js | 95 |

Other baseline files: .gitignore 6; README.md 42; data/invoices.json 1; data/orders.json 4; docs/RESULTS.md 37; docs/RUNBOOK.md 83. All 14 tracked baseline paths counted; untracked CodeMod packages excluded. No generated/vendor content identified. These counts do not establish risk or coverage percentages.

### Structural improvement opportunities

| ID / priority for migration | Evidence and effect | Proposal, preservation and tradeoff |
| --- | --- | --- |
| M-01 — prerequisite | C-02 arithmetic at jobs/invoice.js:5-17 embeds ordered rounding/discount steps. | Keep calculation isolated and unchanged during initial port; characterize threshold and fractional values before restructuring. A monetary library or arithmetic rewrite may change exact results and is not incidental cleanup. |
| M-02 — prerequisite | C-01 combines parsing, manual routing, persistence and auth at server.js:14-81; no business-field validation at :53-56. | Separate validation/handlers/store interfaces in TypeScript while preserving approved response/status/error order. Framework defaults and stricter input acceptance require explicit behavior decisions. |
| M-03 — prerequisite | C-03 uses module-relative default data paths (lib/store.js:4-5); C-06 source CLI wiring at package.json:6-9. | Define compiled-layout path resolution and preserve operator CLI contract. Require tests of default and overridden paths; do not assume dist-relative paths point at current data. |
| M-04 — prerequisite | C-04 ignores API_KEY env (config.js:2-5), although C-07 sets it (test/parity.test.js:19-23). | Externalize runtime key and define missing-config behavior; keep test-only key explicit. Current tests passing with matching fallback do not prove custom-key support. |
| M-05 — prerequisite evidence / scoped operational decision | C-03 overwrites complete files (lib/store.js:7-12); C-02 writes orders before invoices (jobs/invoice.js:31-32). | Confirm supported concurrency/recovery before any persistence change. Useful atomicity work must be scoped explicitly; datastore replacement is a broader design choice. |
| M-06 — prerequisite | C-06 masks test failure (Jenkinsfile:7), runtime declarations disagree (package.json:11; Jenkinsfile:3; baseline README.md:17). | Node22 build/typecheck/parity must fail CI when checks fail. Add locked target dependencies as part of implementation. No deployment step is authorized by a CI replacement. |

### Behavioral evidence and verification

| Flow | Existing evidence | Missing verification to plan |
| --- | --- | --- |
| F-01/F-02 HTTP read/create | test/parity.test.js:54-60 checks creation state; health is polled :43-49; list used :91. | Read-by-ID, all 404 cases, content types, malformed/empty/type-invalid JSON, route/method edge cases; formal response contract. |
| F-03 hold/release | :63-79,90-94 checks missing hold key, hold/release invoice interaction and 409. | Wrong/custom key, unauthorized release, missing-ID/auth precedence, trailing segments, repeat transitions, release of invoiced order. Named auth test only calls hold. |
| F-04/F-05 CLI/invoice | :68-87 invokes job subprocess, reads invoices and checks two tax/total examples. | Full invoice bytes/field/order equivalence, eligibility variants, 1000 boundary, per-line fractional rounding, repeated runs, existing invoices, stdout/stderr/exit status, default path behavior. No target candidate exists. |
| F-06 static | Source only; informational HTML. | Resolve admin obligations, path containment and expected bytes/errors. |
| F-07 CI/operations | Jenkins source and authenticated GitHub zero-run evidence. | Target build workflow and runtime config, scheduler/finance handoff, execution evidence on one target SHA. |

### Documentation and harness limits

README describes five tests but their successful execution proves only those assertions. The test command overrides are parsed with `.split(' ')` (test/parity.test.js:12-13); paths/arguments with spaces are not robustly encoded. Server stdio is ignored (:44), which hid the earlier socket-bind cause. Test data uses isolated temporary files (:18-26); test lifecycle does not remove the directory (:52). These are observed harness maintenance points, not authorization to rewrite the harness.

### Proposed verification strategy and limits

First approve a source-backed behavior catalog, including input-validation differences and CLI path/output behavior. Reuse the unchanged black-box harness against the exact target commands, then add independent comparison of complete invoice and persisted order outputs on isolated baseline/target fixtures. Include threshold, fractional, eligibility, rerun, existing-state and error cases. Compare exact bytes where identical output is required; agree representation/format scope explicitly rather than weakening the invoice constraint. Trace API/job interaction together. Verify typecheck/build on Node22 and GHA with no deployment credentials. Operational continuity requires external schedule/finance evidence not present here.

No line count, static observation or 5-test success demonstrates complete parity, security or production reliability. No approved catalog or brief is created by this result. Reviewer/completion authority is Open in intent; requester review is required before Done.

## Activity

- 2026-12-08 — Codex: Direct source-inspection investigation saved for requester review. No scanner metrics or new tests claimed. Completion authority remains Open; review is required before Done.

- 2026-12-08T21:25:01+00:00 — Requester (recorded by Codex): “I accept the four investigations. Continue with the assessment synthesis, and update the lab report and README on the codemod branch.” Accepted current WORK-012–015 results as saved in f203910; findings remain limited and unrepaired. This acceptance does not approve a behavior catalog or brief.
