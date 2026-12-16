# P2 — Replace Jenkins with a local GitHub Actions definition

| Field | Value |
| --- | --- |
| ID | WORK-026 |
| Migration | [Legacy Orders — Node 22 invoice parity](../README.md) |
| Group | Migration |
| Parent | [WORK-024](WORK-024.md) |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001](WORK-001.md), [WORK-016](WORK-016.md), [WORK-019](WORK-019.md), [WORK-007](WORK-007.md), [WORK-021](WORK-021.md), [WORK-023](WORK-023.md), [WORK-025](WORK-025.md) |

**Procedure** — `codemod:transform` · `skills/transform/references/implementation.md`

**Migration brief** — [P2 · draft 1](../reports/migration-brief.md) · Git blob `54134677aa7f2fd11f4675d97408beab9ae91bdc`.

**Behaviors** — [Approved catalog](../reports/behaviors.md) at `e059bc70a6fe2b01a4cf098b0f4835c4a17567c0`. [Direct relationships](WORK-010.md) · [Guidance](../reports/target-stack-guidance.md) · [Legacy evidence](WORK-007.md).

[Approved plan](WORK-019.md) and [local continuation](../reports/intent.md). The requester authorizes passing, independently reviewed local fast-forwards through verification and retains final acceptance.

## Scope and contract

P2-S2 · C4/F4. Replace Jenkinsfile with a workflow definition under .github/workflows/ and update run instructions, after [the API](WORK-025.md) fixes the final commands. BEH-OPS-02 is legacy context. The intended change is a meaningful build/test result across JRN-order, JRN-hold and JRN-night. No runtime edits, test weakening, remote workflow runs, pushes or deployment.

## Planned checks and acceptance

Use the accepted P1 evidence and P2 commands. Inspect the definition for Node 22, locked dependency installation, clean compilation, both compiled command overrides, required test steps, externally supplied settings and absence of hardcoded credentials, error masking or deployment. Exercise the same build and test commands locally in an isolated directory. Prove a deliberate failed assertion propagates nonzero in a disposable copy, then restore and require a clean pass. Record exact commands and workflow review limits. Hosted operation remains untested. [P2 integration](WORK-024.md) owns the combined rerun.

**Review and acceptance** — A reviewer other than the author checks the diff, commands, fixtures and assertions. The requester accepts the tested revision. The Transform coordinator owns shared-file ordering and integration. Save the exact tested commit, results, remaining gaps and resulting parent revision.

## Git delivery plan

[Issue integration](../reports/intent.md#migration-repository) is authorized. Local branch `codex/codemod/legacy-orders-6068ea3-local-ci` feeds `codex/codemod/legacy-orders-6068ea3` directly after acceptance. Verify parent and refresh relevant checks if it changes. No publication.

**Estimated work** — 2

## Result

**Outcome:** passed

[Workflow parser, commands, intentional assertion failure and clean rerun](../evidence/p2/ci.txt). Node 22.23.2 offline on macOS. Local YAML load and review confirmed read-only permissions, Node 22, locked install, TypeScript build, required focused and unchanged tests with both compiled commands, disposable test keys, no deployment or failure suppression. Initial 9+7+5 passed. Deliberately expecting 64.78 in place of 64.77 in a disposable test made parity case 4 fail with actual 64.77, 4/5 and shell exit 1. Restored harness SHA-256 91c05ab82e6caf8875dcea6194eb0b471038fcf6968c0eb02cc8b01290bc0b0b. Full rerun 21/21 with zero skips. No hosted runner, event or action execution. Independent p2_review static review at 02:43:28Z found no blockers.

### Git delivery history

codex/codemod/legacy-orders-6068ea3-local-ci from 269acf967c50a7a840079c64ec0adc47a035b73a to 5092765ee7abbe62d8c9677ad6e5a6bb85546e7f. Reviewed and tested SHA reached codex/codemod/legacy-orders-6068ea3 by verified direct local fast-forward. No PR.

## Activity

- 2026-12-15 · Codex · Requester-authorized CI revision integrated after checks and independent review.
