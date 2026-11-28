import { describe, expect, it } from "vitest";
import { priceBreakdown, GST_RATE, HALLMARK_FEE_INR } from "@/lib/pricing";
import type { GoldRates, Product } from "@/lib/schema";

const rates: GoldRates = { "24K": 12260, "22K": 11240, "18K": 9195, "14K": 7150, updatedAt: "2026-11-28T10:30:00+05:30" };

const base: Product = {
  slug: "test-bangle",
  name: "Test Bangle",
  collection: "kanak",
  category: "bangles-kadas",
  metal: "22K",
  occasions: ["festive"],
  netGoldWeightG: 10,
  grossWeightG: 10,
  makingPct: 10,
  images: [{ src: "/images/x.avif", alt: "x" }],
  story: "A plain test bangle.",
};

describe("priceBreakdown", () => {
  it("constants match the brief", () => {
    expect(GST_RATE).toBe(0.03);
    expect(HALLMARK_FEE_INR).toBe(45);
  });

  it("prices plain 22K gold exactly", () => {
    expect(priceBreakdown(base, rates)).toEqual({
      goldValue: 112400, stoneValue: 0, making: 11240, hallmark: 45, gst: 3709, total: 127394,
    });
  });

  it("adds stone value and taxes it", () => {
    const p: Product = { ...base, collection: "vajra", metal: "18K", netGoldWeightG: 3, stone: { kind: "diamond", carat: 1.02, priceInr: 450000, labGrownPriceInr: 144000, cert: "IGI" } };
    const b = priceBreakdown(p, rates);
    expect(b.goldValue).toBe(27585);       // 3 g × 9195
    expect(b.stoneValue).toBe(450000);
    expect(b.making).toBe(2759);           // 10% of 27585 = 2758.5 → 2759
    expect(b.gst).toBe(14410);             // 3% of 480344 = 14410.32 → 14410
    expect(b.total).toBe(27585 + 450000 + 2759 + 45 + 14410);
  });

  it("uses the lab-grown price when asked", () => {
    const p: Product = { ...base, stone: { kind: "diamond", carat: 1, priceInr: 450000, labGrownPriceInr: 144000 } };
    expect(priceBreakdown(p, rates, { labGrown: true }).stoneValue).toBe(144000);
  });

  it("falls back to the natural price if a piece has no lab-grown option", () => {
    const p: Product = { ...base, stone: { kind: "polki", priceInr: 80000 } };
    expect(priceBreakdown(p, rates, { labGrown: true }).stoneValue).toBe(80000);
  });

  it("total always equals the sum of its parts", () => {
    const b = priceBreakdown({ ...base, netGoldWeightG: 37.3, makingPct: 14.5 }, rates);
    expect(b.total).toBe(b.goldValue + b.stoneValue + b.making + b.hallmark + b.gst);
  });
});
