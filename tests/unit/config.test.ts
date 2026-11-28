import { describe, expect, it } from "vitest";
import { siteConfigSchema } from "@/lib/schema";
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

  it("rejects a negative gold rate", () => {
    const bad = { ...site, rates: { ...site.rates, "22K": -1 } };
    expect(siteConfigSchema.safeParse(bad).success).toBe(false);
  });
});
