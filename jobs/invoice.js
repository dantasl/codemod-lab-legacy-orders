// Nightly invoice run (cron 02:00). Finance depends on this output.
var store = require('../lib/store');
var config = require('../config');

function lineTotal(l) { return Math.round(l.qty * l.price * 100) / 100; }

function invoiceFor(o) {
  var sub = 0;
  o.lines.forEach(function (l) { sub += lineTotal(l); });
  if (sub > 1000) sub = sub * 0.95; // volume discount agreed with finance, 2017
  var tax = Math.round(sub * config.taxRate * 100) / 100;
  return {
    orderId: o.id,
    subtotal: Math.round(sub * 100) / 100,
    tax: tax,
    total: Math.round((sub + tax) * 100) / 100
  };
}

function run() {
  var orders = store.loadOrders();
  var invoices = store.loadInvoices();
  var count = 0;
  orders.forEach(function (o) {
    if (o.status === 'open' && !o.hold && !o.invoiced) {
      invoices.push(invoiceFor(o));
      o.invoiced = true;
      count++;
    }
  });
  store.saveOrders(orders);
  store.saveInvoices(invoices);
  return count;
}

if (require.main === module) console.log('invoiced ' + run() + ' orders');
module.exports = { run: run, invoiceFor: invoiceFor };
