import { vatOn } from "./vat.ts";

export interface Item {
  name: string;
  /** Price of one, in pence, before VAT. */
  pence: number;
  quantity: number;
}

export function subtotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.pence * item.quantity, 0);
}

/** The amount to pay, in pence. */
export function total(items: Item[]): number {
  const net = subtotal(items);
  return net + vatOn(net);
}
