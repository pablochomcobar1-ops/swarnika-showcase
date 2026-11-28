import { describe, expect, it } from "vitest";
import { MEDIUM, RICH, mixParams, paramsForScroll } from "@/components/background/grainient-params";

describe("grainient params", () => {
  it("home hero starts Rich", () => expect(paramsForScroll(0, 900, true)).toEqual(RICH));
  it("home reaches Medium after ~90% of a screen", () => expect(paramsForScroll(810, 900, true)).toEqual(MEDIUM));
  it("stays Medium further down (clamped)", () => expect(paramsForScroll(5000, 900, true)).toEqual(MEDIUM));
  it("other pages are always Medium", () => expect(paramsForScroll(0, 900, false)).toEqual(MEDIUM));
  it("blends halfway", () => {
    const m = mixParams(RICH, MEDIUM, 0.5);
    expect(m.sindoor).toBeCloseTo((RICH.sindoor + MEDIUM.sindoor) / 2);
  });
});
