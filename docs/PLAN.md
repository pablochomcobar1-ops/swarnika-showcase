# Swarnika Showcase: Build Plan (Stage 3)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax. Each task ships to the owner as **one zip** + the exact `git add / commit / push` commands, then waits for his OK.

**Goal:** A 5-page, front-end-only jewellery showcase (Swarnika) that BSX Agency demos to jewellers, good enough for an Awwwards Site of the Day.

**Architecture:** Next.js App Router, statically rendered (SSG). All content lives in one typed config file; pages read it at build time. Interactive pieces (3D diamond, grainient shader, galleries, forms) are client islands, lazy-loaded below the fold or after first paint. No backend, no database: forms validate and show a finished success screen, nothing is stored.

**Tech Stack:** Next.js 16.4 · React 19.3 · TypeScript · Tailwind CSS 4.3 · GSAP 3.15 + @gsap/react 2.1 (ScrollTrigger, SplitText, DrawSVG: free) · motion 14 (motion/react) · Lenis 1.3 · three 0.187 + @react-three/fiber 9.8 + @react-three/drei 10.7 · ogl 1.0 (React Bits Circular Gallery) · zod 4.6 + react-hook-form 7.92 · react-day-picker 10 · Vitest 5 + Testing Library · Playwright 1.65

**Spec:** `docs/BRIEF.md` (Stage 1) + `design/DESIGN.md` and `design/tokens.css` (Stage 2)

## Global Constraints
- Credit line in footer: `Designed & built by BSX Agency`. Demo notice: `Swarnika is a fictional brand created as a design demo.`
- Brand: **Swarnika (स्वर्णिका)**. Tagline: **Gold you can trust. Diamonds you'll pass on.** Collections **Kanak (कनक)** and **Vajra (वज्र)**.
- Direction 1 "Sheesh Mahal Nights" on the **Kohl & Sindoor Grainient** base everywhere; one showpiece per screen.
- Colours, type, spacing and motion come **only** from `design/tokens.css` (no raw hex in components).
- Fonts are self-hosted via `next/font/google`: Cormorant Garamond, Manrope, Tiro Devanagari Hindi (all OFL).
- Currency ₹ with Indian grouping (`₹1,24,614`). All prices are labelled **sample**. The gold-rate strip says `Sample rates`.
- Sample phone `+91 98765 43210`, WhatsApp `919876543210`, email `hello@swarnika.example`, location `CG Road, Ahmedabad` (no street number).
- Showroom hours: Mon–Sun 11:00–20:30 IST, slots every 30 min, last slot 20:00. Bookings from today to +60 days. Date logic in **Asia/Kolkata**.
- GST 3% on (gold + stone + making). BIS hallmark fee ₹45 per piece (before GST).
- Reviews are marked `Sample review`. No fake urgency, no fake counters.
- Performance (mobile, throttled 4G): **LCP < 2.5 s, CLS < 0.1, INP < 200 ms**. Lighthouse mobile ≥ 90 performance, 100 accessibility / best practices / SEO.
- `prefers-reduced-motion`: 200 ms fades only; shader, particles and 3D replaced by poster stills.
- Licences: React Bits (MIT + Commons Clause, OK for sites), Unsplash/Pexels licence, Gemini images made for this project, ThreeRT render is our own. Each source is recorded in `CREDITS.md`.

## Review Focus
1. **Late-night booking (IST vs UTC):** a visitor at 00:30 IST must see *today* as the IST date, and past slots today are disabled. → test in Task 3.
2. **Big and odd numbers:** ₹ formatting for 0, lakhs and crores, and decimals rounded to whole rupees. → test in Task 2.
3. **Filters that match nothing / junk URLs:** `/products?category=xyz` ignores the junk value; zero matches show an empty state with "Clear filters". → test in Task 9.
4. **Unknown product slug:** `/products/not-real` returns the styled 404, never a crash. → test in Task 10.
5. **No WebGL, slow phone, no JS:** all text, prices and forms still render from SSR; the hero shows the poster still. → test in Task 6 and the Playwright no-JS run in Stage 6.

---

## Site map and URLs (site-architecture)

```mermaid
flowchart LR
  H["/ Home"] --> P["/products Catalogue"]
  P --> D["/products/[slug] Piece"]
  H --> S["/services"]
  H --> A["/about"]
  H --> C["/contact Book a visit"]
  D -- Enquire --> C
  D -- WhatsApp --> W(("wa.me"))
  S -- Video-call --> C
  H -.-> X["/privacy"]
  H -.-> N["404"]
```

