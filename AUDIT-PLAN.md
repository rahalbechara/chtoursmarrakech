# CH Tours Marrakech — Phase 1 Audit & Rebuild Plan

**Prepared:** 2026-12-26 · **Site:** https://chtoursmarrakech.com/ (IP `147.93.93.196`, Hostinger/LiteSpeed)  
**Scope:** Audit and plan only. No code, no changes to the live site.  
**Method:** Crawled 61 URLs starting from `/` and `/index-en.html` (BFS over internal links), checked all 33 `sitemap.xml` entries, inspected 77 unique referenced assets, ran Lighthouse 13.9.1 mobile (simulated throttling) on `/`, `/index-en.html` and `/excursions/ourika.html`.

> **Security note:** The MySQL credentials provided in chat must be treated as exposed. Rotate the database password before deployment; keep all credentials in untracked `.env` files and never in the repository. They are deliberately not reproduced in this document.

---

## 1. Site inventory

### 1.1 Live pages (30 distinct content pages + 2 homepage aliases)

| # | Language | Type | Old URL | H1 | Notes |
|---|----------|------|---------|----|-------|
| 1 | FR | Home | `/`, `/index.html` | **missing** | 3 duplicate home variants (`/`, `/index.html`, `/index.html#contact`); canonical points to `/index.html` |
| 2 | EN | Home | `/index-en.html` | **missing** | canonical `/index-en.html`, 3 hreflang tags only on home pages |
| 3 | FR | Excursion | `/excursions/ourika.html` | Excursion à la Vallée de l’Ourika depuis Marrakech | itinerary, inclusions, exclusions |
| 4 | FR | Excursion | `/excursions/essaouira.html` | Excursion à Essaouira depuis Marrakech | itinerary, inclusions, exclusions |
| 5 | FR | Excursion | `/excursions/animagarden.html` | Visitez le Jardin Anima : Une Oasis Artistique près de Marrakech | `TouristTrip` JSON-LD; prices 12 EUR / 120 MAD |
| 6 | FR | Excursion | `/excursions/ouzoud.html` | Excursion aux Cascades d'Ouzoud depuis Marrakech | 1 image |
| 7 | FR | Excursion | `/excursions/atlas%20mountains.html` | Excursion dans les Montagnes de l'Atlas imlil depuis Marrakech | space in filename; 1 image |
| 8 | FR | Excursion | `/excursions/ouarzazate.html` | Excursion à Ouarzazate & Aït Ben Haddou depuis Marrakech | itinerary, inclusions, exclusions |
| 9 | FR | Activity | `/excursions/agafay.html` | Excursion Désert d'Agafay depuis Marrakech | FAQ present; grouped under "Activités" on home |
| 10 | FR | Activity | `/excursions/Volenmontgolfi%C3%A8re.html` | Vol en Montgolfière à Marrakech : Une Expérience Magique au ... | accented filename; prices 640–1600 € |
| 11 | FR | Circuit | `/circuits/circuit%20ait%20bouguemez.html` | Circuit Ait Bouguemez 3 Jours depuis Marrakech | from 250 € |
| 12 | FR | Circuit | `/circuits/circuit%20ergchigaga.html` | **missing** | 3 days; no price shown |
| 13 | FR | Circuit | `/circuits/circuit%20ouarzazate%20zagora.html` | Circuit Zagora 2 Jours depuis Marrakech | from 300 € |
| 14 | FR | Circuit | `/circuits/circuit%20merzouga.html` | Circuit Merzouga 4 Jours depuis Marrakech | from 120 €; 10 images |
| 15 | FR | Circuit | `/circuits/circuit%20mhamidelghazlane.html` | Circuit de 8 jours à M'Hamid El Ghizlane | from 650 € |
| 16 | FR | Transfer | `/golfmarrakech/golfmarrakech.html` | Navette Golf Marrakech | FAQ + prices 40–100 €; not linked from home |
| 17–31 | EN | Matching 15 EN pages | `-en.html` / `.en.html` variants | mostly translated | `ourika-en.html` canonical wrongly points to FR `/excursions/ourika.html`; EN pages use French H1s on Ouzoud, Atlas, Ouarzazate; EN circuits `.en.html` suffix |
| 32 | — | Duplicate | `/index.html#contact` | — | listed in sitemap as a separate URL |

