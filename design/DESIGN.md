# Swarnika · DESIGN.md
**Direction 1 · "Sheesh Mahal Nights"** (dark cinematic heritage) · base background: **#6 Kohl & Sindoor Grainient**
Designed & built by BSX Agency. Tokens live in `design/tokens.css`.

## 1. Feeling
A dark mirror-palace at night: velvet black, warm gold light, slow and weighty movement. Royal for Kanak, crystal-clear for Vajra. **One showpiece per screen; everything else calm.**

## 2. Colour
| Token | HEX | Role |
|---|---|---|
| background | #0E0B09 | Kohl base |
| sindoor / sindoor-deep | #6E1C1F / #3A0F12 | Grainient maroon (Kanak warmth) |
| brand | #C9A04E | Gold: primary buttons, rules, accents |
| brand-accent | #E9CD8E | Italic headline line, hover glints, focus ring |
| brand-deep | #8C6424 | Gold on light surfaces (certificates, invoice card) |
| foreground / secondary / subtle | #F3EBDD / #CFC3B2 / #A8998A | Text levels |

**Contrast:** ivory on Kohl 16:1, gold 8.3:1, subtle text 7:1. All text passes WCAG AA, even on the grainient: text always sits over its darkest third, or gets a 40% Kohl scrim.

## 3. Type
- **Display:** Cormorant Garamond 300 (roman) + Italic 400 for the emotional line ("Diamonds you'll pass on.").
- **Body/UI:** Manrope 400/500/600. Caps labels use caption01/02 with wide tracking.
- **Devanagari:** Tiro Devanagari Hindi, used for accents (कनक, वज्र, स्वर्णिका), never for body text.
- **Prices:** Manrope 500, tabular numbers (`font-variant-numeric: tabular-nums`) so Count Up never jiggles.

Scale: hero01 → hero02 → heading01 → heading02 → heading03 → body01 → body02 → caption01 → caption02 (fluid with clamp).

## 4. Layout and space
- Container 1320px, gutter 22px (phone) → 56px (desktop).
- One vertical rhythm between sections: `--spacing-section` (72 → 140px).
- Cards: 4px radius (sharp, like a cut stone). Buttons: pill. Hairline gold rules (1px, 25% opacity) separate content.
- The hero is complete within the first screen: nav, headline, line, CTA, diamond, gold-rate strip.

## 5. Background system
- **Base everywhere:** Kohl & Sindoor Grainient (WebGL shader, slow 40s drift, grain on top). A static AVIF poster is used on low-end phones and under reduced motion.
- **On top, one per screen:** the hero 3D diamond with gold dust; the Kanak jaali hairlines; the Vajra cool light. Never two moving layers fighting.
- GPU budget: shader ≤ 0.5 ms/frame, paused when off-screen, DPR capped at 1.5.

## 6. Motion language (animation-vocabulary)
| Name | What it is | Timing |
|---|---|---|
| **Gilt Rise** | Headline lines rise from a mask (SplitText), stagger 0.08s | 900ms, ease-silk |
| **Shine Sweep** | ShinyText band of gold light across a key line, once in view and on hover | 3.5s loop, 6s rest |
| **Halo Open** | Images open through a growing circle or arch clip-path | 1100ms, ease-weight |
| **Facet Turn** | The 3D diamond rotates with scroll (scrub) and leans toward the cursor | scrub 1.2 |
| **Dust Drift** | Gold particles parallax at 3 depths; they part around the cursor | continuous, 30fps cap |
| **Count Up** | Price breakdown ₹ figures roll to value as they appear | 1200ms, ease-silk |
| **Curtain** | Page transition: a Kohl panel wipes up with a 1px gold hairline | 700ms, ease-weight |
| **Glint** | Buttons and cards: gold border brightens, Glare Hover streak, magnetic pull (desktop) | 320ms, ease-glint |

Rules: transform and opacity only; Lenis smooth scroll (never hijacks keyboard or anchors); custom cursor only on desktop with a fine pointer; **prefers-reduced-motion** turns everything into 200ms fades, stops particles and shader, and shows the poster still.

## 7. Signature moment
**The Vajra Solitaire:** a real-time 3D brilliant-cut diamond (React Three Fiber, MeshRefractionMaterial with chromatic dispersion) floating inside two gold halo rings, turning as you scroll, with gold dust around it. A ThreeRT photoreal render is its poster image (instant LCP), and the live 3D fades in once loaded.

## 8. Components
React Bits: Shiny Text, Glare Hover, Count Up, Circular Gallery, Scroll Stack, Metallic Paint, Split Text (Magic Bento if needed). Base UI: shadcn/ui restyled with these tokens. All licences checked before use.

## 9. What the competition does (awwwards-mcp, Nov 2026)
Boucheron: native scroll, Swiper carousels, one WebGL piece. Messika: AOS fade-ins at ~1s, one overshoot ease, no scroll storytelling. **Our edge:** scroll-driven storytelling (GSAP ScrollTrigger), a live 3D diamond and price transparency as a design feature.

## 10. Sound
None by default. Optional later: soft santoor ambience, off by default, with a mute toggle.
