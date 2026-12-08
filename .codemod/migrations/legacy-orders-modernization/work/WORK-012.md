# Investigate architecture and migration impact

| Field | Value |
| --- | --- |
| ID | WORK-012 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-011 — Assess migration — System — Migration](WORK-011.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-004 — Check source access](WORK-004.md); [WORK-005 — Detect the source stack](WORK-005.md); [WORK-008 — Check source completeness](WORK-008.md); [WORK-009 — Check boundary crossings](WORK-009.md); [WORK-010 — Build source relationship evidence](WORK-010.md) |

**Procedure:** codemod:assess — skills/assess/references/investigations/architecture-and-impact.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Map components, connections, API/order/invoice flows, contracts, coupling and target impact.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read accepted source/stack/completeness/crossing/graph results; confirm baseline and coverage.
2. Assign stable component/flow IDs and trace entrypoints, stores and integrations with citations.
3. Assess target impacts and verify material support claims from current official sources; do not select architecture or expand scope.
4. Account for inspected/partial/uninspected/excluded areas.

## Required evidence

- Components, connections and flows with citations.
- Compatibility impact/confidence, coverage gaps and graph evidence.

## Result

**Outcome:** limited

**Analysis time:** 2026-12-08T21:16:33Z (UTC).

**Source:** `https://github.com/dantasl/codemod-lab-legacy-orders.git`, baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, boundary `.`. The implementation checkout remains on `codemod/modernize` at that commit, with only the previously recorded untracked CodeMod package directories. The state checkout was at `2cda061d0aaca1dc8d2ca7b589ba7a0af39e1bb9`.

**Method and evidence:** Read-only inspection with Git, `nl`, and saved preflight results WORK-004, WORK-005, WORK-006, WORK-007, WORK-008, WORK-009 and WORK-010. Source relationship evidence uses WORK-010’s direct inspection; no CodeGraph index exists or was required. Reused the recorded Node 22.23.2 source parity result as execution evidence, without running further tests. Read current official Express 5 and Fastify 5 migration documentation for conditional runtime requirements. No install, source modification, scan, or deployment occurred.

### Components and connections

| ID | Component and repository boundary | Responsibilities and evidence |
| --- | --- | --- |
| C-01 | HTTP service — `server.js` | Node HTTP entrypoint, manual path dispatch, JSON parsing and responses, order CRUD subset and hold/release transitions; `server.js:2-7,9-19,27-85`. |
| C-02 | Invoice job — `jobs/invoice.js` | CLI entrypoint and exported calculation/run functions; order eligibility, invoice calculation, persistence and count output; `jobs/invoice.js:2-37`. |
| C-03 | Shared file store — `lib/store.js`, `data/orders.json`, `data/invoices.json` | Reads and overwrites JSON arrays; missing file reads as empty array; IDs derived from existing rows; `lib/store.js:4-23`. Initial sample orders exist at `data/orders.json:2-3`; invoices start empty at `data/invoices.json:1`. |
| C-04 | Shared runtime configuration — `config.js` | Port from `PORT` or 3000; code-defined demo API-key placeholder and tax rate; `config.js:2-5`. |
| C-05 | Static admin asset — `public/admin.html`; served by C-01 | Two-line informational HTML, no script or API interaction; `public/admin.html:1-2`; serving path `server.js:31-39`. |
| C-06 | Command and deployment wiring — `package.json`, `Jenkinsfile` | Start, invoice and test commands; Jenkins install/test/deploy stages; `package.json:5-11`, `Jenkinsfile:1-13`. |
| C-07 | Black-box parity harness — `test/parity.test.js` | Starts C-01, invokes C-02, uses isolated C-03 paths, exercises named HTTP and invoice scenarios; `test/parity.test.js:11-49,54-95`. |

C-01 and C-02 both import C-03 and C-04 (`server.js:6-7`; `jobs/invoice.js:2-3`). C-03 maps order and invoice logical stores to `ORDERS_DB` and `INVOICES_DB`, or repository-relative data files (`lib/store.js:4-5`). These are shared runtime dependencies, rather than independent copies of persistence or configuration.

