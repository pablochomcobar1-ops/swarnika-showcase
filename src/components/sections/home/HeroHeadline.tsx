"use client";

import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import ShinyText from "@/components/reactbits/ShinyText";

gsap.registerPlugin(SplitText, useGSAP);

/**
 * Gilt Rise: "Gold you can trust." rises line by line out of a mask; the italic line follows,
 * then a ShinyText gold sweep passes over it every few seconds.
 */
export function HeroHeadline() {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create("[data-split]", { type: "lines", mask: "lines", linesClass: "gilt-line" });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.09 })
          .from("[data-follow]", { yPercent: 40, autoAlpha: 0, duration: 1.2 }, "-=0.85")
          .from("[data-fade]", { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, "-=0.9");
        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <h1 className="font-display text-hero01 font-light tracking-[-0.01em] text-balance">
        <span data-split className="block">
          Gold you can trust.
        </span>
        <em data-follow className="block font-normal">
          <ShinyText color="#E9CD8E" shineColor="#FFF6DC" speed={3.5} delay={6} shineWidth={30} softness={0.9}>
            Diamonds you&apos;ll pass&nbsp;on.
          </ShinyText>
        </em>
      </h1>
    </div>
  );
}
