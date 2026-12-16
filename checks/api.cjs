const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'orders-api-'));
const file = process.env.ORDERS_DB = path.join(dir, 'orders.json');
const ledger = process.env.INVOICES_DB = path.join(dir, 'invoices.json');
const key = process.env.API_KEY = randomUUID();
process.env.TAX_RATE = '0.08';
const server = require('../dist/server.js');
const first = { id: 'ORD-1001', status: 'open', lines: [{ qty: 1, price: 1000 }], hold: false, invoiced: false };
const done = { ...first, id: 'ORD-1010', invoiced: true };
const read = p => fs.readFileSync(p, 'utf8');
const rows = () => JSON.parse(read(file));
let base;
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port;
});
after(async () => {
  await new Promise(resolve => server.close(resolve));
  fs.rmSync(dir, { recursive: true });
});
beforeEach(() => {
  // Compact input makes even an unnecessary rewrite observable.
  fs.writeFileSync(file, JSON.stringify([first, done]));
  fs.writeFileSync(ledger, '[]');
});

async function request(method, url, status, body, token) {
  const previous = [read(file), read(ledger)];
  const res = await fetch(base + url, { method, body, headers: token ? { 'x-api-key': token } : {} });
  assert.equal(res.status, status, method + ' ' + url);
  if (status >= 400 || method === 'GET') assert.deepEqual([read(file), read(ledger)], previous);
  const raw = await res.text();
  if (url.startsWith('/static/')) return raw;
  assert.equal(res.headers.get('content-type'), 'application/json');
  const result = JSON.parse(raw);
  if (status >= 400) assert.deepEqual(result, { error: {
    400: 'bad json', 401: 'unauthorized', 404: 'order not found', 409: 'already invoiced',
  }[status] });
  return result;
}

test('health ignores method, query and broken storage, static responses preserve bytes', async () => {
  fs.writeFileSync(file, '{');
  assert.deepEqual(await request('POST', '/health?q', 200), { ok: true, version: '1.4.2' });
  assert.equal(await request('GET', '/static/admin.html?q', 200), read('public/admin.html'));
  assert.equal(await request('POST', '/static/missing', 404), 'not found');
});

test('list order, first exact match, repeated separators and 404 precedence', async () => {
  fs.writeFileSync(file, JSON.stringify([first, done, { ...first, hold: true }]));
  assert.deepEqual(await request('GET', '/orders/?q', 200), rows());
  assert.deepEqual(await request('GET', '//orders//ORD-1001/?q', 200), first);
  await request('GET', '/orders/ord-1001', 404);
  await request('POST', '/orders/missing/other', 404);
  for (const route of ['/health/', '/Orders', '/orders/ORD-1001/other']) {
    const result = await fetch(base + route);
    assert.equal(result.status, 404);
    assert.deepEqual(await result.json(), { error: 'not found' });
  }
});

test('creation overrides state, uses max suffix and persists before responding', async () => {
  const previous = [first, { ...done, id: 'X-1042tail' }];
  fs.writeFileSync(file, JSON.stringify(previous));
  const created = await request('POST', '/orders', 201, JSON.stringify({
    ...done, customer: 'A', hold: true, status: 'closed', createdAt: 'ignored', extra: 1,
  }));
  assert.equal(new Date(created.createdAt).toISOString(), created.createdAt);
  assert.deepEqual(created, { ...first, id: 'ORD-1043', customer: 'A', createdAt: created.createdAt });
  assert.equal(read(file), JSON.stringify([...previous, created], null, 2));
  assert.deepEqual(await request('GET', '/orders/ORD-1043', 200), created);
});

test('malformed or null JSON fails, empty, falsy and nonstandard lines retain compatibility', async () => {
  for (const raw of ['{', 'null', ' ']) await request('POST', '/orders', 400, raw);
  for (const raw of ['', '{}', 'false', '{"lines":0}', '{"lines":null}']) {
    const created = await request('POST', '/orders', 201, raw);
    assert.deepEqual(created.lines, []);
    assert.ok(!Object.hasOwn(created, 'customer'));
    assert.deepEqual(rows().at(-1), created);
  }
  for (const lines of [{ unexpected: 1 }, [{ price: 5 }], [{ qty: '2', price: 7 }]]) {
    const created = await request('POST', '/orders', 201, JSON.stringify({ lines }));
    assert.deepEqual(created.lines, lines);
    assert.deepEqual(rows().at(-1), created);
  }
});

test('both actions look up before auth and reject missing and incorrect keys before conflict', async () => {
  for (const action of ['hold', 'release']) {
    await request('POST', '/orders/missing/' + action, 404);
    for (const token of [undefined, 'wrong']) {
      for (const order of [first, done]) await request('POST', '/orders/' + order.id + '/' + action, 401, undefined, token);
    }
  }
  await request('POST', '/orders/ORD-1010/hold', 409, undefined, key);
});

test('repeated hold, skipped run, release, billing, conflict and repeated release', async () => {
  const act = (action, status) => request('POST', '/orders//ORD-1001/' + action + '/extra?q', status, undefined, key);
  function run(count) {
    const r = spawnSync(process.execPath, ['dist/jobs/invoice.js'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout, 'invoiced ' + count + ' orders\n');
  }
  for (let i = 0; i < 2; i++) assert.deepEqual(await act('hold', 200), { ...first, hold: true });
  run(0);
  assert.equal(read(ledger), '[]');
  assert.deepEqual(await act('release', 200), first);
  run(1);
  const billed = { ...first, invoiced: true };
  assert.deepEqual(rows(), [billed, done]);
  await act('hold', 409);
  for (let i = 0; i < 2; i++) assert.deepEqual(await act('release', 200), billed);
  run(0);
  assert.deepEqual(JSON.parse(read(ledger)), [{ orderId: first.id, subtotal: 1000, tax: 80, total: 1080 }]);
});

test('API requires a key and validates port configuration at startup', () => {
  for (const [API_KEY, PORT, message] of [['', '0', /API_KEY/], [key, '65536', /PORT/]]) {
    const r = spawnSync(process.execPath, ['dist/server.js'], {
      env: { ...process.env, API_KEY, PORT }, encoding: 'utf8', timeout: 3000,
    });
    assert.equal(r.status, 1);
    assert.match(r.stderr, message);
  }
});