C-06 invokes C-01/C-02 through package scripts. Its Jenkins deployment sends the repository to an external host and restarts a PM2 process (`Jenkinsfile:8-10`). The host, scheduler, Finance consumer and external API callers remain unresolved external endpoints, as recorded in WORK-009.

```mermaid
flowchart LR
  Caller["External API caller: identity unknown"] --> C01["C-01 HTTP service"]
  C01 --> C03["C-03 shared JSON store"]
  C01 --> C04["C-04 config"]
  C01 --> C05["C-05 static asset"]
  Scheduler["External scheduler: unverified"] --> C02["C-02 invoice CLI"]
  C02 --> C03
  C02 --> C04
  C03 --> Finance["Finance handoff: unverified"]
  C06["C-06 scripts / Jenkins"] --> C01
  C07["C-07 parity harness"] --> C01
  C07 --> C02
```

The Finance edge represents the requester’s stated reliance on invoice output; the repository does not implement or identify the delivery/ingestion mechanism.

### Important flows and candidate contracts

These are source observations and candidates for behavior extraction, **not an approved behavior catalog**.

| ID | Trigger, path and state effects | Candidate contracts and uncertainties |
| --- | --- | --- |
| F-01 | HTTP request → C-01 path dispatch; health response or C-03 order load/read; `server.js:27-48,68-71,81`. | JSON response shape/status/content type; health version; list and single-order responses; distinctions between generic and order-specific 404. `/health` is checked without a method restriction. |
| F-02 | `POST /orders` → C-01 accumulates/parses body → C-03 derives ID, appends and saves order → 201 response; `server.js:14-19,50-64`, `lib/store.js:20-23`. | Default `lines: []`, generated ID/timestamp, initial status/hold/invoiced values, malformed JSON 400. Current source does not validate customer or line shape. Validation will require explicit decisions for previously accepted malformed inputs. |
| F-03 | `POST` with third path segment `hold` or `release` → C-03 order lookup → API-key comparison → state check/update/save → response; `server.js:68-78`. | Lookup precedes authorization; 404/401/409 ordering, exact messages, header name and hold/release transitions are observable. Dispatch does not require an exact three-segment path. Preserve or change these edge cases only through approved behavior decisions. |
| F-04 | Invoice CLI → C-02 loads both stores → processes orders in array order → appends eligible invoices and marks orders invoiced → saves orders, then invoices → prints count; `jobs/invoice.js:20-36`. | Eligibility is `status === 'open' && !hold && !invoiced`; existing invoices remain in their original order; new invoices follow order iteration order; stdout is `invoiced N orders`. Persistent flags prevent reprocessing on later successful runs. Scheduler execution itself is unverified. |
| F-05 | Each eligible order → C-02 rounds each quantity×price line to cents, sums rounded lines, applies 5% discount only when sum >1000, rounds tax, then returns rounded subtotal/total; `jobs/invoice.js:5-17`, `config.js:5`. | Arithmetic sequence, discount boundary, tax rate, field names, values and ordering matter for exact invoice preservation. Replacing arithmetic or rounding with a “cleaner” implementation could change results. |
| F-06 | `/static/*` request → C-01 decodes/joins path, reads C-05/file and returns raw bytes or plain 404; `server.js:31-39`. | Static-page compatibility is explicitly open in accepted intent. Current routing/decoding and MIME behavior must be reviewed alongside security concerns before adoption. |
| F-07 | C-06 Jenkins install → test → conditional deployment; `Jenkinsfile:6-10`. | Tests are masked with `|| true`; deployment condition is `master`, whereas migration source is `main`. Neither proves a deployment has actually occurred. Replacing this with Actions must distinguish build/test requirements from unapproved deployment automation. |

### Migration impact and recommendations

