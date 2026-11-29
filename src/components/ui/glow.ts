import type { PointerEvent } from "react";

/** Cursor-following edge light on cards (desktop pointers only; CSS does the drawing). */
export function onGlow(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
}

export const glowCard =
  "relative overflow-hidden rounded-card border border-border-subtle bg-background-secondary/70 p-6 backdrop-blur-sm md:p-8 " +
  "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-300 " +
  "before:bg-[radial-gradient(260px_circle_at_var(--gx)_var(--gy),rgb(201_160_78/0.16),transparent_70%)] hover:before:opacity-100";
