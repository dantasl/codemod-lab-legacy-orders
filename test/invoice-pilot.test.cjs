'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const cp = require('node:child_process');
const { cases, runCase, copyRuntime } = require('../support/invoice-scenarios.cjs');
const baseline = require('./fixtures/invoice-baseline.json');
const root = path.join(__dirname, '..');

for (const scenario of cases) {
  for (const command of ['jobs/invoice.js', 'dist/jobs/invoice.js']) {
    test(scenario.name + ' via ' + command, () => {
      assert.deepStrictEqual(runCase(root, scenario, command), baseline.results[scenario.name]);
    });
  }
}
for (const command of ['jobs/invoice.js', 'dist/jobs/invoice.js']) {
  test('import has no CLI or storage side effects: ' + command, () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'invoice-import-'));
    try {
      copyRuntime(root, dir);
      const env = { ...process.env };
      delete env.API_KEY; delete env.ORDERS_DB; delete env.INVOICES_DB;
      const code = 'const j=require(' + JSON.stringify(path.join(dir, command)) + ');process.stdout.write(JSON.stringify(Object.keys(j).sort()))';
      const result = cp.spawnSync(process.execPath, ['-e', code], { cwd: dir, env, encoding: 'utf8' });
      assert.equal(result.status, 0);
      assert.equal(result.stderr, '');
      assert.equal(result.stdout, '["invoiceFor","run"]');
      assert.equal(fs.existsSync(path.join(dir, 'data')), false);
    } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  });
}
test('nextId retains source floor and permissive parsing', () => {
  const store = require('../dist/lib/store');
  assert.equal(store.nextId([]), 'ORD-1001');
  assert.equal(store.nextId([{id:'ORD-1999'}, {id:'ORD-2000extra'}, {id:'ORD-x'}]), 'ORD-2001');
  assert.throws(() => store.nextId([{id:null}]), TypeError);
});
