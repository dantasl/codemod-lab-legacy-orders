import store = require('../lib/store');
import config = require('../config');
import type { Order, OrderLine, Invoice } from '../types';

function lineTotal(line: OrderLine): number {
  return Math.round(line.qty * line.price * 100) / 100;
}
function invoiceFor(order: Order): Invoice {
  let sub = 0;
  order.lines.forEach(line => { sub += lineTotal(line); });
  if (sub > 1000) sub = sub * 0.95;
  const tax = Math.round(sub * config.taxRate * 100) / 100;
  return {
    orderId: order.id,
    subtotal: Math.round(sub * 100) / 100,
    tax,
    total: Math.round((sub + tax) * 100) / 100
  };
}
function run(): number {
  const orders = store.loadOrders();
  const invoices = store.loadInvoices();
  let count = 0;
  orders.forEach(order => {
    if (order.status === 'open' && !order.hold && !order.invoiced) {
      invoices.push(invoiceFor(order));
      order.invoiced = true;
      count++;
    }
  });
  store.saveOrders(orders);
  store.saveInvoices(invoices);
  return count;
}
if (require.main === module) console.log('invoiced ' + run() + ' orders');
export = { run, invoiceFor };
