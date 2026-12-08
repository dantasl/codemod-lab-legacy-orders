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
