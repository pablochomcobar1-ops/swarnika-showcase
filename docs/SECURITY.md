# Swarnika: security review (Stage 5)

Reviewed 29 Nov 2026 by BSX Agency. Scope: the whole site as built after Stage 4.

## What the site is, security-wise

- No server code of our own beyond `src/proxy.ts` (a 404 check), no database, no logins, no cookies, no API routes, no file uploads, no payments.
- The two forms (booking, message) never leave the browser. They build a WhatsApp or `mailto:` link that the visitor sends themselves.
- No third-party scripts, analytics, fonts or embeds. Everything is served from the site's own address.

So most of the usual attack surface (SQL injection, CSRF, session theft, broken auth, rate limiting, upload abuse) does not exist here. The review focused on what does: what the browser is allowed to load and run, what can come in through the address bar, and the libraries.

## Checklist (OWASP Top 10 2021 / ASVS level 1, the parts that apply)

| Area | Result | How |
|---|---|---|
| A01 Access control | N/A | Nothing private to protect. |
| A02 Crypto / HTTPS | Pass | HSTS for 2 years incl. subdomains. Hosting (Vercel) serves HTTPS only. (`upgrade-insecure-requests` was removed in Stage 6: Safari applies it to http://localhost and blocked all scripts in local production testing; every resource is same-site, so it added nothing.) |
| A03 Injection / XSS | Pass | React escapes all text. The only raw HTML is (1) the 1-line intro script, a fixed string, and (2) JSON-LD built from our own config with `<` escaped. Address-bar values (`?piece`, `?interest`, filters) are checked against fixed lists and unknown values are dropped; tested with script payloads. |
| A04 Insecure design | Pass | Forms validated with zod (length limits, phone format, date window, consent). The success screen says plainly that nothing was sent. |
| A05 Misconfiguration | Pass | Security headers on every response (below); `X-Powered-By` removed; error pages show no stack traces. |
| A06 Vulnerable components | Pass | `npm audit`: 0 vulnerabilities (all dependencies). Dependabot added for weekly updates (`three` minor updates held back on purpose; see `.github/dependabot.yml`). |
| A07 Auth failures | N/A | No accounts. |
| A08 Integrity | Pass | Lock file committed; vendored React Bits files copied unmodified with source noted. |
| A09 Logging | Pass | No personal data is collected, so none can be logged. |
| A10 SSRF | N/A | The server never fetches a URL a visitor supplies. |
| Secrets | Pass | No secrets exist. `.env*` ignored by git; `.env.example` (no values) is now committed as the pattern for a real client. Pattern search and Semgrep secrets rules: nothing found. |

## Headers (set in `next.config.ts`, all routes)

| Header | Value / purpose |
|---|---|
| Content-Security-Policy | `default-src 'self'`; scripts, styles, images, fonts, connections, media, workers only from this site; `object-src 'none'`, `frame-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'` |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` |
| X-Frame-Options | `DENY` (no one can put the site in a frame to trick clicks) |
| X-Content-Type-Options | `nosniff` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Cross-Origin-Opener-Policy | `same-origin` |
| Permissions-Policy | camera, microphone, location, payment, USB, Bluetooth, ad-topics all switched off |

### Decision: static-friendly CSP instead of nonces

The plan called for a nonce-based CSP. Tested on 29 Nov: with a strict `script-src 'self'` (even with Next's experimental SRI hashes), 30 of Next's own inline bootstrap scripts are blocked on the home page. Nonces fix that only if every page is rendered on the server for every visit, which disables the pre-built pages and Partial Prerendering this site relies on for its ~1.3 s first paint.

Chosen with the client (Jainam, 29 Nov): keep pages pre-built and allow `'unsafe-inline'` scripts, with every other directive locked to the site's own origin. Lighthouse flags `'unsafe-inline'` as informational; the risk is low here because there is no user-generated content, no third-party script and no place where outside text is rendered as HTML. For a future client site with logins or user content, switch to nonces (Next docs: `content-security-policy.md`, "Adding a nonce with Proxy").

## Fixed during this review

- **Malformed piece addresses caused a server error (500).** `/products/%E0%A4` made `decodeURIComponent` throw in `src/proxy.ts`. Slugs are plain ASCII, so the raw segment is now compared without decoding; such links return the normal 404.
- **`.env.example` was ignored by git** (the `.env*` rule caught it). Added `!.env.example`.

## Scans and tests

- Semgrep 1.187 with `p/react`, `p/nextjs`, `p/typescript`, `p/javascript`, `p/secrets`: 110 rules on 80 files, 0 findings.
- `npm audit`: 0 vulnerabilities.
- Lighthouse (home): Best Practices 100, Accessibility 100, SEO 100.
- `tests/e2e/security.spec.ts` (desktop + phone): headers on 8 routes, zero CSP violations across every page including the 3D hero (production and dev), hostile piece addresses return 404, script payloads in `?piece=`/`?interest=` are ignored and never rendered.

## Recommended at launch (Stage 7)

- After the first deploy, check the live address at securityheaders.com and observatory.mozilla.org.
- Turn on Dependabot alerts in the GitHub repo settings (Security → Dependabot alerts).
- If the client later adds a booking inbox or any server form handling: add rate limiting, server-side zod validation and a CAPTCHA-free spam check (honeypot field), and revisit nonces.
