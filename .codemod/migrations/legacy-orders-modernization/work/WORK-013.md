# Identify actors and user journeys

| Field | Value |
| --- | --- |
| ID | WORK-013 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/actors-and-journeys.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Ground actors and API/order/invoice journeys in user answers and source without inventing motivations.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Start with Finance and named API/CLI contracts; inspect entrypoints/permissions, separating technical roles from human goals.
2. Record stable actor/journey IDs, evidence and uncertainty.
3. Map to technical flow IDs when available; mark traced/partial/untraced/excluded and route material scope/permission ambiguity to initialize.

## Required evidence

- Grounded actors/goals/journeys and linked flows.
- Source-supported/inferred/executed evidence and unknown roles/permissions.

## Result

**Outcome:** limited

**Analysis time:** 2026-12-08T21:16:39Z (UTC).

**Source:** `https://github.com/dantasl/codemod-lab-legacy-orders.git`, commit `6068ea38722178b7ddae5ccffa89602c06ec437a`, full repository boundary (`.`). The active source checkout was verified at that commit on `codemod/modernize`; it had no tracked changes and only the preserved untracked `codemod-package/` and `openai-codemod/` directories.

**Method and coverage:** Direct read-only inspection of the API, invoice job, file store, admin asset, package commands, README, Jenkinsfile and parity harness. Source access/completeness/boundary evidence from WORK-004, WORK-008 and WORK-009 was read. WORK-006 records no required additional analysis CLI. Existing runtime evidence is reused from WORK-007: five legacy parity tests passed under Node 22.23.2; no tests were run by this investigation. No production telemetry, external consumer source, scheduler configuration, finance ingestion or operator interviews were available.

### Actors

| Stable ID | Actor and status | Goal or responsibility supported by evidence | Evidence and uncertainty |
| --- | --- | --- | --- |
| ACT-finance | Finance team; requester-confirmed human actor | Continue receiving identical invoice content and values from the nightly job. | Accepted intent, Actors and journeys and original user answer (`reports/migration-intent.md:37,47,136`). `jobs/invoice.js:1` also describes Finance dependence. No recipient, ingestion protocol, financial operator or downstream processing code is present. |
| ACT-api-caller | HTTP API consumer; confirmed interface, identities unknown | Place and read orders; request hold/release operations. | Intent `:48`; `README.md:8,25-26`; `server.js:42-78`. These are technical capabilities, not proof of who uses them or of specific human motivations. |
| ACT-key-holder | Caller able to supply the API key; source-observed permission role | Put orders on hold or release them, subject to the source checks. | `server.js:73-78`. The source has one shared API-key comparison and no named users or role directory; no human or team ownership can be inferred. This actor may be the same external caller as ACT-api-caller. |
| ACT-job-trigger | Job operator or scheduler; identity and actual scheduling system unknown | Invoke the invoice CLI. | Intent `:49`; `package.json:8`; `jobs/invoice.js:1,36`. The 02:00 cron statement is a code comment, not verified scheduler configuration. A scheduler is a possible trigger, not a confirmed human actor. |
| ACT-deploy-runner | Jenkins pipeline; source-observed technical actor | Execute install/test and a conditional deployment command. | `Jenkinsfile:1-10`. Actual Jenkins instance, permissions, owners and run history were not inspected. |
| ACT-admin-reader | Candidate reader of the legacy static asset | View instructions to use the API. | `public/admin.html:1-2`; `server.js:31-39`. The page contains no interactive order controls or API calls. Its users and compatibility obligations remain open in intent `:51,125`. |
| ACT-approver | Requester; confirmed migration-process actor | Approve intent, source behaviors and migration brief. | Intent `:106-117,136`. This is migration governance, not a discovered service permission. |

### Journeys

Architecture component/flow IDs were not available when this investigation ran. Source entrypoints below are the mapping anchors; synthesis must connect these stable journey IDs to the architecture investigation's technical IDs without inventing a second technical map.

