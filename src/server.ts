import express = require('express');
import http = require('node:http');
import fs = require('node:fs');
import path = require('node:path');
import url = require('node:url');
import config = require('./config');
import store = require('./lib/store');
import { validateOrder } from './validation';

const app = express();
app.disable('x-powered-by');
const MAX_BODY = 1_048_576;
function send(res: http.ServerResponse, code: number, value: unknown): void {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(value));
}
function body(req: http.IncomingMessage): Promise<{ tooLarge: true } | { tooLarge: false; text: string }> {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    let chunks: Buffer[] = [];
    let settled = false;
    req.on('data', (chunk: Buffer) => {
      if (settled) return;
      bytes += chunk.length;
      if (bytes > MAX_BODY) { settled = true; chunks = []; resolve({ tooLarge: true }); }
      else chunks.push(chunk);
    });
    req.on('end', () => { if (!settled) { settled = true; resolve({ tooLarge: false, text: Buffer.concat(chunks).toString('utf8') }); } });
    req.on('error', () => { if (!settled) { settled = true; reject(new Error('request failed')); } });
    req.on('aborted', () => { if (!settled) { settled = true; reject(new Error('request aborted')); } });
  });
}
app.use(async (req, res) => {
  try {
    const pathname = url.parse(req.url).pathname || '';
    const parts = pathname.split('/').filter(Boolean);
    if (parts[0] === 'static') {
      let decoded: string;
      try { decoded = decodeURIComponent(pathname); } catch { res.writeHead(404); res.end('not found'); return; }
      if (decoded !== '/static/admin.html') { res.writeHead(404); res.end('not found'); return; }
      try {
        const assetRoot = path.join(__dirname, '..', 'public');
        const assetPath = path.join(assetRoot, 'admin.html');
        const [rootInfo, fileInfo] = await Promise.all([fs.promises.lstat(assetRoot), fs.promises.lstat(assetPath)]);
        if (!rootInfo.isDirectory() || rootInfo.isSymbolicLink() || !fileInfo.isFile() || fileInfo.isSymbolicLink()) throw new Error('asset unavailable');
        const [realRoot, realAsset] = await Promise.all([fs.promises.realpath(assetRoot), fs.promises.realpath(assetPath)]);
        if (realRoot !== path.resolve(assetRoot) || realAsset !== path.join(realRoot, 'admin.html')) throw new Error('asset unavailable');
        const asset = await fs.promises.readFile(assetPath);
        res.writeHead(200); res.end(asset);
      } catch { res.writeHead(404); res.end('not found'); }
      return;
    }
    if (pathname === '/health') { send(res, 200, { ok: true, version: '1.4.2' }); return; }
    if (parts[0] !== 'orders') { send(res, 404, { error: 'not found' }); return; }
    const orders = store.loadOrders();
    if (req.method === 'GET' && parts.length === 1) { send(res, 200, orders); return; }
    if (req.method === 'POST' && parts.length === 1) {
      const input = await body(req);
      if (req.aborted || res.destroyed) return;
      if (input.tooLarge) { send(res, 413, { error: 'payload too large' }); return; }
      let parsed: unknown;
      try { parsed = input.text ? JSON.parse(input.text) : {}; } catch { send(res, 400, { error: 'bad json' }); return; }
      const valid = validateOrder(parsed);
      if (!valid) { send(res, 400, { error: 'invalid order' }); return; }
      const order = { id: store.nextId(orders), customer: valid.customer, lines: valid.lines,
        status: 'open', hold: false, invoiced: false, createdAt: new Date().toISOString() };
      orders.push(order);
      store.saveOrders(orders);
      send(res, 201, order); return;
    }
    const order = orders.find(o => o.id === parts[1]);
    if (!order) { send(res, 404, { error: 'order not found' }); return; }
    if (req.method === 'GET' && parts.length === 2) { send(res, 200, order); return; }
    if (req.method === 'POST' && (parts[2] === 'hold' || parts[2] === 'release')) {
      const key = config.apiKey;
      if (!key || req.headers['x-api-key'] !== key) { send(res, 401, { error: 'unauthorized' }); return; }
      if (parts[2] === 'hold' && order.invoiced) { send(res, 409, { error: 'already invoiced' }); return; }
      order.hold = parts[2] === 'hold'; store.saveOrders(orders); send(res, 200, order); return;
    }
    send(res, 404, { error: 'not found' });
  } catch {
    if (!res.headersSent && !res.destroyed) send(res, 500, { error: 'internal error' });
    else if (!res.writableEnded) res.end();
  }
});
const instance = http.createServer(app);
const originalListen = instance.listen;
// Import remains side-effect-free, but every route to binding a socket requires a key.
instance.listen = function (this: typeof instance, ...args: unknown[]) {
  if (!config.apiKey) throw new Error('API_KEY is required');
  return Reflect.apply(originalListen, this, args) as typeof instance;
} as typeof instance.listen;
const server = Object.assign(instance, {
  start(): http.Server {
    if (!config.apiKey) { process.stderr.write('configuration error: API_KEY is required\n'); process.exitCode = 1; return instance; }
    return instance.listen(config.port, () => console.log('orders listening on ' + config.port));
  }
});
if (require.main === module) server.start();
export = server;
