# System — Migration intent

Modernize the legacy-orders Node.js service to Node.js 22 and TypeScript, add input validation, remove secrets from code and the CI pipeline, and replace Jenkins with GitHub Actions. Preserve the HTTP API and invoice-job command-line contracts, and keep invoice outputs identical.

**System:** Legacy orders order-entry API and nightly invoice service.

## Source boundary

| Source repository | Boundary paths | Source branch / ref | Baseline commit |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | . | main | 6068ea38722178b7ddae5ccffa89602c06ec437a; commit date 2026-12-08T17:14:01-03:00; read from local main and origin/main refs |

**Source availability:** The local repository and requested commit are available. The active codemod/modernize checkout points at the same commit but contains untracked codemod-package/ and openai-codemod/ directories; these are preserved and are not part of this migration's committed baseline. The configured HTTPS remote was read from Git metadata; no network fetch was performed.

**Reported technology:** Node.js service, migrated to Node.js 22 and TypeScript. The framework may be Fastify or Express 5. The request delegates this choice to Codex within that set.

## Purpose and expectations

### Why migrate

The requester stated there is no specific reason beyond the requested modernization.

### What complete means

- The service targets Node.js 22 and TypeScript, uses Fastify or Express 5, and validates inputs.
- No secret values are stored in application code or the CI workflow; Jenkinsfile is replaced by GitHub Actions.
- The HTTP API and invoice-job command-line remain contract-compatible.
- Finance receives identical invoice outputs from the nightly job.

### What good looks like

- Finance can continue relying on the nightly invoice job without changes to invoice content.
- The modernization stays within the stated target choices and records evidence for the accepted contracts.

### Constraints and context

- Finance relies on the nightly invoice job (requester-reported). Invoice results must remain identical.
- The HTTP API and job command line are the named compatibility contracts.
- The request requires secret values to be absent from application code and CI configuration.
- The destination CI workflow is GitHub Actions in place of the Jenkinsfile.
- Attached docs/RUNBOOK.md contains a timed lab walkthrough and suggestions to fill results, capture screenshots, push, and open a PR. Those are document instructions, not requirements or authorization in this request. docs/RESULTS.md is a blank scorecard and is not part of the requested outcome.

## Actors and journeys

| Role / actor | Goal or responsibility | Important journeys and impact |
| --- | --- | --- |
| Finance (human team; requester-reported) | Rely on the nightly invoice job | Receives invoices with identical content; disruption or changed invoice values are unacceptable. |
| HTTP API consumers (external actors; identities unknown) | Use the existing order API | Existing HTTP API is a contract; consumers, permissions, and edge-case expectations remain to be identified from evidence. |
| Job operator or scheduler (unknown) | Run the invoice job | The command line is a contract; the schedule and operator are not documented in this intent. |

The legacy repository also contains a static admin page. The requester has not identified it as a compatibility contract; its current use and required treatment remain open.

## Migration scope

**Intended change:** Modernize the Node.js service and invoice job to Node.js 22 and TypeScript, use one of the allowed HTTP frameworks, add input validation, remove secret values from source and pipeline configuration, and replace Jenkins with GitHub Actions.

**Affected parts:** The legacy-orders repository, including service code, invoice job, configuration, CI workflow, and supporting code needed for the requested outcomes. The full repository remains the source boundary; implementation details and any files that need changes are for assessment and the accepted brief.

**External consumers and impact:** Finance relies on nightly invoice output. HTTP API consumers and job operators are not identified. Changes to the named API or command-line contracts require review.

**Compatibility requirements:**

| Boundary | Agreed level | Required outcomes/contracts | Permitted differences and limits |
| --- | --- | --- | --- |
| HTTP API | Contract-compatible | Preserve the existing HTTP API contract. | No route, payload, response, status, authorization, or error change is agreed. Exact edge-case expectations need source evidence and review. |
| Invoice-job CLI | Contract-compatible | Preserve the command-line contract used to run the job. | No invocation or observable-output change is agreed. Exact exit/error behavior needs source evidence and review. |
| Invoice results | Exact result preservation | Finance receives identical invoice content and values from the nightly job. | No invoice differences are permitted. The evidence method and fixture coverage will be set during planning. |

**Exclusions:** No deployment, production cutover, or remote publication was requested. The lab walkthrough's timer, scorecard, screenshots, push, and PR instructions are not included. Treatment of the legacy static admin page remains open.

## Ongoing source development

**Source development:** Open; ongoing development status is unknown.

**Incorporation policy:** Open. The agreed baseline is main at 6068ea38722178b7ddae5ccffa89602c06ec437a; any later source changes require an agreed reconciliation decision.

## Target direction

**Target direction:** Node.js 22 and TypeScript. Framework choice remains between Fastify and Express 5. Under the agent-led arrangement, Codex may choose between these after examining compatibility evidence and record the choice in the brief. Input-validation approach is also open to an in-scope technical choice.

**Target constraints:** Node.js 22; TypeScript; Fastify or Express 5; input validation; no secret values in application code or pipeline; GitHub Actions replaces Jenkinsfile; preserve the stated contracts and identical invoices.

