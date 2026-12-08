# Prepare migration brief — System — Migration

| Field | Value |
| --- | --- |
| ID | WORK-018 |
| Migration | [Legacy orders modernization](../README.md) |
| Group | Migration readiness |
| Parent | None |
| State | Done |
| Assignee | Codex |
| User required | No |
| Blocked by | [WORK-001 — Define migration intent](WORK-001.md); [WORK-019 — Define target-stack guidance](WORK-019.md); [WORK-024 — Review target design](WORK-024.md); [WORK-011 — Assess migration — System — Migration](WORK-011.md); [WORK-016 — Identify and approve source behaviors — System — Migration](WORK-016.md) |

**Procedure:** codemod:brief — skills/brief/SKILL.md and skills/brief/references/records.md

**Intent:** [Migration intent](../reports/migration-intent.md).

**Migration context:** Git provider; home ../README.md on codex/codemod/state/legacy-orders-modernization; report store ../reports/ on that branch; Local environment ../reports/execution-environment.md. Integration branch codemod/modernize; source main 6068ea38722178b7ddae5ccffa89602c06ec437a.

## Scope

Synthesize accepted intent, reviewed assessment and approved behaviors into phased plan and queued implementation breakdown.

| Repository | Baseline ref | Baseline commit | Boundary paths |
| --- | --- | --- | --- |
| https://github.com/dantasl/codemod-lab-legacy-orders.git | main | 6068ea38722178b7ddae5ccffa89602c06ec437a | . |

## Steps

1. Reconcile accepted inputs, relationships, guidance and open decisions.
2. Plan phases, criteria, dependencies, validation/recovery, risks and handover; do not adopt the lab's two-phase suggestion without evidence.
3. Prepare Migration and phase-check issues with direct acyclic blockers.
4. Save/read back plan/queue, submit for requester acceptance, stop before implementation.

## Required evidence

- Accepted behaviors mapped to target/criteria.
- Phased plan and verified queued work; human acceptance remains required.

## Result

**Outcome:** prepared

**Brief:** [Migration brief](../reports/migration-brief.md).
**Prepared/accepted checkpoint:** 2026-12-08T21:55:37+00:00 (UTC).

Full agreed repository scope planned in P1 invoice/storage pilot, P2 Express API/configuration, P3 CI/handover. Queued implementation breakdown WORK-025–033: one aggregate, implementation slice and independent phase check per phase. Every item remains Backlog, directly blocked by current brief and its real predecessor gates. All15 approved behaviors map to criteria; exact invoice comparison is required before API expansion. Code integration codemod/modernize remains separate from state branch and main; no merge/deploy is authorized.

**Inputs/review:** Catalog explicitly approved in621c7c4; current accepted assessment/intent and guidance/design reviewed in WORK-019/024. Final independent brief/backlog review binds `deb42e5c703f82971dcf7cae308234c31566c677`, no material blocker. See WORK-024 for every note and disposition. Structural checks found all33 work endpoints present and acyclic, all9 execution issues queued and brief-blocked, all15 behaviors mapped, relative links valid. These are documentation/coherence checks, not target tests.

**Authority:** Requester said this is a POC, everything in scope should be pre-approved without waiting for routine input, and all technical completions may go to Codex; separately selected “Delegate brief technical completions to Codex.” Under this later explicit user instruction, Codex records the concrete reviewed brief/breakdown accepted through standing authorization and marks this planning record Done. No post-save personal approval is invented. Earlier skill/default human-approval pauses are superseded for this in-scope POC decision, while independent checks and fixed invoice/contract constraints remain.

**Limits:** No source code, branch creation, install/build/test/scan/CI trigger or deployment occurred in brief. Target capabilities remain to prove at phase entry; actual file line counts and target parity output do not yet exist. External operational context still cannot be verified from this repository.

## Activity

- 2026-12-08T21:52:59+00:00 — Codex: Guidance and independent design review complete; catalog explicitly approved. Started synthesis and full implementation backlog under standing POC authorization.

- 2026-12-08T21:55:37+00:00 — Codex: Prepared complete brief/breakdown, incorporated independent review and completed under standing POC authorization. Execution remains a separate stage with queued gates.
