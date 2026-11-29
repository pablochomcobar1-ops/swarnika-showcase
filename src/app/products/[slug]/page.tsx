import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { PieceImage } from "@/components/product/PieceImage";
import { PriceBreakdown } from "@/components/product/PriceBreakdown";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site.config";
import { relatedPieces, toCatalogueItem } from "@/lib/catalogue";
import { LABELS } from "@/lib/filters";
import { formatINR, formatWeight } from "@/lib/format";
import { priceBreakdown } from "@/lib/pricing";
import { whatsappLink } from "@/lib/whatsapp";

const PURITY = {
  "24K": "999",
  "22K": "916",
  "18K": "750",
  "14K": "585",
} as const;
const STONE = {
  diamond: "Diamond",
  polki: "Polki (uncut diamond)",
  kundan: "Kundan",
  gemstone: "Gemstones",
} as const;
const rateDay = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Kolkata",
});
const COLLECTION = {
  kanak: "Kanak · heritage gold",
  vajra: "Vajra · diamonds",
} as const;

const find = (slug: string) => site.products.find((p) => p.slug === slug);

export function generateStaticParams() {
  return site.products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const total = priceBreakdown(p, site.rates).total;
  return {
    title: `${p.name} · ${p.metal} gold`,
    description: `${p.story} Sample price ${formatINR(total)}, every charge shown.`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { type: "website", siteName: "Swarnika", locale: "en_IN", images: [{ url: p.images[0].src, alt: p.images[0].alt }] },
  };
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();

  const total = priceBreakdown(p, site.rates).total;
  const related = relatedPieces(p, site.products).map((r) => toCatalogueItem(r, site.rates));
  const stone = p.stone;

  const specs: [string, string][] = [
    ["Collection", COLLECTION[p.collection]],
    ["Metal", `${p.metal} gold (${PURITY[p.metal]} purity)`],
    ["Net gold weight", formatWeight(p.netGoldWeightG)],
    ["Gross weight", formatWeight(p.grossWeightG)],
    ...(stone
      ? ([["Stones", [STONE[stone.kind], stone.carat && `${stone.carat} ct`].filter(Boolean).join(", ")]] as [string, string][])
      : []),
    ...(stone?.cert
      ? ([["Certificate", `${stone.cert}${stone.labGrownPriceInr ? " (natural or lab-grown)" : ""}`]] as [string, string][])
      : []),
    ["Hallmark", p.huid ? `BIS · HUID ${p.huid}` : "BIS hallmarked · HUID on the invoice"],
    ["Occasions", p.occasions.map((o) => LABELS.occasion[o]).join(", ")],
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      description: p.story,
      image: new URL(p.images[0].src, "https://swarnika-showcase.vercel.app").href,
      sku: p.slug,
      brand: { "@type": "Brand", name: site.brand.name },
      material: `${p.metal} gold`,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: total,
        availability: "https://schema.org/InStoreOnly",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://swarnika-showcase.vercel.app/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Collections",
          item: "https://swarnika-showcase.vercel.app/products",
        },
        { "@type": "ListItem", position: 3, name: p.name },
      ],
    },
  ];

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="container-site pb-section pt-28 lg:pt-36">
        <nav aria-label="Breadcrumb" className="text-caption01 text-foreground-subtle">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-brand-accent">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/products?collection=${p.collection}`} className="hover:text-brand-accent">
                {p.collection === "kanak" ? "Kanak" : "Vajra"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground-secondary">
              {p.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ViewTransition name={`piece-${p.slug}`} share="morph">
              <PieceImage src={p.images[0].src} alt={p.images[0].alt} />
            </ViewTransition>
            <p className="mt-3 text-caption01 text-foreground-subtle">
              AI-generated product photo for this demo. Real pieces are photographed in-store.
            </p>
          </div>

          <div>
            <SectionLabel>{COLLECTION[p.collection]}</SectionLabel>
            <h1 className="mt-5 font-display text-hero02 font-light leading-[1.02]">{p.name}</h1>
            {p.nameHi && (
              <p lang="hi" className="mt-2 font-deva text-heading03 text-brand">
                {p.nameHi}
              </p>
            )}
            <p className="mt-6 max-w-xl text-body01 text-foreground-secondary">{p.story}</p>

            <p className="mt-8 flex items-baseline gap-3">
              <span className="font-display text-heading01 text-brand-accent tabular">{formatINR(total)}</span>
              <span className="text-caption01 uppercase text-foreground-subtle">
                sample price
                {stone?.labGrownPriceInr ? " · natural diamond" : ""}
              </span>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/contact?piece=${p.slug}#book`} size="lg">
                Book to see it
              </Button>
              <Button
                href={whatsappLink(`Hi Swarnika, I'm interested in the ${p.name} (${p.slug}). Is it available to see?`)}
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp
                <span className="sr-only"> (opens WhatsApp)</span>
              </Button>
            </div>
            <p className="mt-4 text-body02 text-foreground-subtle">
              Far from Ahmedabad?{" "}
              <Link
                href={`/contact?interest=other&piece=${p.slug}#book`}
                className="border-b border-foreground/30 text-foreground hover:border-brand hover:text-brand-accent"
              >
                See it on a video call
              </Link>
              .
            </p>

            <PriceBreakdown
              product={p}
              rates={site.rates}
              eyebrow={`Price, opened up · gold rate of ${rateDay.format(new Date(site.rates.updatedAt))}`}
              className="mt-10"
            />

            <section aria-labelledby="specs-title" className="mt-10">
              <h2 id="specs-title" className="text-caption02 uppercase text-brand">
                The details
              </h2>
              <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {specs.map(([k, v]) => (
                  <div key={k} className="border-b border-border-subtle py-3">
                    <dt className="text-caption01 text-foreground-subtle">{k}</dt>
                    <dd className="mt-0.5 text-body02">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <ul className="mt-10 grid gap-4 text-body02 text-foreground-secondary sm:grid-cols-3">
              {[
                ["Lifetime exchange", "Full gold value on exchange, terms on your invoice."],
                ["Hallmark you can check", "Type the HUID into the free BIS Care app."],
                ["Priced in the open", "The same lines go on your invoice."],
              ].map(([t, d]) => (
                <li key={t} className="border-l border-brand/50 pl-4">
                  <span className="block text-foreground">{t}</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container-site pb-section">
          <Reveal>
            <SectionLabel>You may also love</SectionLabel>
            <h2 id="related-title" className="mt-5 font-display text-heading01 font-light">
              More from <em className="font-normal text-brand-accent">{p.collection === "kanak" ? "Kanak" : "Vajra"}</em>
            </h2>
          </Reveal>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {related.map((item, i) => (
              <li key={item.slug} className={i === 2 ? "hidden lg:block" : undefined}>
                <ProductCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageTransition>
  );
}
