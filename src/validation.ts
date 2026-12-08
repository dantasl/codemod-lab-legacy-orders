import config = require('./config');
import type { OrderLine } from './types';
export interface NewOrder { customer: string; lines: OrderLine[] }
function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function text(value: unknown): value is string { return typeof value === 'string' && value.trim().length > 0; }
export function validateOrder(value: unknown): NewOrder | null {
  if (!record(value) || !text(value.customer)) return null;
  const lines = Object.hasOwn(value, 'lines') ? value.lines : [];
  if (!Array.isArray(lines)) return null;
  let subtotal = 0;
  for (const line of lines) {
    if (!record(line) || !text(line.sku) || typeof line.qty !== 'number' || !Number.isFinite(line.qty) || line.qty <= 0 ||
        typeof line.price !== 'number' || !Number.isFinite(line.price) || line.price < 0) return null;
    const cents = line.qty * line.price * 100;
    if (!Number.isFinite(cents)) return null;
    subtotal += Math.round(cents) / 100;
    if (!Number.isFinite(subtotal)) return null;
  }
  if (subtotal > 1000) subtotal *= 0.95;
  const taxCents = subtotal * config.taxRate * 100;
  const tax = Math.round(taxCents) / 100;
  if (![subtotal * 100, taxCents, (subtotal + tax) * 100].every(Number.isFinite)) return null;
  // Preserve submitted strings, line objects and extra line fields; no coercion/mutation.
  return { customer: value.customer, lines: lines as OrderLine[] };
}
