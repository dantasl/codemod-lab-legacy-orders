# Review target design — Compatibility and POC safety

| Field | Value |
| --- | --- |
| ID | WORK-024 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-018 — Migration brief](WORK-018.md) |
| State | Done |
| Assignee | Codex coordinator; independent reviewer assigned |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-011](WORK-011.md); [WORK-016](WORK-016.md) |

**Procedure:** codemod:brief — references/planning/design-review.md.
**Proposal:** [Target design proposal](../reports/target-design-proposal.md).
**Guidance:** [Target-stack guidance](../reports/target-stack-guidance.md).

## Scope and completion

Independently challenge explicit framework/validation/key/static/error changes, shared two-file state, CLI/build-path coexistence, fixture safety, phase sequencing and exact-output verification. Review matters because error/validation boundaries change even while normal contracts and invoices must hold. No source edits or checks. Reviewer did not author proposal; coordinator owns records. Resolve material findings and recheck corrections before completion under standing technical delegation. This review does not invent target execution or waive contract constraints.

## Result

**Outcome:** prepared

# Independent target guidance and design review

**Reviewer:** brief_design_reviewer, independent of proposal/guidance author.
**Review time:** 2026-12-08T21:50:14Z (UTC).
**Reviewed proposal identity:** `e6056f7e06908b7a9c937db519f1111dfcd34e23`.
**Resources:** `reports/target-stack-guidance.md` and `reports/target-design-proposal.md` in the migration record root; owning WORK-019 and WORK-024.
**Source:** `https://github.com/dantasl/codemod-lab-legacy-orders.git`, baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, full boundary `.`.

## Result

**No blocking material finding.** The target guidance and concrete V1–V6 design are coherent for the recorded repository-local POC scope and standing technical authorization. WORK-019 and WORK-024 can technically complete once the coordinator saves this review and dispositions below. No material correction or corrected-proposal recheck is required by this review. A future brief/backlog must retain the reviewed constraints and can be checked separately for coherence.

This review is not a target execution result, does not itself accept a brief, and does not claim production readiness. It does not waive independent implementation/phase/final verification. The later explicit user authorization and its accepted-intent annotation govern routine POC decisions; approval of current-source descriptions alone would not have authorized a new validation policy.

## Checked design concerns

