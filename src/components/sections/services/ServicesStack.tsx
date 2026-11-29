"use client";

import Image from "next/image";
import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack";
import { Button } from "@/components/ui/Button";
import type { Service } from "@/lib/schema";

/**
 * Card look for the vendored ScrollStack. `!` (important) so it always wins over the library's own CSS,
 * whatever order the stylesheets load in.
 */
const CARD = [
  "!h-auto !min-h-[25rem] md:!h-[27rem] !p-0 overflow-hidden",
  "!rounded-card !bg-[#16110d] !text-foreground",
  "!shadow-[0_0_0_1px_rgb(201_160_78/0.22),0_-18px_50px_-24px_rgb(0_0_0/0.8),0_30px_60px_-30px_rgb(0_0_0/0.7)]",
].join(" ");

/** The first card's photo is the biggest thing on screen at load (phone band or desktop half), so it loads straight away. */
const firstLoad = (i: number) => (i === 0 ? ({ loading: "eager", fetchPriority: "high" } as const) : {});

/**
 * The seven services as cards that stack on top of each other while you scroll (React Bits ScrollStack,
 * driven by the page scroll so Lenis keeps doing the smoothing).
 */
export function ServicesStack({ services }: { services: Service[] }) {
  const total = String(services.length).padStart(2, "0");
  return (
    <ScrollStack
      className="svc-stack [&_.scroll-stack\_\_inner]:!px-0"
      useWindowScroll
      smoothScroll={false}
      stackPosition="16%"
      itemDistance={64}
      itemStackDistance={16}
      itemScale={0.035}
      baseScale={0.86}
      dimAmount={0.32}
      holdDistance={160}
    >
      {services.map((s, i) => (
        <ScrollStackItem key={s.slug} itemClassName={CARD}>
          <article id={s.slug} aria-labelledby={`${s.slug}-title`} className="grid h-full scroll-mt-32 md:grid-cols-[1.15fr_1fr]">
            {/* phones: a slim photo band on top of the card */}
            <div className="relative h-28 md:hidden">
              <Image src={s.image.src} alt="" fill sizes="100vw" className="object-cover" {...firstLoad(i)} />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,#16110d_0%,transparent_70%)]" />
            </div>
            <div className="flex flex-col p-6 pt-2 sm:p-8 md:pt-8 lg:p-12">
              <p className="text-caption02 uppercase text-brand tabular">
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <h2 id={`${s.slug}-title`} className="mt-4 font-display text-heading01 font-light leading-none">
                {s.title}
              </h2>
              {s.titleHi && (
                <p lang="hi" className="mt-2 font-deva text-body01 text-brand">
                  {s.titleHi}
                </p>
              )}
              <p className="mt-4 max-w-md text-body01 text-foreground-secondary">{s.summary}</p>
              <ul className="mt-5 grid gap-2 text-body02">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3">
                    <span aria-hidden="true" className="size-1.5 rotate-45 bg-brand" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <Button href={s.cta.href} variant="outline">
                  {s.cta.label}
                </Button>
              </div>
            </div>
            <div className="relative hidden md:block">
              <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1280px) 520px, 42vw" className="object-cover" {...firstLoad(i)} />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#16110d_0%,transparent_35%)]" />
            </div>
          </article>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
