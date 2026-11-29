import { describe, expect, it } from "vitest";
import { siteConfigChecked, siteConfigSchema } from "@/lib/schema";
import { site } from "@/content/site.config";

describe("site config", () => {
  it("the real config passes the schema", () => {
    expect(() => siteConfigSchema.parse(site)).not.toThrow();
  });

  it("rejects duplicate product slugs", () => {
    const dup = { ...site, products: [site.products[0], site.products[0]] };
    expect(siteConfigSchema.safeParse(dup).success).toBe(false);
  });

  it("rejects a product with no images", () => {
    const bad = { ...site, products: [{ ...site.products[0], images: [] }] };
    expect(siteConfigSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects a featured slug that doesn't exist", () => {
    const bad = { ...site, featuredSlugs: [...site.featuredSlugs.slice(0, 3), "not-a-piece"] };
    expect(siteConfigChecked.safeParse(bad).success).toBe(false);
  });

  it("rejects a negative gold rate", () => {
    const bad = { ...site, rates: { ...site.rates, "22K": -1 } };
    expect(siteConfigSchema.safeParse(bad).success).toBe(false);
  });
});

import { categories } from "@/lib/schema";
import { priceBreakdown } from "@/lib/pricing";

describe("full content (Task 4)", () => {
  it("has 12 Kanak and 12 Vajra pieces", () => {
    expect(site.products.filter((p) => p.collection === "kanak")).toHaveLength(12);
    expect(site.products.filter((p) => p.collection === "vajra")).toHaveLength(12);
  });

  it("covers all 7 categories", () => {
    const used = new Set(site.products.map((p) => p.category));
    for (const c of categories) expect(used.has(c), c).toBe(true);
  });

  it("every piece's first image follows /images/products/<slug>-1.avif", () => {
    for (const p of site.products) expect(p.images[0].src).toBe(`/images/products/${p.slug}-1.avif`);
  });

  it("every Vajra diamond has a lab-grown price lower than natural", () => {
    for (const p of site.products.filter((x) => x.stone?.kind === "diamond")) {
      expect(p.stone!.labGrownPriceInr, p.slug).toBeDefined();
      expect(p.stone!.labGrownPriceInr!).toBeLessThan(p.stone!.priceInr);
    }
  });

  it("every price is sensible (₹5,000 – ₹60,00,000)", () => {
    for (const p of site.products) {
      const t = priceBreakdown(p, site.rates).total;
      expect(t, p.slug).toBeGreaterThan(5_000);
      expect(t, p.slug).toBeLessThan(6_000_000);
    }
  });

  it("has the 7 services and only sample-labelled reviews", () => {
    expect(site.services).toHaveLength(7);
    expect(site.reviews.every((r) => r.sample)).toBe(true);
  });
});

import { existsSync } from "node:fs";
import { join } from "node:path";

describe("photos", () => {
  // Waiting on the owner's Gemini render. Remove from this list once the file is added.
  const PENDING = new Set<string>([]);

  it("every image the content mentions exists in /public", () => {
    const srcs = [
      ...site.products.flatMap((p) => p.images.map((i) => i.src)),
      ...site.services.map((sv) => sv.image.src),
      ...site.story.karigars.map((k) => k.image.src),
    ];
    const missing = srcs.filter((s) => !PENDING.has(s) && !existsSync(join(process.cwd(), "public", s)));
    expect(missing).toEqual([]);
  });

  it("pending list only holds files that are really still missing", () => {
    for (const s of PENDING) expect(existsSync(join(process.cwd(), "public", s)), `${s} has arrived: remove it from PENDING`).toBe(false);
  });

});
