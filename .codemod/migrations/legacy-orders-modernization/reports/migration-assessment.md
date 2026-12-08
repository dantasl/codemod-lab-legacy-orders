# System — Migration assessment

**Intent:** [Accepted migration intent](migration-intent.md).
**Owning work:** [WORK-011 — Assess migration](../work/WORK-011.md).
**Status:** Accepted by requester. **Outcome:** limited.
**Synthesis recorded:** 2026-12-08T21:26:59+00:00 (UTC).

## Executive summary

The requested migration affects both the HTTP service and a separate invoice CLI that share JSON storage and configuration. The binding requirements are Node.js 22, TypeScript, Fastify or Express 5, input validation, external secret configuration, GitHub Actions replacing Jenkins, compatible HTTP/CLI contracts, and identical invoices. The four source investigations are accepted; their limitations and unrepaired findings remain in force.

Recommend establishing the approved behavior catalog before a phased brief. Prioritize an isolated comparison of invoice calculation, complete persisted output and CLI behavior, then configure the framework, validation, key handling and build workflow against those contracts. This is sequencing guidance, not an approved phase plan. No target implementation, approved catalog or brief exists. Framework choice remains open within the permitted set.

The main risks are changed invoice rounding/order, compiled output changing data-file paths, stricter parsing changing HTTP errors/accepted inputs, ignored runtime API-key configuration, and incomplete persistence/recovery guarantees. Existing source tests passed on Node 22, but do not establish target equivalence or production continuity.

## Source and execution baseline

