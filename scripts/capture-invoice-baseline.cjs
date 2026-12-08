'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const cp = require('node:child_process');
const { cases, runCase } = require('../support/invoice-scenarios.cjs');
const baseline = '6068ea38722178b7ddae5ccffa89602c06ec437a';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'invoice-source-'));
try {
  for (const name of ['config.js', 'lib/store.js', 'jobs/invoice.js']) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), cp.execFileSync('git', ['show', baseline + ':' + name]));
  }
  const results = Object.fromEntries(cases.map(c => [c.name, runCase(dir, c)]));
  const record = { baseline, runtime: process.version, results };
  fs.writeFileSync(path.join(__dirname, '../test/fixtures/invoice-baseline.json'), JSON.stringify(record, null, 2) + '\n');
  console.log('Captured ' + cases.length + ' isolated baseline scenarios from ' + baseline + ' on ' + process.version);
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
