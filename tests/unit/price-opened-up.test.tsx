import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({ default: (p: { alt: string }) => <span role="img" aria-label={p.alt} /> }));
vi.mock("@/components/motion/Reveal", () => ({ Reveal: ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={className}>{children}</div> }));

import { PriceOpenedUp } from "@/components/sections/home/PriceOpenedUp";
import { site } from "@/content/site.config";
import { priceBreakdown } from "@/lib/pricing";
import { formatINR } from "@/lib/format";

const product = site.products.find((p) => p.slug === site.priceExampleSlug)!;

describe("PriceOpenedUp", () => {
  it("shows exactly the price engine's total (no hard-coded numbers)", () => {
    render(<PriceOpenedUp product={product} rates={site.rates} />);
    expect(screen.getByTestId("price-total")).toHaveTextContent(formatINR(priceBreakdown(product, site.rates).total));
  });

  it("switches to the lab-grown total when toggled", () => {
    render(<PriceOpenedUp product={product} rates={site.rates} />);
    fireEvent.click(screen.getByRole("button", { name: "Lab-grown" }));
    expect(screen.getByRole("button", { name: "Lab-grown" })).toHaveAttribute("aria-pressed", "true");
    const lab = formatINR(priceBreakdown(product, site.rates, { labGrown: true }).total);
    // screen-reader copy updates immediately; the visible figure glides to it
    expect(screen.getByTestId("price-total").querySelector(".sr-only")).toHaveTextContent(lab);
  });
});
