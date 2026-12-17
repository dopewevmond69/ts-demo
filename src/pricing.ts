export function applyDiscount(price: number, percent: number): number {
  return Math.round(price * (100 - percent)) / 100;
}
