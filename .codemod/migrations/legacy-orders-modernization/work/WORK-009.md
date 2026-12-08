# Check boundary crossings

| Field | Value |
| --- | --- |
| ID | WORK-009 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-002 — Preflight — System — Migration](WORK-002.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-003 — Check workflow access](WORK-003.md); [WORK-004 — Check source access](WORK-004.md); [WORK-008 — Check source completeness](WORK-008.md) |

**Procedure:** codemod:preflight — skills/preflight/references/checks/boundary-crossings.md.

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Verify immediate inbound/outbound relationships across the repository boundary and compare with API, CLI and Finance contracts.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Compare recorded boundary with containing workspace/repository.
2. Inspect outbound shared libraries/config/schemas/services and inbound consumers in accessible sibling manifests/direct references.
3. Name path/contract, direction and component; distinguish external crossings from internal dependencies.
4. Record inspected/uninspected areas; no matches do not prove no consumers. Route conflicts to initialize; deeper mapping belongs to assessment.

## Required evidence

- Inbound/outbound crossings and affected components with evidence.
- Coverage limits, new consumers and intent decisions.

## Result

**Outcome:** passed

**Checked:** 2026-12-08T21:06:37Z (UTC). Inspected the recorded repository boundary, tracked source and local sibling layout.

- Internal inbound API consumers: `test/parity.test.js` exercises HTTP endpoints and the CLI contract; README documents endpoints, header, and commands; `public/admin.html` is served as a static asset by `server.js`. The tracked HTML contains no API fetch references.
- Internal outbound calls: service/job use Node built-ins and local JSON files through `lib/store.js`. Jenkins deploys to an external host using SSH/SCP. The invoice schedule is an external cron assumption documented in the job comment.
- No sibling source repository or external consumer code is present in the accessible `codemod-lab` folder. The remote host, scheduler, finance ingestion, and API callers were not inspected. Local non-discovery does not establish that no external consumers exist.
- Boundary is the complete legacy-orders repository. External interface/deployment owners and any consumers remain for assessment/intent follow-up.
