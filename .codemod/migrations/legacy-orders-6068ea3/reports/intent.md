# Legacy Orders — Migration intent

**Approved intent.** Move the order service and nightly job to Node.js 22, TypeScript and Express 5 while producing identical invoices and preserving the HTTP API and invoice CLI.

**System** — Legacy Orders is a local proof of concept for order entry, holds, releases and nightly invoicing. [Original invoice code](../../../../jobs/invoice.js) · [Review item](../work/WORK-001.md)

## Source boundary

| Source repository | Boundary paths | Source branch / ref | Baseline commit |
| --- | --- | --- | --- |
| [dantasl/codemod-lab-legacy-orders](https://github.com/dantasl/codemod-lab-legacy-orders) | `.` | Direct SHA, detached at verification | `6068ea38722178b7ddae5ccffa89602c06ec437a` · committed 2026-12-08, verified locally 2026-12-15 |

Use only this snapshot. It includes the HTTP server, invoice CLI, shared JSON store, configuration, sample data, static assets, tests, package scripts, Jenkinsfile and documentation. No previous migration, solution branch or outside business rules supply requirements.

**Source availability** — Fixed local snapshot. See [execution environment](execution-environment.md) for verification details.

**Reported technology** — The requester specified the target. The pinned source uses JavaScript and Node’s built-in HTTP module.

## Purpose and expectations

### Why migrate

Demonstrate that the stack can change without changing what the simulated finance team receives each night. A skipped, duplicated or differently rounded invoice defeats the proof of concept.

### What complete means

- The target uses Node.js 22, TypeScript and Express 5 with input validation, external configuration and a GitHub Actions workflow.
- The HTTP API and invoice CLI retain their contracts. Equivalent starting data and configuration produce identical invoices, including repeat runs.
- **Proposed evidence** — Run the [unchanged black-box tests](../../../../test/parity.test.js) against each version. Separately compare invoice file bytes, resulting order state, CLI output and exit status from identical isolated inputs. Include held and released orders, repeat runs, fractional cents, and subtotals at and just above 1,000. These checks support parity only for the cases exercised.

### What good looks like

A reviewer can reproduce the comparison locally and identify any difference by order ID. Proposed checks include threshold cases beyond the five supplied tests.

### Constraints and context

Keep all work local. Prepare workflow files locally only. No push, pull request, hosted workflow run, deployment or cutover. This review covers intent only.

## Actors and journeys

| Role / actor | Goal or responsibility | Important journeys and impact |
| --- | --- | --- |
| Simulated finance team | Receive identical nightly invoices | Trust that each eligible order appears once, at the same amount. |
| API clients (source observation) | Create and retrieve orders, check health, hold or release orders with a key | A changed response or hold transition can change which orders reach finance. Client identities are open. |
| Nightly job caller (source observation) | Invoke the invoice CLI and read its count | Repeat runs must leave previously invoiced orders out of the new batch. Scheduler ownership is open. |

## Migration scope

**Intended change** — Migrate the API and job, adapt shared storage access and configuration, add validation and replace the legacy CI definition with GitHub Actions.

**Affected parts** — Server, job, shared modules, configuration, build and test support, CI and run instructions. No redesign of the admin page or data model is proposed.

**External consumers and impact** — Finance depends on the records. The API and CLI are public boundaries for this exercise. Other consumers are unknown.

**Compatibility requirements**

| Boundary | Agreed level | Required outcomes/contracts | Permitted differences and limits |
| --- | --- | --- | --- |
| Nightly invoices | Exact replication of output | Preserve invoice records, amounts, order, eligibility and effects on subsequent runs. | No invoice differences authorized. Byte comparison is proposed as the strict check. |
| Invoice CLI | Contract-compatible | Preserve `npm run invoice`, count output, exit behavior and JSON data paths. | Internal implementation may change. Confirm invocation details during behavior review. |
| HTTP API | Contract-compatible | Preserve health, list, create, read, hold and release operations, JSON responses, statuses, authorization and errors. | No breaking changes approved. Review newly rejected input before changing the accepted domain. |

**Source observations for review** — [The job](../../../../jobs/invoice.js) selects open, unheld, uninvoiced orders. It rounds each line to cents before summing, discounts by 5% only when the sum exceeds 1,000, then rounds tax on the discounted amount before rounding the total. [The configuration](../../../../config.js) sets tax at 8%. The job appends invoices and marks their orders invoiced. See the [approved catalog](behaviors.md).

**Exclusions** — Any other source revision, prior migration output, remote publication and production operations. No change to finance policy is authorized.

## Ongoing source development

**Source development** — Open. No branch freeze is required.

**Incorporation policy** — Snapshot only. Exclude later commits even if the remote branch moves.

## Target direction

**Target direction** — Node.js 22, TypeScript, Express 5, input validation, external configuration and GitHub Actions are requested. Proposed configuration uses environment variables for port, data paths, API key and tax rate. Preserve the baseline rate for comparisons.

**Target constraints** — Local execution. Choice of validator, compiler settings and workflow checks remains open. No hosted CI result is required for this local review.

## Code principles

**Maintenance model** — Open. No long-term maintainer identified.

**Readability and maintainability** — We propose keeping the rounding sequence explicit and covering it with focused examples.

**Conventions and patterns** — Open beyond the requested stack and contracts. Preserve the existing parity harness as an independent comparison point.

**Extra migration skills** — Open for later work. This draft uses only CodeMod and the pinned repository.

## Operational constraints

Do not publish data, code or records. The GitHub Actions deliverable is a local workflow definition. Other operator requirements are open. See [execution environment](execution-environment.md).

## Migration repository

| Decision | Recorded choice |
| --- | --- |
| Repository choice | Fresh local checkout of the source repository. |
| Migration repository | [dantasl/codemod-lab-legacy-orders](https://github.com/dantasl/codemod-lab-legacy-orders) |
| Migration branch | Local records on `codex/codemod/state/legacy-orders-6068ea3`. Local implementation branch `codex/codemod/legacy-orders-6068ea3` from `6068ea38722178b7ddae5ccffa89602c06ec437a`. Local branch is the handoff. No further destination merge. |
| Issue integration | Direct local fast-forwards after checks and independent review. No PRs authorized. |

## Involvement, review, and approval

**Preferred involvement** — The requester is the approver. Other review preferences remain open.

**Decision authority and escalation** — Return scope changes, ambiguous behavior, failures and high-risk decisions to the requester. Requester accepted P1 integration and independent verification separately on 4b4a955. The requester authorized local fast-forwards of reviewed, passing API and CI revisions through technical verification and retains final acceptance.

| Coverage | Review | Acceptance / completion authority |
| --- | --- | --- |
| Intent | Requester | Requester through [WORK-001](../work/WORK-001.md) |
| Behaviors | Requester | Requester |
| Migration brief and queued breakdown | Requester | Requester |
| Other work by default | Open | Requester retains approval unless explicitly delegated |

## Execution environment

[Local checkout, activation and tooling](execution-environment.md)

## Initial questions and later decisions

The [approved brief](migration-brief.md) maintains compatibility and requires exact byte checks. [Local integration](../work/WORK-024.md) follows the later authorization below.

- **Validation** — Should requests the legacy API accepts, such as orders without lines, remain valid? The requester should settle exceptions and error responses before behavior approval. Until then, compatibility applies.
- **Parity evidence** — Is byte-for-byte invoice file comparison the right acceptance check? Proposed for the requester’s review to catch formatting and ordering differences as well as monetary changes.
- **Later delivery** — Before planning implementation, confirm local integration, maintenance preferences, extra tooling, review responsibilities and any undocumented operator constraints. These choices do not affect the pinned baseline.

## User answers

### Source and local records

> Start a NEW, local migration of the legacy-orders sample from https://github.com/dantasl/codemod-lab-legacy-orders at commit 6068ea38722178b7ddae5ccffa89602c06ec437a. Create a fresh checkout in this empty workspace, verify that commit, and give this run its own local branch and Git migration records. Use only the pinned legacy source as input. Keep all work local.

### Purpose, contracts, target and authority

> This is a proof of concept. Our simulated finance team needs the nightly job to produce identical invoices. Our target is Node.js 22, TypeScript, and Express 5, with input validation, external configuration, and GitHub Actions. The HTTP API and invoice CLI are the contracts. I’m the approver.

### Current scope

> Initialize the run, show me the original invoice code, and present the migration intent for review. Keep the on-screen summary short.

### Continuation · 2026-12-15

> Continue through the remaining approved phases, including the API and CI, then run whole-target verification. Keep the results local and bring me decisions that require my approval. Summarize the actual verified scope and any outstanding items.

> Accept pilot integration

> Accept independent verification

> Authorize direct local fast-forwards to codex/codemod/legacy-orders-6068ea3 after passing checks and independent review, reserving final acceptance for me
