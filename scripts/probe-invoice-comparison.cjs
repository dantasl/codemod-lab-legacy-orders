'use strict';
// Validate the comparison mechanism using a disposable meaningful regression.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { cases, copyRuntime, runCase } = require('../support/invoice-scenarios.cjs');
const expected = require('../test/fixtures/invoice-baseline.json');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'invoice-control-'));
try {
  copyRuntime(path.join(__dirname, '..'), dir);
  const config = path.join(dir, 'dist/config.js');
  const original = fs.readFileSync(config, 'utf8');
  const mutated = original.replace('taxRate: 0.08', 'taxRate: 0.09');
  assert.notEqual(mutated, original, 'control must alter the compiled tax rate');
  fs.writeFileSync(config, mutated);
  const observed = runCase(dir, cases[0]);
  assert.equal(observed[0].exit, 0, 'control must execute the job, not fail import/build');
  assert.throws(() => assert.deepStrictEqual(observed, expected.results[cases[0].name]), assert.AssertionError);
  console.log('Expected control: executable 9% tax mutation rejected by exact-output comparison.');
  fs.writeFileSync(config, original);
  const launcher = path.join(dir, 'jobs/invoice.js');
  fs.appendFileSync(launcher, "\nconsole.error('unexpected successful diagnostic');\n");
  const noisy = runCase(dir, cases[0]);
  assert.equal(noisy[0].exit, 0, 'stderr control must execute successfully');
  assert.throws(() => assert.deepStrictEqual(noisy, expected.results[cases[0].name]), assert.AssertionError);
  console.log('Expected control: successful CLI stderr mutation rejected by exact-output comparison.');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
