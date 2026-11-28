const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹ with Indian grouping, rounded to whole rupees: 124614 → "₹1,24,614". */
export function formatINR(n: number): string {
  return `₹${inr.format(Math.round(n))}`;
}

/** Grams with at most one decimal: 86.4 → "86.4 g", 10 → "10 g". */
export function formatWeight(g: number): string {
  return `${Number(g.toFixed(1))} g`;
}
