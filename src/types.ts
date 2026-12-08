// These describe expected records, not a new validation policy for legacy JSON.
// Store reads intentionally preserve the source's coercions and failure behavior.
export interface OrderLine {
  sku?: string;
  qty: number;
  price: number;
  [field: string]: unknown;
}
export interface Order {
  id: string;
  status: string;
  hold?: unknown;
  invoiced?: unknown;
  lines: OrderLine[];
  [field: string]: unknown;
}
export interface Invoice {
  orderId: string;
  subtotal: number;
  tax: number;
  total: number;
  [field: string]: unknown;
}
