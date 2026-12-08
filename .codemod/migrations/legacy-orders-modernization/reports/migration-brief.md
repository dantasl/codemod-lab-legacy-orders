# System — Migration brief

**Intent:** [Accepted intent and standing POC authorization](migration-intent.md).
**Assessment:** [Accepted assessment](migration-assessment.md).
**Behaviors:** [Approved 15-entry catalog](migration-behaviors.md).
**Guidance:** [Reviewed target-stack guidance](target-stack-guidance.md).
**Design/review:** [Target proposal](target-design-proposal.md), [WORK-024 independent review](../work/WORK-024.md).
**Owner:** [WORK-018](../work/WORK-018.md). **Prepared checkpoint:** 2026-12-08T21:52:59+00:00 (UTC).
**Status:** Prepared and accepted under the requester’s standing in-scope POC authorization after independent technical review. No implementation started.

## Summary and scope

Migrate the repository-local POC to Node22, TypeScript and Express5 in three bounded phases: typed invoice/storage pilot, compatible API with explicit validation/configuration hardening, then Actions and handover. This ordering follows the shared store/configuration and Finance's exact-output constraint, not the lab walkthrough's suggested phase count. No new service/database, data migration, production schedule change, deployment or main merge is included.

The requester approved all 15 source descriptions and subsequently gave standing in-scope POC approval with technical completions delegated to Codex. This plan uses that authorization after concrete independent review, without presenting target changes as source facts or treating checks as already run. Fixed HTTP/CLI and identical-invoice requirements remain binding. Implementation remains a separate execution stage.

## Evidence base and provenance

| Input | Content identity / status | Planning consequence |
| --- | --- | --- |
| Source | https://github.com/dantasl/codemod-lab-legacy-orders.git; main baseline 6068ea38722178b7ddae5ccffa89602c06ec437a; boundary . | No source advance or untracked package code imported. |
| Intent / approvals | WORK-001; standing POC authorization and behavior approval at 621c7c42cc826550fb186ee0633cde2b9257e00a | In-scope routine choices delegated; no deployment/cutover/main merge authorization. |
| Assessment | Substance at sanitized revision e40fbd5a6a991c3768487461b2af676e3e9bd5bc, accepted on WORK-011 | C-01–07/F-01–07 and ACT-/JRN- IDs retained; external context remains unknown. |
| Approved behaviors | Source-description snapshot 125ce8d026ae94b73c1bcc04ee821591305f18d5; final review annotations at 1da2364d61554dde426e4868a0cd0b2bc00d5f17; explicit approval recorded in621c7c4 | Preserve all required meaning except the explicit target deltas below; source catalog unchanged. |
| Relationships / readiness | WORK-010 direct map, WORK-004/005/008/009; latest WORK-007 follow-up | Source Node22 tests passed; target compiler/framework capability not yet proven. Same underlying baseline/research, no stale-target assumption. |
| Guidance / design | e6056f7e06908b7a9c937db519f1111dfcd34e23, independent review on WORK-024 plus clarified no-write/API-only validation | Explicit framework/toolchain choices and risks reviewed; researched, not built. |

## Binding constraints and authorized target deltas

Binding: Node22; TS business logic; Express5; input validation; no live secrets in runtime source/CI; Actions replacing Jenkins; HTTP API and job CLI compatibility; identical invoice content/values. Preserve ordered Number/Math.round arithmetic, tax0.08, discount boundary, JSON formatting/field/array order, eligibility and successful rerun semantics. No production data is touched in this POC. Thin JS launchers may remain to keep existing commands; runtime logic is TypeScript.

The following explicit changes are accepted in-scope POC technical decisions under the later standing authorization; they do not revise the approved description of the legacy source. They are part of this plan's testable target criteria:

