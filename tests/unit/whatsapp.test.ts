import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("uses the Swarnika number by default", () => {
    expect(whatsappLink("Hi")).toBe("https://wa.me/919876543210?text=Hi");
  });
  it("encodes &, spaces and Hindi so the message round-trips", () => {
    const msg = "Hi Swarnika, Rani Haar & polki — रानी हार?";
    const url = whatsappLink(msg);
    expect(url).not.toContain(" ");
    expect(url).not.toContain("&p");
    expect(decodeURIComponent(url.split("?text=")[1])).toBe(msg);
  });
  it("accepts another number", () => {
    expect(whatsappLink("Hi", "911234567890")).toBe("https://wa.me/911234567890?text=Hi");
  });
});
