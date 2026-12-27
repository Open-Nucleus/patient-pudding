const VAT_PERCENT = 20;

/** VAT in whole pence on an amount in pence. */
export function vatOn(pence: number): number {
  return Math.floor((pence * VAT_PERCENT) / 100);
}
