"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";

type Karigar = { name: string; craft: string; years: number; image: { src: string; alt: string }; focus?: string };

/**
 * Karigar portraits framed in jharokha arches. The photo drifts inside the arch as you scroll,
 * and a thin gold arch outline draws itself around each one.
 */
export function KarigarArches({ karigars }: { karigars: Karigar[] }) {
  const root = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-arch]").forEach((el, i) => {
          gsap.fromTo(
            el.querySelector("[data-drift]"),
            { yPercent: -7 },
            { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
          gsap.from(el.querySelector("[data-outline] path"), {
            drawSVG: "50% 50%",
            duration: 1.8,
            ease: "power2.inOut",
            delay: i * 0.12,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
          gsap.from(el.querySelector("[data-window]"), {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.4,
            delay: 0.15 + i * 0.12,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <ul ref={root} className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {karigars.map((k) => (
        <li key={k.name} data-arch className="group">
          <div className="relative px-3 pt-3">
            {/* gold arch outline, a few px outside the photo */}
            <svg data-outline aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
              <path
                d="M2 398 V150 A148 148 0 0 1 298 150 V398"
                fill="none"
                stroke="#C9A04E"
                strokeOpacity="0.7"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div data-window className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-background-secondary">
              <div data-drift className="absolute -inset-y-[8%] inset-x-0">
                <Image
                  src={k.image.src}
                  alt={k.image.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-105"
                  style={{ objectPosition: k.focus ?? "50% 30%" }}
                />
              </div>
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
          <div className="mt-5 px-3">
            <p className="text-caption02 uppercase text-brand">{k.craft}</p>
            <h3 className="mt-2 font-display text-heading02">{k.name}</h3>
            <p className="mt-1 text-body02 text-foreground-subtle">{k.years} years at the bench</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