Nav: Home · Collections (`/products`) · Services · About · Contact + **Book a Visit** (`/contact#book`). Filters live in the URL: `/products?collection=kanak&category=necklaces&metal=22K&occasion=bridal`.

**Data flow:** `site.config.ts` → zod-validated at build → server components render HTML → client islands hydrate (3D, shader, gallery, forms). Form submit → zod validate in the browser → success screen + "Send on WhatsApp too" link with the booking pre-filled. Nothing leaves the browser except a user-tapped wa.me link.

## Key decisions (architecture-decision-records, short form)
| # | Decision | Why |
|---|---|---|
| ADR-1 | Next.js App Router, fully static | Instant pages, free Vercel hosting, easy SEO |
| ADR-2 | One `site.config.ts` for all content | BSX re-skins for a prospect in minutes |
| ADR-3 | No backend in the demo | Zero attack surface and cost; a real client gets server actions + Turnstile + rate limits later |
| ADR-4 | Live 3D diamond = R3F `MeshRefractionMaterial`; ThreeRT render = poster | Photoreal first paint (LCP), interactive after load |
| ADR-5 | GSAP for scroll stories, motion/react for UI micro-interactions | Each where it's strongest; no overlap |
| ADR-6 | React Bits components copied into `src/components/reactbits/` | Owned code, restyled with our tokens |

## SEO keywords per page (free research; volumes not measured)
| Page | Primary | Secondary |
|---|---|---|
| Home | jewellers in Ahmedabad | gold and diamond jewellery Ahmedabad, BIS hallmark jewellery |
| Products | bridal jewellery Ahmedabad | kundan necklace, polki jewellery, diamond solitaire ring, mangalsutra designs |
| Piece | `<piece name> price` | 22K gold price breakdown, lab-grown vs natural diamond price |
| Services | old gold exchange Ahmedabad | custom jewellery design, jewellery repair, video call jewellery shopping |
| About | heritage jewellery house Ahmedabad | karigar handmade jewellery |
| Contact | book jewellery showroom visit | jewellery store CG Road |

Each page gets a unique title (≤ 60 chars), meta description (≤ 155), one H1, Open Graph image, and JSON-LD (`JewelryStore` on Home/Contact, `Product` with `offers.price` marked sample on pieces, `BreadcrumbList`).

## Page patterns and sections (vectorlab page-patterns)
Background on every section = the grainient base (already approved). Showpiece column = the one moving thing on that screen.

| Page / section | Layout | Signature motion | Showpiece & component source |
|---|---|---|---|
| **Home · Hero** | 2-col (text / stage), gold-rate strip pinned at bottom | Gilt Rise headline, Facet Turn diamond, Dust Drift | ThreeRT poster → R3F diamond (custom), **Shiny Text** (React Bits) on italic line |
| Home · Collections split | 2 full-height cards Kanak / Vajra | Halo Open on hover image, jaali DrawSVG on Kanak | custom |
| Home · Featured pieces | Curved drag ring | inertia drag | **Circular Gallery** (React Bits, ogl) |
| Home · Craft story | Pinned 4-step scroll (Sketch → Gold → Setting → Hallmark) | ScrollTrigger pin + scrub, DrawSVG line art | custom GSAP |
| Home · Price, opened up | Bento: breakdown, HUID, IGI, lab-grown | **Count Up** on ₹, cursor edge light | **Count Up** + Magic Bento (React Bits) |
| Home · Services teaser | 3 cards + link | Glint hover | custom |
| Home · Reviews | Quote carousel (sample-labelled) | fade/slide | motion/react |
| Home · Book CTA | Centered statement + button | Shine Sweep on button | **Shiny Text**, magnetic button |
| **Products** | Filter bar (sticky) + 3/2/1-col grid | Flip on filter change, Glare streak | **Glare Hover** (React Bits), GSAP Flip |
| **Piece** | Gallery left / details right; breakdown table | Count Up, toggle spring | custom + **Count Up** |
| **Services** | 7 stacked cards | cards pin and stack | **Scroll Stack** (React Bits) |
| **About** | Editorial story, karigar portraits, showroom | Split Text headings, Halo Open images | **Split Text** (React Bits) |
| **Contact** | Booking form + contact form + map placeholder + WhatsApp | field focus glints, success reveal | shadcn/ui-style inputs, react-day-picker |
| Global | Header, footer, preloader (≤ 1.5 s, real asset loading), Curtain page transition, desktop cursor | Lenis smooth scroll | **Metallic Paint** logo in preloader/footer |

