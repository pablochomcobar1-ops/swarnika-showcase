import type { MetadataRoute } from "next";
import { site } from "@/content/site.config";

export const BASE_URL = "https://swarnika-showcase.vercel.app";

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