| ID | Affected components | Impact, compatibility implication and confidence |
| --- | --- | --- |
| AI-01 | C-01, C-07 | Introducing Express or Fastify replaces manual dispatch and body parsing. Defaults for matching, methods, JSON errors and content types may change F-01/F-02/F-03/F-06. **High confidence** that these seams require explicit compatibility tests because their source behavior is visible; actual target differences remain untested. |
| AI-02 | C-02, C-03, C-04 | Invoice content depends on arithmetic order, eligibility, configuration, array order and persisted flags. Preserve these before restructuring. **High confidence** from F-04/F-05. Exact equivalence for a future target remains unverified. |
| AI-03 | C-01, C-02, C-03 | Service and separate CLI share synchronous file-backed state. The CLI saves orders before invoices (`jobs/invoice.js:31-32`); no transaction/lock mechanism appears in the inspected store/job. A failure between writes or concurrent processes can leave inconsistent state. **High confidence** in code structure; frequency/production exposure unknown. Do not introduce a datastore or concurrency redesign as incidental modernization. |
| AI-04 | C-04, C-01, C-07 | The request requires external secret configuration. `config.js:4` currently supplies a marked demo placeholder and does not read `API_KEY`, even though the harness sets that variable (`test/parity.test.js:14,19-23`). Environment configuration must be explicit and compatibility tests must prove the selected key is used. **High confidence** from source; no claim of an exposed real secret. |
| AI-05 | C-02, C-03, C-06 | TypeScript compilation/output paths may change module-relative default data paths and job invocation. `lib/store.js:4-5` uses `__dirname`; a compiled `dist/lib/store.js` changes that relative base unless deliberately handled. Existing package scripts are part of operator-facing wiring. **High confidence** in path coupling; exact target layout is open. |
| AI-06 | C-06 | CI replacement needs a build and test gate with Node 22 and external configuration, while deployment remains excluded by intent. Jenkins’s ignored failures must not be copied without an explicit decision. **High confidence** in the observed configuration; no Jenkins execution history available. |
| AI-07 | C-01, C-02, C-06 | Both allowed framework directions have documented minimum Node versions below requested Node 22: [Express 5 requires Node 18+](https://expressjs.com/en/guide/migrating-5/); [Fastify 5 requires Node 20+](https://fastify.dev/docs/latest/Guides/Migration-Guide-V5/). This removes a minimum-runtime conflict, but does not prove application compatibility or choose a framework. |

A useful first comparison is the isolated invoice calculation and CLI/storage output seam (F-04/F-05), because Finance’s exact-result constraint makes unnoticed arithmetic or path changes material. Expected evidence is identical invoice JSON, persisted order flags and CLI output for the approved fixtures. This is an investigation recommendation, not a phase plan or approved implementation.

Keep framework choice conditional until behavior extraction clarifies routing and error expectations. Neither the current source size nor framework documentation establishes that one option will preserve the contract automatically.

### Coverage and gaps

- **Inspected:** all five tracked JavaScript files, runtime configuration, both initial JSON stores, the HTML asset, package scripts and Jenkinsfile. Their imports, dispatch, storage mappings and main state transitions were traced directly.
- **Reused:** full-boundary source/stack/completeness/crossing findings and direct source relationship evidence from WORK-004/005/008/009/010; source test execution and its limitations from WORK-007.
- **Partially inspected:** API/CLI error behavior through static branches and existing harness. Filesystem failures, malformed stored data, malformed line data, extreme numeric inputs, process concurrency and crash recovery were not executed.
- **Not inspected:** production telemetry, external API consumers, actual cron definition, Jenkins server/history, deployment host, PM2 configuration and Finance ingestion. Their absence limits operational conclusions.
- **Excluded:** untracked `codemod-package/` and `openai-codemod/`, which are outside the committed source baseline.
- **Decisions carried forward:** static admin obligations, exact HTTP/CLI edge behavior, external schedule/deployment ownership and final delivery destination remain open in accepted intent.
- **Review:** Investigation analysis is complete with the stated limits. Requester review or an explicitly established review authority is still needed before marking this child Done; no approval of behaviors, brief, architecture or remediation is inferred.


## Activity

- 2026-12-08 — Codex: Investigation saved for requester review. Completion authority for assessment work is Open in accepted intent. Accept or request corrections to this result before Done. No behavior or brief approval is implied.

- 2026-12-08T21:25:01+00:00 — Requester (recorded by Codex): “I accept the four investigations. Continue with the assessment synthesis, and update the lab report and README on the codemod branch.” Accepted current WORK-012–015 results as saved in f203910; findings remain limited and unrepaired. This acceptance does not approve a behavior catalog or brief.