Before building each background or showpiece, the owner is shown 3–4 options and asked (background habit).

## Performance budget
- Hero LCP element = ThreeRT poster (AVIF, `priority`, ≤ 120 KB mobile). Three.js bundle loads **after** first paint via `next/dynamic({ ssr:false })` + `requestIdleCallback`.
- JS on first load ≤ 180 KB gzip (excluding lazily loaded 3D chunk ≤ 250 KB).
- Grainient shader: DPR cap 1.5, 30 fps cap, paused off-screen (IntersectionObserver) and on `document.hidden`.
- All images via `next/image`, AVIF/WebP, explicit sizes (no CLS). Fonts `display: swap` with size-adjusted fallbacks.

## Security plan (threat model)
- **We protect:** visitor trust (no tracking without consent), the booking details a visitor types, the brand's reputation, the BSX repo and accounts.
- **Attackers:** bots spamming forms (not possible: nothing is sent), script injection via URL params, malicious dependencies, account takeover of GitHub/Vercel.
- **Entry points:** URL query params (`/products?…`), route params (`[slug]`), form inputs, third-party scripts (none planned), npm packages.
- **Controls:** zod parsing of all params and inputs; React escaping (no `dangerouslySetInnerHTML` except JSON-LD built from our own config); strict CSP with nonces, HSTS, `frame-ancestors 'none'`, Referrer-Policy, Permissions-Policy; no secrets anywhere (`.env.example` only); lockfile committed, `npm audit`, gitleaks; Dependabot + branch protection + 2FA. Full checklist in Stage 5.

---

## File structure
```
src/
  app/
    layout.tsx · globals.css · page.tsx            # Home
    products/page.tsx · products/[slug]/page.tsx
    services/page.tsx · about/page.tsx · contact/page.tsx · privacy/page.tsx
    not-found.tsx · sitemap.ts · robots.ts · opengraph-image.tsx
  content/site.config.ts                           # ALL content (brand, contact, rates, products, services, reviews)
  lib/
    schema.ts        # zod schemas + TS types for the config
    pricing.ts       # price breakdown maths
    format.ts        # formatINR, formatWeight
    booking.ts       # IST dates, slots, booking schema
    whatsapp.ts      # wa.me link builder
    filters.ts       # parse/apply catalogue filters
  components/
    layout/  Header · Footer · SmoothScroll · PageTransition · Cursor · Preloader
    background/ Grainient (shader + poster fallback)
    three/   DiamondStage · Diamond · GoldDust
    sections/home/ Hero · CollectionsSplit · Featured · CraftStory · PriceBento · ServicesTeaser · Reviews · BookCta
    product/ ProductCard · FilterBar · PriceBreakdown · LabGrownToggle · EnquireActions · Gallery
    forms/   BookingForm · ContactForm · Field · SuccessPanel
    reactbits/ ShinyText · GlareHover · CountUp · CircularGallery · ScrollStack · MetallicPaint · SplitText · MagicBento
    ui/      Button · SectionLabel · SectionTitle · GoldRateStrip
tests/unit/*.test.ts · tests/e2e/*.spec.ts
public/images/** · public/renders/hero-diamond.{avif,webp,jpg}
```

## Tasks (each task = one zip in Stage 4)

### Task 1: Project scaffold, tokens, fonts, layout shell
**Files:** create `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/globals.css` (imports Tailwind + pastes `design/tokens.css`), `src/components/layout/{Header,Footer,SmoothScroll}.tsx`, `src/components/ui/{Button,SectionLabel,SectionTitle}.tsx`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `CREDITS.md`
**Interfaces — Produces:** `<Button variant="gold"|"outline"|"link" size="md"|"lg" href?>`, `<SectionLabel>`, `<SectionTitle as="h1"|"h2">`, CSS utilities `text-hero01…caption02`, `bg-background`, `text-brand` etc.
- [ ] Step 1: Scaffold Next 16 + TS + Tailwind 4; install the stack above; add scripts `dev`, `build`, `test`, `test:e2e`, `lint`.
- [ ] Step 2: Fonts via `next/font/google` as CSS variables `--font-display`, `--font-sans`, `--font-deva`.
- [ ] Step 3: Header (logo SVG from `brand/`, nav, Book a Visit; mobile menu as an accessible dialog with focus trap) and Footer (credit line + demo notice).
- [ ] Step 4: Verify `npm run build` passes and `npm run dev` shows the shell at 375 px and 1440 px with no sideways scroll (agent-browser screenshots).
- [ ] Step 5: Ship zip + `git add . && git commit -m "feat: scaffold, tokens, fonts, layout shell" && git push`.

