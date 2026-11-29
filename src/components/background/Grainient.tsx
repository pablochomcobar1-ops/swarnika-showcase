"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FRAGMENT, VERTEX } from "./grainient-shader";
import { paramsForScroll } from "./grainient-params";
import { isScrolling } from "@/components/motion/scroll-activity";

const FPS = 30;
const SCROLL_FPS_PHONE = 20;
const RES_SCALE = 0.5; // a soft gradient looks identical at half resolution, at a quarter of the GPU cost
const RES_SCALE_PHONE = 0.3; // phones: the smoke is soft enough that a third of the pixels looks the same

/**
 * Fixed, full-page animated background (Kohl & Sindoor Grainient).
 * - Poster image underneath: shown instantly, and kept if WebGL is missing or the context is lost.
 * - Reduced motion: one still frame, no animation.
 * - Always drifting (pauses only while the tab is hidden); capped at 30 fps and DPR 1.5, 20 fps on phones mid-scroll.
 */
export function Grainient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const heroBoost = usePathname() === "/";
  const boostRef = useRef(heroBoost);
  useEffect(() => {
    boostRef.current = heroBoost; // read by the render loop without restarting WebGL on navigation
  }, [heroBoost]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return; // poster stays

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uSindoor = u("uSindoor"), uGold = u("uGold"), uFlow = u("uFlow");

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (coarse ? RES_SCALE_PHONE : RES_SCALE);
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const start = performance.now() - 40_000; // begin mid-drift so the first frame already looks composed
    const draw = (now: number) => {
      const p = paramsForScroll(window.scrollY, window.innerHeight, boostRef.current);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uSindoor, p.sindoor);
      gl.uniform1f(uGold, p.gold);
      gl.uniform1f(uFlow, p.flow);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    resize();
    draw(performance.now());
    setReady(true);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // the smoke never stops; on phones it eases to 20 fps while a scroll is in progress so scrolling stays smooth
      const fps = coarse && isScrolling() ? SCROLL_FPS_PHONE : FPS;
      if (now - last < 1000 / fps) return;
      last = now;
      draw(now);
    };
    const play = () => { if (!reduce && !raf && !document.hidden) raf = requestAnimationFrame(loop); };
    const pause = () => { cancelAnimationFrame(raf); raf = 0; };
    const onVisibility = () => (document.hidden ? pause() : play());
    const onResize = () => { resize(); draw(performance.now()); };
    // still frame mode still follows the hero→page blend while scrolling
    const onScroll = () => { if (reduce) draw(performance.now()); };
    const onLost = (e: Event) => { e.preventDefault(); pause(); setReady(false); };

    play();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      pause();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-background">
      {/* poster: instant first paint and the no-WebGL fallback */}
      <div className="absolute inset-0 bg-[url(/images/grainient-poster.avif)] bg-cover bg-center" />
      <canvas
        ref={canvasRef}
        data-ready={ready}
        className="absolute inset-0 size-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100"
      />
    </div>
  );
}
