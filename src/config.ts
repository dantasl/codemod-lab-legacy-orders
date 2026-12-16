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

export function serviceConfig() {
  const apiKey = process.env.API_KEY;
  if (!apiKey?.trim()) throw new Error('API_KEY is required');
  const raw = process.env.PORT || '3000';
  const port = Number(raw);
  if (!/^\d+$/.test(raw) || !Number.isInteger(port) || port > 65535) {
    throw new Error('PORT must be an integer between 0 and 65535');
  }
  return { apiKey, port };
}
