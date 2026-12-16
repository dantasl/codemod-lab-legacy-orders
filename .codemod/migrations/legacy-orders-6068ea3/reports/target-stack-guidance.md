# Legacy Orders — Target-stack guidance

[Accepted intent](intent.md) · [Approved behavior catalog](behaviors.md) · [Guidance record](../work/WORK-020.md)

## Applicability

Local proof of concept, C1–C4, based solely on dantasl/codemod-lab-legacy-orders at `6068ea38722178b7ddae5ccffa89602c06ec437a`. The requester fixed Node.js 22, TypeScript, Express 5, validation, external configuration and GitHub Actions. [Preflight](../work/WORK-002.md) exercised the legacy project on Node 22.23.2. The observations below come from the pinned repository and its local evidence. No outside implementations or framework research were used. These proposed conventions do not establish vendor support or target readiness.

## Requirements and implementation defaults

| Area | Convention and scope | Basis and rationale | Application and checks |
| --- | --- | --- | --- |
| Build and entry points | Preserve npm commands. Propose strict TypeScript compilation to separate output with explicit source and output roots. | [Scripts](../../../../package.json) and [harness](../../../../test/parity.test.js) lines 12–32. The job and server can be selected independently. | Start each built program by its actual command. A clean build must not depend on leftover JS. Keep the legacy harness unchanged. |
| Amounts and records | Preserve BEH-INV-01–08 and DC-order/DC-invoice. Use a small typed pricing function with named intermediate values. | [Invoice](../../../../jobs/invoice.js) lines 5–17. Rounding the discount before tax or total can change a cent. | Show line rounding, strict threshold, post-discount base and rounded tax in review. Verify original output bytes using the saved fixtures. |
| Configuration and files | Propose environment settings for rate, port, key and paths, with 0.08 in parity runs. Resolve defaults against the application data directory. | [Store](../../../../lib/store.js) lines 4–19 and [config](../../../../config.js) lines 3–5. Compilation must not change the data location. | Check default and explicit paths in separate temporary roots. Keep secrets out of code, tests, logs and CI definitions. Provide a test key through both service and harness settings. No key required by the batch job. |
| HTTP and validation | At the Express boundary validate runtime inputs explicitly, map legacy defaults and errors, and preserve authorization order. Treat parsed bodies as unknown until checked. | BEH-API-01–09. Static typing cannot serve as the input contract. | Preserve absent lines as an empty array and retain accepted inputs. Surface incompatible values through a compatibility path. No new client rejection without a requester decision. Verify 400, 401, 404 and 409, including response bodies and unchanged state. |
| Tests, CI and handover | Preserve black-box tests, add separate focused cases and local run instructions. Propose a locked dependency set and a Node 22 workflow with mandatory build and test steps. | [Jenkinsfile](../../../../Jenkinsfile) line 7 masks test failures. Intent requires GitHub Actions. | Document reproducible setup and commands without secrets. Check that a failed assertion propagates locally. Inspect workflow content only. No hosted jobs or deployment. |

## Migration tools

| Change and scope | Tool or approach | Evidence and limits |
| --- | --- | --- |
| JavaScript to TypeScript, Node 22 | Proposed manual translation with a pinned TypeScript compiler and Node typings chosen at setup. | [155 runtime lines](../work/WORK-014.md). Review a narrow invoice diff and emitted entry points in the pilot. Mechanical rewrites cannot settle numerical equivalence. |
| Built-in HTTP to Express 5 | Map each handler explicitly against the catalog. Keep the existing order of lookup, key and conflict checks. | The source has no Express dependency. No upgrade recipe assumed. [Analysis tools](../work/WORK-006.md) were absent. No automated rewrite proposed. |

## Open decisions and setup implications

Initialize owns local tooling choices. Preflight must demonstrate a usable Node 22 TypeScript build/test before the pilot and Express 5 capability before API work. Confirm actual dependency versions and workflow syntax before relying on them. No additional validation library, formatter, linter or skill is selected. The requester decides behavior changes and recovery policy. Keep the file format and write sequence for this exercise.

## Revision history

2026-12-15 · First planning pass, approved catalog content `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. No execution or installation.