**No dedicated pages currently exist for:** airport transfers, general activities listing, booking/contact form, FAQs site-wide, reviews, or 404 handling (404 uses Hostinger's generic "This Page Does Not Exist" page with a third-party GA ID `G-9Q6H0QETRF`).

### 1.2 Broken URLs and sitemap defects

- **15 of 33 `sitemap.xml` URLs return 404** — all `/circuit/...` and `/circuits/circuit...` compact filenames, `/excursion/troisvallees*`, `/excursion/agafay*`, `/excursion/Volenmontgolfière*`, `/excursion/atlasmountains*`. Real circuit files contain spaces; sitemap omits them.
- Several `<loc>` values contain **trailing spaces** (`animagarden.html `, `circuitergchigaga.html `), and one contains an **accented filename** (`Volenmontgolfière`).
- **31 internal links on subpages return 404** because relative hrefs like `excursions/ourika.html` resolve from `/excursions/` to `/excursions/excursions/ourika.html`.
- **2 footer links on the homepage return 404**: `excursions/troisvallees.html` and `excursions/agadir-taghazoute.html` (and EN equivalents). Content for these does not exist.
- `sitemap_index.xml` is a Hostinger 404 page. `/llms.txt` does not exist.

### 1.3 Metadata, SEO and structured data

| Issue | Detail |
|---|---|
| Duplicate/conflicting `<head>` | Two `<title>`, two `<charset>`, two `viewport`, two `style.css` and two Font Awesome versions (6.5.2 + 6.7.2) on the homepage |
| Missing H1 | Homepage FR and EN, `circuit ergchigaga` FR & EN — all use `<h2>` for the main heading |
| Canonical errors | Home canonical `/index.html` while `hreflang="fr"` is `/`; `ourika-en.html` canonical → `/excursions/ourika.html` (FR) |
| Hreflang | Only on the 3 home variants; **0** on all 28 other pages; no reciprocal FR/EN or `x-default` pairs |
| Title/description | Present on all live pages, but many are long (>60/155 chars), include brand boilerplate, and ignore FR vs EN search intent |
| JSON-LD | Only 3 blocks total: `LocalBusiness` + `TouristTrip` on home variants (TouristTrip on a homepage is misleading), and `TouristTrip` on Anima Garden FR/EN. **No** `TravelAgency`, `Product`/`Offer`, `FAQPage`, `BreadcrumbList` |
| Rating markup | Star ratings/counts are displayed as plain text, not JSON-LD — but the numbers themselves are unverified (see 1.6) |
| Tracking | GA4 `G-GR84MXN9DG`; Hostinger 404 page also loads `G-9Q6H0QETRF` and legacy `UA-26575989-46`; no consent banner or conversion events |

### 1.4 Content inventory and gaps

**Present:** 15 FR + 15 EN page bodies (roughly 2,100–5,000 characters each). Most tours have an itinerary ("Programme"/"Day 1"), inclusions, and exclusions in FR; **EN pages systematically lack exclusions**, most lack itinerary formatting, and are often thinner than FR.

**Uniformly missing / TODO:**
- Price and price basis (person vs group) on most tour detail pages — only the homepage cards and 5 circuits/golf/balloon/Anima show prices
- Departure/pickup point, duration, cancellation terms on detail pages (homepage claims "Annulation gratuite" with no conditions)
- Booking form (date, travellers, pickup point) — currently only WhatsApp + mailto links
- FAQs on 26 of 30 pages; no site-wide FAQ content answering real traveller questions
- Dedicated airport transfer and activities/transfer listing pages
- Verified reviews / review policy; no recent, sourced traveller reviews to display

**Typos and copy fixes identified:**
- `"Vior plus"` (4× on homepage circuits, FR)
- `"meilleures Circuits privées"` → `"les meilleurs circuits privés"`
- `"Excursion à Jardin D'anima"` → `"Excursion au Jardin Anima"`
- `"journée complète"` lowercase inconsistency, `"Excursion à Atlas montagnes"` → `"Excursion dans les montagnes de l'Atlas"`
- `"transfert aéroport avec chauffeur privé"` encoded mojibake in raw meta/HTML
- EN: `"mauthentic Berber culture"` (Merzouga), `"63 258 review"` / `"26 245 review"` formatting, `"Day trip Ourika Valley"` title grammar

### 1.5 Contact / NAP / brand

| Field | Current value | Status |
|---|---|---|
| Brand | CH Tours Marrakech (logo `logo.png`, 1.86 MB) | Keep logo and brand name |
| Phone / WhatsApp | `+212 641295041` (`https://wa.me/212641295041`) | Consistent site-wide |
| Email | `ch.tours.marrakech@gmail.com` | Consistent site-wide |
| Address | `"Marrakech, Maroc"` only; JSON-LD has `addressLocality`, `addressCountry`, no street/postal code | **TODO:** full street address if available |
| Hours | "Service 24h/24 et 7j/7" / "24/7 service" | Consistent in copy; add `openingHoursSpecification` only if confirmed |
| Geo coordinates | `31.6295;-7.9811` in meta tags (Marrakech city centre) | Verify this represents the business location, not a generic city centroid |
| Social / third-party | TripAdvisor attraction URL `d33404403` (FR & EN variants) | Keep; verify listing NAP |

### 1.6 Doubtful review counts — owner verification checklist

These numbers appear on the homepage (and are inconsistent between FR and EN). **Do not display or mark up as verified until confirmed against the real TripAdvisor listing or another verifiable source.** All are marked `TODO / unverified` in the rebuild.

| Tour | Rating shown | Count FR | Count EN | Flag |
|---|---|---|---|---|
| Ourika | 5.0 | 1 256 | 1 256 | Verify |
| Essaouira | 4.9 | 2 456 | 2 456 | Verify |
| Anima Garden | 5.0 | **63 258** | **63 258** | Implausible |
| Ouzoud | 4.6 | 1 025 | 1 025 | Verify |
| Atlas mountains | 4.9 | 1 456 | 1 456 | Verify |
| Ouarzazate – Aït Ben Haddou | 4.0 | **789** | **7 893** | FR/EN mismatch |
| Agafay Desert | 4.9 | 326 | 326 | Verify |
| Hot air balloon | 4.8 | 241 | 241 | Verify |
| Ait Bouguemez | 4.9 | 943 | 943 | Verify |
| Erg Chigaga | **5.0 / 4.8** | 452 | 452 | Rating mismatch |
| Zagora | 4.8 | 1 058 | 1 058 | Verify |
| Merzouga | 5.0 | **26 245** | **26 245** | Implausible |
| M'Hamid El Ghizlane | 4.9 | 4 987 | 4 987 | Verify |

### 1.7 Media inventory

- **77 unique assets** referenced across the site; 1 broken local CSS image: `/public_html/images/photos%20galerie/trois%20valles.jpg` (404).
- **312 `<img>` tags** across crawled pages: all have `alt` text (good), but **0** have `width`/`height`, **0** have `loading="lazy"`, **0** have `srcset`/`sizes`, and all are JPEG/PNG (no WebP/AVIF).
- **Largest assets:** `logo.png` 1 864 KB (used as a small header logo), `favicon.png` 820 KB, gallery JPEGs up to 2 920 KB (`ait bougumez-01.jpg`) and 2 636 KB (`ait bougumez-02.jpg`).
- Filenames contain **spaces and accents** (`circuit ait bougumez.jpeg`, `Volenmontgolfière`, `atlas mountains1.jpg`, `photos galerie/...`) → normalise to descriptive kebab-case with WebP/AVIF derivatives.
- External assets: `flagcdn.com` language flags, `static.tacdn.com` TripAdvisor badge, `cdnjs.cloudflare.com` Font Awesome (loaded twice).

### 1.8 Lighthouse mobile baseline (simulated throttling, 2026-12-26)

| Page | Perf | A11y | Best Pract. | SEO | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|---|---|
| `/` (FR home) | **59** | 80 | 85 | 100 | 2.2 s | 2 060 ms | 0 | 17.7 s |
| `/index-en.html` (EN home) | **61** | 80 | 85 | 92 | 2.2 s | 2 400 ms | 0 | 6.8 s |
| `/excursions/ourika.html` | **57** | 87 | 96 | 100 | 6.3 s | 390 ms | 0 | 20.1 s |

Root causes: **5.39 MB** total transfer on home, `logo.png` 1.86 MB + `favicon.png` 820 KB, oversized unresponsive JPEGs, 6.7 s main-thread work / 1.6 s JS execution (GTag + Font Awesome + inline widget), console errors, missing `<main>` landmark, low colour contrast, unlabelled form controls, small touch targets, malformed `<dl>`.

---

## 2. Target architecture

**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + MySQL + Prisma. Small, reviewable commits per phase.

### 2.1 Directory structure

```
/
├── src/
│   ├── app/
│   │   ├── [locale]/                     # fr | en, generateStaticParams
│   │   │   ├── layout.tsx                # header, footer, NAP, language switch
│   │   │   ├── page.tsx                  # home
│   │   │   ├── excursions/page.tsx       # filtered listing
│   │   │   ├── circuits/page.tsx         # filtered listing
│   │   │   ├── activities/page.tsx       # filtered listing
│   │   │   ├── transfers/page.tsx        # filtered listing
│   │   │   ├── contact/page.tsx          # booking form + NAP + WhatsApp
│   │   │   ├── faq/page.tsx
│   │   │   ├── [category]/[slug]/page.tsx# reusable tour detail (SSG)
│   │   │   └── not-found.tsx
│   │   ├── admin/                        # auth-gated management UI
│   │   ├── api/
│   │   │   ├── bookings/route.ts         # validated + spam-protected
│   │   │   ├── admin/.../route.ts
│   │   │   └── health/route.ts
│   │   ├── sitemap.ts                    # all FR/EN URLs from DB
│   │   ├── robots.ts                     # allow all AI + search bots
│   │   ├── llms.txt/route.ts             # static, factual index
│   │   └── not-found.tsx                 # real bilingual 404
│   ├── components/                       # TourCard, Gallery, Itinerary, BookingForm, WhatsAppButton, Filters
│   ├── lib/                              # prisma, i18n, seo, validation, mail, spam, redirects
│   └── content/                          # dictionaries fr.ts / en.ts (UI strings)
├── prisma/schema.prisma
├── public/images/                        # optimised WebP/AVIF, kebab-case filenames
├── redirects.json / next.config.ts       # 301 map (or DB-driven middleware)
└── .env.example                          # DATABASE_URL, ADMIN_*, SMTP_*, SITE_URL
```

### 2.2 Rendering and performance

- All public pages statically generated (`generateStaticParams`) or server-rendered with ISR; **no client-side fetching of tour content**. Filters use URL search params (`?type=&duration=&maxPrice=`) with server rendering or lightweight client transitions.
- `next/image` with AVIF/WebP, explicit dimensions, responsive `sizes`, priority only on LCP image, lazy loading below the fold. Target: LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- Font Awesome replaced by a handful of inline SVG icons; no duplicated CSS/JS; single analytics loader loaded after consent.
- `next/font` for self-hosted subset fonts, `preconnect` only where needed.

### 2.3 Internationalisation

- `/fr` and `/en` under a `[locale]` segment; `html lang` set per locale; identical slugs across locales to make reciprocal `hreflang` trivial (`/fr/...` ↔ `/en/...`, `x-default` → `/fr`).
- Currency display: EUR (using existing prices as-is; no invented conversions). Dates, phone formatting and labels localised.
- Per-page SEO function: unique `<title>`, `<meta description>`, H1, canonical, `og:title/description/image/url`, `og:locale`, `twitter:card`, reciprocal hreflang (fr, en, x-default), `BreadcrumbList`.

### 2.4 Structured data (visible facts only)

- Home: `TravelAgency` with consistent NAP, `areaServed`, `priceRange` (only if verified), `openingHoursSpecification` (if confirmed), sameAs TripAdvisor.
- Tour detail: `TouristTrip` + `Product`/`Offer` (only when a real price and price basis exist in DB), `FAQPage` (only for visible FAQs), `BreadcrumbList`.
- **No `aggregateRating`/`review` markup** for unverified or self-collected reviews; only verified, sourced reviews may be shown, with attribution.

### 2.5 GEO / AI assistants

- `robots.txt`: `Allow: /` for all user agents; explicitly allow `Googlebot`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`. No CDN/firewall/Cloudflare bot blocking or JS challenges for these crawlers (verify Hostinger LiteSpeed + any WAF).
- Each tour page answers real traveller questions in short, factual visible text (duration, departure, price basis, inclusions, cancellation, pickup) plus visible FAQs.
- `/llms.txt`: plain list of public URLs with one-line factual descriptions; low-cost extra, no assumption of ranking benefit.
- No hidden text, no AI-directed prompt instructions, no fake reviews.

### 2.6 Booking, email and security

- `POST /api/bookings`: Zod server-side validation (name, email, phone, tourId, date not in past, travellers >= 1, pickup point, consent), honeypot field + time-to-submit + IP/email rate limiting (Upstash or in-memory/DB-backed) for spam protection.
- On success: persist `BookingRequest` (status `NEW`), send notification email via SMTP (Nodemailer/Resend), and return a **prefilled WhatsApp URL** (`https://wa.me/212641295041?text=...`) containing tour name, date, travellers and pickup point. The form also offers a direct WhatsApp button.
- Admin: credentials-based session auth (`bcrypt`/`argon2` password hash + signed HttpOnly Secure SameSite=Lax JWT cookie, rate-limited login, CSRF protection on mutations), separate `ADMIN_*` env secrets. Role: owner only.
- Secrets strictly in environment variables; justifications for dependencies: `next`, `react`, `typescript`, `tailwindcss`, `prisma`/`@prisma/client`, `zod`, `nodemailer` (or Resend SDK), `bcryptjs`, `jose` (JWT), `sharp` (image generation), `vitest`/`@testing-library` (tests), `eslint` (lint). No heavy CMS or UI kit unless owner requests one.

### 2.7 Consent-aware analytics & webmaster tools

- Consent banner (Essential / Analytics / Marketing); GA4 `G-GR84MXN9DG` loads only after analytics consent (or Consent Mode v2 default denied). Remove legacy `UA-...` and Hostinger 404 GA IDs.
- Events: `booking_submit`, `whatsapp_click`, `phone_click`, `tour_view`. Document Google Search Console, Bing Webmaster Tools (import from GSC), sitemap submission, and validation steps in README.

---

## 3. Data model (Prisma / MySQL)

```prisma
enum TourType { EXCURSION CIRCUIT ACTIVITY TRANSFER }
enum PriceBasis { PER_PERSON PER_GROUP ON_REQUEST }

model Tour {
  id                Int       @id @default(autoincrement())
  slug              String    @unique            // shared across locales
  type              TourType
  durationDays      Int?                         // 1 for day trips
  durationLabel     String?                      // e.g. "Journée complète" / "Full day"
  minPrice          Decimal?  @db.Decimal(10,2)
  currency          String    @default("EUR")
  priceBasis        PriceBasis?
  departurePoint    String?                      // e.g. "Marrakech / Menara Airport"
  cancellationTerms String?  @db.Text
  included          Boolean   @default(true)     // show in listings
  sortOrder         Int       @default(0)
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt

  translations      TourTranslation[]
  images            TourImage[]
  itinerary         ItineraryDay[]
  faqs              Faq[]
  reviews           Review[]                     // verified only
  bookingRequests   BookingRequest[]
  relatedTours      TourRelation[] @relation("TourToRelated")
  relatedBy         TourRelation[] @relation("RelatedToTour")
}

model TourTranslation {
  id          Int    @id @default(autoincrement())
  tourId      Int
  locale      String                             // "fr" | "en"
  name        String
  slug        String?                            // optional localised slug
  summary     String @db.Text
  description String @db.Text
  inclusions  Json?                              // string[] visible facts
  exclusions  Json?
  seoTitle    String?
  seoDesc     String?
  ogImageId   Int?
  @@unique([tourId, locale])
}

model TourImage {
  id          Int     @id @default(autoincrement())
  tourId      Int
  filename    String                             // kebab-case webp/avif
  altFr       String
  altEn       String
  width       Int
  height      Int
  sortOrder   Int     @default(0)
  isPrimary   Boolean @default(false)
}

model ItineraryDay {
  id          Int    @id @default(autoincrement())
  tourId      Int
  dayNumber   Int
  titleFr     String
  titleEn     String
  bodyFr      String @db.Text
  bodyEn      String @db.Text
}

model Faq {
  id          Int    @id @default(autoincrement())
  tourId      Int?                               // null = site-wide FAQ
  questionFr  String
  questionEn  String
  answerFr    String @db.Text
  answerEn    String @db.Text
  sortOrder   Int    @default(0)
}

model Review {
  id          Int     @id @default(autoincrement())
  tourId      Int?
  author      String
  rating      Int?
  body        String  @db.Text
  source      String                             // e.g. "TripAdvisor"
  sourceUrl   String?
  verifiedAt  DateTime
  verifiedBy  String
  isPublished Boolean @default(false)
}

model BookingRequest {
  id           Int      @id @default(autoincrement())
  tourId       Int?
  locale       String
  name         String
  email        String
  phone        String?
  travelDate   DateTime?
  travellers   Int
  pickupPoint  String
  message      String?  @db.Text
  status       String   @default("NEW")          // NEW CONTACTED CONFIRMED CANCELLED
  createdAt    DateTime @default(now())
  consentAt    DateTime?
}

model TourRelation { tourId Int relatedTourId Int @@id([tourId, relatedTourId]) }
model AdminUser    { id Int @id @default(autoincrement()) email String @unique passwordHash String createdAt DateTime @default(now()) }
model Redirect     { id Int @id @default(autoincrement()) fromPath String @unique toPath String status Int @default(301) }
```

`SiteSettings` (NAP, phone, WhatsApp, email, hours, social URLs, TripAdvisor URL) stored either as a single-row model or validated config so the owner can edit NAP from admin without code.

---

## 4. Redirect map (82 old paths → new clean URLs)

**Rule:** every old path returns **301** to the matching `/fr/...` or `/en/...` URL; query strings preserved where relevant; no redirect chains (one hop). Percent-encoded (`%20`, `%C3%A8`) and literal-space variants both covered, plus trailing-slash/trailing-space normalisation.

### 4.1 Homepage & contact

| Old path | New target |
|---|---|
| `/`, `/index.html` | `/fr` |
| `/index-en.html` | `/en` |
| `/index.html#contact` | `/fr/contact` |

### 4.2 Excursions

| Topic | FR old paths | EN old paths | New FR / EN |
|---|---|---|---|
| Ourika | `/excursions/ourika.html` | `/excursions/ourika-en.html` | `/fr/excursions/ourika` · `/en/excursions/ourika` |
| Essaouira | `/excursions/essaouira.html` | `/excursions/essaouira-en.html` | `/fr/excursions/essaouira` · `/en/excursions/essaouira` |
| Anima Garden | `/excursions/animagarden.html` | `/excursions/animagarden-en.html` | `/fr/excursions/anima-garden` · `/en/excursions/anima-garden` |
| Ouzoud | `/excursions/ouzoud.html` | `/excursions/ouzoud-en.html` | `/fr/excursions/ouzoud-waterfalls` · `/en/excursions/ouzoud-waterfalls` |
| Atlas / Imlil | `/excursions/atlas%20mountains.html`, `/excursion/atlasmountains.html` | `/excursions/atlas%20mountains-en.html`, `/excursion/atlasmountains-en.html` | `/fr/excursions/atlas-mountains-imlil` · `/en/excursions/atlas-mountains-imlil` |
| Ouarzazate | `/excursions/ouarzazate.html` | `/excursions/ouarzazate-en.html` | `/fr/excursions/ouarzazate-ait-ben-haddou` · `/en/excursions/ouarzazate-ait-ben-haddou` |
| Three Valleys (TODO content) | `/excursion/troisvallees.html`, `/excursions/troisvallees.html` | `/excursion/troisvallees-en.html`, `/excursions/troivallees-en.html` | `/fr/excursions` · `/en/excursions` |
| Agadir & Taghazout (TODO content) | `/excursions/agadir-taghazoute.html` | `/excursions/agadir-taghazoute-en.html` | `/fr/excursions` · `/en/excursions` |

### 4.3 Activities

| Topic | FR old paths | EN old paths | New FR / EN |
|---|---|---|---|
| Agafay Desert | `/excursions/agafay.html`, `/excursion/agafay.html` | `/excursions/agafay-en.html`, `/excursion/agafay-en.html` | `/fr/activities/agafay-desert` · `/en/activities/agafay-desert` |
| Hot air balloon | `/excursions/Volenmontgolfi%C3%A8re.html`, `/excursion/Volenmontgolfi%C3%A8re.html` | `/excursions/Volenmontgolfi%C3%A8re-en.html`, `/excursion/Volenmontgolfi%C3%A8re-en.html` | `/fr/activities/hot-air-balloon` · `/en/activities/hot-air-balloon` |

### 4.4 Circuits

| Topic | FR old paths | EN old paths | New FR / EN |
|---|---|---|---|
| Aït Bouguemez | `/circuits/circuit%20ait%20bouguemez.html`, `/circuit/circuitaitbouguemez.html` | `/circuits/circuit%20ait%20bouguemez-en.html`, `/circuit/circuitaitbouguemez-en.html` | `/fr/circuits/ait-bouguemez` · `/en/circuits/ait-bouguemez` |
| Erg Chigaga | `/circuits/circuit%20ergchigaga.html`, `/circuits/circuitergchigaga.html` | `/circuits/circuit%20ergchigaga-en.html`, `/circuits/circuitergchigaga-en.html` | `/fr/circuits/erg-chigaga` · `/en/circuits/erg-chigaga` |
| Ouarzazate–Zagora | `/circuits/circuit%20ouarzazate%20zagora.html`, `/circuits/circuitouarzazatezagora.html` | `/circuits/circuit%20ouarzazate%20zagora.en.html`, `/circuits/circuitouarzazatezagora-en.html` | `/fr/circuits/ouarzazate-zagora` · `/en/circuits/ouarzazate-zagora` |
| Merzouga | `/circuits/circuit%20merzouga.html`, `/circuits/circuitmerzouga.html` | `/circuits/circuit%20merzouga.en.html`, `/circuits/circuitmerzouga-en.html` | `/fr/circuits/merzouga` · `/en/circuits/merzouga` |
| M'Hamid El Ghizlane | `/circuits/circuit%20mhamidelghazlane.html`, `/circuits/circuitmhamidelghazlane.html` | `/circuits/circuit%20mhamidelghazlane-en.html`, `/circuits/circuitmhamidelghazlane-en.html` | `/fr/circuits/mhamid-el-ghizlane` · `/en/circuits/mhamid-el-ghizlane` |

### 4.5 Transfers

| Old path | New target |
|---|---|
| `/golfmarrakech/golfmarrakech.html` | `/fr/transfers/golf-shuttle` |
| `/golfmarrakech/golfmarrakech-en.html` | `/en/transfers/golf-shuttle` |

### 4.6 Broken nested paths from old subpages (31 paths)

All `/excursions/excursions/...` and `/excursions/circuits/...` 404 paths map by language (`-en.html` / `.en.html` → `/en`, otherwise `/fr`) and topic to the exact same new detail URL from §4.2–4.4, or to `/fr|en/excursions` for the two missing topics. Unencoded literal-space variants are included. Full machine-readable list will be committed as `redirects.json` with a test that verifies every old URL returns 301.

---

## 5. Migration plan (small reviewable commits)

1. **Commit 1 — Scaffold & config:** Next.js + TS + Tailwind + Prisma + ESLint + Vitest; `.env.example`; `README.md`; dependency justifications.
2. **Commit 2 — Schema & seed:** Prisma models, migration, seed from audited content with `TODO` markers for missing fields and zero unverified reviews.
3. **Commit 3 — Design system & shared layout:** warm Moroccan palette (terracotta, sand, deep indigo, olive; no clichés), mobile-first header/footer with preserved logo, WCAG 2.1 AA contrast/focus/touch targets, FR/EN navigation, clear Book + WhatsApp buttons.
4. **Commit 4 — Image pipeline:** convert/crop/rename all ~70 photos to descriptive kebab-case WebP + AVIF with correct alt FR/EN; fix broken `trois valles.jpg` reference.
5. **Commit 5 — Reusable tour template + 30 migrated pages:** gallery, itinerary, duration, departure point, price & price basis, inclusions, exclusions, cancellation terms (visible facts only), related tours, FAQs.
6. **Commit 6 — Listings, filters, FAQ, contact & booking API:** type/duration/price filters, server validation, honeypot + rate limit, SMTP email, prefilled WhatsApp URL, loading/empty/error states.
7. **Commit 7 — SEO/i18n/GEO:** per-page metadata, reciprocal hreflang, canonicals, `sitemap.xml`, `robots.ts`, real 404, JSON-LD, `/llms.txt`, consent-aware analytics.
8. **Commit 8 — Admin panel & auth:** CRUD for tours, translations, prices, photos, FAQs, SEO fields, bookings, site settings; audit-friendly reviewable UI.
9. **Commit 9 — Redirects & tests:** all 82 old URLs → 301 tests, unit/integration tests, lint, build, structured-data validation.
10. **Cutover (on Hostinger, IP `147.93.93.196`):** rotate DB password, create `.env`, run `prisma migrate deploy`, build & start Next.js (standalone or PM2/systemd behind LiteSpeed reverse proxy), enable HTTPS/HSTS, keep a static backup of the old site for 30 days; verify `robots.txt` and WAF allow all listed bots; verify every 301, sitemap, Lighthouse mobile ≥ 90, Rich Results / Schema validator, Search Console + Bing Webmaster Tools, consent-aware events; then point DNS with short TTL and monitor logs/404s for 2 weeks. Rollback = restore DNS + old document root.

---

## 6. Owner decisions and TODOs before Phase 2

1. Approve the URL structure above (especially moving Agafay & balloon to "activities", golf to "transfers").
2. Confirm **full street address, postal code, opening hours, and whether `31.6295,-7.9811` is the business location**.
3. Provide **verified review/rating counts** (or authorise removing all displayed numbers until verified). List in §1.6.
4. Confirm **prices and price basis** for each tour currently without a price on its detail page; confirm cancellation terms behind "Annulation gratuite".
5. Confirm whether to create pages for **Three Valleys** and **Agadir & Taghazout** (currently 404 links) or keep them redirected to the listing.
6. Provide **SMTP credentials** (or approve transactional email provider) for booking notifications.
7. Rotate the **database password** shared in chat and provide it via a secure channel.
8. Approve photo reuse (all existing photos will be optimised; no stock photos invented).

---

## 7. GEO baseline — 10 traveller questions (FR + EN)

Test these in AI assistants now and monthly after launch, recording which pages are cited and whether answers match visible site facts.

| # | French | English |
|---|---|---|
| 1 | Comment réserver un transfert privé de l'aéroport Marrakech Menara à mon hôtel ? | How do I book a private transfer from Marrakech Menara airport to my hotel? |
| 2 | Combien coûte une excursion à la vallée de l'Ourika au départ de Marrakech ? | How much does a day trip to the Ourika Valley from Marrakech cost? |
| 3 | Quelles sont les activités à Agafay et que comprend l'excursion ? | What is included in an Agafay Desert excursion from Marrakech? |
| 4 | Quelle est la durée du circuit Merzouga 4 jours et quel est le programme ? | What is the 4-day Merzouga itinerary and how long does it take? |
| 5 | Proposez-vous des transferts pour les parcours de golf à Marrakech et à quel prix ? | Do you offer golf course transfers in Marrakech and what are the prices? |
| 6 | À quelle heure commence le vol en montgolfière à Marrakech et quels sont les tarifs ? | What time does the Marrakech hot air balloon flight start and what are the prices? |
| 7 | Les excursions sont-elles privées et le prix est-il par personne ou par groupe ? | Are the excursions private, and are prices per person or per group? |
| 8 | Quelle est la politique d'annulation de CH Tours Marrakech ? | What is CH Tours Marrakech's cancellation policy? |
| 9 | Comment contacter CH Tours Marrakech sur WhatsApp et êtes-vous disponibles 24h/24 ? | How can I contact CH Tours Marrakech on WhatsApp, and are you available 24/7? |
| 10 | Quels circuits de plusieurs jours au départ de Marrakech proposez-vous ? | Which multi-day circuits depart from Marrakech? |

---

## 8. Local SEO & directory checklist

- [ ] Google Business Profile: claim/verify, category "Tourist transportation service" / "Travel agency", exact NAP, 24/7 hours if confirmed, service area Marrakech & Morocco, photo uploads, link to `/fr` and `/en`, Q&A seeded from §7.
- [ ] Bing Places: import from GBP, verify exact NAP, add website and hours.
- [ ] TripAdvisor listing `d33404403`: verify NAP, hours, website URL, remove/replace any inaccurate review counts, respond to genuine reviews.
- [ ] Consistent NAP across site footer, JSON-LD, GBP, Bing, TripAdvisor, WhatsApp business profile.
- [ ] Search Console (URL prefix + domain property, sitemap, 301 coverage, Core Web Vitals), Bing Webmaster Tools (import GSC, submit sitemap).
- [ ] Consent-aware conversion tracking: `booking_submit`, `whatsapp_click`, `phone_click`.

---

## 9. Definition of done (Phase 2+)

- Build, lint and tests pass; all 82 old URLs verified 301 with no chains.
- Lighthouse mobile ≥ 90 across all 4 categories on home and tour templates; LCP < 2.5 s, INP < 200 ms, CLS < 0.1.
- Structured data validates (Rich Results Test + Schema validator); no rating markup for unverified reviews.
- Owner manages tours, prices, photos, translations, SEO fields and bookings in admin without code.
- README documents setup, deployment, editing and tracking/console setup.
- 10-question GEO baseline recorded for monthly comparison.
