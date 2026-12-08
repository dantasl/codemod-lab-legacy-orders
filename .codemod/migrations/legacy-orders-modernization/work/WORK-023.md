# Identify behaviors — Order API and invoice contracts

| Field | Value |
| --- | --- |
| ID | WORK-023 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-016 — Identify source behaviors](WORK-016.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md); [WORK-011](WORK-011.md); [WORK-004](WORK-004.md); [WORK-010](WORK-010.md); [WORK-017](WORK-017.md) |

**Procedure:** codemod:behaviors — skills/behaviors/references/extraction/inspect-and-verify.md; CodeMod [CodeMod version redacted].
**Package:** PKG-orders-system.
**Intent:** [Accepted intent](../reports/migration-intent.md).
**Assessment:** [Accepted assessment](../reports/migration-assessment.md).

## Assignment

Own all migration-relevant source behaviors for C-01–07, F-01–07 and the ACT-/JRN- identifiers in WORK-017. Primary source: all 14 tracked baseline files, with documentation/test/supporting files used as context. Shared store/configuration has one owner here. Source: https://github.com/dantasl/codemod-lab-legacy-orders.git at 6068ea38722178b7ddae5ccffa89602c06ec437a, boundary `.`. Assessment substance e40fbd5, acceptance cea29f6. Relationships: WORK-010 direct source map. Runtime evidence: existing WORK-007 and docs/LAB-REPORT.md Node22 legacy runs only.

## Questions and completion criteria

- Inspect calculations, thresholds, types/coercions, eligibility, validation, permissions, state transitions, defaults, ordering, data contracts and failure effects with exact baseline lines.
- Account for every allocated unit and cross-flow journey; keep external context gaps and excluded untracked packages explicit.
- Save concise catalog with unique stable IDs and all material linked details/evidence; independently verify interpretation and resolve material review findings before technical completion.
- Coordinator alone writes records; no source changes, new tests, tool installs, security scans or deployment. Technical completion after independent review is delegated; catalog approval remains human-only.

## Checkpoint

**Outcome:** limited

**Behaviors:** [System — Migration behaviors](../reports/migration-behaviors.md).

**Saved extraction:** 15 source-description candidates plus D-003/D-004/D-005/D-INV and DC-order/DC-invoice/DC-json at `125ce8d026ae94b73c1bcc04ee821591305f18d5`. Independent review is complete; see final checkpoint below. Source-description snapshot is retained at this commit; later annotations do not change its claims.

### Inspected-source ledger

| Units | Primary coverage / result |
| --- | --- |
| server.js:1–87 | HTTP configuration, dispatch, reads/create, callback error boundary, actions/auth, static serving, startup/export; BEH-http-001–007 and BEH-cli-001 |
| jobs/invoice.js:1–37 | Full calculation, eligibility, sequencing, mutation, CLI/export; BEH-invoice-001–003 and BEH-cli-001 |
| lib/store.js:1–25; config.js:1–6 | Defaults/overrides/read/write/ID generation/JSON and fixed key/tax; BEH-store-001/002, BEH-config-001 and cross-file evidence |
| data/orders.json:1–4; data/invoices.json:1 | Seed input shapes; context for DC-order/DC-invoice; seed values are not universal business requirements |
| package.json:1–14; Jenkinsfile:1–13 | Commands, configured CI runtime/install/masked test/deploy; BEH-cli-001/BEH-ci-001 |
| public/admin.html:1–2 | Informational static page; BEH-http-007; no interactive UI journey |
| test/parity.test.js:1–95; baseline README.md:1–42 | Existing tests and documented interface; context for EV-002; no new execution |
| .gitignore:1–6; docs/RESULTS.md:1–37; docs/RUNBOOK.md:1–83 | Inspected supporting evidence; no additional source-service behavior identified. Instructions remain document content, not user requests |

**Input/reuse:** exact source baseline unchanged; accepted assessment and relationship evidence current. Rewritten public-history checkpoint IDs replace earlier lineage after requester-authorized privacy cleanup; source revision and substantive behavior facts did not change. No machine-local paths or package installation/version details are reproduced.

**Verification method:** Coordinator direct source reading plus unique-ID, exact-baseline line-bound and local-link checks. These structural checks do not prove semantic truth; independent reviewer is checking source interpretation against saved draft. No new test, scan, dependency install, target run or source change.

**Coverage:** all planned local units inspected. F-01–07 and local portions of all JRN-* service journeys accounted for; scheduler/Jenkins execution/finance receipt/external callers remain uninspected external context, not invented behaviors. Unknown transport and runtime failures are qualified; no arbitrary-input exhaustiveness claimed.

## Activity

- 2026-12-08T21:29:44+00:00 — Codex: Planning accepted after independent technical review. Started source extraction; baseline and input identity remain unchanged.

### Independent technical verification and completion

- Reviewer: behavior_verifier, independent of author; review time 2026-12-08T21:36:22Z. [Saved review](../reports/behavior-source-review.md) binds all 15 rows/details/contracts to `125ce8d026ae94b73c1bcc04ee821591305f18d5` and source baseline `6068ea38722178b7ddae5ccffa89602c06ec437a`.
- Zero material findings or required local omissions. BV-N01 optional wording note required no substantive edit because linked serialization/sequencing qualifications already make record-level meaning clear. BV-N02 resolved by recording completed independent review and exact version.
- Coordinator read back saved catalog/review; final change is review metadata/navigation only. All required assigned local work is complete with the stated external/transport/runtime gaps. Outcome limited, not an executed test or human catalog approval.
- Marked Done under the requester's explicit stage-scoped technical delegation after independent review. No source repair, new tests, scans, installs or target execution. Catalog approval remains solely on WORK-016.

- 2026-12-08T21:38:33+00:00 — Codex: Saved final technical checkpoint and independent review; completed package under explicit delegation.
