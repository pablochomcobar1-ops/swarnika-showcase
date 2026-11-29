import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
import { site } from "@/content/site.config";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date(site.rates.updatedAt);
  const pages = ["", "/products", "/services", "/about", "/contact", "/privacy"].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: updated,
    changeFrequency: path === "" || path === "/products" ? ("daily" as const) : ("monthly" as const), // prices follow the daily gold rate
    priority: path === "" ? 1 : path === "/privacy" ? 0.2 : 0.8,
  }));
  const pieces = site.products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: updated,
    changeFrequency: "daily" as const,
    priority: 0.6,
  }));
  return [...pages, ...pieces];
}
