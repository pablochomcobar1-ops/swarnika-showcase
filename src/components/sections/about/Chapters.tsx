"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";

type Chapter = { year: string; title: string; body: string };

/** The family story as a timeline: a gold thread draws down with the scroll and each year lights up as it passes. */
export function Chapters({ chapters }: { chapters: Chapter[] }) {
  const root = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-thread]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
        );
        gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el) => {
          gsap.from(el, { autoAlpha: 0.15, y: 30, duration: 1, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
          gsap.from(el.querySelector("[data-year]"), {
            color: "rgb(243 235 221 / 0.18)",
            duration: 1.2,
            scrollTrigger: { trigger: el, start: "top 65%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative grid gap-14 pl-8 sm:pl-12 lg:gap-20">
      <span aria-hidden="true" className="absolute inset-y-2 left-0 w-px bg-border-subtle" />
      <span data-thread aria-hidden="true" className="absolute inset-y-2 left-0 w-px origin-top bg-gradient-to-b from-brand-accent via-brand to-brand/40" />
      {chapters.map((c) => (
        <li key={c.year} data-chapter className="relative">
          <span aria-hidden="true" className="absolute -left-8 top-5 size-2 -translate-x-1/2 rotate-45 bg-brand sm:-left-12" />
          <p data-year className="font-display text-hero02 font-light leading-none text-brand-accent tabular">
            {c.year}
          </p>
          <h3 className="mt-3 font-display text-heading02">{c.title}</h3>
          <p className="mt-3 max-w-lg text-body01 text-foreground-secondary">{c.body}</p>
        </li>
      ))}
    </ol>
  );
}
