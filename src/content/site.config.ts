/**
 * ALL Swarnika content lives here. To re-skin for a prospect, edit this file only.
 * It is checked against the schema when the site builds, so a typo fails loudly instead of breaking a page.
 * (Task 4 fills in all 24 pieces, services, reviews and the about story.)
 */
import { siteConfigSchema, type SiteConfig } from "@/lib/schema";

const config: SiteConfig = {
  brand: {
    name: "Swarnika",
    nameHi: "स्वर्णिका",
    tagline: "Gold you can trust. Diamonds you'll pass on.",
    credit: "Designed & built by BSX Agency",
    demoNotice: "Swarnika is a fictional brand created as a design demo.",
  },
  contact: {
    phoneDisplay: "+91 98765 43210",
    phoneTel: "+919876543210",
    whatsapp: "919876543210",
    email: "hello@swarnika.example",
    location: "CG Road, Ahmedabad, Gujarat",
    hours: { open: "11:00", close: "20:30", days: "Mon–Sun" },
  },
  // Sample rates (₹ per gram). Shown on the site with a "Sample rates" label.
  rates: { "24K": 12260, "22K": 11240, "18K": 9195, "14K": 7150, updatedAt: "2026-11-28T10:30:00+05:30" },
  products: [
    {
      slug: "rani-haar-kundan-polki",
      name: "Rani Haar, Kundan & Polki",
      nameHi: "रानी हार",
      collection: "kanak",
      category: "necklaces",
      metal: "22K",
      occasions: ["bridal"],
      netGoldWeightG: 78.2,
      grossWeightG: 86.4,
      makingPct: 14,
      stone: { kind: "polki", priceInr: 185000 },
      huid: "AB12C3",
      images: [{ src: "/images/products/rani-haar-1.avif", alt: "Long kundan and polki rani haar on a dark velvet bust" }],
      story: "A long bridal haar of uncut polki set in kundan foil, finished with Basra-style pearl drops.",
    },
    {
      slug: "vajra-solitaire-ring",
      name: "Vajra Solitaire Ring",
      collection: "vajra",
      category: "rings",
      metal: "18K",
      occasions: ["bridal", "gifting"],
      netGoldWeightG: 3.1,
      grossWeightG: 3.3,
      makingPct: 12,
      stone: { kind: "diamond", carat: 1.02, priceInr: 486000, labGrownPriceInr: 152000, cert: "IGI" },
      images: [{ src: "/images/products/vajra-solitaire-1.avif", alt: "Round brilliant solitaire ring in yellow gold" }],
      story: "A 1.02 carat round brilliant, E colour VVS1, held high in a six-claw crown so light enters from every side.",
    },
  ],
};

/** Parsed once at import: invalid content stops the build with a clear message. */
export const site = siteConfigSchema.parse(config);
