# Identify behaviors — Order API and invoice contracts

| Field | Value |
| --- | --- |
| ID | WORK-023 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-016 — Identify source behaviors](WORK-016.md) |
| State | In Progress |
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

**Outcome:** not_run

## Activity

- 2026-12-08T21:29:44+00:00 — Codex: Planning accepted after independent technical review. Started source extraction; baseline and input identity remain unchanged.
