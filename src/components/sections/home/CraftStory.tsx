"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CHAIN_PATH, GUIDE_PATH, PENDANTS, kite } from "./rani-haar-geometry";

const STEPS = [
  { title: "Sketch", body: "Every Kanak piece begins as a pencil drawing at our Ahmedabad atelier." },
  { title: "Gold", body: "22K gold is weighed, alloyed and cast. That weight goes straight onto your invoice." },
  { title: "Setting", body: "Rubies, pearls and the centre emerald are set by hand, one stone at a time." },
  { title: "Hallmark", body: "The BIS hallmark and 6-digit HUID are laser-marked. You can check it yourself." },
];

/**
 * The piece assembles: one Rani Haar builds itself as you scroll (sketch → gold → stones → hallmark).
 * Server HTML shows the finished necklace, so no-JS and reduced-motion visitors see the final piece.
 */
export function CraftStory() {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        setStep(0);
        const q = gsap.utils.selector(section);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (st) => setStep(Math.min(3, Math.floor(st.progress * 4))),
          },
        });
        tl.set(q("[data-sketch]"), { opacity: 1 }, 0)
          .from(q("[data-sketch] path"), { drawSVG: "0%", duration: 1, stagger: 0.02 }, 0)
          .from(q("[data-gold-clip]"), { attr: { width: 0 }, duration: 1 })
          .to(q("[data-sketch]"), { opacity: 0.18, duration: 0.6 }, "<0.3")
          .from(q("[data-stone]"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.03, ease: "back.out(2)" }, ">")
          .from(q("[data-stamp]"), { scale: 1.8, rotate: -25, opacity: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "power3.out" }, ">0.1")
          .to({}, { duration: 0.3 }); // short hold on the finished piece
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} aria-labelledby="craft-title" className="relative flex min-h-svh items-center overflow-hidden py-16 lg:py-0">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <SectionLabel>The making · scroll to build it</SectionLabel>
          <h2 id="craft-title" className="mt-5 font-display text-heading01 font-light">
            Watch a Rani Haar <em className="font-normal text-brand-accent">come to life.</em>
          </h2>
          <ol className="mt-8">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                aria-current={i === step ? "step" : undefined}
                className={[
                  "border-t border-border-subtle py-4 transition-opacity duration-500 lg:py-5",
                  i === step ? "opacity-100" : "opacity-75 max-lg:hidden", // 75%: dimmed but still 4.9:1 contrast (WCAG AA)
                ].join(" ")}
              >
                <span className="font-display text-heading03 italic text-brand">0{i + 1}</span>
                <h3 className="mt-1 font-display text-heading02">{s.title}</h3>
                <p className={["mt-2 max-w-sm text-body02 text-foreground-secondary transition-all duration-500", i === step ? "" : "lg:hidden"].join(" ")}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="order-1 lg:order-2">
          <svg viewBox="0 0 600 600" className="mx-auto h-auto max-h-[46svh] w-full max-w-[620px] lg:max-h-[78svh]" role="img" aria-labelledby="haar-desc">
            <desc id="haar-desc">A Rani Haar necklace of thirteen gold pendants with ruby centres and pearl drops, a large emerald pendant in the middle, and a BIS hallmark stamp.</desc>
            <defs>
              <linearGradient id="haar-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F6DC9A" />
                <stop offset="0.5" stopColor="#C9973F" />
                <stop offset="1" stopColor="#8A5F1F" />
              </linearGradient>
              <radialGradient id="haar-pearl" cx="0.35" cy="0.3" r="0.7">
                <stop offset="0" stopColor="#FFFDF6" />
                <stop offset="1" stopColor="#D8CBB4" />
              </radialGradient>
              <clipPath id="haar-pour">
                <rect data-gold-clip x="0" y="0" width="600" height="600" />
              </clipPath>
            </defs>

            {/* 01 · pencil sketch */}
            <g data-sketch fill="none" stroke="#E9CD8E" strokeWidth="1.4" strokeLinecap="round" opacity="0.18">
              <path d={CHAIN_PATH} />
              <path d={GUIDE_PATH} strokeDasharray="4 7" />
              {PENDANTS.map((p, i) => (
                <path key={i} d={kite(p)} />
              ))}
              {PENDANTS.filter((p) => !p.centre).map((p, i) => (
                <path key={`d${i}`} d={`M${p.x} ${p.y + p.size * 2.3}v${p.drop}`} />
              ))}
            </g>

            {/* 02 · gold pours in (clip sweeps left → right) */}
            <g clipPath="url(#haar-pour)">
              <path d={CHAIN_PATH} fill="none" stroke="url(#haar-gold)" strokeWidth="14" strokeLinecap="round" />
              <path d={GUIDE_PATH} fill="none" stroke="#FFF1C9" strokeWidth="1.2" strokeDasharray="1.5 9" strokeLinecap="round" opacity="0.7" />
              {PENDANTS.map((p, i) => (
                <path key={i} d={kite(p)} fill="url(#haar-gold)" stroke="#8A5F1F" strokeWidth="0.8" />
              ))}
              {PENDANTS.filter((p) => !p.centre).map((p, i) => (
                <path key={`s${i}`} d={`M${p.x} ${p.y + p.size * 2.3}v${p.drop}`} stroke="url(#haar-gold)" strokeWidth="1.6" />
              ))}
            </g>

            {/* 03 · stones */}
            {PENDANTS.map((p, i) =>
              p.centre ? (
                <g key={i} data-stone>
                  <path d={`M${p.x} ${p.y + 10}l12 15-12 20-12-20z`} fill="#1F6B4F" stroke="#0E3B2B" strokeWidth="0.8" />
                  <path d={`M${p.x} ${p.y + 14}l5 8-5 8-5-8z`} fill="#5FB892" opacity="0.6" />
                </g>
              ) : (
                <g key={i}>
                  <circle data-stone cx={p.x} cy={p.y + p.size * 0.95} r="4" fill="#B3263A" stroke="#6E0F1D" strokeWidth="0.6" />
                  <circle data-stone cx={p.x} cy={p.y + p.size * 2.3 + p.drop + 6} r={p.drop > 40 ? 7 : 5.5} fill="url(#haar-pearl)" />
                </g>
              ),
            )}

            {/* 04 · hallmark stamp */}
            <g data-stamp transform="translate(470 470)">
              <circle r="48" fill="rgb(14 11 9 / 0.6)" stroke="#E9CD8E" strokeWidth="1.4" />
              <circle r="41" fill="none" stroke="#E9CD8E" strokeWidth="0.6" strokeDasharray="2 3" />
              <text y="-8" textAnchor="middle" fill="#E9CD8E" fontSize="13" letterSpacing="2" fontFamily="var(--font-manrope)">BIS 916</text>
              <text y="10" textAnchor="middle" fill="#CFC3B2" fontSize="9.5" letterSpacing="1" fontFamily="var(--font-manrope)">22K · HUID</text>
              <text y="24" textAnchor="middle" fill="#CFC3B2" fontSize="9.5" letterSpacing="1.5" fontFamily="var(--font-manrope)">AB12C3</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