- Repository: `https://github.com/dantasl/codemod-lab-legacy-orders.git`; full boundary `.`; fixed source `main` at `6068ea38722178b7ddae5ccffa89602c06ec437a`. Application is CommonJS JavaScript with Node built-in HTTP and synchronous JSON-file storage; baseline declares no third-party dependencies.
- Records: Git branch `codex/codemod/state/legacy-orders-modernization`; implementation branch `codemod/modernize`. The latter remained at baseline in reviewed investigations. Untracked CodeMod package directories were excluded and preserved.
- [Preflight WORK-002](../work/WORK-002.md) remains In Progress/deferred. Its older blocked-GitHub and Node-unavailable statements are superseded by the access/Node 22 follow-up: authenticated GitHub reads succeeded, zero Actions runs existed, and nvm Node 22.23.2 was already installed. Target compiler/framework validation remains deferred.
- [WORK-007](../work/WORK-007.md) records five legacy parity tests passing on Node 22.23.2/npm 10.9.8. [Lab report](../../../../docs/LAB-REPORT.md#6-requested-target-parity-command) preserves the later explicit legacy command and full output (5/5; runner duration 276.432833 ms). Those commands used isolated temporary stores and permission for a temporary local HTTP server. Synthesis did not run tests, scans, installs or deployments.

## Evidence and coverage

All four accepted results were introduced in the exact result-content revision below; the later acceptance commit changes review metadata, not their substantive findings.

| Investigation | Actual analysis time (UTC) | Result-content revision | Review evidence |
| --- | --- | --- | --- |
| [WORK-012 Architecture](../work/WORK-012.md) | 2026-12-08T21:16:33Z | `f203910316c54a836ed265733841f13f195a40d6` | Requester accepted all four at 2026-12-08T21:25:01+00:00; acceptance commit `1f2cd9594379f3b536eae363af1919aff9f5ac68`. |
| [WORK-013 Actors/journeys](../work/WORK-013.md) | 2026-12-08T21:16:39Z | `f203910316c54a836ed265733841f13f195a40d6` | Same explicit batch acceptance; Done. |
| [WORK-014 Maintainability/verification](../work/WORK-014.md) | 2026-12-08T21:18:39Z | `f203910316c54a836ed265733841f13f195a40d6` | Same explicit batch acceptance; Done. |
| [WORK-015 Security](../work/WORK-015.md) | 2026-12-08T21:16:45Z | `f203910316c54a836ed265733841f13f195a40d6` | Same explicit batch acceptance; Done. |

Coverage is the 14 tracked baseline files. Application, job, store, config, static asset, package/Jenkins wiring and existing tests were inspected directly. [WORK-010](../work/WORK-010.md) records source relationships; no CodeGraph index or scanner result is claimed. External consumers, cron definition, Jenkins history, deployment host and finance ingestion are unverified. Runtime evidence covers selected successful paths and auth/state assertions, not all error, crash or overlap cases. Accepted investigation outcomes remain `limited`; acceptance does not turn missing execution into proof.

## Architecture and migration impact

### Components

Source links below are pinned to the assessed baseline. Detailed maps and AI-01–07 are in WORK-012.

| ID | Responsibility / source boundary | Dependencies and migration relevance | Evidence |
| --- | --- | --- | --- |
| C-01 | HTTP dispatch, parsing, order operations, static serving; server.js | C-03 store, C-04 config, C-05 asset; framework/validation compatibility seam | [server.js](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/server.js#L27), parsing at L14, auth at L73 |
| C-02 | Invoice calculation and CLI; jobs/invoice.js | C-03/C-04; exact-output constraint | [job](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/jobs/invoice.js#L5) and CLI L36 |
| C-03 | JSON stores and ID generation; lib/store.js, data/*.json | Node fs/path; shared across API and job | [store](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/lib/store.js#L4) |
| C-04 | Port, API-key placeholder, tax rate; config.js | Shared by C-01/C-02; runtime configuration change required | [config](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/config.js#L2) |
| C-05 | Informational admin HTML; public/admin.html | Served by C-01; obligations unknown | [asset](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/public/admin.html#L1) |
| C-06 | CLI/package and Jenkins wiring | Invokes C-01/C-02/C-07; compile paths and CI replacement | [package](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/package.json#L5), [Jenkinsfile](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/Jenkinsfile#L1) |
| C-07 | Existing black-box harness; test/parity.test.js | Starts C-01, invokes C-02, isolates C-03 paths | [harness](https://github.com/dantasl/codemod-lab-legacy-orders/blob/6068ea38722178b7ddae5ccffa89602c06ec437a/test/parity.test.js#L11) |

### Connections and important flows

```mermaid
flowchart LR
  API["API caller: identity unknown"] --> C01["C-01 HTTP"]
  C01 --> C03["C-03 JSON stores"]
  C01 --> C04["C-04 config"]
  C01 --> C05["C-05 static asset"]
  Trigger["Job operator/scheduler: unverified"] --> C02["C-02 invoice CLI"]
  C02 --> C03
  C02 --> C04
  C07["C-07 harness"] --> C01
  C07 --> C02
  C06["C-06 scripts / Jenkins"] --> C01
  C06 --> C02
  C03 -. "handoff not implemented in repository" .-> Finance["Finance: requester-confirmed reliance"]
```

| Flow ID | Trigger and ordered effects | Candidate contract and gaps | Source evidence |
| --- | --- | --- | --- |
| F-01 | HTTP → C-01 health/read → C-03 where applicable → JSON response | Health/version, list/single reads and different 404 messages. Health has no method restriction in source; target behavior needs approval. | server.js:27-48,68-71,81 |
| F-02 | POST orders → C-01 parses → C-03 ID/append/save → 201 | Default lines, ID/timestamp, initial flags, malformed-JSON 400. Missing-field/type acceptance is not yet an approved contract. | server.js:14-19,50-64; lib/store.js:20-23 |
| F-03 | POST hold/release → lookup → key check → invoiced-state check → save/200 | Observable 404/401/409 precedence; no exact path-length restriction. Validation/routing changes require explicit decisions. | server.js:68-78 |
| F-04 | CLI → C-02 loads both C-03 stores → eligibility/append/mark → save orders then invoices → stdout | Open + not held + not invoiced; stored iteration/append order, successful reruns, `invoiced N orders`. Actual scheduler unverified. | jobs/invoice.js:20-36 |
| F-05 | Eligible order → round each line → sum → discount only above 1000 → rounded tax/subtotal/total | Ordered arithmetic and serialization are material to identical invoices; existing tests check only two examples. | jobs/invoice.js:5-17; config.js:5 |
| F-06 | Static route → decode/join path → read file → bytes or plain 404 | Asset contract is open; containment concern SEC-01 must not silently become an approved unsafe behavior. | server.js:31-39 |
| F-07 | Jenkins → install → masked test → conditional SSH/SCP deploy | `master` deploy condition differs from source main; actual pipeline execution unverified. Actions replacement does not authorize deployment. | Jenkinsfile:6-10 |

### Coverage and migration implications

C-01–07 and their local connections are traced; this is source coverage, not complete behavioral execution. No external production edge was verified. AI-01/M-02/SEC-02 converge on parsing/routing/validation compatibility. AI-02/M-01 require preserving arithmetic and invoice order. AI-03/M-05/SEC-05 identify the same nontransactional two-file persistence risk; they are one unresolved integrity concern, not three independently observed incidents. AI-04/M-04/SEC-03 agree that API_KEY supplied in the environment is currently ignored. AI-05/M-03 require deliberate data-path resolution after compilation. AI-06/M-06/SEC-06 require an effective Node22 CI gate.

Both permitted frameworks fit the documented minimum-runtime constraints reviewed in WORK-012. That finding does not select a framework or establish route/error compatibility. Framework recommendations must be tested against the future approved behaviors rather than assumed from defaults.

## Actors and journeys

Actor identities and detailed provenance remain in WORK-013. This table preserves its stable IDs and resolves its pending technical-flow mappings against WORK-012.

| Actor ID | Role and evidenced goal | Qualification |
| --- | --- | --- |
| ACT-finance | Requester-confirmed Finance team relying on identical invoices | No ingestion protocol/recipient identified. |
| ACT-api-caller | External caller of create/read/order actions | Interface observed; caller identities unknown. |
| ACT-key-holder | Caller able to supply matching x-api-key for hold/release | Permission role, not an identified user/team; may overlap API caller. |
| ACT-job-trigger | Operator or scheduler invoking CLI | Invocation exists; actual scheduler/owner unverified. |
| ACT-deploy-runner | Configured Jenkins pipeline | Configuration observed; live instance/history unverified. |
| ACT-admin-reader | Candidate reader of informational HTML | Usage and obligations unknown. |
| ACT-approver | Requester approving migration agreements | Process role, not service authorization. |

| Journey ID | Actors / trigger / permission | Steps mapped to components and flows | Outcome, evidence and coverage |
| --- | --- | --- | --- |
| JRN-place-order | ACT-api-caller, POST /orders; no key gate in source | F-02: C-01 parses → C-03 ID/append/save → response | 201 initial order or malformed-JSON 400; server.js:14-19,50-65. Traced locally; invalid business inputs unresolved. |
| JRN-read-orders | ACT-api-caller, GET collection or ID; no key gate | F-01: C-01 → C-03 → response | List/order or order-specific 404; server.js:46-48,68-71. Traced locally, external access expectations unknown. |
| JRN-hold-release-order | ACT-key-holder; POST action, existing order and key required | F-03: C-01 lookup → auth → flag/save through C-03 | 404/401/409 or 200; server.js:68-78. Traced; affects F-04 eligibility. |
| JRN-run-nightly-invoice | ACT-job-trigger invoking package/CLI | F-04 invokes F-05: C-02 → C-03/C-04 → two saves → count | jobs/invoice.js:5-36; package.json:8. Repository traced and selected outcomes executed; scheduler/receipt untraced. |
| JRN-finance-receive-invoices | ACT-finance, downstream mechanism unknown | Expected continuation after F-04/C-03; no repository delivery flow exists | Requester requirement; lib/store.js:5,18-19 only establishes local write. External journey untraced. |
| JRN-view-admin-instructions | ACT-admin-reader; /static/* without source key gate | F-06: C-01 → C-05/file | Bytes/404; server.js:31-39; public/admin.html:1-2. Partial, usage unknown. |
| JRN-pipeline-deploy | ACT-deploy-runner; configured branch/agent environment | F-07 through C-06 and C-07, then external copy/restart | Jenkinsfile:2-10. Commands traced, no live deployment verified. |

## Maintainability and verification

WORK-014 reports physical lines including comments/blanks, not language-aware LOC: server 87, job 37, store 25, config 6, HTML 2, package 14, Jenkins 13, harness 95. All 14 baseline files were counted; no complexity, duplication or dead-code metric was produced. Direct inspection identified material coupling and missing tests without inferring delivery effort or risk scores from size.

### Behavioral evidence and verification

| Contract / flows | Existing execution/evidence | Proposed target evidence and remaining gap |
| --- | --- | --- |
| HTTP F-01/F-02 | Harness create-state assertions and health polling; read/list use; five legacy tests pass | Exact approved status/payload/content-type/errors, malformed/missing/type-invalid inputs, method/path variants and read-by-ID/404 cases. |
| Hold/release F-03 with F-04 | Harness missing hold key, hold/release invoice interaction, invoiced hold rejection | Custom/wrong key, unauthorized release, missing-ID/auth precedence, repeat transitions and route tails. |
| Invoice F-04/F-05 | Job subprocess executed; held eligibility and two totals asserted | Full invoice and persisted-order comparison on isolated baseline/target stores; threshold/fractional/eligibility/existing-state/rerun cases; CLI stdout/stderr/exit behavior and default/override paths. |
| Static F-06 | Source inspection only | Resolve obligations and containment/error behavior before approving changes. |
| Config/CI F-07 | Source config inspected; GitHub reads succeeded with zero runs | Missing/custom key behavior; Node22 typecheck/build/parity with failure propagation and external secrets. No target candidate/workflow exists. |
| Operational continuity | Requester Finance reliance; schedule comment only | Owner-provided scheduler, finance fixture/handoff and recovery/concurrency evidence; no production continuity claim is currently possible. |

Recommended verification preserves the existing black-box harness, adds independent baseline/target comparison at one exact candidate and approved fixtures, and traces API hold/release into subsequent invoice output. Agree the exact-output representation scope explicitly without relaxing the identical-invoice requirement. Test titles alone are not evidence of coverage: the named auth test calls only hold. The harness splits command strings on spaces and suppresses server stdio; these limit complex invocation/diagnosis (WORK-014), not permission to redesign contracts.

### Structural improvement opportunities

| Evidence / IDs | Components | Proposed change or retention | Preservation / tradeoff |
| --- | --- | --- | --- |
| jobs/invoice.js:5-17; M-01/AI-02 | C-02/C-04 | Keep ordered calculation isolated during first port | Verify exact results before restructuring; arithmetic libraries may alter results. |
| server.js:14-81; M-02/AI-01 | C-01/C-07 | Separate parsing/validation, handlers and store interface in TS | Framework defaults and stricter input rejection need behavior decisions. |
| lib/store.js:4-5; package.json:6-9; M-03/AI-05 | C-03/C-06 | Define compiled-layout data resolution and command wiring | Preserve current operators' CLI/data access; dist-relative defaults could redirect storage. |
| config.js:2-5; M-04/SEC-03 | C-04/C-07 | Runtime-supplied key, explicit isolated test configuration | Missing-key behavior must be agreed; current successful fallback does not prove env handling. |
| jobs/invoice.js:31-32; lib/store.js:7-12; M-05/SEC-05 | C-01/C-02/C-03 | Scope supported concurrency/recovery explicitly; retain storage model unless expanded change agreed | Two writes have an integrity gap; transaction/storage redesign is broader than incidental porting. |
| Jenkinsfile:3,7-10; M-06/SEC-06 | C-06 | Node22 build/typecheck/parity workflow that fails on failing checks | Replace ignored failures; dependency locking required when target packages added; deployment remains excluded. |

## Security and operational risks

All SEC-01–07 are accepted **source-review findings**, not verifier findings; none is repaired. Detailed evidence and official-documentation checks are in WORK-015.

| Finding | Supported concern | Scope/decision implication |
| --- | --- | --- |
| SEC-01 | Request-derived static path is joined/read without containment (server.js:32-34) | Candidate file-read escape, not an executed exploit. Resolve static obligations and propose safe containment. |
| SEC-02 | Unbounded body accumulation, no field/type/domain checks, job assumes valid lines (server.js:14-18,53-56; jobs/invoice.js:5-16) | Plan input limits and validation with approved response/error differences; no exposure/load test was run. |
| SEC-03 | Hardcoded demo key pattern and ignored runtime API_KEY (config.js:4; Jenkinsfile:4) | No live-secret leak established. Externalize configuration, define missing-key behavior, preserve header contract. |
| SEC-04 | Read/create have no auth branch; hold/release do (server.js:48-78) | Contractual/public-access intent unknown. Do not silently add API-wide auth. |
| SEC-05 | Overwrites and sequential saves without locking/transaction (lib/store.js:7-12; jobs/invoice.js:21-32) | Integrity risk under interruption/overlap; no actual corruption demonstrated. Operational guarantees remain unresolved. |
| SEC-06 | Node version disagreement, masked tests, external branch-specific deployment (Jenkinsfile:3,7,9-10) | Effective CI gate required; actual runner/deploy security unverified. |
| SEC-07 | Target dependencies/security evidence absent | Review and lock future dependencies; zero declared legacy dependencies is not proof of security. |

No security scanner, history-wide secret scan, exploit campaign, CVE/severity assignment, production permission review or external secret-store audit exists. The review recommends minimal Actions token permissions and no plaintext real keys, as supported by its cited official docs. Synthesis neither adds findings nor claims remediation.

## Recommended approach

1. Extract source-backed behavior candidates for the traced flows/journeys and obtain human catalog approval, explicitly resolving validation, errors, routing quirks and static treatment.
2. Prepare the brief using those agreements. Keep the allowed Express/Fastify choice open until compatibility evidence supports a concrete proposal; Node22/TypeScript and exact invoices are fixed constraints.
3. A useful pilot is invoice calculation plus CLI/storage output: uncertainty is whether compilation, paths or refactoring changes results. Expected evidence is identical approved invoice output, persisted flags/order, and agreed CLI observables under isolated fixtures. This is a proposed pilot, not a phase definition.
4. Plan API parsing/validation, runtime configuration and CI changes with explicit contract tests and effective failure gates. Retain file storage initially unless a separately scoped recovery/concurrency design is agreed. A larger datastore rewrite would increase scope and comparison uncertainty.
5. Keep external operational gaps visible for handover. No deployment, cutover or change to a live schedule follows from this assessment.

## Decisions and follow-ups

| Decision / gap | Owner or route | Consequence |
| --- | --- | --- |
| Synthesis acceptance | Requester, WORK-011 | Explicitly accepted; see review history below. |
| HTTP/CLI edge contracts and validation differences | Behavior extraction, requester approval | No unsafe quirk or changed rejection becomes a contract by being described here. |
| Static admin obligations and containment treatment | Existing intent question / requester | Preserve/remove/harden decision cannot be assumed. |
| Scheduler, finance handoff, API operator, maintenance owners | Requester or identified operators | Repository-only evidence cannot establish production continuity. |
| Supported concurrency, crash/recovery and existing-data constraints | Requester review before brief | Do not silently expand the port into a persistence redesign or promise recovery guarantees. |
| Framework/validation implementation and target tooling | Brief within allowed scope | Proposals remain open; target validation stays deferred. |
| Ongoing-source reconciliation and final destination branch | Existing intent questions | No baseline advance or destination merge is implied. |

No requirement change is proposed by this synthesis. Findings, recommendations and accepted intent are distinct. Source-readiness supports this assessment; it does not establish full migration readiness. Behaviors, brief, transformation and Verify Target remain unstarted.

## Review history

- 2026-12-08T21:28:34+00:00 — Requester acceptance of the synthesis saved at e40fbd5, recorded by Codex in WORK-011. No source or recommendation content changed by this annotation.