| Delta | Concrete target rule | Affected source descriptions / reason |
| --- | --- | --- |
| V1 | New POST order input must be a non-null object; customer non-whitespace string retained without trimming; omitted lines defaults[]; present lines must be array. Lines require nonempty/non-whitespace string sku, finite numeric qty>0 (fractional allowed), finite numeric price>=0. Preserve line extra fields; ignore top-level extras as source. No numeric coercion. Pure validation requires all original invoice arithmetic intermediates/results finite, without writes, clamping or changed rounding. Failure400 JSON `{error:'invalid order'}`. Existing persisted orders are not newly filtered/normalized by this API rule. | BEH-http-003; BEH-http-004; requested input validation. Syntax-invalid JSON remains400 bad json; empty body fails business validation. |
| V2 | Max creation body1MiB (1,048,576 bytes), above limit413 JSON `{error:'payload too large'}` before write. Parse JSON independent of Content-Type to retain that compatibility. Bound abort/error handling; no double response. | BEH-http-004; requested validation/security. |
| V3 | HTTP startup requires nonempty API_KEY, missing/empty exits1 before listen with value-free diagnostic. No runtime/pipeline demo or production fallback. Invoice CLI has no API-key dependency. | BEH-config-001; requested external secrets. Read/create remain unauthenticated; action auth/error ordering unchanged. |
| V4 | Retain public/admin.html bytes; static handler serves only this tracked asset within public/. Traversal, other assets or malformed encodings receive plain404 not found. Retain source no-explicit-MIME convention. | BEH-http-007 / SEC-01: minimal POC allowlist prevents parent-file serving without deleting known asset. |
| V5 | Preserve normal/error route ordering, health method behavior, filtered path segments and action trailing segments except V1/V2/V4. Unexpected server-side failures respond JSON500 `{error:'internal error'}`, no stack/path disclosure; do not mislabel I/O failures as bad json. | BEH-http-001; BEH-http-004; BEH-http-005; BEH-http-006; explicit error adaptation needed with Express. |
| V6 | Replace Jenkins install/masked-test/deploy configuration with Node22 build/check workflow that fails on failing checks. No SCP/SSH/PM2 deployment replacement. | BEH-ci-001 is source context to replace, not a masked-failure requirement. |

Only existing demo-only fixture literals in the **unchanged parity harness** may remain; they are not live credentials or a runtime/pipeline fallback. CI generates an ephemeral key in process memory and does not print it. Future arbitrary business-policy changes, invoice differences, data-store redesign or expanded deployment remain out of scope despite standing technical approval.

## Ongoing source and Git delivery

Fixed snapshot; later main changes are out of scope unless reconciled through owning records. Do not freeze other development or silently fetch a new baseline. Code integration branch remains codemod/modernize, distinct from state branch and main. Create isolated issue branches from the current code integration parent; direct integration only after scoped tests/review and expected-parent checks. State records stay on their authoritative branch; do not inherit old/tainted or state history into code. Proposed issue refs are recorded below; none is created by this brief. A cumulative draft review PR to main is a later implementation handoff artifact; no merge/release is authorized.

## Source-to-target mapping

