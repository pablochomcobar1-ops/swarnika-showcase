import { describe, expect, it } from "vitest";
import { site } from "@/content/site.config";
import { relatedPieces, toCatalogueItem } from "@/lib/catalogue";
import { priceBreakdown } from "@/lib/pricing";

describe("relatedPieces", () => {
  it.each(site.products.map((p) => [p.slug, p] as const))("%s: 3 others, same collection, never itself", (_s, p) => {
    const r = relatedPieces(p, site.products);
    expect(r).toHaveLength(3);
    expect(r.map((x) => x.slug)).not.toContain(p.slug);
    expect(new Set(r.map((x) => x.slug)).size).toBe(3);
    expect(r.every((x) => x.collection === p.collection)).toBe(true);
  });
});

describe("toCatalogueItem", () => {
  it("only offers a lab-grown price where the piece has one", () => {
    for (const p of site.products) {
      const item = toCatalogueItem(p, site.rates);
      expect(item.total).toBe(priceBreakdown(p, site.rates).total);
      expect(item.labGrownTotal !== undefined).toBe(!!p.stone?.labGrownPriceInr);
    }
  });
});
