import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { config } from '../config';

export interface Order {
  id: string;
  status: string;
  hold?: boolean;
  invoiced?: boolean;
  lines: { qty: number; price: number; sku?: string }[];
  customer?: string;
  createdAt?: string;
}

export interface Invoice {
  orderId: string;
  subtotal: number;
  tax: number;
  total: number;
}

function jsonStore<T>(file: string) {
  return {
    load(): T[] {
      if (!existsSync(file)) return [];
      // Keep complete rows, including fields the batch job does not interpret.
      return JSON.parse(readFileSync(file, 'utf8'));
    },
    save(rows: T[]): void {
      writeFileSync(file, JSON.stringify(rows, null, 2));
    },
  };
}

export const orders = jsonStore<Order>(config.orders);
export const invoices = jsonStore<Invoice>(config.invoices);

export function nextId(rows: ReadonlyArray<Pick<Order, 'id'>>): string {
  let max = 1000;
  for (const { id } of rows) {
    const suffix = Number.parseInt(id.split('-')[1], 10);
    if (suffix > max) max = suffix;
  }
  return 'ORD-' + (max + 1);
}
