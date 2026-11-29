import { Hero } from "@/components/sections/home/Hero";
import { CollectionsSplit } from "@/components/sections/home/CollectionsSplit";
import { FeaturedVitrine, type VitrineItem } from "@/components/sections/home/FeaturedVitrine";
import { PriceOpenedUp } from "@/components/sections/home/PriceOpenedUp";
import { CraftStory } from "@/components/sections/home/CraftStory";
import { ServicesTeaser } from "@/components/sections/home/ServicesTeaser";
import { Reviews } from "@/components/sections/home/Reviews";
import { BookCta } from "@/components/sections/home/BookCta";
import { site } from "@/content/site.config";
import { priceBreakdown } from "@/lib/pricing";
import { PageTransition } from "@/components/layout/PageTransition";

const TEASER_SERVICES = ["bridal-consultation", "old-gold-exchange", "video-call-shopping"];

export default function Home() {
  const bySlug = new Map(site.products.map((p) => [p.slug, p]));
  const vitrine: VitrineItem[] = site.featuredSlugs.map((slug) => {
    const p = bySlug.get(slug)!;
    return { slug, name: p.name, metal: p.metal, collection: p.collection, image: p.images[0], total: priceBreakdown(p, site.rates).total };
  });

  return (
    <PageTransition>
      <Hero />
      <CollectionsSplit />
      <FeaturedVitrine items={vitrine} />
      <PriceOpenedUp product={bySlug.get(site.priceExampleSlug)!} rates={site.rates} />
      <CraftStory />
      <ServicesTeaser services={site.services.filter((s) => TEASER_SERVICES.includes(s.slug))} />
      <Reviews reviews={site.reviews} />
      <BookCta />
    </PageTransition>
  );
}
