const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const build = path.join(root, 'dist');
const job = path.join(build, 'jobs/invoice.js');
const read = file => fs.readFileSync(file, 'utf8');
const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value));
const order = (id, price, options = {}) => ({
  id, status: 'open', hold: false, invoiced: false, lines: [{ qty: 1, price }], ...options
});

function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(tmpdir(), 'orders-pilot-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const orders = path.join(dir, 'orders.json');
  const invoices = path.join(dir, 'invoices.json');
  function run(vars = {}, cli = false) {
    const result = spawnSync(cli ? 'npm' : process.execPath,
      cli ? ['run', 'invoice', '--silent'] : [job], {
        cwd: cli ? root : dir, timeout: 10000, encoding: 'utf8',
        env: { PATH: process.env.PATH, HOME: dir, npm_config_offline: 'true',
          ORDERS_DB: orders, INVOICES_DB: invoices, TAX_RATE: '0.08', ...vars }
      });
    assert.ifError(result.error);
    assert.equal(result.signal, null);
    return result;
  }
  return { dir, orders, invoices, run };
}

function success(result, count) {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
  assert.equal(result.stdout, 'invoiced ' + count + ' orders\n');
}

function failure(result, reason) {
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, reason);
  assert.equal(result.stdout, '');
}

test('T1/T2: strict threshold, exact bytes, flags and repeat CLI', t => {
  const { orders, invoices, run } = sandbox(t);
  const input = [order('ORD-1001', 1000), order('ORD-1002', 1000.01)];
  save(orders, input);
  save(invoices, []);
  success(run({}, true), 2);
  const bytes = read(invoices);
  const rows = JSON.parse(bytes);
  t.diagnostic('Observed invoices ' + JSON.stringify(rows));
  assert.equal(rows[0].total, 1080, 'T1: no discount at exactly 1000.00');
  assert.deepEqual(rows, [
    { orderId: 'ORD-1001', subtotal: 1000, tax: 80, total: 1080 },
    { orderId: 'ORD-1002', subtotal: 950.01, tax: 76, total: 1026.01 }
  ]);
  // Digest of the pinned CLI output, captured before the migration.
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '42f2ffc5f490faf0a5d1d2ed4647edbd2abebe96a8b2e9a1f7d3450b294cce34');
  const marked = JSON.stringify(input.map(o => ({ ...o, invoiced: true })), null, 2);
  assert.equal(read(orders), marked);
  success(run({}, true), 0);
  assert.equal(read(invoices), bytes);
  assert.equal(read(orders), marked);
});

test('line rounding, separate tax base, separate total rounding and empty lines', t => {
  const { orders, invoices, run } = sandbox(t);
  save(orders, [
    order('lines', 0, { lines: [{ qty: 1, price: 0.006 }, { qty: 1, price: 0.006 }] }),
    order('tax', 1000.33), order('total', 1000.70), order('empty', 0, { lines: [] })
  ]);
  success(run(), 4);
  assert.deepEqual(JSON.parse(read(invoices)), [
    { orderId: 'lines', subtotal: 0.02, tax: 0, total: 0.02 },
    { orderId: 'tax', subtotal: 950.31, tax: 76.03, total: 1026.34 },
    { orderId: 'total', subtotal: 950.67, tax: 76.05, total: 1026.71 },
    { orderId: 'empty', subtotal: 0, tax: 0, total: 0 }
  ]);
});

