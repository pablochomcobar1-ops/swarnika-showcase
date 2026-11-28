import type { GoldRates, Product } from "./schema";

export const GST_RATE = 0.03;      // GST on jewellery (gold + stones + making)
export const HALLMARK_FEE_INR = 45; // BIS hallmarking charge per piece

export type PriceBreakdown = {
  goldValue: number;
  stoneValue: number;
  making: number;
  hallmark: number;
  gst: number;
  total: number;
};

/**
 * Opens up a piece's price the way an honest invoice does.
 * Every line is rounded to whole rupees, and total is exactly the sum of the lines.
 */
export function priceBreakdown(p: Product, rates: GoldRates, opts: { labGrown?: boolean } = {}): PriceBreakdown {
  const goldValue = Math.round(p.netGoldWeightG * rates[p.metal]);
  const stoneValue = p.stone ? (opts.labGrown ? (p.stone.labGrownPriceInr ?? p.stone.priceInr) : p.stone.priceInr) : 0;
  const making = Math.round((goldValue * p.makingPct) / 100);
  const hallmark = HALLMARK_FEE_INR;
  const gst = Math.round((goldValue + stoneValue + making) * GST_RATE);
  return { goldValue, stoneValue, making, hallmark, gst, total: goldValue + stoneValue + making + hallmark + gst };
}
