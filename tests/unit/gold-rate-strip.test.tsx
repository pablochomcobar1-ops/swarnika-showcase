import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GoldRateStrip } from "@/components/ui/GoldRateStrip";

describe("GoldRateStrip", () => {
  it("shows the config rates in Indian format and says they are samples", () => {
    render(<GoldRateStrip />);
    const strip = screen.getByRole("region", { name: /gold rate/i });
    expect(strip).toHaveTextContent("22K ₹11,240/g");
    expect(strip).toHaveTextContent("24K ₹12,260/g");
    expect(strip).toHaveTextContent(/Sample rates · 10:30 am/i);
  });
});
