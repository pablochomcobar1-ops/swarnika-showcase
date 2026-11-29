import type { Metadata } from "next";
import { ProductCard } from "@/components/product/ProductCard";
import { LogoMark } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";
import { toCatalogueItem } from "@/lib/catalogue";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  const picks = site.featuredSlugs
    .slice(0, 3)
    .map((slug) => site.products.find((p) => p.slug === slug)!)
    .map((p) => toCatalogueItem(p, site.rates));

  return (
    <div className="container-site pb-section pt-32 lg:pt-40">
      <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <SectionLabel>Error 404</SectionLabel>
          <h1 className="mt-6 max-w-3xl font-display text-hero01 font-light">
            This piece has <em className="font-normal text-brand-accent">slipped away.</em>
          </h1>
          <p className="mt-6 max-w-lg text-body01 text-foreground-secondary">
            Like an earring behind the sofa, the page you wanted isn&apos;t here. It may have moved, or the link may have a typo.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/products" size="lg">
              Browse the collections
            </Button>
            <Button href="/" variant="outline" size="lg">
              Back to home
            </Button>
          </div>
        </div>
        {/* decorative "4 S 4": the 4s are CSS-generated so they aren't page text (they're intentionally faint) */}
        <p
          aria-hidden="true"
          className="relative hidden select-none font-display text-[16rem] font-light leading-none text-brand/15 before:content-['4'] after:content-['4'] lg:block"
        >
          <LogoMark size={190} className="mx-2 inline-block align-[-0.05em] text-brand/40" />
        </p>
      </div>

      <section aria-labelledby="nf-picks" className="mt-24">
        <h2 id="nf-picks" className="font-display text-heading02">
          Perhaps one of these?
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
          {picks.map((item, i) => (
            <li key={item.slug} className={i === 2 ? "hidden lg:block" : undefined}>
              <ProductCard item={item} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
