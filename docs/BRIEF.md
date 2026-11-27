# Swarnika Showcase: Stage 1 Brief
Demo site by **BSX Agency** to pitch jewellery businesses (like Kaasth). Not a real shop, no online selling.

## Brand
- **Name:** Swarnika (स्वर्णिका), "the golden one". Fictional, Ahmedabad (CG Road area).
- **Tagline:** Gold you can trust. Diamonds you'll pass on.
- **Logo:** Diamond S (see `/brand`).
- **Collections:**
  - **Kanak (कनक)**: heritage bridal gold (kundan, polki, temple, bridal sets). Voice: regal and warm.
  - **Vajra (वज्र)**: modern diamonds (solitaires, everyday luxury), natural or lab-grown. Voice: minimal and poetic.
- **Language:** English with touches of Hindi/Devanagari. Currency ₹. Indian market.

## Positioning (product-marketing)
For Indian families buying bridal and fine jewellery who fear fake hallmarks and hidden making charges, Swarnika is the jewellery house that **shows every price opened up** (gold value + making + GST + hallmark) with HUID and IGI/GIA proof, wrapped in Sabyasachi-level heritage storytelling.

## Audience (customer-research)
- **Wants:** trusted purity, re-wearable bridal pieces, lightweight neo-heritage gold, lab-grown diamond value, polki/temple designs, men's jewellery.
- **Fears:** fake hallmarks/HUID, opaque making charges and wastage, poor buyback terms.

## Goal and conversions
1. **Book a showroom visit** (date + time slot + interest: bridal / diamonds / custom)
2. Contact form
3. WhatsApp button + "Enquire about this piece" on every product

All front-end only (validated, with a success screen; nothing stored).

## Content
- 24 sample pieces (12 Kanak + 12 Vajra) across: Necklaces, Bridal Sets, Earrings, Rings, Bangles & Kadas, Mangalsutra, Men's.
- Sample ₹ prices with a full breakdown. Natural / lab-grown toggle on Vajra.
- "Today's gold rate" strip (22K/24K, marked as sample data).
- Sample reviews (marked as demo). Sample phone +91 98765 43210.
- **All content in one config file** so BSX can re-skin it for prospects.
- **Photos:** Unsplash/Pexels (free licence) + Gemini images (Claude writes the prompts) + a code-built 3D showpiece.
- **Music:** none for now (can be added later, off by default).

## Services
Bridal consultation · Custom design · Old gold exchange · Certified purity (BIS/HUID, IGI/GIA) · Resizing & repair · Lifetime exchange/buyback · Video-call shopping

## Site map (site-architecture)
| URL | Page |
|---|---|
| `/` | Home: 3D hero, gold-rate strip, Kanak/Vajra split, featured, craft story, trust, services, reviews, Book a Visit |
| `/products` | Catalogue + filters (collection, category, metal, occasion) |
| `/products/[slug]` | Piece detail: gallery, price breakdown, lab-grown toggle, Enquire/WhatsApp |
| `/services` | 7 services + video-call shopping booking |
| `/about` | Story, karigars, showroom |
| `/contact` | Visit booking, contact form, WhatsApp, map placeholder |
| `/privacy`, 404 | Legal + styled not-found |

**Nav:** Home · Collections · Services · About · Contact + **Book a Visit** (gold button)

## Repo
- Folder: `E:\FULL_STACK_DEVELOPMENT\swarnika-showcase`
- GitHub: `pablochomcobar1-ops/swarnika-showcase` (personal)
- Credit: "Designed & built by BSX Agency"
- OpenSEO: skipped (demo site, no credits spent)
