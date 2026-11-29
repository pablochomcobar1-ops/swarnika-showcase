"use client";

import { useEffect, useRef, useState } from "react";
import { formatINR } from "@/lib/format";

/**
 * Rolls a ₹ figure up to `value` the first time it scrolls into view (1.2 s, ease-silk).
 * Server-renders the final value, so no-JS and screen readers always get the real number.
 */
export function CountUpINR({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const prev = useRef(value);

  // animate on first view
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / 1200);
          const eased = 1 - Math.pow(1 - k, 4);
          setShown(Math.round(value * eased));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // only the first reveal animates from 0
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // later value changes (e.g. natural ↔ lab-grown) glide from the old value
  useEffect(() => {
    if (prev.current === value) return;
    const from = prev.current;
    prev.current = value;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(r);
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / 700);
      setShown(Math.round(from + (value - from) * (1 - Math.pow(1 - k, 4))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span ref={ref} className={`tabular ${className}`}>
      <span aria-hidden="true">{formatINR(shown)}</span>
      <span className="sr-only">{formatINR(value)}</span>
    </span>
  );
}
