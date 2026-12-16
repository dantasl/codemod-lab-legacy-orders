import { config } from '../config';
import { invoices, orders, type Invoice, type Order } from '../lib/store';

function cents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

export function invoiceFor(order: Order): Invoice {
  let subtotal = 0;
  order.lines.forEach(({ qty, price }) => {
    subtotal += cents(qty * price);
  });
  // Only the displayed subtotal is rounded. Tax and total use the full base.
  const base = subtotal > 1000 ? subtotal * 0.95 : subtotal;
  const tax = cents(base * config.taxRate);
  return {
    orderId: order.id,
    subtotal: cents(base),
    tax,
    total: cents(base + tax),
  };
}

export function run(): number {
  const batch = orders.load();
  const ledger = invoices.load();
  let count = 0;
  batch.forEach(order => {
    if (order.status !== 'open' || order.hold || order.invoiced) return;
    ledger.push(invoiceFor(order));
    order.invoiced = true;
    count++;
  });

  // Preserve the two separate legacy writes, even on an empty run.
  orders.save(batch);
  invoices.save(ledger);
  return count;
}

if (require.main === module) {
  console.log(`invoiced ${run()} orders`);
}
