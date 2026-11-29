"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { formatINR } from "@/lib/format";

export type VitrineItem = {
  slug: string;
  name: string;
  metal: string;
  collection: "kanak" | "vajra";
  image: { src: string; alt: string };
  total: number;
};

/**
 * Walk the vitrine: on desktop the section pins and the arched cases glide sideways with your scroll.
 * On phones (and with reduced motion) it's a native swipe row with snap points.
 */
export function FeaturedVitrine({ items }: { items: VitrineItem[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        // how far the row must travel so the last case ends one gutter from the screen's right edge
        const distance = () => {
          const gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--spacing-gutter")) || 56;
          const left = t.getBoundingClientRect().left - (gsap.getProperty(t, "x") as number);
          return Math.max(0, left + t.scrollWidth + gutter - window.innerWidth);
        };
        gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (st) => bar.current && (bar.current.style.transform = `scaleX(${st.progress})`),
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      aria-labelledby="vitrine-title"
      className="relative overflow-hidden py-section lg:flex lg:h-svh lg:items-center lg:py-0"
    >
      <div className="container-site lg:flex lg:items-center lg:gap-14">
        <header className="mb-10 lg:mb-0 lg:w-[22rem] lg:shrink-0">
          <SectionLabel>Featured pieces</SectionLabel>
          <h2 id="vitrine-title" className="mt-5 font-display text-heading01 font-light">
            Walk the <em className="font-normal text-brand-accent">vitrine.</em>
          </h2>
          <p className="mt-5 max-w-xs text-body02 text-foreground-subtle">
            Eight pieces from Kanak and Vajra, each under its own light. Prices are opened up on every piece.
          </p>
          <div aria-hidden="true" className="mt-8 hidden h-px w-52 bg-border lg:block">
            <span ref={bar} className="block h-full origin-left scale-x-0 bg-brand" />
          </div>
        </header>

        {/* desktop: clip only the left edge so cases vanish at the heading, and bleed off the right */}
        {/* the left 80px is a soft mask (not a painted block), so cases fade out over the moving smoke;
            the track starts 80px in, so the first case is fully visible at rest */}
        <div className="relative lg:min-w-0 lg:flex-1 lg:[clip-path:inset(-20%_-100vw_-20%_0)] vitrine-mask">
          <ul
            ref={track}
            className="-mx-[var(--spacing-gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--spacing-gutter)] pb-4 [scrollbar-width:none] lg:mx-0 lg:snap-none lg:gap-9 lg:overflow-visible lg:pl-20 lg:pr-0 lg:pb-0"
          >
            {items.map((p, i) => (
              <li key={p.slug} className="w-[72vw] max-w-[340px] shrink-0 snap-start lg:w-[340px]">
                <Link href={`/products/${p.slug}`} className="group block" data-cursor="View">
                  <div className="relative aspect-[340/440] overflow-hidden rounded-t-[999px] rounded-b-card bg-background-secondary shadow-[inset_0_0_0_1px_rgb(201_160_78/0.2)]">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      fill
                      sizes="(min-width: 1024px) 340px, 72vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-silk)] group-hover:scale-105"
                    />
                    {/* the case's spotlight */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgb(255_240_210/0.18),transparent_70%)]"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-heading03 leading-tight transition-colors group-hover:text-brand-accent">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-caption01 uppercase text-foreground-subtle">
                        {p.metal} · {p.collection === "kanak" ? "Kanak" : "Vajra"} ·{" "}
                        <span className="tabular normal-case tracking-normal">{formatINR(p.total)}</span>
                      </p>
                    </div>
                    <span aria-hidden="true" className="font-display text-heading02 text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
