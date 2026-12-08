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
    const app = path.join(dir, 'app');
    const cwd = path.join(dir, 'caller');
    copyRuntime(source, app);
    fs.mkdirSync(path.join(app, 'data'));
    fs.mkdirSync(path.join(cwd, 'fixtures'), { recursive: true });
    fs.mkdirSync(path.join(cwd, 'data'));
    const decoyOrders = JSON.stringify([{id:'DECOY',status:'closed',lines:[]}], null, 2);
    const decoyInvoices = JSON.stringify([{orderId:'DECOY',subtotal:0,tax:0,total:0}], null, 2);
    for (const base of [app, cwd]) {
      fs.writeFileSync(path.join(base, 'data/orders.json'), decoyOrders);
      fs.writeFileSync(path.join(base, 'data/invoices.json'), decoyInvoices);
    }
    const orders = path.join(scenario.defaultPaths ? app : cwd, scenario.defaultPaths ? 'data/orders.json' : 'fixtures/orders.json');
    const invoices = path.join(scenario.defaultPaths ? app : cwd, scenario.invoicesMissingParent ? 'absent/invoices.json' : scenario.defaultPaths ? 'data/invoices.json' : 'fixtures/invoices.json');
    if (!scenario.omitOrders) fs.writeFileSync(orders, scenario.corruptOrders ? '{broken' : JSON.stringify(scenario.orders || [], null, 2));
    if (!scenario.omitInvoices) fs.writeFileSync(invoices, JSON.stringify(scenario.invoices || [], null, 2));
    const env = { ...process.env };
    delete env.API_KEY;
    delete env.ORDERS_DB;
    delete env.INVOICES_DB;
    if (!scenario.defaultPaths) {
      env.ORDERS_DB = scenario.relativeOverrides ? 'fixtures/orders.json' : orders;
      env.INVOICES_DB = scenario.relativeOverrides ? 'fixtures/invoices.json' : invoices;
    }
    const observations = [];
    for (let i = 0; i < (scenario.repeats || 1); i++) {
      const result = cp.spawnSync(process.execPath, [path.join(app, command)], { cwd, env, encoding: 'utf8' });
      if (result.error || result.signal) throw new Error('Scenario process failed to execute');
      // Runtime-native stack paths are not an oracle; preserve exception class/code only.
      const errorName = result.stderr.match(/(?:^|\n)(SyntaxError|TypeError|Error):/)?.[1] || null;
      const errorCode = result.stderr.match(/code: ['"]([^'"]+)['"]/)?.[1] || null;
      if (result.status !== 0 && !errorName) throw new Error('Unclassified scenario error');
      observations.push({
        exit: result.status, stdout: result.stdout, stderr: result.status === 0 ? result.stderr : null, errorName, errorCode,
        orders: fs.existsSync(orders) ? fs.readFileSync(orders, 'utf8') : null,
        invoices: fs.existsSync(invoices) ? fs.readFileSync(invoices, 'utf8') : null,
        defaultOrders: scenario.defaultPaths ? null : fs.readFileSync(path.join(app, 'data/orders.json'), 'utf8'),
        defaultInvoices: scenario.defaultPaths ? null : fs.readFileSync(path.join(app, 'data/invoices.json'), 'utf8'),
        callerOrders: fs.readFileSync(path.join(cwd, 'data/orders.json'), 'utf8'),
        callerInvoices: fs.readFileSync(path.join(cwd, 'data/invoices.json'), 'utf8')
      });
    }
    return observations;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
module.exports = { cases, runCase, copyRuntime };
