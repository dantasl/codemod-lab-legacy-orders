import { resolve } from 'node:path';

const dataDirectory = resolve(__dirname, '..', 'data');

function readTaxRate(raw: string | undefined): number {
  if (raw === undefined) return 0.08;
  const rate = Number(raw);
  if (!raw.trim() || !Number.isFinite(rate) || rate < 0) {
    throw new Error('TAX_RATE must be a finite, non-negative decimal rate');
  }
  return rate;
}

export const config = {
  orders: process.env.ORDERS_DB || resolve(dataDirectory, 'orders.json'),
  invoices: process.env.INVOICES_DB || resolve(dataDirectory, 'invoices.json'),
  taxRate: readTaxRate(process.env.TAX_RATE),
};