| Area | Independent interpretation and evidence | Result / limit |
| --- | --- | --- |
| Requirements versus source descriptions | Accepted intent fixes Node22/TypeScript, either permitted framework, input validation, external secret handling, Actions, named HTTP/CLI contracts and identical invoices. The catalog is approved as descriptions including defects; its migration consequences already distinguish unsafe/permissive source behavior from desired policy. Proposal V1–V6 explicitly identify intentional changes instead of editing the source catalog. | The proposal respects that distinction. Final brief must keep these deltas visible and must not label invalid-input/security differences as unmodified parity. |
| Framework choice and scope | Guidance selects Express5 within the allowed set and explains a compatibility middleware adapter. It avoids an unjustified service split, database or extra validation dependency. Official-source references/date and untested status are recorded. | Proportionate delegated technical choice. Minimum-runtime documentation is not treated as proof that the application or framework defaults preserve routes/errors. |
| Runtime/compiler/tooling | Guidance proposes TypeScript5.9 strict/noEmitOnError and CommonJS-compatible output with Node22; exact patches, lockfile, action SHA and runner compatibility remain execution prerequisites. | No installed compiler or successful target build is fabricated. Current action documentation is used as research, not an assertion that CI ran. |
| Invoice arithmetic | Proposal retains Number/Math.round, line-before-sum rounding, strict >1000 threshold, 0.95 multiplication, 0.08 tax, returned field order and JSON formatting. Baseline `jobs/invoice.js:5-17` and `config.js:5`; approved BEH-invoice-001/D-INV/DC-invoice/DC-json. | Exact-result constraint preserved. Comparing full outputs at threshold/fractional cases is a meaningful regression discriminator; two existing harness totals are not treated as sufficient proof. |
| Eligibility/state/partial failure | Proposal retains shared file state, eligibility, existing-row append order, ID algorithm and orders-before-invoices saves. Baseline `jobs/invoice.js:20-33`, `lib/store.js:7-24`; BEH-invoice-002/003, BEH-store-001/002. | No transaction/concurrency/recovery capability is invented. Sequential independent fixture copies, explicit known second-save gap and no live-data writes constrain the POC honestly. |
| CLI and paths | Root server/job entrypoints remain launchers, compiled entrypoints also work, and module imports must not execute their entrypoint. Guidance/design explicitly require project data defaults rather than an accidental dist-relative data tree, with env overrides preserved. Baseline `package.json:5-9`, `server.js:84-87`, `jobs/invoice.js:36-37`, `lib/store.js:4-5`. | Coherent plan; important path/import/default-command checks must be criteria on implementation slices and verification rather than assumed from the proposed layout. |
| API validation and errors | V1 specifies non-null object/customer/lines/line scalar conditions, no coercion or trimming, finite monetary outcomes, default only for omitted lines, and an explicit 400 business-error policy. V2 specifies a 1MiB byte limit and 413, while retaining JSON parsing independent of media type. V5 distinguishes server failures from malformed JSON. Baseline `server.js:14-19,46-65`; BEH-http-003/004. | Concrete and checkable changes under the POC decision authority. No claim that legacy accepted inputs all remain accepted; source callback-I/O misclassification is intentionally not copied. |
| Authorization and key configuration | V3 requires API_KEY only for HTTP startup, retains unauthenticated read/create and lookup→key→invoiced order for actions, and removes runtime fallback. Job remains independent of API key. Baseline `config.js:2-5`, `server.js:68-78`, `jobs/invoice.js:2-3,11`; BEH-config-001/BEH-http-006. | No broad new auth boundary or unnecessary finance-job key dependency is introduced. Negative startup/custom-key checks are necessary later, not evidence already present. |
| Static handling | V4 retains the informational asset and explicitly chooses a tracked-asset allowlist, plain404 for disallowed/malformed requests, and no containment escape. Baseline `server.js:31-39`, `public/admin.html:1-2`; BEH-http-007/SEC-01. | A concrete minimal POC choice, not an inference that the unsafe source is required. External static consumers remain unknown; no exploit or consumer compatibility test was performed. |
| Staging/coexistence | P1 ports store/invoice/tooling first while legacy API remains; mixed unchanged harness exercises old API plus target job over isolated copies. P2 consumes independently verified P1 and unifies target store/API; P3 consumes verified P2 for workflow/docs. | Coherent shared-state sequence. It avoids treating API and job persistence as independent operational systems. No production switch, dual concurrent write or live rollback is proposed. |
| CI/configuration/privacy | V6 replaces ignored test status and external deployment with effective Node22 checks. Guidance preserves unchanged harness, uses externally generated ephemeral test keys, minimal workflow permission/action pins, and privacy review before publication. Baseline Jenkinsfile:3-10; BEH-ci-001 and recorded public-data cleanup. | Meets target direction without copying production credentials/deploy automation. Neither zero legacy dependencies nor planned controls are claimed as a clean security result. |
| Verification and authority | Proposal requires independent phase gates plus whole-target verification on one SHA. It states normal HTTP/CLI/invoice differences outside explicit deltas block acceptance. Source execution observations must precede affected implementations; no production continuity can be inferred from fixtures. | Technically sound planning direction. Brief/backlog must assign each check to an explicit implementation, integration or independent verifier owner, retaining gates without circular dependencies. |

## Nonblocking notes to carry into the brief/backlog

| ID | Note | Suggested handling / status |
| --- | --- | --- |
| BR-N01 | V1's finite-monetary validation is a pre-write API decision; running the invoice job or mutating a submitted line while checking finiteness would violate its stated no-write/no-coercion intent. | Make the check pure and side-effect-free on original values. Cover rejected order requests with unchanged store bytes. The existing proposal already requires rejection before writes, so this is an implementation clarification, not a material design correction. |
| BR-N02 | API validation must not silently become retroactive validation or normalization of persisted rows in the invoice port. The source job accepts/coerces some old values and throws on others; its known error gaps are part of the approved descriptions. | Keep API ingress validation scoped to new HTTP requests. Compare malformed/legacy stored-data behavior where relevant to the approved CLI contract; any desired persisted-data migration requires explicit additional scope. The proposal retains source calculation/storage, so no correction is required. |
| BR-N03 | Compatibility launchers and defaults are material interfaces, not merely successful `dist/` execution. Module loading, default data root and env override behavior can diverge after compilation while the override-based parity harness still passes. | Assign direct root-command, compiled-command, import-no-side-effect and default/override path checks to P1/P2 implementation and independent phase verification. Keep test files untouched and avoid using live repository data for these checks. |

