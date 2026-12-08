'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const cp = require('node:child_process');
const cases = require('../test/fixtures/invoice-cases.json');

function copyRuntime(source, target) {
  for (const name of ['config.js', 'lib/store.js', 'jobs/invoice.js']) {
    fs.mkdirSync(path.dirname(path.join(target, name)), { recursive: true });
    fs.copyFileSync(path.join(source, name), path.join(target, name));
  }
  if (fs.existsSync(path.join(source, 'dist'))) {
    fs.cpSync(path.join(source, 'dist'), path.join(target, 'dist'), { recursive: true });
  }
}
function runCase(source, scenario, command = 'jobs/invoice.js') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'invoice-case-'));
  try {
    copyRuntime(source, dir);
    fs.mkdirSync(path.join(dir, 'data'));
    const orders = path.join(dir, 'data/orders.json');
    const invoices = path.join(dir, scenario.invoicesMissingParent ? 'absent/invoices.json' : 'data/invoices.json');
    if (!scenario.omitOrders) fs.writeFileSync(orders, scenario.corruptOrders ? '{broken' : JSON.stringify(scenario.orders || [], null, 2));
    if (!scenario.omitInvoices) fs.writeFileSync(invoices, JSON.stringify(scenario.invoices || [], null, 2));
    const env = { ...process.env };
    delete env.API_KEY;
    delete env.ORDERS_DB;
    delete env.INVOICES_DB;
    if (!scenario.defaultPaths) {
      env.ORDERS_DB = scenario.relativeOverrides ? 'data/orders.json' : orders;
      env.INVOICES_DB = scenario.relativeOverrides ? 'data/invoices.json' : invoices;
    }
    const observations = [];
    for (let i = 0; i < (scenario.repeats || 1); i++) {
      const result = cp.spawnSync(process.execPath, [path.join(dir, command)], { cwd: dir, env, encoding: 'utf8' });
      if (result.error || result.signal) throw new Error('Scenario process failed to execute');
      // Runtime-native stack paths are not an oracle; preserve exception class/code only.
      const errorName = result.stderr.match(/(?:^|\n)(SyntaxError|TypeError|Error):/)?.[1] || null;
      const errorCode = result.stderr.match(/code: ['"]([^'"]+)['"]/)?.[1] || null;
      if (result.status !== 0 && !errorName) throw new Error('Unclassified scenario error');
      observations.push({
        exit: result.status, stdout: result.stdout, stderr: result.status === 0 ? result.stderr : null, errorName, errorCode,
        orders: fs.existsSync(orders) ? fs.readFileSync(orders, 'utf8') : null,
        invoices: fs.existsSync(invoices) ? fs.readFileSync(invoices, 'utf8') : null
      });
    }
    return observations;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
module.exports = { cases, runCase, copyRuntime };