### Task 2: Config schema, formatting and pricing engine (TDD)
**Files:** create `src/lib/schema.ts`, `src/lib/format.ts`, `src/lib/pricing.ts`, `src/content/site.config.ts` (brand, contact, rates; 2 placeholder products), `tests/unit/format.test.ts`, `tests/unit/pricing.test.ts`, `tests/unit/config.test.ts`
**Interfaces — Produces:**
- `type Collection = "kanak" | "vajra"`; `type Category = "necklaces"|"bridal-sets"|"earrings"|"rings"|"bangles-kadas"|"mangalsutra"|"mens"`; `type Metal = "24K"|"22K"|"18K"|"14K"`; `type Occasion = "bridal"|"festive"|"everyday"|"gifting"`
- `type Product = { slug; name; nameHi?; collection; category; metal; occasions: Occasion[]; netGoldWeightG: number; grossWeightG: number; makingPct: number; stone?: { kind: "diamond"|"polki"|"kundan"|"gemstone"; carat?: number; priceInr: number; labGrownPriceInr?: number; cert?: "IGI"|"GIA" }; huid?: string; images: { src: string; alt: string }[]; story: string }`
- `type GoldRates = { "24K": number; "22K": number; "18K": number; "14K": number; updatedAt: string }` (per gram, INR)
- `formatINR(n: number): string` → `"₹1,24,614"`; `formatWeight(g: number): string` → `"86.4 g"`
- `priceBreakdown(p: Product, rates: GoldRates, opts?: { labGrown?: boolean }): { goldValue: number; stoneValue: number; making: number; hallmark: number; gst: number; total: number }`, where making = makingPct% of goldValue, hallmark = 45, gst = 3% of (gold + stone + making), every value rounded to whole rupees, total = sum of all five.
- `siteConfigSchema` (zod); `export const site` is parsed through it at import time.
- [ ] Step 1: Write failing tests:
  - `formatINR(0) === "₹0"`, `formatINR(124614) === "₹1,24,614"`, `formatINR(12345678.6) === "₹1,23,45,679"`
  - `priceBreakdown` for 10 g 22K at ₹11,240, makingPct 10, no stone → `{ goldValue:112400, stoneValue:0, making:11240, hallmark:45, gst:3709, total:127394 }`
  - lab-grown flag uses `labGrownPriceInr`; flag on a product without lab-grown price falls back to `priceInr`
  - config test: duplicate slugs and a product with zero images fail the schema
- [ ] Step 2: Run `npm test`. Expect FAIL (functions not defined).
- [ ] Step 3: Implement the four modules (Intl `en-IN` formatter).
- [ ] Step 4: Run `npm test`. Expect PASS.
- [ ] Step 5: Ship zip + commit `feat: config schema and pricing engine`.

### Task 3: Booking rules and WhatsApp links (TDD)
**Files:** create `src/lib/booking.ts`, `src/lib/whatsapp.ts`, `tests/unit/booking.test.ts`, `tests/unit/whatsapp.test.ts`
**Interfaces — Produces:**
- `todayIST(now?: Date): string` (YYYY-MM-DD in Asia/Kolkata)
- `availableSlots(date: string, now?: Date): string[]` ("11:00"…"20:00"; today drops slots earlier than now + 60 min; dates outside today…+60 → `[]`)
- `bookingSchema` (zod): `name` 2–60 chars; `phone` Indian mobile `^[6-9]\d{9}$` after stripping spaces/`+91`; `email` optional valid; `date` within window; `slot` in `availableSlots(date)`; `interest` ∈ `"bridal"|"diamonds"|"custom"|"exchange"|"other"`; `pieceSlug?`; `consent` must be `true`
- `contactSchema`: name, phone or email (at least one), message 10–800 chars, consent
- `whatsappLink(message: string, number?: string): string` → `https://wa.me/919876543210?text=<encodeURIComponent>`
- [ ] Step 1: Failing tests: `todayIST(new Date("2026-11-27T19:00:00Z")) === "2026-11-28"` (00:30 IST); at 18:45 IST today `availableSlots(today)` → `["20:00"]`, at 19:30 IST → `[]`; phone `"+91 98765 43210"` passes, `"12345 67890"` fails; date +61 days fails; WhatsApp text with `&` and Hindi is encoded and round-trips through `decodeURIComponent`.
- [ ] Step 2: `npm test`, expect FAIL. Step 3: implement (use `Intl.DateTimeFormat` with `timeZone: "Asia/Kolkata"`, no date library). Step 4: `npm test`, expect PASS.
- [ ] Step 5: Ship zip + commit `feat: booking rules and whatsapp links`.