There are **zero material findings requiring a proposal repair**. The three notes are not implemented fixes or target-verifier findings. They are concrete acceptance-check reminders for the upcoming brief and queued work.

## Method and limits

Read the brief skill, design-review and target-guidance procedures; WORK-019/WORK-024; current accepted-intent authority and fixed constraints; accepted assessment; approved catalog/source-reference descriptions; the exact saved guidance/proposal; and the baseline job, store and config bodies for the central finance/path claims. No source, record, package, environment or workflow was modified. No command executed an implementation, test, scan, exploit, deployment or dependency install. No external scheduler, finance ingestion, API consumer, Jenkins instance, secret store or production environment was inspected.

Material source facts were checked against the recorded baseline or accepted source evidence. Official-documentation references in the guidance were checked as appropriate research inputs; this review does not independently establish every external page's runtime applicability or package patch support. Later execution must resolve exact versions and prove target capabilities.

## Technical disposition

Guidance and scoped design review can be completed under the recorded technical delegation after the coordinator saves the review, carries BR-N01–03 into the brief's criteria or documents a reasoned disposition, and verifies that final synthesis does not materially change this proposal. Any materially different final contract, recovery mechanism or scope needs an affected-design recheck. The brief and breakdown must then follow the requester's recorded standing POC authorization without fabricating post-hoc personal approval or successful execution.


## Activity

- 2026-12-08T21:52:59+00:00 — Codex: Saved independent review; no blocking material finding. Adopted clarifications: validation is pure/no-write at API boundary only, persisted-data job semantics unchanged, exact launch/default-path checks required. Completed under explicit technical delegation, not execution proof.

## Final brief and backlog coherence review

# Independent migration brief and backlog coherence review