| Journey ID and coverage | Actor, goal and trigger | Preconditions / permission boundary | Source-supported steps and outcome | Evidence / qualification |
| --- | --- | --- | --- | --- |
| JRN-place-order — traced within repository | ACT-api-caller creates an order through `POST /orders`. | No API-key check is present on this route. A body must be parseable JSON; empty body becomes an empty object. | Parse body; create an ID, timestamp and initial state; append to the order store; return 201 with the new order. Malformed JSON produces 400 `bad json`. | `server.js:14-19,50-65`; `lib/store.js:20-24`. Initial-state assertions exist at `test/parity.test.js:54-60`. Validity of missing or malformed business fields is not established as a contract; input validation is a requested change and needs behavior review. |
| JRN-read-orders — traced within repository | ACT-api-caller lists orders or reads one order through `GET /orders` or `GET /orders/:id`. | No API-key check is present on these read routes. | Load stored orders; return list or matching order; return 404 `order not found` if no matching order exists for an order-specific request. | `server.js:46-48,68-71`. Caller identities, access expectations and production data exposure were not verified. |
| JRN-hold-release-order — traced within repository | ACT-key-holder requests hold/release to change invoice eligibility. | Order lookup occurs before API-key validation. Existing order requires matching `x-api-key`; hold of an invoiced order is rejected. | Find order; reject missing order with 404; reject mismatched key with 401 `unauthorized`; reject hold of invoiced order with 409 `already invoiced`; otherwise set hold state, save orders and return 200 with order. | `server.js:68-78`; tests at `test/parity.test.js:63-79,90-94`. Source applies auth to both operations; the named auth test itself calls only hold. No separate human authorization model is evidenced. |
| JRN-run-nightly-invoice — partial end to end; repository execution traced | ACT-job-trigger invokes the job to generate invoices that ACT-finance relies on. | CLI entrypoint is `node jobs/invoice.js` / `npm run invoice`; it reads configured order and invoice file paths. Source eligibility is open, not held and not already invoiced. | Load both stores; visit orders in stored order; calculate invoice for eligible orders; append invoice rows; mark orders invoiced; write orders then invoices; print `invoiced <count> orders`. | `package.json:8`; `jobs/invoice.js:20-36`; `lib/store.js:4-19`. Calculation uses rounded line amounts, a discount above 1000 and tax/total rounding (`jobs/invoice.js:5-17`). Existing harness traces held/released behavior and two totals (`test/parity.test.js:68-87`). Scheduler execution and finance receipt are untraced. |
| JRN-finance-receive-invoices — untraced outside repository | ACT-finance receives and relies on identical invoice results. | Unknown transfer/ingestion mechanism, schedule owner and production fixtures. | Requested outcome is known; the repository only writes a local JSON invoice store. No downstream delivery step is implemented or evidenced here. | Intent `:28,32,37,47,67`; `lib/store.js:5,18-19`; `jobs/invoice.js:32`. This gap limits claims of operational continuity; it does not negate the strict identical-output requirement. |
| JRN-view-admin-instructions — partial | ACT-admin-reader requests a `/static/*` asset. | No API-key check is present in the static branch. Usage is unknown. | Serve file bytes or 404 `not found`; the tracked admin page tells readers to use the API. | `server.js:31-39`; `public/admin.html:1-2`. Preserve/remove treatment awaits intent clarification; no interactive browser workflow was found in the tracked page. |
| JRN-pipeline-deploy — partial; configured commands traced | ACT-deploy-runner runs the Jenkins pipeline. | Agent/tool labels and deploy credentials/environment are external. Deploy is conditioned on branch `master`. | Execute `npm install`; execute `npm test || true`; conditionally copy repository and restart via SSH/PM2. | `Jenkinsfile:2-10`. No successful run or reachable deployment was verified. Requested CI migration to Actions must not silently become authorization to deploy or alter a production schedule. |

### Interpretation and migration implications

- **Requester requirement:** HTTP API and job CLI remain contract-compatible; invoice results must be identical. These commitments are not reduced by unknown user identities or the absence of external systems in the checkout.
- **Observed permission boundary:** Creating/reading orders has no API-key gate in source, while hold/release does. Adding input validation, selecting a framework or externalizing configuration may change observable errors and access behavior. Record candidate behaviors and obtain behavior approval before accepting such differences.
- **Observed journey coupling:** Hold/release directly affects which orders the invoice job selects. Preserve JRN-hold-release-order together with JRN-run-nightly-invoice scenarios; separate API and job checks alone may miss this interaction.
- **Observed evidence limit:** Source and harness show JSON persistence and selected invoice outcomes. They do not demonstrate finance delivery, production schedule continuity, failure recovery or full invoice-output equivalence against a target.
- **Candidate operational role:** Service maintainer/API operator is still unknown. No actor identity is invented from Jenkins host names, a shared header or a cron comment.

### Open decisions and handoff

1. Reuse the existing intent question about static admin consumers and compatibility obligations; do not infer that the page is disposable.
2. Identify scheduler, API and finance handoff ownership, the actual CLI invocation environment, and any downstream invoice-format consumers when available.
3. Reuse the existing intent question about HTTP/CLI error and edge-case guarantees. Preserve source observations for behavior extraction rather than silently interpreting accidental behavior as approved requirements.
4. Synthesis must map journey entrypoint anchors to the reviewed architecture component/flow IDs.
5. Carry ACT-/JRN- IDs into behavior extraction and later verification scenarios. No behavior catalog or migration brief is approved by this investigation.

**Review status:** Investigation content is ready for review with explicit external-context limits. Suggested native state is In Review; no acceptance or synthesis is claimed.


## Activity

- 2026-12-08 — Codex: Investigation saved for requester review. Completion authority for assessment work is Open in accepted intent. Accept or request corrections to this result before Done. No behavior or brief approval is implied.

- 2026-12-08T21:25:01+00:00 — Requester (recorded by Codex): “I accept the four investigations. Continue with the assessment synthesis, and update the lab report and README on the codemod branch.” Accepted current WORK-012–015 results as saved in f203910; findings remain limited and unrepaired. This acceptance does not approve a behavior catalog or brief.
