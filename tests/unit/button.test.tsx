import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renders a link when given href", () => {
    render(<Button href="/contact#book">Book a Visit</Button>);
    const link = screen.getByRole("link", { name: "Book a Visit" });
    expect(link).toHaveAttribute("href", "/contact#book");
  });

  it("renders a real button with type=button by default", () => {
    render(<Button>Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toHaveAttribute("type", "button");
  });
});
