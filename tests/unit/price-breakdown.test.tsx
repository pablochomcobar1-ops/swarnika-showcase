import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({ default: (p: { alt: string }) => <span role="img" aria-label={p.alt} /> }));

import { PriceBreakdown } from "@/components/product/PriceBreakdown";
import { site } from "@/content/site.config";
import { formatINR } from "@/lib/format";
import { priceBreakdown } from "@/lib/pricing";

describe("PriceBreakdown on every piece", () => {
  it.each(site.products.map((p) => [p.slug, p] as const))("%s: total matches the price engine", (_slug, p) => {
    render(<PriceBreakdown product={p} rates={site.rates} />);
    expect(screen.getByTestId("price-total").querySelector(".sr-only")).toHaveTextContent(formatINR(priceBreakdown(p, site.rates).total));
  });

  it("names polki stones honestly (not 'Natural diamond') and never prints 'undefined'", () => {
    const polki = site.products.find((p) => p.stone?.kind === "polki")!;
    const { container } = render(<PriceBreakdown product={polki} rates={site.rates} />);
    expect(screen.getByText("Polki (uncut diamonds)")).toBeInTheDocument();
    expect(container).not.toHaveTextContent("undefined");
    expect(screen.queryByRole("group", { name: "Diamond type" })).toBeNull();
  });

  it("plain gold pieces have no stone line and say GST is on gold and making", () => {
    const plain = site.products.find((p) => !p.stone)!;
    const { container } = render(<PriceBreakdown product={plain} rates={site.rates} />);
    const terms = within(container.querySelector("dl")!).getAllByRole("term").map((t) => t.firstChild?.textContent);
    expect(terms).toEqual(["Gold value", "Making charges", "BIS hallmark", "GST", "You pay"]);
    expect(container).toHaveTextContent("3% on gold and making");
  });
});
