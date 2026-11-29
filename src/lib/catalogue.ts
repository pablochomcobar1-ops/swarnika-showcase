import type { CatalogueItem } from "@/components/product/types";
import { priceBreakdown } from "@/lib/pricing";
import type { GoldRates, Product } from "@/lib/schema";

/** A piece as a catalogue card needs it, with both prices worked out on the server. */
export function toCatalogueItem(p: Product, rates: GoldRates): CatalogueItem {
  return {
    slug: p.slug,
    name: p.name,
    collection: p.collection,
    category: p.category,
    metal: p.metal,
    occasions: p.occasions,
    image: p.images[0],
    total: priceBreakdown(p, rates).total,
    labGrownTotal: p.stone?.labGrownPriceInr ? priceBreakdown(p, rates, { labGrown: true }).total : undefined,
  };
}

/** Up to `n` other pieces: same collection first, then same category, never the piece itself. */
export function relatedPieces(p: Product, all: Product[], n = 3): Product[] {
  const others = all.filter((o) => o.slug !== p.slug);
  const score = (o: Product) => (o.collection === p.collection ? 2 : 0) + (o.category === p.category ? 1 : 0);
  return others
    .map((o, i) => ({ o, i, s: score(o) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, n)
    .map((x) => x.o);
}
