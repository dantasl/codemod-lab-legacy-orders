# Legacy Orders · Two migrations from the same commit

**Internal lab, sample app** · [Run 1 report](https://github.com/dantasl/codemod-lab-legacy-orders/blob/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1/docs/LAB-REPORT.md#run-closeout) · [Run 2 report](LAB-REPORT.md) · [Usage by turn](usage.csv) · [Totals](totals.json)

Both runs started with [the same 155 lines of runtime JavaScript](https://github.com/dantasl/codemod-lab-legacy-orders/tree/6068ea38722178b7ddae5ccffa89602c06ec437a) and finished with Node.js 22, strict TypeScript and Express 5. Both passed the original five tests unchanged. Run 2 reached whole-target verification with **22.70 million processed tokens** compared with **101.52 million** for Run 1. The largest difference was repeated input served from cache.

## What changed between runs?

| | Run 1 · December 8, 2026 | Run 2 · December 15, 2026 |
| --- | --- | --- |
| Recorded coordinator model | `gpt-6-luna` for turns 1–3, then `gpt-6.1-sol` | `gpt-6.3-astra` throughout |
| Reasoning effort | Medium | High |
| Additional agent threads | 12 | 5 |
| Workflow | Three implementation phases. Published records, PR and hosted checks during the experiment. | Two phases. API and CI shared a phase. Offline dependencies and local checks. Publication followed acceptance. |
| Input policy | Stricter validation, 1 MiB request cap, bounded errors | Compatibility-first validation. Warn on unusual line shapes and preserve accepted inputs. |
| Startup | Root compatibility launchers and compiled commands | npm scripts and compiled commands |
| Behavior catalog | 15 entries and six agreed changes | 21 entries, including the Jenkins replacement |
| Accepted verification | 46 committed + 12 supplemental = **58** | 21 committed + 6 supplemental = **27** |
| Administrative closeout | 34 of 34 records done | 30 of 30 records done |
| Application snapshot | [Verified commit](https://github.com/dantasl/codemod-lab-legacy-orders/tree/840ce044c0fda0b171820d13c7c27fa76859158f) | [Published tree](https://github.com/dantasl/codemod-lab-legacy-orders/tree/b056cf2d0dbb54db023a79642130f85281bb36f5) matching local `5092765` |
| Records | [Run 1 at closeout](https://github.com/dantasl/codemod-lab-legacy-orders/tree/d0ba43dcefad93fbdc7286e5b49b2562e7fe35c1) | [Run 2 at closeout](../.codemod/migrations/legacy-orders-6068ea3/README.md) |

The model labels are recorded session settings. Run 1 switched models before the access follow-up. Reading only the thread’s latest setting would mislabel that experiment. Run 2 used an independently pinned checkout. The first report and its implementation were consulted for this comparison only after Run 2 closed.

## Consumption through whole-target verification

Measured from the first migration task to the end of the turn reporting independent verification. Time between turns counts toward wall time. Reported turn time sums coordinator task durations, including tool waits. Concurrent workers add tokens, never extra elapsed time.

| Metric | Run 1 | Run 2 | Run 2 relative to Run 1 |
| --- | ---: | ---: | ---: |
| Wall time (h:mm:ss) | 2:45:26 | 0:36:50 | 77.7% lower |
| Coordinator turn time (h:mm:ss) | 2:27:28 | 0:30:02 | 79.6% lower |
| Coordinator tokens | 77,043,053 | 19,807,829 | 74.3% lower |
| Worker tokens | 24,476,025 | 2,889,529 | 88.2% lower |
| Input | 101,026,991 | 22,597,100 | 77.6% lower |
| Cached input | 99,677,952 | 22,091,210 | 77.8% lower |
| Uncached input | 1,349,039 | 505,890 | 62.5% lower |
| Output | 492,087 | 100,258 | 79.6% lower |
| Reasoning within output | 173,842 | 4,460 | 97.4% lower |
| **Processed tokens** | 101,519,078 | 22,697,358 | 77.6% lower |
| Cached share of input | 98.66% | 97.76% | 0.90 points lower |

**Interpretation.** Run 2 processed 77.6% fewer tokens. Of the 78,821,720-token gap, 77,586,742 tokens were cached input. Uncached input fell by 843,149 tokens. Both runs produced the expected invoices on the covered fixtures, but the first run had more verification groups, separate CI work, hosted execution and publication in scope. Approval timing and worker count also differed. These observations cannot isolate a model effect or predict another repository’s cost.

## Matched work groups

The table groups complete coordinator turns by their main deliverable. The same row can include several stages. Run 1’s setup group includes access recovery, early reporting and publication. Run 2’s last group combines API, CI and verification. See [all 23 turn boundaries](usage.csv) for exact times, settings and cache splits.

| Work through verification | Run 1 turns | Processed tokens | Run 2 turns | Processed tokens |
| --- | ---: | ---: | ---: | ---: |
| Initialize | 1 | 6,862,951 | 1 | 832,658 |
| Preflight through assessment | 2–7 | 12,349,626 | 2 | 2,518,374 |
| Behavior catalog | 8 | 10,417,652 | 3 | 2,858,360 |
| Brief | 9 | 13,849,450 | 4 | 2,839,255 |
| Invoice and storage | 10 | 15,286,824 | 5 | 7,157,318 |
| API through verification | 11–13 | 42,752,575 | 6 | 6,491,393 |

## What happens if we count closeout too?

| Scope | Run 1 | Run 2 |
| --- | ---: | ---: |
| Through verification | 101,519,078 | 22,697,358 |
| Additional work through closeout | 9,111,375 | 1,070,556 |
| **Total through closeout** | **110,630,453** | **23,767,914** |
| Wall time through closeout | 3h 16m 20s | 40m 09s |

Run 1’s later work includes a usage discussion, repository presentation and administrative closeout. Run 2’s later work includes the final approval and closeout. Later unrelated conversations and this post-closeout comparison and publication are excluded. The verification cutoff is the most comparable available boundary.

## How to audit the numbers

1. The operator’s local Codex records supplied cumulative token counts at each completed coordinator turn and the linked worker counts. Run 1 covers turns 1–13 through verification and 1–16 through closeout. Run 2 covers 1–6 and 1–7 respectively. Times in the CSV carry UTC−03:00 offsets.
2. Take the latest cumulative counters in each thread at a boundary, sum the threads once and subtract the previous boundary. This avoids counting repeated events twice. The first-run verification total independently matches the original usage summary. Worker totals also matched the local thread counters.
3. **Processed tokens = cached input + uncached input + output.** Output already includes reasoning tokens. The coordinator and worker columns offer a separate breakdown of the same total. Cache share uses all input tokens as its denominator. Session counters measure processed context, including repeated reads. They do not measure unique text, billed credits, monetary cost or human effort. No billing statement or human time log was available.
4. Run `python3 docs/check-usage.py` from this evidence branch to reconcile both cutoffs with the published aggregates. Only aggregate usage, settings and timings are shared. Raw conversations and local session identifiers remain private.
