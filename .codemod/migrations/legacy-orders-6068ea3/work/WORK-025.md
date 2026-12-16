# P2 — Migrate HTTP routes and validation to Express 5

| Field | Value |
| --- | --- |
| ID | WORK-025 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | [WORK-024](WORK-024.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-007](WORK-007.md), [WORK-021](WORK-021.md), [WORK-022](WORK-022.md), [WORK-023](WORK-023.md) |

**Procedure** — `codemod:transform` · `skills/transform/references/implementation.md`

**Migration brief** — [P2 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Approved plan](WORK-019.md) and [local continuation](../reports/intent.md). The requester authorizes passing, independently reviewed local fast-forwards through verification and retains final acceptance.

## Scope and contract

P2-S1 · C1/C3 and C4 startup · F1/F2 into F3 · JRN-order, JRN-hold and JRN-night. Replace server.js dispatch with typed Express 5 routes. Allowed changes are target service and config under src/, package and build files, focused API tests, asset wiring, run instructions and retirement of superseded runtime entry points after checking references. Reuse P1 pricing and storage. Keep sample data, static content and parity harness intact. No CI or finance-policy change.

## Planned checks and acceptance

1. Require [accepted P1](WORK-021.md) plus [its independent check](WORK-023.md), verified Express 5 startup, local HTTP and isolated JSON. Characterize missing approved cases before editing.
2. Check BEH-API-01–09, BEH-OPS-01, DC-error and DC-order. Validate inputs at runtime, preserve accepted defaults and error shapes, and require explicit approval before rejecting a previously accepted order. Check absent lines, empty/invalid bodies, ID gaps, creation defaults, lookup, health, static success/error and route variants.
3. Verify unknown IDs, missing and wrong keys, and post-invoice hold versus release. Require 400/401/404/409 bodies and no unexpected writes. Externalize key and port. Use a supplied test-only key. Check that no application or pipeline key literal remains.
4. Verify hold → skip → release → invoice against the accepted P1 store. Run the unchanged harness with both target commands and require 5/5. Preserve pricing and file format. Leave combined workflow verification to [P2 integration](WORK-024.md).

**Review and acceptance** — A reviewer other than the author checks the diff, commands, fixtures and assertions. The requester accepts the tested revision. The Transform coordinator owns shared-file ordering and integration. Save the exact tested commit, results, remaining gaps and resulting parent revision.

## Git delivery plan

[Issue integration](../reports/intent.md#migration-repository) is authorized. Local branch `codex/codemod/legacy-orders-6068ea3-express-api` feeds `codex/codemod/legacy-orders-6068ea3` directly after acceptance. Verify parent and refresh relevant checks if it changes. No publication.

**Estimated work** — 5

## Result

**Outcome:** passed

[Source characterization](../evidence/p2/characterization.txt) on disposable 6068ea3 · 6/6 before translation. [Clean offline archive, exact commands, fixtures and original results](../evidence/p2/api.txt) at 269acf967c50a7a840079c64ec0adc47a035b73a. Node 22.23.2. Strict TypeScript 5.9.3 and Express 5.3.0. Both built commands. API 7/7, invoice/store 9/9 and unchanged parity 5/5. No skips. On the disposable emitted server suppressing hold conflict returned 200 instead of 409. Cases 5 and 6 failed, exit 1. Restored hash and 7/7 clean.

API cases 1–4 cover health, raw admin asset and missing file, routing and reads, defaults, state overrides, gapped IDs, null and unusual payloads. Cases 5–7 cover key and lookup ordering, hold through invoicing, rejection without writes and startup. Validation warns without logging payloads or rejecting accepted inputs. Only bundled admin.html is public. The service requires an external key. The unchanged harness receives a generated key by default. Reference inspection showed only the old runtime and test command defaults needed the retired modules. Explicit compiled commands supersede those defaults. Data, assets and harness unchanged.

Independent reviewer p2_review at 02:42:35Z found no blockers. Forward sanitized warning and held, invoiced release probes to final coverage. Known malformed-line and partial-save risks remain.

### Git delivery history

codex/codemod/legacy-orders-6068ea3-express-api · tests a1e67558791e3be9581e0b8a7e025b941838065a then API 269acf967c50a7a840079c64ec0adc47a035b73a. Local parent codex/codemod/legacy-orders-6068ea3 fast-forwarded from 4b4a955 to that reviewed and tested SHA at 02:42:50Z. No PR or publication.

## Activity

- 2026-12-15 · Codex · Reviewed passing revision reached the local parent under the requester’s direct integration decision. CI follows.
