"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], label, select, summary, [data-cursor]";
const MAGNET_STRENGTH = 0.28;
const MAGNET_MAX = 12;

/**
 * Desktop-only gold cursor: an exact dot + a trailing ring that grows over interactive things
 * and says "View" over jewellery. Also drives magnetic pull on [data-magnetic] buttons.
 * Touch screens, keyboards and reduced-motion users keep the normal system cursor.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const r = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(r);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");
    const d = dot.current!, g = ring.current!;
    const target = { x: -100, y: -100 }, pos = { x: -100, y: -100 };
    let raf = 0, magnet: HTMLElement | null = null;

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      g.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };

    const releaseMagnet = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      d.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      html.dataset.cursorVisible = "true";
      if (!raf) raf = requestAnimationFrame(loop);

      const el = (e.target as Element | null)?.closest?.<HTMLElement>(INTERACTIVE) ?? null;
      html.dataset.cursorHover = el ? "true" : "false";
      setLabel(el?.dataset.cursor ?? "");

      const m = (e.target as Element | null)?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) releaseMagnet();
      if (m) {
        magnet = m;
        const b = m.getBoundingClientRect();
        const dx = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, (e.clientX - (b.left + b.width / 2)) * MAGNET_STRENGTH));
        const dy = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, (e.clientY - (b.top + b.height / 2)) * MAGNET_STRENGTH));
        m.style.translate = `${dx}px ${dy}px`;
      }
    };
    const onLeave = () => {
      html.dataset.cursorVisible = "false";
      releaseMagnet();
    };
    const onDown = () => (html.dataset.cursorDown = "true");
    const onUp = () => (html.dataset.cursorDown = "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      releaseMagnet();
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <span className="cursor-ring__circle">{label && <span className="cursor-ring__label">{label}</span>}</span>
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
