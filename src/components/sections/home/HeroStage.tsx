"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { INTRO_DONE_EVENT, introIsPlaying } from "@/components/layout/intro-flag";

// three.js (~250 KB) loads only in the browser, after the page has painted
const DiamondScene = dynamic(() => import("@/components/three/DiamondScene"), { ssr: false });

function canUseLive3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The hero showpiece. The ThreeRT photoreal render is the poster (instant, and it's the LCP image);
 * the live 3D diamond mounts when the browser is idle and cross-fades in once its first frame is drawn.
 */
export function HeroStage() {
  const [mount, setMount] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!canUseLive3D()) return;
    let id = 0;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 600));
    const schedule = () => {
      id = ric(() => setMount(true), { timeout: 2500 } as IdleRequestOptions) as number;
    };
    // never compile 3D shaders while the opening intro is animating (keeps the gold drawing smooth)
    if (introIsPlaying()) window.addEventListener(INTRO_DONE_EVENT, schedule, { once: true });
    else schedule();
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, schedule);
      (window.cancelIdleCallback ?? window.clearTimeout)(id);
    };
  }, []);

  return (
    <div
      className="relative mx-auto aspect-square w-[78%] max-w-[620px] [mask-image:radial-gradient(circle_closest-side_at_50%_50%,#000_88%,transparent_100%)] lg:w-full"
      data-live={live}
    >
      <Image
        src="/renders/hero-diamond.avif"
        alt="A brilliant-cut diamond floating inside two gold halo rings"
        fill
        priority
        sizes="(min-width: 1024px) 620px, 78vw"
        className="object-cover transition-opacity duration-1000 ease-[var(--ease-silk)] data-[hide=true]:opacity-0"
        data-hide={live}
      />
      {mount && (
        <div className="absolute inset-0 opacity-0 transition-opacity duration-1000 ease-[var(--ease-silk)] data-[on=true]:opacity-100" data-on={live}>
          <DiamondScene onReady={() => setLive(true)} onFail={() => { setLive(false); setMount(false); }} />
        </div>
      )}
    </div>
  );
}
