import { describe, expect, it } from "vitest";
import { formatINR, formatWeight } from "@/lib/format";

describe("formatINR", () => {
  it("formats zero", () => expect(formatINR(0)).toBe("₹0"));
  it("uses Indian lakh grouping", () => expect(formatINR(124614)).toBe("₹1,24,614"));
  it("rounds to whole rupees and groups crores", () => expect(formatINR(12345678.6)).toBe("₹1,23,45,679"));
  it("handles small amounts", () => expect(formatINR(45)).toBe("₹45"));
});

describe("formatWeight", () => {
  it("shows one decimal and grams", () => expect(formatWeight(86.4)).toBe("86.4 g"));
  it("drops a trailing .0", () => expect(formatWeight(10)).toBe("10 g"));
});
