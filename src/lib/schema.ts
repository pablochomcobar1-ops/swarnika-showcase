import { z } from "zod";

/* ---------- Enums ---------- */
export const collections = ["kanak", "vajra"] as const;
export const categories = ["necklaces", "bridal-sets", "earrings", "rings", "bangles-kadas", "mangalsutra", "mens"] as const;
export const metals = ["24K", "22K", "18K", "14K"] as const;
export const occasions = ["bridal", "festive", "everyday", "gifting"] as const;

export type Collection = (typeof collections)[number];
export type Category = (typeof categories)[number];
export type Metal = (typeof metals)[number];
export type Occasion = (typeof occasions)[number];

/* ---------- Pieces ---------- */
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase-with-dashes");
const money = z.number().int().nonnegative();
const positive = z.number().positive();

export const imageSchema = z.object({ src: z.string().startsWith("/"), alt: z.string().min(3) });

export const stoneSchema = z.object({
  kind: z.enum(["diamond", "polki", "kundan", "gemstone"]),
  carat: positive.optional(),
  priceInr: money,
  labGrownPriceInr: money.optional(),
  cert: z.enum(["IGI", "GIA"]).optional(),
});

export const productSchema = z
  .object({
    slug,
    name: z.string().min(2),
    nameHi: z.string().optional(),
    collection: z.enum(collections),
    category: z.enum(categories),
    metal: z.enum(metals),
    occasions: z.array(z.enum(occasions)).min(1),
    netGoldWeightG: positive,
    grossWeightG: positive,
    makingPct: z.number().min(0).max(40),
    stone: stoneSchema.optional(),
    huid: z.string().regex(/^[A-Z0-9]{6}$/, "HUID is 6 letters/digits").optional(),
    images: z.array(imageSchema).min(1),
    story: z.string().min(10),
  })
  .refine((p) => p.grossWeightG >= p.netGoldWeightG, { message: "gross weight can't be less than net gold weight", path: ["grossWeightG"] });

export type Product = z.infer<typeof productSchema>;

/* ---------- Rates ---------- */
export const goldRatesSchema = z.object({
  "24K": positive,
  "22K": positive,
  "18K": positive,
  "14K": positive,
  updatedAt: z.string(),
});
export type GoldRates = z.infer<typeof goldRatesSchema>;

/* ---------- Services, reviews, story ---------- */
export const serviceSchema = z.object({
  slug,
  title: z.string(),
  titleHi: z.string().optional(),
  summary: z.string().min(10),
  points: z.array(z.string()).min(2).max(4),
  cta: z.object({ label: z.string(), href: z.string().startsWith("/") }),
  image: imageSchema,
});
export type Service = z.infer<typeof serviceSchema>;

export const reviewSchema = z.object({
  quote: z.string().min(20),
  name: z.string(),
  context: z.string(),
  sample: z.literal(true), // every review on this demo is labelled "Sample review"
});
export type Review = z.infer<typeof reviewSchema>;

export const storySchema = z.object({
  intro: z.string(),
  chapters: z.array(z.object({ year: z.string(), title: z.string(), body: z.string() })).min(2),
  karigars: z
    .array(z.object({ name: z.string(), craft: z.string(), years: z.number().int().positive(), image: imageSchema, focus: z.string().optional() }))
    .min(1),
});

export const faqSchema = z.object({ q: z.string(), a: z.string() });

/* ---------- Whole site ---------- */
export const siteConfigSchema = z.object({
  brand: z.object({
    name: z.string(),
    nameHi: z.string(),
    tagline: z.string(),
    credit: z.string(),
    demoNotice: z.string(),
  }),
  contact: z.object({
    phoneDisplay: z.string(),
    phoneTel: z.string().startsWith("+"),
    whatsapp: z.string().regex(/^\d{10,15}$/),
    email: z.email(),
    location: z.string(),
    hours: z.object({ open: z.string().regex(/^\d{2}:\d{2}$/), close: z.string().regex(/^\d{2}:\d{2}$/), days: z.string() }),
  }),
  rates: goldRatesSchema,
  products: z
    .array(productSchema)
    .min(1)
    .refine((ps) => new Set(ps.map((p) => p.slug)).size === ps.length, { message: "product slugs must be unique" }),
  featuredSlugs: z.array(slug).min(3).max(10),
  priceExampleSlug: slug,
  services: z.array(serviceSchema).min(1),
  reviews: z.array(reviewSchema).min(1),
  story: storySchema,
  faq: z.array(faqSchema),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;

/** Cross-field checks: featured and example pieces must exist. */
export const siteConfigChecked = siteConfigSchema.superRefine((c, ctx) => {
  const slugs = new Set(c.products.map((p) => p.slug));
  c.featuredSlugs.forEach((s, i) => !slugs.has(s) && ctx.addIssue({ code: "custom", path: ["featuredSlugs", i], message: `unknown piece "${s}"` }));
  if (!slugs.has(c.priceExampleSlug)) ctx.addIssue({ code: "custom", path: ["priceExampleSlug"], message: `unknown piece "${c.priceExampleSlug}"` });
});