test('eligibility depends on order flags, with existing invoices and later release', t => {
  const { orders, invoices, run } = sandbox(t);
  const input = [order('held', 5, { hold: true }), order('closed', 2, { status: 'closed' }),
    order('billed', 1, { invoiced: true }), order('again', 10),
    { id: 'missing-flags', status: 'open', lines: [{ qty: 3, price: 2 }] }];
  const old = { orderId: 'again', subtotal: 1, tax: 0.08, total: 1.08 };
  save(orders, input);
  save(invoices, [old]);
  success(run(), 2);
  input[3].invoiced = input[4].invoiced = true;
  assert.deepEqual(JSON.parse(read(orders)), input);
  const first = [old, { orderId: 'again', subtotal: 10, tax: 0.8, total: 10.8 },
    { orderId: 'missing-flags', subtotal: 6, tax: 0.48, total: 6.48 }];
  assert.deepEqual(JSON.parse(read(invoices)), first);
  input[0].hold = false;
  save(orders, input);
  success(run(), 1);
  assert.deepEqual(JSON.parse(read(invoices)), [...first,
    { orderId: 'held', subtotal: 5, tax: 0.4, total: 5.4 }]);
  input[0].invoiced = true;
  assert.deepEqual(JSON.parse(read(orders)), input);
});

test('missing files load empty and both stores are written on a zero-count run', t => {
  const { orders, invoices, run } = sandbox(t);
  success(run(), 0);
  assert.equal(read(orders), '[]');
  assert.equal(read(invoices), '[]');
});

test('bad JSON or a calculation failure writes neither store', t => {
  const { orders, invoices, run } = sandbox(t);
  for (const [a, b, reason] of [
    ['{', '[]', /SyntaxError/], [JSON.stringify([order('ok', 5)]), '{', /SyntaxError/],
    [JSON.stringify([order('ok', 5), order('bad', 2, { lines: {} })]), '[]', /TypeError/]
  ]) {
    fs.writeFileSync(orders, a);
    fs.writeFileSync(invoices, b);
    failure(run(), reason);
    assert.equal(read(orders), a);
    assert.equal(read(invoices), b);
  }
});

test('failed second write leaves the order marked and prints no count', t => {
  const { dir, orders, run } = sandbox(t);
  save(orders, [order('partial', 5)]);
  const missing = path.join(dir, 'absent', 'invoices.json');
  failure(run({ INVOICES_DB: missing }), /ENOENT/);
  assert.equal(fs.existsSync(missing), false);
  assert.deepEqual(JSON.parse(read(orders)), [order('partial', 5, { invoiced: true })]);
});

test('ID generation starts above 1000 and skips gaps', () => {
  const { nextId } = require(path.join(build, 'lib/store.js'));
  assert.equal(nextId([]), 'ORD-1001');
  assert.equal(nextId([{ id: 'ORD-1045' }, { id: 'ORD-1001' }]), 'ORD-1046');
  assert.equal(nextId([{ id: 'OTHER-1099x' }]), 'ORD-1100');
});

test('default paths point to application data even when launched from another directory', t => {
  const { dir } = sandbox(t);
  const app = path.join(dir, 'app');
  const data = path.join(app, 'data');
  fs.mkdirSync(data, { recursive: true });
  fs.cpSync(build, path.join(app, 'dist'), { recursive: true });
  save(path.join(data, 'orders.json'), [order('default', 10)]);
  const result = spawnSync(process.execPath, [path.join(app, 'dist/jobs/invoice.js')], {
    cwd: dir, env: {}, encoding: 'utf8', timeout: 5000
  });
  success(result, 1);
  assert.equal(JSON.parse(read(path.join(data, 'orders.json')))[0].invoiced, true);
  assert.deepEqual(JSON.parse(read(path.join(data, 'invoices.json'))),
    [{ orderId: 'default', subtotal: 10, tax: 0.8, total: 10.8 }]);
});

test('external tax rate including zero and rejection of invalid configuration', t => {
  const { orders, invoices, run } = sandbox(t);
  save(orders, [order('tax-free', 10)]);
  failure(run({ TAX_RATE: 'invalid' }), /TAX_RATE/);
  assert.equal(fs.existsSync(invoices), false);
  assert.equal(JSON.parse(read(orders))[0].invoiced, false);
  success(run({ TAX_RATE: '0' }), 1);
  assert.deepEqual(JSON.parse(read(invoices)),
    [{ orderId: 'tax-free', subtotal: 10, tax: 0, total: 10 }]);
});
