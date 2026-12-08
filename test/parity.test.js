// Black-box parity harness. Runs against the legacy service by default.
// After migration, point it at the new implementation without changing the tests:
//   SERVER_CMD="node dist/server.js" JOB_CMD="node dist/jobs/invoice.js" npm test
var test = require('node:test');
var assert = require('node:assert');
var cp = require('child_process');
var fs = require('fs');
var os = require('os');
var path = require('path');

var ROOT = path.join(__dirname, '..');
var SERVER_CMD = (process.env.SERVER_CMD || 'node server.js').split(' ');
var JOB_CMD = (process.env.JOB_CMD || 'node jobs/invoice.js').split(' ');
var API_KEY = process.env.API_KEY_UNDER_TEST || 'DEMO-ONLY-NOT-A-REAL-SECRET';
var PORT = 3900 + Math.floor(Math.random() * 90);
var BASE = 'http://127.0.0.1:' + PORT;

var dir = fs.mkdtempSync(path.join(os.tmpdir(), 'orders-'));
var env = Object.assign({}, process.env, {
  PORT: String(PORT),
  ORDERS_DB: path.join(dir, 'orders.json'),
  INVOICES_DB: path.join(dir, 'invoices.json'),
  API_KEY: API_KEY
});
fs.writeFileSync(env.ORDERS_DB, '[]');
fs.writeFileSync(env.INVOICES_DB, '[]');

var server;

function runJob() {
  cp.execFileSync(JOB_CMD[0], JOB_CMD.slice(1), { cwd: ROOT, env: env });
  return JSON.parse(fs.readFileSync(env.INVOICES_DB, 'utf8'));
}

async function call(method, p, body, key) {
  var headers = { 'content-type': 'application/json' };
  if (key) headers['x-api-key'] = key;
  var r = await fetch(BASE + p, { method: method, headers: headers, body: body ? JSON.stringify(body) : undefined });
  var text = await r.text();
  return { status: r.status, body: text ? JSON.parse(text) : null };
}

test.before(async function () {
  server = cp.spawn(SERVER_CMD[0], SERVER_CMD.slice(1), { cwd: ROOT, env: env, stdio: 'ignore' });
  for (var i = 0; i < 50; i++) {
    try { var r = await fetch(BASE + '/health'); if (r.ok) return; } catch (e) {}
    await new Promise(function (res) { setTimeout(res, 100); });
  }
  throw new Error('server did not start');
});

test.after(function () { server.kill(); });

test('places an order as open, not held, not invoiced', async function () {
  var r = await call('POST', '/orders', { customer: 'Acme', lines: [{ sku: 'A', qty: 3, price: 19.99 }] });
  assert.strictEqual(r.status, 201);
  assert.match(r.body.id, /^ORD-\d+$/);
  assert.strictEqual(r.body.status, 'open');
  assert.strictEqual(r.body.hold, false);
  assert.strictEqual(r.body.invoiced, false);
});

test('hold and release require the API key', async function () {
  var r = await call('POST', '/orders/ORD-1001/hold');
  assert.strictEqual(r.status, 401);
});

test('invoice job skips held orders until released', async function () {
  var big = await call('POST', '/orders', { customer: 'Birch', lines: [{ sku: 'B', qty: 2, price: 600 }] });
  var held = await call('POST', '/orders/' + big.body.id + '/hold', null, API_KEY);
  assert.strictEqual(held.body.hold, true);

  var invoices = runJob();
  assert.ok(!invoices.some(function (i) { return i.orderId === big.body.id; }), 'held order must not be invoiced');

  await call('POST', '/orders/' + big.body.id + '/release', null, API_KEY);
  invoices = runJob();
  var inv = invoices.find(function (i) { return i.orderId === big.body.id; });
  assert.ok(inv, 'released order is invoiced on the next run');
});

test('invoice totals match finance rules', function () {
  var invoices = JSON.parse(fs.readFileSync(env.INVOICES_DB, 'utf8'));
  var small = invoices.find(function (i) { return i.subtotal === 59.97; });
  assert.deepStrictEqual([small.tax, small.total], [4.8, 64.77]);
  var big = invoices.find(function (i) { return i.subtotal === 1140; });
  assert.deepStrictEqual([big.tax, big.total], [91.2, 1231.2]);
});

test('an invoiced order cannot be put on hold', async function () {
  var list = await call('GET', '/orders');
  var done = list.body.find(function (o) { return o.invoiced; });
  var r = await call('POST', '/orders/' + done.id + '/hold', null, API_KEY);
  assert.strictEqual(r.status, 409);
});
