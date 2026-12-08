# 30-minute CodeMod run

Goal: take this repository through all seven CodeMod stages and come out with evidence:
a behavior catalog, a phased brief, migrated code, and the parity harness passing on the new version.

Target stack to propose: Node.js 22 with TypeScript and Fastify (or Express 5), input validation,
configuration from the environment, and a GitHub Actions workflow replacing the Jenkinsfile.
The invoice job must produce identical invoices throughout.

Keep a timer running and fill in docs/RESULTS.md as you go.

## 0. Set up (5 min)

```bash
cd codemod-lab/legacy-orders
git init -b main && git add -A && git commit -m "Legacy baseline"
npm test                                   # expect 5 passing
gh repo create codemod-lab-legacy-orders --private --source . --push   # optional; make it public when ready
git checkout -b codemod/modernize
```

Install the CodeMod plugin in Codex by following the README in the CodeMod repository you have access to.
Choose **Git** as the record provider (no outside setup needed) and this machine as the environment.
Then open Codex in this folder.

## 1. Initialize (3 min)

> @codemod Start a migration of this repository. Source: the legacy-orders Node.js service at the current commit on main.
> Goal: Node.js 22, TypeScript, Fastify or Express 5, input validation, no secrets in code or pipeline, and a
> GitHub Actions workflow in place of the Jenkinsfile. Constraint: finance relies on the nightly invoice job, which must
> keep producing identical invoices. The HTTP API and the job's command line are the contract. I am the approver.
> Use Git as the record provider and this machine as the environment.

Approve the statement of intent if it captures this.

## 2. Preflight (2 min)

> @codemod Run preflight.

Check that it ran `npm test` and recorded what it could and couldn't run.

## 3. Assess (4 min)

> @codemod Assess the source.

Note whether the assessment mentions the Jenkinsfile, the stored configuration and the file-based storage.

## 4. Behaviors (5 min)

> @codemod Build the behavior catalog.

Before approving, compare the catalog against your answer key (kept outside the repository).
Correct any omissions in your own words, then approve. Count what it found unaided.

## 5. Brief (3 min)

> @codemod Write the migration brief in two phases. Phase 1: the API and storage. Phase 2: the invoice job and CI.
> Each phase must keep test/parity.test.js passing, run with SERVER_CMD and JOB_CMD pointing at the new build.

Approve the brief.

## 6. Transform (8 min)

> @codemod Transform phase 1.

If time allows, run phase 2. If not, stop after phase 1. That still makes a complete demo.

## 7. Verify Target (3 min)

> @codemod Verify the target against the approved behaviors.

Then run the parity harness yourself against the new build (adjust paths to what Codex produced):

```bash
npm install && npm run build
SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
```

## 8. Capture (2 min)

- Screenshot the catalog, the brief, the verification report and the parity run.
- Commit, push the branch, and open a pull request so the evidence trail is visible on GitHub.
- Fill in docs/RESULTS.md.
