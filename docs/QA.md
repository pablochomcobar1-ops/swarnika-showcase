# Swarnika: QA report (Stage 6)

Checked 29 Nov 2026 by BSX Agency on a production build (`npm run build && npm start`).

## Test suite

| Suite | Result |
|---|---|
| Unit tests (Vitest) | 119 passed |
| Browser tests (Playwright): desktop Chrome, Pixel 7, desktop Firefox, iPhone 15 (Safari engine) | All passing; WebGL-only checks skip themselves in the headless Firefox here, which has no WebGL (the poster fallback is tested on its own) |
| Automated accessibility (axe-core, WCAG 2.2 A/AA), 8 pages × desktop, phone, iPhone | 0 violations |
| Keyboard walk (skip link → focus ring on every stop → booking form by keyboard only) | Pass |

Run cross-browser yourself: `npx playwright install firefox webkit`, then `npx playwright test --project=firefox --project=iphone`.

## Speed (Lighthouse 12, this workspace)

The workspace has no graphics card, so Chrome draws WebGL (the smoke and the 3D diamond) on the CPU. That inflates "blocking time" on every page with WebGL, most of all the home page. Real phones and laptops draw it on the GPU. Numbers below are honest for this machine; re-check the live site with PageSpeed Insights after launch.

| Page | Desktop | Phone (applied 4G + 4× CPU throttling, WebGL off) | Phone LCP |
|---|---|---|---|
| Home | 59 (WebGL on CPU) | 53 | 2.8 s |
| Collections | 95 | 76 | 2.0 s |
| Piece page | 93 | 81 | 2.6 s |
| Services | 95 | 69 → first card photo now loads straight away | was 4.2 s |
| About | 95 | 72 | 2.0 s |
| Contact | 93 | 70 | 2.5 s |

Layout shift (CLS) is 0 to 0.003 everywhere. Measured directly in Chrome with 4× CPU and slow-4G throttling, the Collections page's largest paint lands at **1.2 s** on first and repeat visits.

## Found and fixed in QA

1. **Safari: every script blocked when testing a production build locally.** The security policy's `upgrade-insecure-requests` made Safari fetch `https://localhost`. Removed (HSTS already forces HTTPS on the live site; nothing here loads from elsewhere).
2. **Contrast:** dimmed steps in "Watch a Rani Haar come to life" were 3.5:1; now 4.9:1 (WCAG AA).
3. **Keyboard:** the gold-rate strip and the reviews row scroll sideways on phones but couldn't be reached by keyboard. Both are now focusable (arrow keys scroll them); the reviews row is a named region.
4. **Voice control:** calendar days were announced as "Sunday, November 1st…" while showing "1". Now "1 November 2026, Sunday", so "click 1" works.
5. **404 page:** the faint decorative "4 4" was flagged as low-contrast text; it's now CSS decoration, not page text.
6. **Vitrine (desktop):** the first case's name was faded by the edge gradient at rest, and the gradient showed as a dark block over the smoke. Now the track starts 80 px in and the fade is a mask, so the smoke shows through. (Safari doesn't support the no-clip mask, so there cases stop at the column edge instead of bleeding off-screen; still clean.)
7. **Services:** the first card's photo (the largest thing on screen) was lazy-loaded; now it loads immediately.
8. **Deprecated `priority` on images** replaced with Next 16's `preload` / `loading="eager"`.

## Jaw test: what still stands between this and Site of the Day

Honest list, most important first. None are bugs; they're polish and content.

1. **Photography.** The product photos are AI-generated and still carry Gemini's small ✦ mark in the corner. For a paid pitch, swap in real shoots (or clean, licensed images) of the client's pieces. Photo #30 (Vajra collection) still shows a hand; a ring-only replacement is pending your answer.
2. **Phone speed on the home page.** WebGL smoke + 3D diamond + intro is a lot for a mid-range phone. Verify on a real Android with PageSpeed Insights after launch; if it scores under ~70, options are a lighter smoke on phones or showing the poster diamond until the visitor scrolls.
3. **Sound and micro-interactions.** Awwwards winners often add a subtle sound toggle and one signature interaction per page (e.g. a draggable diamond). Optional.
4. **Real content.** Prices, reviews (marked "Sample review"), karigar names and the address are demo content. For a real client, all of it comes from them.
