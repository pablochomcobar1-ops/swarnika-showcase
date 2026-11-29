"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

/**
 * The big photo on a piece page. On desktop (mouse/trackpad) it magnifies 2× under the cursor,
 * so visitors can study the setting and the karigari. Phones get the plain photo.
 */
export function PieceImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);

  const fine = (e: PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!fine(e) || !ref.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    ref.current.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };

  return (
    <div
      className="glare relative aspect-[4/5] overflow-hidden rounded-card border border-border-subtle bg-background-secondary"
      data-cursor={zoom ? undefined : "Zoom"}
      onPointerEnter={(e) => fine(e) && setZoom(true)}
      onPointerLeave={() => setZoom(false)}
      onPointerMove={move}
    >
      <div
        ref={ref}
        className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-silk)] motion-reduce:transition-none"
        style={{ transform: zoom ? "scale(2)" : "scale(1)" }}
      >
        <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}
