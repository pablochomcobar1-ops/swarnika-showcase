import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

const COLLECTIONS = [
  {
    key: "kanak",
    name: "Kanak",
    hi: "कनक",
    line: "Heritage gold",
    copy: "Kundan, polki and temple gold for the wedding your family will retell. Bridal sets in 22K, every piece hallmarked with its HUID.",
    img: "/images/collections/kanak.avif",
    alt: "A kundan and polki bridal necklace on a red silk dupatta with a silver sindoor box",
    tint: "from-sindoor-deep/90",
  },
  {
    key: "vajra",
    name: "Vajra",
    hi: "वज्र",
    line: "Modern diamonds",
    copy: "Solitaires and everyday diamonds, natural or lab-grown, IGI and GIA certified. Light that stays with you.",
    img: "/images/collections/vajra.avif",
    alt: "A round solitaire diamond ring catching the light on black velvet",
    tint: "from-background/90",
  },
] as const;

export function CollectionsSplit() {
  return (
    <section aria-labelledby="collections-title" className="py-section">
      <h2 id="collections-title" className="sr-only">
        Two collections
      </h2>
      <Reveal className="container-site grid gap-5 md:grid-cols-2" stagger={0.14}>
        {COLLECTIONS.map((c, i) => (
          <Link
            key={c.key}
            href={`/products?collection=${c.key}`}
            data-cursor="Explore"
            className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-card border border-border-subtle p-7 md:min-h-[600px] md:p-10"
          >
            <Image
              src={c.img}
              alt={c.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-20 object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
            />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t ${c.tint} via-background/40 to-transparent`} />
            <span className="absolute left-7 top-7 text-caption02 uppercase text-brand md:left-10 md:top-10">
              0{i + 1} · {c.line}
            </span>
            <h3 className="font-display text-hero02 font-light">
              {c.name}
              <span lang="hi" className="ml-4 font-deva text-heading02 text-brand">
                {c.hi}
              </span>
            </h3>
            <p className="mt-3 max-w-sm text-body02 text-foreground-secondary">{c.copy}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-caption01 uppercase text-brand-accent">
              View {c.name}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </Reveal>
    </section>
  );
}
