"use client";

import { useRef, type ReactNode } from "react";
import { INTRO_DONE_EVENT, introIsPlaying } from "@/components/layout/intro-flag";
import { gsap, SplitText, useGSAP } from "./gsap";

/**
 * A page title that rises line by line out of a mask (the same "Gilt Rise" as the home hero).
 * Mark the parts to split with data-split; the real text is always in the HTML for search and screen readers.
 */
export function SplitHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(root.current!.querySelectorAll("[data-split]"), { type: "lines", mask: "lines", aria: "none" });
        const tl = gsap.timeline().from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.09 });
        if (introIsPlaying()) {
          tl.pause();
          const go = () => tl.play();
          window.addEventListener(INTRO_DONE_EVENT, go, { once: true });
          return () => {
            window.removeEventListener(INTRO_DONE_EVENT, go);
            split.revert();
          };
        }
        return () => split.revert();
      });
    },
    { scope: root },
  );
  return (
    <h1 ref={root} className={className}>
      {children}
    </h1>
  );
}
