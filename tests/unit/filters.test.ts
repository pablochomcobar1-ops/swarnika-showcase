import { describe, expect, it } from "vitest";
import { applyFilters, filtersToSearch, hasFilters, parseFilters } from "@/lib/filters";
import { site } from "@/content/site.config";

describe("parseFilters", () => {
  it("reads known values", () => {
    expect(parseFilters({ collection: "kanak", metal: "22K" })).toEqual({ collection: "kanak", metal: "22K" });
  });
  it("drops junk values and unknown keys", () => {
    expect(parseFilters({ category: "xyz", collection: "gold", foo: "bar" })).toEqual({});
  });
  it("takes the first value when a key repeats", () => {
    expect(parseFilters({ occasion: ["bridal", "festive"] })).toEqual({ occasion: "bridal" });
  });
  it("accepts URLSearchParams too", () => {
    expect(parseFilters(new URLSearchParams("category=rings&metal=18K"))).toEqual({ category: "rings", metal: "18K" });
  });
});

describe("applyFilters", () => {
  it("no filters returns all 24", () => expect(applyFilters(site.products, {})).toHaveLength(24));
  it("collection=kanak returns the 12 Kanak pieces", () => {
    const r = applyFilters(site.products, { collection: "kanak" });
    expect(r).toHaveLength(12);
    expect(r.every((p) => p.collection === "kanak")).toBe(true);
  });
  it("combines filters with AND", () => {
    const r = applyFilters(site.products, { collection: "kanak", metal: "22K", category: "earrings" });
    expect(r.map((p) => p.slug).sort()).toEqual(["polki-chandbali", "temple-bell-jhumka"]);
  });
  it("occasion matches any of a piece's occasions", () => {
    expect(applyFilters(site.products, { occasion: "gifting" }).every((p) => p.occasions.includes("gifting"))).toBe(true);
  });
  it("impossible combination returns []", () => {
    expect(applyFilters(site.products, { collection: "vajra", metal: "22K" })).toEqual([]);
  });
});

describe("helpers", () => {
  it("filtersToSearch builds a stable query string", () => {
    expect(filtersToSearch({ metal: "22K", collection: "kanak" })).toBe("?collection=kanak&metal=22K");
    expect(filtersToSearch({})).toBe("");
  });
  it("hasFilters", () => {
    expect(hasFilters({})).toBe(false);
    expect(hasFilters({ occasion: "bridal" })).toBe(true);
  });
});
