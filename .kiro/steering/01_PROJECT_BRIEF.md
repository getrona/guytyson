# 01 — PROJECT BRIEF · guytyson (official artist website)

> Read this file before every task. It is the single source of truth. Do not invent facts about the artist that are not in these files.

## 1. Who
**Guy Tyson** (born Ogustave Guy Whatson, 12 April 1987, Saint-Michel-de-l'Attalaye, Haiti). Singer, songwriter, composer, producer, arranger, beatmaker, guitarist, stylist and painter. Singing since age 5. Genre: **compas / compas love (kompa)**. Leader of the band **TWA-7**. Performs across Haiti, the Caribbean and the United States, wherever there is a strong Haitian diaspora.

## 2. Goals (in priority order)
1. **Visibility for the new single "My Baby Man"** (upcoming) and the latest release "MAP DEPLIMEN'W" (27 Nov 2026).
2. **Bookings**: promoters can request Guy Tyson for a show, state their budget, negotiate, then **pay a 50% deposit online**. The **50% balance** is paid later (online or offline).
3. Showcase the catalog on every streaming platform.
4. Tell the journey: singing since age 5, first release in 2013, 20+ years of music.

## 3. Audience
- Haitian diaspora fans (Miami, New York/Brooklyn, Boston, Montréal, Paris, Port-au-Prince, Cap-Haïtien, the Caribbean).
- Promoters, event planners, venues, churches, weddings, festivals.
- Press and playlist curators.

## 4. Tech stack (fixed, do not change)
- **Next.js (App Router, latest stable) + TypeScript + Tailwind CSS**
- **next-intl** for i18n — locales `fr` (default), `ht`, `en`, `es`
- **Neon Postgres** via `@neondatabase/serverless` + **Drizzle ORM**
- **Stripe Checkout** + webhook for deposit and balance payments
- **Resend** for transactional email
- **Zod** for validation, **react-hook-form** for forms
- **Framer Motion** for motion (keep it subtle)
- Deployed on **Vercel**. Server Actions or Route Handlers only; no separate backend.
- Images: `next/image`. Store media in `/public/media` for now (swap to a CDN later).

## 5. Sitemap (all routes are prefixed by locale: `/fr`, `/ht`, `/en`, `/es`)
| Route | Purpose |
|---|---|
| `/` | Home: "My Baby Man" takeover hero, latest release, streaming bar, video, journey teaser, booking CTA, newsletter |
| `/music` | Discography grid + streaming links |
| `/music/[slug]` | Release page: cover, embeds, credits, platform links |
| `/about` | Biography + interactive timeline |
| `/shows` | Upcoming and past shows + diaspora cities |
| `/booking` | Multi-step booking request form (with budget) |
| `/booking/pay/[token]` | Deposit/balance payment page (from emailed link) |
| `/booking/success` & `/booking/cancel` | Stripe return pages |
| `/press` | EPK: short bio, photos, logos, tech rider download, contact |
| `/admin` | Password-protected dashboard (bookings, releases, shows) |

## 6. Non-negotiables
- Mobile-first. Most fans arrive from Instagram, TikTok and WhatsApp on phones.
- Lighthouse ≥ 90 on Performance, Accessibility, SEO.
- Every user-facing string comes from the `messages/*.json` files. No hard-coded copy.
- A persistent **language switcher** (FR · KREYÒL · EN · ES) in the header.
- Never show prices publicly. Fees are **negotiable**; we ask for the client's **budget**.
- Keep the code simple. No unrequested features, libraries or pages.

## 7. Placeholders to keep (owner will fill)
`MY_BABY_MAN_RELEASE_DATE`, `PRESAVE_URL`, streaming profile URLs, booking email, WhatsApp number, social handles, current base city, press photos.
