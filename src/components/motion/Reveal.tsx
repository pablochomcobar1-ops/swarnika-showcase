"use client";

import { useRef, type HTMLAttributes, type ReactNode } from "react";
import { gsap, useGSAP } from "./gsap";

/**
 * Fades + lifts direct children (or [data-reveal] descendants) into view once.
 * Reduced motion: content is simply visible.
 */
export function Reveal({
  children,
  className = "",
  stagger = 0.08,
  y = 28,
  ...rest
}: { children: ReactNode; className?: string; stagger?: number; y?: number } & Omit<HTMLAttributes<HTMLDivElement>, "children" | "className">) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current!;
        const targets = el.querySelectorAll("[data-reveal]").length ? el.querySelectorAll("[data-reveal]") : el.children;
        gsap.from(targets, { y, autoAlpha: 0, duration: 1.1, stagger, scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}
