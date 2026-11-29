import { categories, collections, metals, occasions, type Category, type Collection, type Metal, type Occasion, type Product } from "./schema";

export type Filters = Partial<{ collection: Collection; category: Category; metal: Metal; occasion: Occasion }>;

/** Order also decides the order of keys in shared URLs. */
export const FILTER_KEYS = ["collection", "category", "metal", "occasion"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

const ALLOWED: Record<FilterKey, readonly string[]> = { collection: collections, category: categories, metal: metals, occasion: occasions };

type ParamSource = URLSearchParams | Record<string, string | string[] | undefined>;

function read(src: ParamSource, key: string): string | undefined {
  if (src instanceof URLSearchParams) return src.get(key) ?? undefined;
  const v = src[key];
  return Array.isArray(v) ? v[0] : v;
}

/** Only known keys with known values survive; anything else in the URL is ignored. */
export function parseFilters(src: ParamSource): Filters {
  const out: Record<string, string> = {};
  for (const key of FILTER_KEYS) {
    const v = read(src, key);
    if (v && ALLOWED[key].includes(v)) out[key] = v;
  }
  return out as Filters;
}

/** AND across facets; a piece matches an occasion if it lists it among its occasions. */
export function applyFilters<T extends Pick<Product, "collection" | "category" | "metal" | "occasions">>(products: T[], f: Filters): T[] {
  return products.filter(
    (p) =>
      (!f.collection || p.collection === f.collection) &&
      (!f.category || p.category === f.category) &&
      (!f.metal || p.metal === f.metal) &&
      (!f.occasion || p.occasions.includes(f.occasion)),
  );
}

export function filtersToSearch(f: Filters): string {
  const q = new URLSearchParams();
  for (const key of FILTER_KEYS) if (f[key]) q.set(key, f[key]!);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export const hasFilters = (f: Filters) => FILTER_KEYS.some((k) => !!f[k]);

/** Human labels for the filter UI. */
export const LABELS = {
  collection: { kanak: "Kanak · Heritage gold", vajra: "Vajra · Diamonds" },
  category: { necklaces: "Necklaces", "bridal-sets": "Bridal sets", earrings: "Earrings", rings: "Rings", "bangles-kadas": "Bangles & kadas", mangalsutra: "Mangalsutra", mens: "Men's" },
  metal: { "24K": "24K gold", "22K": "22K gold", "18K": "18K gold", "14K": "14K gold" },
  occasion: { bridal: "Bridal", festive: "Festive", everyday: "Everyday", gifting: "Gifting" },
} as const satisfies Record<FilterKey, Record<string, string>>;