**Reviewer:** brief_design_reviewer, independent of brief/backlog author.
**Initial coherence review:** 2026-12-08T21:53:50Z (UTC), commit `611bf11a8351c9bf28b0c6a84bebd3f1ff79be08`.
**Behavior-ID editorial recheck:** 2026-12-08T21:54:04Z (UTC), commit `3ce0660979db6f83573571500726e736506b4f41`.
**Final path-clarification recheck:** 2026-12-08T21:54:40Z (UTC), exact final reviewed commit `deb42e5c703f82971dcf7cae308234c31566c677`.
**Scope:** `reports/migration-brief.md`, WORK-025–033, current guidance/design and WORK-024 dispositions, accepted intent/assessment and approved behavior catalog in the migration record root.
**Fixed source:** `https://github.com/dantasl/codemod-lab-legacy-orders.git`, baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`, full boundary `.`.

## Result

**Prepared and coherent; zero material blocking findings.** The concrete three-phase plan and nine queued execution records cover the agreed repository-local migration scope, all 15 approved behavior IDs, V1–V6 and the independent gates. The coordinator may complete WORK-018 under the recorded standing POC authorization after saving this review and its disposition. No personal post-save human approval is asserted by this review. No implementation or successful target check is implied.

The final delta from `611bf11` to `3ce0660` only expands abbreviated behavior references into explicit full IDs. I checked that diff; target commitments, design, phase scope, criteria and backlog dependencies did not change. All 15 current approved catalog IDs now explicitly appear in the final brief. This is a traceability improvement, not a behavior correction. The later one-phrase delta to `deb42e5` changes the P3 path mention to “documentation and root .env.example,” matching WORK-032; I checked that diff, and no policy, phase criterion or backlog dependency changed.

## Coherence checks

| Area | Review result and retained limits |
| --- | --- |
| Evidence and authority | Source baseline and approved source-description/version references are explicit. Standing POC authorization is recorded as authority for routine in-scope decisions and technical completion, not a fabricated new personal approval or target execution. Fixed named contracts/identical invoices and no deployment/cutover/main merge remain binding. |
| All approved behavior coverage | BEH-http-001–007, BEH-config-001, BEH-store-001/002, BEH-invoice-001–003, BEH-cli-001 and BEH-ci-001 have target commitments and check ownership. Linked details/data contracts and transport/runtime qualifications remain referenced; source descriptions are not silently rewritten. |
| Source-to-target and journeys | C-01–07 map to proposed responsibilities; ACT-/JRN-/F-* links retain create/read/hold→invoice, job, static and CI relationships. Finance receipt remains externally unverified. No new actor identity or production connection is invented. |
| Reviewed design consistency | V1–V6 match the independently reviewed proposal at `e6056f7` with the adopted BR-N01–03 clarifications. API validation is pure and pre-write; stored rows are not retroactively normalized; default/override/import/root/compiled checks are explicit. No new datastore/recovery/service-boundary change appears. |
| Invoice preservation | P1 requires capture from the fixed baseline before target edits and discriminating per-line rounding, discount boundary, tax-base, fractional, eligibility, existing-row/rerun cases; full invoice/order bytes and CLI output/state are compared. Arithmetic and source serialization remain unchanged; failure/concurrency limits are not presented as repaired. |
| Phases and coexistence | P1 pilot retains legacy API while testing target job with the unchanged harness over isolated stores. P2 consumes independently verified P1 and makes the API/store/config target coherent. P3 consumes independently verified P2 for CI/handover. No simultaneous legacy/target write to a shared fixture or production store is authorized. |
| Entry capabilities | P1 must prove registry/compiler/build capability before affected implementation use; source Node22 results are not target proof. Setup failure returns to its owner; target preflight is refreshed after capability exists. Exact patches, lockfile, action refs and hosted runs remain later evidence, not planning achievements. |
| Acceptance-check ownership | Slice development checks precede scoped implementation acceptance/integration; phase aggregates supply accepted candidates; non-author phase verification gates expansion. WORK-020–022 remain separate whole-migration verification on one integrated SHA. The brief does not replace final verification or treat phase success as whole-migration success. |
| Dependency graph | All 33 work records have resolvable, acyclic direct prerequisite links. WORK-025 depends on slice WORK-026, then WORK-027 verifies it; P2 waits directly on WORK-027. WORK-028 depends on WORK-029, then WORK-030 verifies it; P3 waits on WORK-030. WORK-031 depends on WORK-032, then WORK-033 verifies it. No aggregate depends on its downstream verifier and no slice depends on its aggregate. |
| Git isolation and integration | Planned issue branches integrate directly into codemod/modernize only after checks/review and expected-parent verification. main is a later cumulative review destination, no merge authorized. State branch remains distinct and no state/pre-cleanup history is inherited by code. No coding branch or PR is claimed created by planning. |
| Safety, recovery and privacy | Runs use isolated sequential fixtures; rollback is code/fixture rollback, not a reversible production invoice promise. Unavailable external scheduler/Jenkins/finance evidence remains a limit. Public-path/credential checks and the sanitized lineage are retained. No scanner, attack, target build/test or hosted Actions result is claimed. |
| File counts and estimates | Planned paths are clearly proposed rather than changed files. Added/deleted phase line counts are explicitly unavailable until implementation; work estimates are Unknown, with no duration/effort inference. This satisfies the evidence-only reporting requirement. |

## Nonblocking editorial note

| ID | Observation | Disposition needed |
| --- | --- | --- |
| BR-C01 | P3 originally mentioned an inconsistent example-file location while WORK-032 used root `.env.example`. | Resolved by editorial clarification in `deb42e5`, independently rechecked at 2026-12-08T21:54:40Z. No target policy or material design changed. |

There are zero material findings requiring a redesigned proposal or additional source investigation. BR-C01 is not a source defect, target failure or implemented repair. The earlier BR-N01–03 notes are incorporated into criteria and ownership, as stated above.

## Method and limits

Read the saved brief and all WORK-025–033 envelopes/scopes/criteria/delivery plans, WORK-024 review/dispositions, relevant accepted inputs and previously reviewed guidance/design. Parsed all 33 work-record Blocked by links to check reference existence and graph acyclicity. Checked the final reference-only diff and explicit full-ID presence. These structural checks complement content review; they do not establish executable correctness or exhaustive behavior coverage.

No source or migration record was edited; this handoff artifact is the only written review output. No dependency install, source test, target build, scan, workflow trigger, branch/PR creation or deployment was performed. No candidate exists yet. Exact runtime/package/action resolution, source characterization and implementation/phase/final evidence remain the owning execution records' work.

## Completion disposition

The brief and queued breakdown are technically prepared after recording this review; the editorial note is resolved in the exact final reviewed commit. Standing authorization may be applied as recorded by the coordinator; the result must remain distinct from a personal post-save approval, an implementation request, actual execution or migration completion. Execution records remain Backlog/not_run until their separate Transform work and prerequisites are addressed.

- 2026-12-08T21:55:37+00:00 — Codex: Recorded final independent coherence review and editorial note disposition. Contracts/design remain as independently reviewed. No execution result claimed.
