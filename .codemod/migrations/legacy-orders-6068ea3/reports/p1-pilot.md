# Legacy Orders — Invoice and storage pilot

[Approved P1 brief](migration-brief.md) · [Behaviors](behaviors.md) · [Independent verification](p1-verification.md)

## Summary and evidence base

The local pilot implements the Node 22 TypeScript invoice CLI, JSON storage, ID generation and external file and tax settings. The original HTTP service, tests, data, legacy runtime and Jenkinsfile remain untouched. The requester accepted this pilot before [P2](transformation.md).

- Source `dantasl/codemod-lab-legacy-orders` at `6068ea38722178b7ddae5ccffa89602c06ec437a`, [direct relationships](../work/WORK-010.md). Approved catalog e059bc7. P1 brief 548cc55 and [guidance](target-stack-guidance.md) eda4490.
- Local candidate `4b4a955bdf2056419cfc979ed0bb34a41661af58`. Node 22.23.2, TypeScript 5.9.3, npm 10.9.8. [Implementation and review](../work/WORK-022.md).
- The two stores still save separately. As in the legacy job, a second-write failure can leave an order marked without a matching invoice. No recovery redesign, live schedule or production data was involved.

## Implemented behavior and criteria

| Scope | Required behavior | Observed candidate result |
| --- | --- | --- |
| P1-S1 · C2/C3 · A–C | BEH-INV-01–08, BEH-IO-01–02 | 9/9 focused checks passed. Strict 1,000.00 order totaled 1,080.00. The 1,000.01 order totaled 1,026.01. A second run added zero invoices and preserved file bytes. |
| [Mixed system](../work/WORK-021.md) · D | F1/F2 → F3 · ACT-client, ACT-key, ACT-job and ACT-finance | Legacy HTTP plus built job passed 5/5. Actual totals were 64.77 and 1,231.20. The final fixture invoice digest matched [preflight](../work/WORK-007.md). |
| [Independent check](../work/WORK-023.md) · E | Detect inclusive comparison and verify restoration | 9/9 clean, 8/9 with the intended T1 failure, 9/9 restored. T1 changed by 54.00. T2 stayed at 1,026.01. [Observed evidence](p1-verification.md). |

## Checks, review, and integration

A separate reviewer checked the diff and assertions without writing code. A different verifier used a disposable archive and the accepted criteria. The coordinator checked [the mixed run](../evidence/p1/clean-build.txt) on a clean archive. The user requested both checks on this candidate. These results precede formal candidate acceptance. If a resulting integrated revision differs, refresh its affected checks.

## Git delivery and artifacts

Local branch `codex/codemod/legacy-orders-6068ea3-invoice-store` contains the pilot. [Delivery record](../work/WORK-022.md#git-delivery-history). The [integration branch](../work/WORK-021.md) fast-forwarded to that exact candidate after acceptance. No push, PR, destination merge or deployment.

### Try the migrated app

See `pilot/README.md` on the candidate above. From the linked pilot checkout with Node 22 active and the cached packages, run `npm ci --offline --ignore-scripts`, `npm run build`, `npm run test:pilot` and `npm test`. The final command requires permission to start a temporary HTTP listener. To run the job manually, use the disposable file overrides in that README. Without overrides the command writes both default data files.

## Phase exit

All requested pilot checks produced evidence. The requester separately accepted [integration](../work/WORK-021.md) and [verification](../work/WORK-023.md) at the tested SHA, completing P1.
