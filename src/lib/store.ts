import fs = require('node:fs');
import path = require('node:path');
import type { Order, Invoice } from '../types';

// dist/lib has the same project data root as the legacy lib directory.
const ORDERS = process.env.ORDERS_DB || path.join(__dirname, '..', '..', 'data', 'orders.json');
const INVOICES = process.env.INVOICES_DB || path.join(__dirname, '..', '..', 'data', 'invoices.json');

function load<T>(file: string): T[] {
  if (!fs.existsSync(file)) return [];
  // No runtime normalization: persisted-data behavior remains the legacy contract.
  return JSON.parse(fs.readFileSync(file, 'utf8')) as T[];
}
function save(file: string, rows: unknown): void {
  fs.writeFileSync(file, JSON.stringify(rows, null, 2));
}
const store = {
  loadOrders: (): Order[] => load<Order>(ORDERS),
  saveOrders: (rows: Order[]): void => save(ORDERS, rows),
  loadInvoices: (): Invoice[] => load<Invoice>(INVOICES),
  saveInvoices: (rows: Invoice[]): void => save(INVOICES, rows),
  nextId(rows: Order[]): string {
    let max = 1000;
    rows.forEach(o => {
      // Assertion changes no runtime value; absent/non-numeric suffix stays NaN.
      const n = parseInt(o.id.split('-')[1] as string, 10);
      if (n > max) max = n;
    });
    return 'ORD-' + (max + 1);
  }
};
export = store;
