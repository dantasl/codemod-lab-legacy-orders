// Order entry service. Written 2016, last touched 2019.
var http = require('http');
var fs = require('fs');
var path = require('path');
var url = require('url');
var config = require('./config');
var store = require('./lib/store');

function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

function readBody(req, cb) {
  var data = '';
  req.on('data', function (c) { data += c; });
  req.on('end', function () {
    try { cb(null, data ? JSON.parse(data) : {}); } catch (e) { cb(e); }
  });
}

function findOrder(orders, id) {
  for (var i = 0; i < orders.length; i++) { if (orders[i].id === id) return orders[i]; }
  return null;
}

var server = http.createServer(function (req, res) {
  var u = url.parse(req.url, true);
  var parts = u.pathname.split('/').filter(function (p) { return p; });

  // old admin screen assets
  if (parts[0] === 'static') {
    var file = path.join(__dirname, 'public', decodeURIComponent(u.pathname.replace('/static/', '')));
    fs.readFile(file, function (err, buf) {
      if (err) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200);
      res.end(buf);
    });
    return;
  }

  if (u.pathname === '/health') return send(res, 200, { ok: true, version: '1.4.2' });

  if (parts[0] !== 'orders') return send(res, 404, { error: 'not found' });

  var orders = store.loadOrders();

  if (req.method === 'GET' && parts.length === 1) return send(res, 200, orders);

  if (req.method === 'POST' && parts.length === 1) {
    return readBody(req, function (err, body) {
      if (err) return send(res, 400, { error: 'bad json' });
      var order = {
        id: store.nextId(orders),
        customer: body.customer,
        lines: body.lines || [],
        status: 'open',
        hold: false,
        invoiced: false,
        createdAt: new Date().toISOString()
      };
      orders.push(order);
      store.saveOrders(orders);
      send(res, 201, order);
    });
  }

  var order = findOrder(orders, parts[1]);
  if (!order) return send(res, 404, { error: 'order not found' });

  if (req.method === 'GET' && parts.length === 2) return send(res, 200, order);

  if (req.method === 'POST' && (parts[2] === 'hold' || parts[2] === 'release')) {
    if (req.headers['x-api-key'] !== config.apiKey) return send(res, 401, { error: 'unauthorized' });
    if (parts[2] === 'hold' && order.invoiced) return send(res, 409, { error: 'already invoiced' });
    order.hold = parts[2] === 'hold';
    store.saveOrders(orders);
    return send(res, 200, order);
  }

  send(res, 404, { error: 'not found' });
});

if (require.main === module) {
  server.listen(config.port, function () { console.log('orders listening on ' + config.port); });
}
module.exports = server;
