"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scroll. Off for reduced-motion users; anchor links still work. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
