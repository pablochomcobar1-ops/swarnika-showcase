import type { Category, Collection, Metal, Occasion } from "@/lib/schema";

/** What a catalogue card needs (prices computed on the server). */
export type CatalogueItem = {
  slug: string;
  name: string;
  collection: Collection;
  category: Category;
  metal: Metal;
  occasions: Occasion[];
  image: { src: string; alt: string };
  total: number;
  labGrownTotal?: number;
};
