import express = require('express');
import { createServer } from 'node:http';
import { readFile } from 'node:fs';
import { resolve } from 'node:path';
import { serviceConfig } from './config';
import { nextId, orders } from './lib/store';

const { apiKey, port } = serviceConfig();
const app = express();
app.disable('x-powered-by');
app.enable('strict routing');
app.enable('case sensitive routing');

function json(res: express.Response, status: number, body: unknown): void {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function validLine(value: unknown): boolean {
  return typeof value === 'object' && value !== null &&
    'qty' in value && Number.isFinite(value.qty) &&
    'price' in value && Number.isFinite(value.price);
}

async function readOrder(req: express.Request) {
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) raw += chunk;
  const value: unknown = raw ? JSON.parse(raw) : {};
  if (value === null) throw new Error('bad json');
  // Non-null primitives have no order fields. Preserve the legacy empty order.
  const input = typeof value === 'object' ? value : {};
  const customer = 'customer' in input ? input.customer : undefined;
  const lines = ('lines' in input && input.lines) || [];
  // Clients historically supplied arbitrary JSON. Only report shape violations
  // until a narrower input contract is agreed. Never log request data.
  if ((customer !== undefined && typeof customer !== 'string') ||
      !Array.isArray(lines) || !lines.every(validLine)) {
    console.warn('Order accepted with nonstandard customer or line fields');
  }
  return { customer, lines };
}

app.all('/health', (_req, res) => json(res, 200, { ok: true, version: '1.4.2' }));

app.all(/^\/+static(?:\/|$)/, (req, res) => {
  const missing = () => res.status(404).end('not found');
  // Only the bundled asset is public. Never resolve filesystem paths from input.
  try {
    if (decodeURIComponent(req.path.slice(req.path.indexOf('static') + 6)).replace(/^\/+/, '') !== 'admin.html') {
      return missing();
    }
  } catch {
    return missing();
  }
  readFile(resolve(__dirname, '../public/admin.html'), (err, data) => {
    if (err) missing();
    else res.end(data);
  });
});

// Keep IDs raw and ignore empty segments. Express parameters would decode IDs
// and automatic GET/HEAD matching would change the method contract.
app.all(/^\/+orders(?:\/|$)/, async (req, res) => {
  const parts = req.path.split('/').filter(Boolean);
  const rows = orders.load();
  if (parts.length === 1 && req.method === 'GET') return json(res, 200, rows);
  if (parts.length === 1 && req.method === 'POST') {
    try {
      const fields = await readOrder(req);
      const order = {
        id: nextId(rows), ...fields, status: 'open', hold: false, invoiced: false,
        createdAt: new Date().toISOString(),
      };
      orders.save([...rows, order]);
      return json(res, 201, order);
    } catch {
      // The original creation callback also reports synchronous save errors here.
      return json(res, 400, { error: 'bad json' });
    }
  }

  const order = rows.find(row => row.id === parts[1]);
  if (!order) return json(res, 404, { error: 'order not found' });
  if (req.method === 'GET' && parts.length === 2) return json(res, 200, order);

  const action = parts[2];
  if (req.method === 'POST' && (action === 'hold' || action === 'release')) {
    if (req.headers['x-api-key'] !== apiKey) return json(res, 401, { error: 'unauthorized' });
    if (action === 'hold' && order.invoiced) return json(res, 409, { error: 'already invoiced' });
    order.hold = action === 'hold';
    orders.save(rows);
    return json(res, 200, order);
  }
  json(res, 404, { error: 'not found' });
});

app.use((_req, res) => json(res, 404, { error: 'not found' }));

const server = createServer(app);
if (require.main === module) {
  server.listen(port, () => console.log('orders listening on ' + port));
}
export = server;
