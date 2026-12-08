var fs = require('fs');
var path = require('path');

var ORDERS = process.env.ORDERS_DB || path.join(__dirname, '..', 'data', 'orders.json');
var INVOICES = process.env.INVOICES_DB || path.join(__dirname, '..', 'data', 'invoices.json');

function load(file) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
function save(file, rows) {
  fs.writeFileSync(file, JSON.stringify(rows, null, 2));
}

module.exports = {
  loadOrders: function () { return load(ORDERS); },
  saveOrders: function (rows) { save(ORDERS, rows); },
  loadInvoices: function () { return load(INVOICES); },
  saveInvoices: function (rows) { save(INVOICES, rows); },
  nextId: function (rows) {
    var max = 1000;
    rows.forEach(function (o) { var n = parseInt(o.id.split('-')[1], 10); if (n > max) max = n; });
    return 'ORD-' + (max + 1);
  }
};
