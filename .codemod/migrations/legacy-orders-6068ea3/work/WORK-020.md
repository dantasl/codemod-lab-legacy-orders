# Define target-stack guidance

| Field | Value |
| --- | --- |
| ID | WORK-020 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration readiness |
| Parent | [WORK-019](WORK-019.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md) |

**Procedure** — `codemod:brief` · `skills/brief/references/planning/target-stack-guidance.md`

**Review and acceptance** — Technical reconciliation by Codex for this draft. The requester approves scope, choices affecting behavior and the brief under [intent](../reports/intent.md).

**Target-stack guidance** — [Local guidance](../reports/target-stack-guidance.md)

## Question and scope

How should the fixed Node.js 22, TypeScript and Express 5 target preserve the HTTP and invoice contracts while externalizing configuration and replacing CI? Limit project evidence to the pinned source and local records.

## Steps

1. Review the fixed decisions, current local capabilities and repository conventions.
2. Compare relevant approaches under the source-only restriction. Avoid unverified vendor claims.
3. Separate requirements, adaptable defaults, rationale and proposed checks.
4. Save and verify linked guidance without setting up tooling or implementing code.

## Completion criteria

A linked resource addresses all components, identifies setup gaps, limits and versions, and distinguishes proposals from observed results.

## Result

**Outcome:** prepared

[Target-stack guidance](../reports/target-stack-guidance.md) covers C1–C4, based on the target fixed by intent, the approved catalog at e059bc7 and preflight at cf6efa2. Use the current API contract for validation decisions. Setup and version-specific behavior require execution evidence. The source-only restriction limits guidance to local evidence and proposals.

## Activity

- 2026-12-15 · Codex · Checked coverage against the accepted scope. No shared-data redesign or new external service proposed. The requester reviews the resulting brief.
