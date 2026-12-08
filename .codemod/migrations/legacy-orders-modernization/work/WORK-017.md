# Plan behavior extraction

| Field | Value |
| --- | --- |
| ID | WORK-017 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-010 — Build source relationship evidence](WORK-010.md); [WORK-011 — Assess migration — System — Migration](WORK-011.md) |

**Procedure:** codemod:behaviors — skills/behaviors/references/extraction/partitioning.md and skills/behaviors/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Allocate bounded extraction responsibilities using accepted assessment and graph evidence; do not decide desired behavior.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Read parent, accepted intent, assessment and graph; confirm baseline.
2. Group components/flows into packages with unique source ownership, exclusions/questions and journey links.
3. Create only necessary scoped packages; no ticket per file/behavior.
4. Account for relevant areas and verify acyclic dependencies.

## Required evidence

- Coverage map with source areas, flows, journeys, exclusions and gaps.
- Scoped package issues/dependencies if needed; reviewed allocation.

## Result

**Outcome:** extracted

**Allocation:** PKG-orders-system, [WORK-023 — Order API and invoice contracts](WORK-023.md). One coherent end-to-end package is sufficient for the 14-file baseline; splitting would separate shared configuration/storage, authorization and subsequent invoice eligibility. Codex owns extraction/record writes; an independent agent reviews allocation before execution and later verifies the catalog.

| Source / coverage | Components / flows | Actors / journeys | Assignment |
| --- | --- | --- | --- |
| server.js; config.js; lib/store.js | C-01/C-03/C-04; F-01–03, F-06 | ACT-api-caller, ACT-key-holder, ACT-admin-reader; JRN-place-order, JRN-read-orders, JRN-hold-release-order, JRN-view-admin-instructions | PKG-orders-system sole primary owner |
| jobs/invoice.js; data/orders.json; data/invoices.json | C-02/C-03/C-04; F-04/F-05 | ACT-job-trigger/ACT-finance; JRN-run-nightly-invoice, JRN-finance-receive-invoices | Same owner; finance handoff outside source is a gap |
| package.json; Jenkinsfile | C-06; F-07 | ACT-deploy-runner; JRN-pipeline-deploy | Same owner for observable command/config/CI behavior; no deployment execution |
| public/admin.html | C-05; F-06 | ACT-admin-reader; JRN-view-admin-instructions | Same owner for current static behavior; desired treatment undecided |
| test/parity.test.js; README.md | C-07 and interface documentation | All locally traced journeys | Same package; context/evidence, not proof beyond assertions actually executed |
| .gitignore; docs/RESULTS.md; docs/RUNBOOK.md | Supporting repository context | ACT-approver/process context | Inspect as evidence only; lab timers, scorecards and instructions do not create service requirements |
| External scheduler, Jenkins instance, finance ingestion, API callers, deployment host | Unresolved endpoints | External portions of known journeys | Not accessible in recorded source. Explicit optional context gaps, no operational claims |
| Untracked codemod-package/ and openai-codemod/ | Outside committed baseline | None | Excluded; preserve |

**Input identity:** source repository https://github.com/dantasl/codemod-lab-legacy-orders.git, baseline 6068ea38722178b7ddae5ccffa89602c06ec437a, boundary `.`; assessment substantive revision e40fbd5 accepted by requester in cea29f6; direct relationship evidence WORK-010; CodeMod [CodeMod version redacted] behavior procedure. No allocation dependency between packages (one package). WORK-023 blocks directly on accepted intent/assessment, source-access and relationship evidence, and this planning child; parent WORK-016 has no child blocker edge and coordinates approval.

**Questions:** Trace exact money/threshold/eligibility semantics; authorization/error precedence; route/method quirks; configuration/default path behavior; CLI stdout and state effects; absent validation and storage failures. Describe source facts without authorizing preservation of unsafe behavior. Plan is ready for independent technical review under explicit stage delegation.

## Activity

- 2026-12-08T21:28:34+00:00 — Codex: Assessment accepted; started requested behavior work. Planning/package technical completion explicitly delegated after independent review; catalog approval remains requester-only.

- 2026-12-08T21:29:44+00:00 — Codex: Independent allocation review by behavior_verifier at 2026-12-08T21:29:14Z found no blockers: all components/flows/journeys and 14 files allocated, unique primary ownership, acyclic dependencies. Marked Done under explicit stage delegation. Catalog-link clarity note will be applied on save.