### Task 4: Full content
**Files:** modify `src/content/site.config.ts` (24 products: 12 Kanak + 12 Vajra across all 7 categories; 7 services; 6 sample reviews; about story; FAQ), add `public/images/**`, update `CREDITS.md`; add `docs/GEMINI-PROMPTS.md` (prompts the owner runs for product photos).
- [ ] Step 1: Ask the owner for his Gemini images (prompts supplied) and pick Unsplash/Pexels shots with him.
- [ ] Step 2: Convert all images to AVIF/WebP at 1x/2x (ffmpeg / sharp), alt text for each.
- [ ] Step 3: `npm test` (config schema must pass with 24 products, unique slugs). Copy pass: copywriting → humanizer → copy-editing.
- [ ] Step 4: Ship zip + commit `content: 24 pieces, services, reviews`.

### Task 5: Grainient background + gold-rate strip
**Files:** create `src/components/background/Grainient.tsx` (WebGL fragment shader: Kohl/sindoor/gold fbm, grain, 40 s drift) + `public/images/grainient-poster.avif`; `src/components/ui/GoldRateStrip.tsx` (reads `site.rates`).
**Interfaces — Produces:** `<Grainient className? intensity?: number />` fixed behind content; `<GoldRateStrip />`.
- [ ] Step 1: Show the owner 3 tuning options (calm / medium / rich) and get a pick.
- [ ] Step 2: Implement with DPR cap 1.5, 30 fps, pause off-screen/hidden, poster fallback when no WebGL or reduced motion.
- [ ] Step 3: Verify 60 fps scroll on a 4× CPU-throttled profile (animation-performance) and screenshot phone + desktop.
- [ ] Step 4: Ship zip + commit `feat: grainient base and gold-rate strip`.

### Task 6: Home hero (showpiece)
**Files:** create `src/components/sections/home/Hero.tsx`, `src/components/three/{DiamondStage,Diamond,GoldDust}.tsx`, `src/components/reactbits/ShinyText.tsx` (+ css), `public/renders/hero-diamond.*` (final ThreeRT render, 64+ spp)
**Interfaces — Consumes:** `Button`, `GoldRateStrip`, `site.brand`. **Produces:** `<Hero />`.
- [ ] Step 1: Final ThreeRT render (curved backdrop, ~5 min) → AVIF/WebP/JPG; show the owner.
- [ ] Step 2: Poster as LCP image; `DiamondStage` dynamically imported after idle; diamond = brilliant geometry + `MeshRefractionMaterial` (ior 2.42, chromatic aberration), halos, 3-depth gold dust; scroll-scrubbed rotation and cursor lean (desktop only).
- [ ] Step 3: Gilt Rise headline (SplitText, masked lines, 0.08 s stagger); ShinyText `color="#E9CD8E" shineColor="#FFF6DC" speed={3.5} delay={6} trigger="view"` on "Diamonds you'll pass on."
- [ ] Step 4: Test: with WebGL disabled (Playwright `--disable-webgl`) the poster stays and headline/CTA are visible; reduced motion → no SplitText movement.
- [ ] Step 5: break-ui pass + THE BAR check with 3 upgrades if needed; ship zip + commit `feat: home hero with 3D diamond`.

### Task 7: Home sections (collections → book CTA)
**Files:** `src/components/sections/home/{CollectionsSplit,Featured,CraftStory,PriceBento,ServicesTeaser,Reviews,BookCta}.tsx`; React Bits `CircularGallery`, `CountUp`, `MagicBento`.
**Interfaces — Consumes:** `priceBreakdown`, `formatINR`, `site.products`, `site.services`, `site.reviews`.
- [ ] Step 1: Background habit question per showpiece; build one section at a time with phone + desktop screenshots.
- [ ] Step 2: CraftStory: pinned section, 4 steps, scrub 1, DrawSVG line art; reduced motion → static 4-up grid.
- [ ] Step 3: PriceBento uses a real product's `priceBreakdown` (no hard-coded numbers); Count Up uses tabular numbers.
- [ ] Step 4: Unit test: PriceBento's displayed total equals `formatINR(priceBreakdown(...).total)`.
- [ ] Step 5: find-animation-opportunities → improve-animations → review-animations; ship zip + commit `feat: home sections`.

