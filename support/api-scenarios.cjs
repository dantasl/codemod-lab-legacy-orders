'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const cp = require('node:child_process');
const http = require('node:http');
const { copyRuntime } = require('./invoice-scenarios.cjs');
const normalize = s => s.replace(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z/g, '<generated ISO timestamp>');
async function launch(source, options = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'api-case-'));
  const app = path.join(dir, 'app');
  const cwd = path.join(dir, 'caller');
  copyRuntime(source, app);
  fs.copyFileSync(path.join(source, 'server.js'), path.join(app, 'server.js'));
  fs.mkdirSync(path.join(app, 'public'));
  fs.copyFileSync(path.join(source, 'public/admin.html'), path.join(app, 'public/admin.html'));
  if (fs.existsSync(path.join(source, 'node_modules'))) fs.symlinkSync(path.join(source, 'node_modules'), path.join(app, 'node_modules'), 'dir');
  fs.mkdirSync(path.join(app, 'data'));
  fs.mkdirSync(path.join(cwd, 'fixtures'), { recursive: true });
  const orders = path.join(options.defaultPaths ? app : cwd, options.defaultPaths ? 'data/orders.json' : 'fixtures/orders.json');
  const invoices = path.join(options.defaultPaths ? app : cwd, options.defaultPaths ? 'data/invoices.json' : 'fixtures/invoices.json');
  fs.writeFileSync(orders, options.ordersText ?? '[]');
  fs.writeFileSync(invoices, '[]');
  const env = { ...process.env, API_KEY: options.key };
  delete env.ORDERS_DB; delete env.INVOICES_DB;
  if (!options.defaultPaths) {
    env.ORDERS_DB = options.relativeOverrides ? 'fixtures/orders.json' : orders;
    env.INVOICES_DB = options.relativeOverrides ? 'fixtures/invoices.json' : invoices;
  }
  const entry = path.join(app, options.entry || 'server.js');
  const failSave = options.failSave ? `require(${JSON.stringify(path.join(app,'dist/lib/store.js'))}).saveOrders=()=>{throw new Error('test storage failure')};` : '';
  const code = `${failSave}const s=require(${JSON.stringify(entry)});s.listen(0,'127.0.0.1',()=>console.log('__PORT__'+s.address().port));`;
  const child = cp.spawn(process.execPath, ['-e', code], { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let stderr = ''; child.stderr.on('data', x => { stderr += x; });
  try {
    const port = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Isolated server did not listen')), 5000);
      child.once('exit', () => { clearTimeout(timer); reject(new Error('Isolated server exited before readiness')); });
      let stdout = '';
      child.stdout.on('data', x => { stdout += x; const m = stdout.match(/__PORT__(\d+)/); if (m) { clearTimeout(timer); resolve(Number(m[1])); } });
    });
    return { app, cwd, port, orders, invoices, child, getStderr: () => stderr,
      request(method, requestPath, body, key, contentType = 'application/json') {
        return new Promise((resolve, reject) => {
          const headers = {}; if (key !== undefined) headers['x-api-key'] = key; if (contentType) headers['content-type'] = contentType;
          const req = http.request({ host:'127.0.0.1', port, path:requestPath, method, headers }, res => {
            let text = ''; res.setEncoding('utf8'); res.on('data', c => { text += c; });
            res.on('end', () => resolve({ status:res.statusCode, type:res.headers['content-type'] || null, text }));
          });
          req.setTimeout(5000, () => req.destroy(new Error('Request timeout'))); req.on('error', reject);
          req.end(body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body));
        });
      },
      async close() { if (child.exitCode === null) { child.kill(); await new Promise(resolve => child.once('exit', resolve)); } fs.rmSync(dir, { recursive:true, force:true }); }
    };
  } catch (e) { child.kill(); fs.rmSync(dir, { recursive:true, force:true }); throw e; }
}
async function observe(source, key, entry = 'server.js') {
  const s = await launch(source, {key,entry});
  try {
    const steps = [
      ['GET','/health'], ['POST','/health'], ['HEAD','/health'], ['GET','/health/'], ['GET','/nope'],
      ['GET','/orders?unused=1'], ['GET','/orders/ORD-9999'],
      ['POST','/orders',{customer:' Acme ',lines:[{sku:'A',qty:1.5,price:3.25,extra:'retain'}],ignored:true}],
      ['GET','/orders//ORD-1001/?q=ignored'], ['GET','/orders/ORD%2D1001'],
      ['POST','/orders/ORD-9999/hold',undefined,undefined], ['POST','/orders/ORD-1001/hold'],
      ['POST','/orders/ORD-1001/hold',undefined,key], ['POST','/orders/ORD-1001/hold/tail',undefined,key],
      ['POST','/orders/ORD-1001/release',undefined,key], ['PUT','/orders/ORD-1001'],
      ['GET','/orders/ORD-1001/extra'], ['POST','/orders/ORD-1001/nope',undefined,key],
      ['POST','/orders','{broken'], ['GET','/static/admin.html'], ['GET','/orders']
    ];
    const responses = [];
    for (const args of steps) { const response = await s.request(...args); responses.push({...response,text:normalize(response.text)}); }
    return { responses, orders:normalize(fs.readFileSync(s.orders,'utf8')), invoices:fs.readFileSync(s.invoices,'utf8'), stderr:s.getStderr() };
  } finally { await s.close(); }
}
module.exports = {launch, observe, normalize};