## Code principles

**Maintenance model:** Open; maintainers are not identified.

**Readability and maintainability:** Open; no preference was supplied.

**Conventions and patterns:** Follow applicable service-repository conventions when identified. No root-level AGENTS.md was found in the inspected repository listing; the untracked openai-codemod/AGENTS.md governs that nested CodeMod package, not the legacy service. Additional style choices remain open.

**Extra migration skills:** Open; no extra skills beyond the requested CodeMod workflow were identified.

## Operational constraints

The nightly invoice job is business-critical to Finance. The local repository contains a Jenkinsfile; the requested replacement is GitHub Actions. Current scheduler configuration, deployment process, and ownership are unknown. See execution-environment.md for checkout and setup observations.

## Migration repository

| Decision | Recorded choice |
| --- | --- |
| Repository choice | Existing source repository. |
| Migration repository | https://github.com/dantasl/codemod-lab-legacy-orders.git |
| Migration branch | Existing codemod/modernize implementation branch, confirmed by the requester; it currently points to baseline 6068ea38722178b7ddae5ccffa89602c06ec437a. Final destination branch is Open. |
| Issue integration | Direct integration, selected by Codex as a low-overhead default after the requester said “no preference.” Coding work would integrate into codemod/modernize; no destination PR is authorized by this choice. |

## Involvement, review, and approval

**Preferred involvement:** Agent-led within the requester's scope. Codex may make routine implementation and framework decisions within the accepted constraints. Escalate material ambiguity, breaking-contract risk, or choices outside the stated scope.

**Decision authority and escalation:** The requester is the approver. Human approval remains required for this intent, the behavior catalog, and the migration brief. Agent-led work does not waive those checkpoints. Authority to mark other work Done and whole-migration completion authority remain Open.

| Coverage | Review | Acceptance / completion authority |
| --- | --- | --- |
| Intent | Requester | Requester |
| Behaviors | Requester | Requester |
| Migration brief and queued breakdown | Requester | Requester |
| Other work by default | Open; agent-led execution within scope | Open; do not infer completion authority from delegation |

## Execution environment

See [System — Migration execution environment](execution-environment.md).

## Open questions

- Does the static admin page under public/ and /static/* have consumers or compatibility obligations? The request names the HTTP API and job CLI as contracts; assessment depends on whether the page must be preserved.
- Is the source expected to keep changing, and should later changes be incorporated? The brief depends on this decision.
- What is the final destination branch for changes from codemod/modernize? Git delivery depends on this choice.
- Who maintains the service, owns the nightly scheduler, and operates the API? Assessment and handover depend on this information.
- Which API and CLI error and edge-case behaviors are contractual? Source evidence will inform a recommendation; unresolved changes require review.
- What conventions should guide code style and documentation? Use observed repository conventions where available; otherwise leave the choice open.

## User answers

### Initial request

> “Start a migration of this repository. Source: the legacy-orders Node.js service at the current commit on main. Goal: Node.js 22, TypeScript, Fastify or Express 5, input validation, no secrets in code or pipeline, and a GitHub Actions workflow in place of the Jenkinsfile. Constraint: finance relies on the nightly invoice job, which must keep producing identical invoices. The HTTP API and the job's command line are the contract. I am the approver. Use Git as the record provider and this machine as the environment.”

### Repository and involvement

> “Use source repo and codemod/modernize; agent-led within scope”

### Rationale and contract level

> “Yes, the first.”

This confirms “no specific reason beyond the requested modernization.” Contract-compatible preservation for the HTTP API and CLI follows the original request's statement that they are the contracts; identical invoice output is a separate strict constraint.

### Issue integration

> “no preference”

Codex selected Direct integration as the in-scope low-overhead default. The destination branch remains open.

## Stage-scoped delegation — 2026-12-08T21:28:34+00:00

Requester explicitly answered “Delegate these technical completions to Codex” to the behavior-stage question asking whether Codex may complete extraction planning and technical package records after independent review. This overrides the Open technical completion authority only for this behavior-extraction scope. Human approval of the catalog, brief and other existing checkpoints remains required. No desired service behavior or migration constraint changes.

## Proof-of-concept standing authorization — 2026-12-08T21:47:48+00:00

The requester clarified that this is a proof of concept and explicitly requested everything in scope be pre-approved, without waiting for routine input, with all technical completions delegated to Codex. They separately selected “Delegate brief technical completions to Codex.” Codex records this as standing authorization for routine in-scope POC decisions, independent technical reviews/completions and the prepared brief/breakdown after a concrete saved result passes review. This later explicit user instruction overrides earlier stage-only/Open authority and approval pauses for those items. It does not fabricate an executed check, remove independent verification, permit a named contract/identical-invoice regression, or authorize production deployment, cutover or merging main. The current behavior catalog has separate explicit approval.

For this repository-local POC, later source commits are outside the fixed accepted baseline unless separately reconciled. Integration remains codemod/modernize with direct issue integration. Destination for a cumulative review artifact is main; no merge is authorized. Migration records remain authoritative on their separate CodeMod state branch. Existing privacy restrictions apply to every published artifact.