### Task 8: Global polish layer
**Files:** `src/components/layout/{PageTransition,Cursor,Preloader}.tsx`, `src/components/reactbits/MetallicPaint.tsx`
- [ ] Curtain transition (700 ms, Kohl panel + gold hairline); cursor + magnetic buttons only on `(hover:hover) and (pointer:fine)`; preloader only while real assets load, max 1.5 s, skipped on repeat visits.
- [ ] Verify keyboard focus never trapped, browser back/forward works, Lenis does not break anchor `#book` links.
- [ ] Ship zip + commit `feat: transitions, cursor, preloader`.

### Task 9: Products catalogue
**Files:** `src/app/products/page.tsx`, `src/lib/filters.ts`, `src/components/product/{FilterBar,ProductCard}.tsx`, React Bits `GlareHover`, `tests/unit/filters.test.ts`
**Interfaces — Produces:** `parseFilters(params: Record<string, string | string[] | undefined>): Filters` (unknown values dropped); `applyFilters(products: Product[], f: Filters): Product[]`.
- [ ] Step 1: Failing tests: `parseFilters({ category: "xyz" })` → no category filter; `collection=kanak&metal=22K` returns only matching pieces; no matches → `[]`.
- [ ] Step 2: FAIL → implement → PASS.
- [ ] Step 3: Grid with GSAP Flip on filter change, empty state "No pieces match. Clear filters", filter state in URL (shareable).
- [ ] Step 4: Ship zip + commit `feat: catalogue with filters`.

### Task 10: Piece detail page
**Files:** `src/app/products/[slug]/page.tsx` (`generateStaticParams`, `generateMetadata`, JSON-LD), `src/components/product/{Gallery,PriceBreakdown,LabGrownToggle,EnquireActions}.tsx`
- [ ] Step 1: Unknown slug → `notFound()`; e2e test: `/products/not-real` shows the 404 page with status 404.
- [ ] Step 2: Breakdown table from `priceBreakdown` with Count Up; lab-grown toggle (Vajra only) springs between prices and announces the change to screen readers (`aria-live="polite"`).
- [ ] Step 3: Enquire → `/contact?piece=<slug>#book` (pre-selects the piece); WhatsApp → `whatsappLink("Hi Swarnika, I'm interested in <name> (<slug>)")`.
- [ ] Step 4: Ship zip + commit `feat: piece detail with price breakdown`.

### Task 11: Services and About
**Files:** `src/app/services/page.tsx` (React Bits `ScrollStack`, 7 services, video-call CTA → `/contact?interest=other#book`), `src/app/about/page.tsx` (story, karigars, showroom; `SplitText`).
- [ ] Build, screenshot, break-ui; ship zip + commit `feat: services and about`.

### Task 12: Contact, booking and forms
**Files:** `src/app/contact/page.tsx`, `src/components/forms/{BookingForm,ContactForm,Field,SuccessPanel}.tsx`, `tests/e2e/booking.spec.ts`
**Interfaces — Consumes:** `bookingSchema`, `contactSchema`, `availableSlots`, `todayIST`, `whatsappLink`.
- [ ] Step 1: e2e test first: fill name, phone `98765 43210`, pick tomorrow, first slot, interest "bridal", tick consent, submit → success panel shows date/slot and a WhatsApp link containing the booking; submitting empty shows inline errors and focuses the first invalid field.
- [ ] Step 2: FAIL → implement with react-hook-form + zodResolver + react-day-picker (disabled past dates and >60 days) → PASS.
- [ ] Step 3: Labels, errors, loading and success states per vectorlab forms/errors/loaders; `?piece=` and `?interest=` pre-fill.
- [ ] Step 4: Ship zip + commit `feat: booking and contact forms`.

### Task 13: Privacy, 404, SEO plumbing
**Files:** `src/app/{privacy/page.tsx,not-found.tsx,sitemap.ts,robots.ts,opengraph-image.tsx}`, `metadata` per page, favicon set from `brand/web`.
- [ ] Privacy page (DPDP-style: nothing stored, WhatsApp is the visitor's choice), styled 404 with links home and to Collections, sitemap lists all 24 pieces.
- [ ] Verify: `npm run build` lists every route as static; Lighthouse SEO 100 locally.
- [ ] Ship zip + commit `feat: privacy, 404 and SEO`.

**Then Stage 5 (security), Stage 6 (QA), Stage 7 (launch), Stage 8 (launch video)** as in the master brief.