| Component | Planned responsibility / files | Transition and ownership |
| --- | --- | --- |
| C-01 server.js | src/server.ts + typed validator src/validation.ts; root server.js launcher; Express5 compatibility adapter | P2 owns API/validation/config; preserve responses/order with V deltas. |
| C-02 jobs/invoice.js | src/jobs/invoice.ts and root jobs/invoice.js launcher | P1 monetary pilot; same CLI plus compiled command. |
| C-03 lib/store.js + data/*.json | src/lib/store.ts + types; compatibility lib/store.js wrapper if needed | P1 typed implementation; P2 removes duplicate legacy logic. No data-file migration/write; exact same default project data root. |
| C-04 config.js | src/config.ts + compatibility config.js wrapper | P1 tax/path functionality; P2 HTTP-only secret validation. Never make job require API_KEY. |
| C-05 public/admin.html | Same bytes; allowlisted serving in API | P2; no new interactive UI. |
| C-06 package.json/Jenkinsfile | package/lock/tsconfig/.nvmrc, root launchers; .github/workflows/ci.yml | P1 compilation foundation; P3 removes Jenkins and delivers check-only CI/docs. |
| C-07 test/parity.test.js | Unchanged bytes, plus separate comparison/contract checks and scripts | Preserve original harness; Transform owns additional scenarios and captures source observations before target changes. |

Planned paths are responsibilities, not a promise that every listed file already exists. Implementation may refine file boundaries without changing phase outcomes, criteria or contracts.

## Journey and flow impact

| Journeys / actors / flows | Walkthrough | Phase/check ownership |
| --- | --- | --- |
| JRN-place-order/read-orders; ACT-api-caller; F-01/F-02 | Create validated order; read same stored values/IDs/order | P2 implementation and independent verification; P3/final recheck. |
| JRN-hold-release-order; ACT-key-holder; F-03→F-04 | Match key after order lookup, change hold, next eligible invoice run reflects state | P2 cross-flow tests; retain P1 invoice evidence. |
| JRN-run-nightly-invoice; ACT-job-trigger; F-04/F-05 | Existing command loads isolated stores, calculates ordered invoices, saves/prints count | P1 exact-output comparison and independent gate before P2. |
| JRN-finance-receive-invoices; ACT-finance | Identical local invoice artifact required; downstream receipt unknown | Repo-local P1/final output proof only; no claim of production finance continuity. |
| JRN-view-admin-instructions; ACT-admin-reader; F-06 | Known static HTML remains available, unsafe paths rejected | P2 V4 checks; external usage unknown. |
| JRN-pipeline-deploy; ACT-deploy-runner; F-07 | Build/check replaces Jenkins; live deployment path excluded | P3 workflow execution and configuration review; no deploy or schedule changes. |

## Applicable compatibility delta

| Usage | Source → target | Response / evidence |
| --- | --- | --- |
| Node HTTP dispatch + broad callback catch | Express5/TS middleware/error semantics | Explicit adapter and V1–V5; official Express docs in guidance; no assumed default equivalence. |
| Module-relative JSON paths / source CLI | Compiled CommonJS output under dist | Verify root launchers, compiled entrypoints and import behavior; default/overridden paths must access equivalent isolated stores. |
| Source runtime declarations >=6/README18+/Jenkins8 | Actual target Node22 + locked TS/Express dependencies | Entry capability proof at implementation; don't reuse source-test evidence as target build success. |
| Current no validation/fixed demo key | Explicit runtime validators and external key | Input boundary and config deltas above; unchanged invoice arithmetic and stored-data job processing. |
| Jenkins masks test failure/deploys externally | Immutable-pinned Actions with contents:read | Build/typecheck/target parity/comparison/security checks; fail on failure, no secret/deploy access. |

## Behavior and verification contract

Every behavior below refers to the explicitly approved catalog/version in the evidence table; descriptions are linked rather than restated. All checks are required unless marked external/unavailable.

| Behaviors / source qualifications | Target commitment | Implementation / independent owner and discriminating evidence |
| --- | --- | --- |
| BEH-invoice-001 + D-INV/DC-invoice | Exact ordered arithmetic, fields and serialization; no monetary rewrite | P1 WORK-026 then WORK-027. Baseline/target cases must distinguish per-line rounding vs final-only, exactly1000 vs above1000, rounded subtotal vs unrounded discounted tax base, fractional prices/qty, empty lines. Source observations not yet captured beyond two existing totals; slice must capture them from fixed baseline before porting. |
| BEH-invoice-002 | Strict open/truthy flags, append order/no ID dedupe, successful rerun and held/released interaction | P1 comparison for closed/held/invoiced/existing rows/order/rerun; P2 mixed journey assertions; independent gates P1/P2. |
| BEH-invoice-003 | Same successful two-save/count sequence and no premature writes on calculation failure; no new crash guarantee | P1 full invoice/order bytes, stdout/newline/exit and isolated failure/no-write observation. Preserve known second-save risk; no race-repair or transaction claim. Native runtime stack traces aren't a promised byte-for-byte interface; don't publish machine paths. |
| BEH-store-001; BEH-store-002 + DC-json | Same configured/default project data locations and missing-file/format semantics | P1 default/env override, missing stores, exact JSON bytes and no source data edits; P2 wrappers consume same implementation. |
| BEH-cli-001 | Existing direct/npm invocations and import-no-run behavior preserved; compiled forms usable | P1 job launcher/import; P2 server launcher/import; documented build prerequisite. Exact target test command planned: SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test. Not executed by brief. |
| BEH-http-001; BEH-http-002; BEH-http-005 | Preserve health/read/routes/errors/matching with transport qualifications | P2 baseline characterization and target checks (status/payload/content type/order/encoded/method variants); only V4/V5 exceptions. |
| BEH-http-003; BEH-http-004 | Preserve valid create ID/flags/timestamp/line values and source ID scan; apply V1/V2/V5 | P2 invalid-input, limits/no-write, syntax/media-type/custom failure checks plus unchanged harness. No coercion or arithmetic normalization. |
| BEH-http-006 | Same missing-order/key/invoiced precedence and transitions, no broader auth | P2 wrong/custom/missing key, release/repeat/invoiced/error-order/path-tail checks and later invoice artifact. |
| BEH-http-007 | Known static bytes retained; V4 containment/allowlist delta | P2 positive and rejected encoded/path variants without reading outside isolated root; independent review. |
| BEH-config-001 | Preserve port/tax; V3 external API key with job independence | P2 missing/empty/custom key startup checks, no printed value, invoice command works with API_KEY unset. |
| BEH-ci-001 | V6 replacement; no masked checks/deploy/live credentials | P3 reviewed workflow, pinned action SHAs, lockfile/npm ci, typecheck/build, unchanged parity + broader comparisons; capture actual run/candidate if published and supported. |

Development checks belong to implementing slices; aggregate integration checks to phase coordinator; independent phase verification belongs to a non-author verifier. Final WORK-020–022 must independently cover all required obligations and deltas on **one integrated SHA**, reusing rather than blindly accepting phase evidence. No target success is claimed yet.

## Phases and queued implementation breakdown

### P1 — Typed invoice/storage pilot

- Records: aggregate WORK-025, pilot slice WORK-026, independent phase verification WORK-027. Path: codemod:transform.
- Entry: accepted current brief/catalog, fixed-baseline evidence and Node22 available; slice first proves registry/compiler/build capability in execution. Environment failures go to setup owner; target preflight gap is refreshed after capability exists. Do not assume TS/Express already installed.
- Work: typed store/config-independent invoice job, minimal TypeScript foundation/lockfile and job launcher. Capture baseline before target edits. Original API remains temporarily unchanged and uses same logical store paths; never simultaneous writes to one fixture copy. Pilot tests arithmetic/path/serialization risk, not a trivial scaffold.
- Exit: accepted slice integrated to codemod/modernize, no tracked seed data changes; full baseline/target invoice and order bytes/count comparison passes required cases, mixed unchanged harness legacyAPI+targetjob passes; independent WORK-027 accepts exact candidate. P2 waits on that independent gate, not merely implementation acceptance.
- Recovery: failed comparison stops expansion. Revert candidate code and discard isolated fixtures; no production write/run, no claimed invoice rollback.

### P2 — Express5 API, validation and runtime configuration

- Records: aggregate WORK-028, slice WORK-029, independent verification WORK-030. Depends on WORK-027 and integrated P1 code.
- Work: API/types/validator and launchers; implement V1–V5, consume one typed store, retire duplicate legacy business logic without changing public paths. Keep static HTML and unchanged harness. Update package/runtime docs as needed for phase execution.
- Exit: Node22 typecheck/build, unchanged five tests with **both** compiled commands, required API/config/static/error/CLI path checks, and regression comparison of invoice bytes pass. No new runtime key requirement on job. Independent WORK-030 verifies exact integrated candidate; P3 waits on it.
- Recovery: revert phase code in a clean candidate, discard fixture data; no datastore transition or live schedule involved. Any unexplained named-contract or invoice difference blocks completion.

### P3 — GitHub Actions and evidence/handover

- Records: aggregate WORK-031, slice WORK-032, independent verification WORK-033. Depends on WORK-030 and integrated P2.
- Work: remove Jenkinsfile, add check-only Node22 workflow, dependency/action pins and secret-free generated test env; documentation and root .env.example (empty placeholders only), full command/evidence capture. Inspect runtime/source/workflow for committed credentials and public-path leakage; no claim of an external secret-store audit. Preserve original harness bytes.
- Exit: clean install/typecheck/build, full target parity command with captured complete output, comparison/config/static checks and independent workflow/security/privacy review pass on exact candidate. Publish code branch within authorization; observe actual Actions result if workflow runs, or explicitly leave external CI execution unfinished rather than substitute YAML inspection. No `|| true`/deploy credentials. Independent WORK-033 accepts phase obligations.
- Recovery: restore prior CI config only in an unmerged review candidate if needed; no server deploy or scheduler change. Whole-migration final verification still required; phase checks alone cannot close migration.

| Record | Type / scope | Blocked by | Proposed coding branch → parent |
| --- | --- | --- | --- |
| WORK-025 | P1 aggregate | intent, brief, behaviors, WORK-026 | code integration codemod/modernize; no coding branch |
| WORK-026 | P1 pilot | intent, brief, behaviors, source/graph evidence | codemod/issue-026-invoice-pilot → codemod/modernize |
| WORK-027 | P1 independent verify | intent, brief, behaviors, WORK-025 | No code branch; exact candidate set only at execution |
| WORK-028 | P2 aggregate | intent, brief, behaviors, WORK-027, WORK-029 | code integration codemod/modernize |
| WORK-029 | P2 implementation | intent, brief, behaviors, WORK-027 | codemod/issue-029-api → codemod/modernize |
| WORK-030 | P2 independent verify | intent, brief, behaviors, WORK-028 | No code branch |
| WORK-031 | P3 aggregate | intent, brief, behaviors, WORK-030, WORK-032 | code integration codemod/modernize |
| WORK-032 | P3 implementation | intent, brief, behaviors, WORK-030 | codemod/issue-032-ci-handover → codemod/modernize |
| WORK-033 | P3 independent verify | intent, brief, behaviors, WORK-031 | No code branch |

Full phase exit includes its independently owned verification even though the aggregate supplies an accepted implementation candidate to that verifier. No cycle from aggregate back to its downstream check. All execution records are queued; estimated work Unknown (no estimate made). File lists are proposed; **actual added/deleted line counts do not exist until code changes occur**.

## Decisions, risks and entry prerequisites

| Item | Disposition / owner |
| --- | --- |
| Validation/static/config/error policies | Concrete V1–V6 under standing POC authorization; source descriptions remain approved unchanged. No silent framework default decisions. |
| Persistence crash/overlap risk | Retained known limitation for repository-local, sequential isolated POC runs; no production readiness or stronger transaction claim. Revisit only through scoped plan change if required. |
| External finance/scheduler/API/Jenkins owner evidence | Unavailable; not required to compare local artifacts, but blocks any claim of live operational continuity. No deployment/cutover in scope. |
| Runtime/compiler/dependencies/Action refs | Implementation owner proves capabilities; exact versions and full action SHAs recorded then. Preflight refresh uses actual results; no check run during planning. |
| Final verification coverage | Existing WORK-020–022 remain owning final stage; this brief maps obligations but does not run or create replacement final checks. |
| Privacy cleanup | Preserve sanitized lineage; repo-relative reports/logs only; cached originals/third-party copies remain unverified. |

## Review and revision history

Prepared from current approved inputs and reviewed guidance/design. The requester's later standing in-scope POC authorization supplies routine decision/technical acceptance after concrete review; no new approval pause is requested. Final independent coherence review of `deb42e5c703f82971dcf7cae308234c31566c677` is recorded on WORK-024; no material blocker remains. Grouped behavior IDs were expanded for explicit traceability and the root .env.example path was clarified; no contract changed. No source code, branch creation, install, build, test or CI trigger is performed by brief. A separate Transform execution stage follows the accepted plan and its gates. Material out-of-scope or named-contract changes still return to their owning records.

- 2026-12-08T21:55:37+00:00 — Codex: Completed prepared-plan/breakdown checkpoint and accepted technical planning under the requester’s prior explicit standing POC authorization. This is not a claimed subsequent personal approval of this saved revision; the authority and user instruction are preserved in intent/WORK-018. All nine phase/slice/check records remain Backlog; acceptance does not represent implementation or test execution.
