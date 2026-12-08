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
  // Restore the diagnostic mutation before exercising independent path regressions.
  fs.copyFileSync(path.join(__dirname, '../jobs/invoice.js'), launcher);
  const storeFile = path.join(dir, 'dist/lib/store.js');
  const storeSource = fs.readFileSync(storeFile, 'utf8');
  const ignoreOverride = storeSource.replace('process.env.ORDERS_DB || ', '');
  assert.notEqual(ignoreOverride, storeSource);
  fs.writeFileSync(storeFile, ignoreOverride);
  const wrongOverride = runCase(dir, cases[0]);
  assert.equal(wrongOverride[0].exit, 0);
  assert.throws(() => assert.deepStrictEqual(wrongOverride, expected.results[cases[0].name]), assert.AssertionError);
  console.log('Expected control: ignored ORDERS_DB override rejected by exact-output comparison.');
  const wrongDefault = storeSource.replace("path.join(__dirname, '..', '..', 'data', 'orders.json')", "path.join(process.cwd(), 'data', 'orders.json')");
  assert.notEqual(wrongDefault, storeSource);
  fs.writeFileSync(storeFile, wrongDefault);
  const defaultCase = cases.find(c => c.defaultPaths);
  const wrongCwd = runCase(dir, defaultCase);
  assert.equal(wrongCwd[0].exit, 0);
  assert.throws(() => assert.deepStrictEqual(wrongCwd, expected.results[defaultCase.name]), assert.AssertionError);
  console.log('Expected control: cwd-relative default rejected by exact-output comparison.');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
