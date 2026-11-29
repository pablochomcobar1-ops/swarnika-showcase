import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Catalogue, CatalogueView } from "@/components/product/Catalogue";
import type { CatalogueItem } from "@/components/product/types";
import { site } from "@/content/site.config";
import { priceBreakdown } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Collections · Bridal gold & diamond jewellery",
  description:
    "Browse 24 Swarnika pieces: Kanak heritage gold (kundan, polki, temple) and Vajra diamonds (natural or lab-grown), each with its full price breakdown.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const items: CatalogueItem[] = site.products.map((p) => ({
    slug: p.slug,
    name: p.name,
    collection: p.collection,
    category: p.category,
    metal: p.metal,
    occasions: p.occasions,
    image: p.images[0],
    total: priceBreakdown(p, site.rates).total,
    labGrownTotal: p.stone?.labGrownPriceInr ? priceBreakdown(p, site.rates, { labGrown: true }).total : undefined,
  }));
  const kanak = items.filter((i) => i.collection === "kanak").length;

  return (
    <PageTransition>
      <header className="container-site pb-10 pt-32 lg:pb-14 lg:pt-40">
        <SectionLabel>Collections</SectionLabel>
        <h1 className="mt-6 max-w-3xl font-display text-hero02 font-light">
          Twenty-four pieces. <em className="font-normal text-brand-accent">Every price opened up.</em>
        </h1>
        <p className="mt-6 max-w-xl text-body01 text-foreground-secondary">
          {kanak} heritage gold pieces from Kanak and {items.length - kanak} diamond pieces from Vajra. Prices are samples, worked out from
          today&apos;s gold rate with every charge shown.
        </p>
      </header>
      {/* static fallback shows all 24 (search engines, no-JS); the interactive version reads filters from the URL */}
      <Suspense fallback={<CatalogueView items={items} filters={{}} />}>
        <Catalogue items={items} />
      </Suspense>
    </PageTransition>
  );
}
