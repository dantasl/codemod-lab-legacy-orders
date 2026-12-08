# System — Migration execution environment

Current execution choices and observed setup for the legacy-orders modernization.

**Tracking context:** Git provider; migration home at .codemod/migrations/legacy-orders-modernization/README.md on codex/codemod/state/legacy-orders-modernization; report store is the reports/ directory in that repository and branch. Records are local only.

**Execution mode:** Local.

**Codex cloud environment:** Not applicable.

**Execution repository:** https://github.com/dantasl/codemod-lab-legacy-orders.git

**Local runtime:** macOS host (Darwin 27.2.0). Source checkout: [source checkout], on existing branch codemod/modernize. That checkout has untracked codemod-package/ and openai-codemod/ directories; preserve them. Migration-record checkout: [record checkout], on codex/codemod/state/legacy-orders-modernization, based on commit 6068ea38722178b7ddae5ccffa89602c06ec437a. Local project registration and activation commands are not verified.

**CodeMod plugin:** Requested plugin codemod is available in this chat. Skill source is local package version [CodeMod version redacted]; runtime identity and version have not been independently checked in a preflight task.

**Selected skill setup:** No extra migration skills were requested. No installation or publication was performed.

**Setup scope:** Node.js 22, TypeScript, one of Fastify or Express 5, input validation, and GitHub Actions are required target capabilities. Installed Node/npm versions, target dependencies, and persistent activation are not checked yet.

**Operational setup:** The repository contains Jenkinsfile, package.json, server.js, jobs/invoice.js, lib/store.js, and test/parity.test.js. The README documents npm start, npm run invoice, and npm test; the package engine declaration says Node >=6, while the README says Node 18 or later. This discrepancy is source evidence for preflight/assessment, not a selected runtime. No tests, build, migration checks, or network fetches were run for this intake. The remote URL came from local Git configuration. The attached lab walkthrough's timer, scorecard, screenshots, push, and PR instructions were not adopted as execution steps.
