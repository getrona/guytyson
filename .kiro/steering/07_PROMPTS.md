# 07 — THE 15 PROMPTS (paste in order, one per message)

**Before Prompt 1:** add files 01–06, `.env.example` and the `messages/` folder to the project's knowledge/context (or paste them into the first message if the builder has no file upload). Every prompt below assumes those files are present.

**Rules that save credits:**
- Send one prompt, wait, check the preview, then send the next. Don't send "fix it" messages. If something breaks, describe it exactly: which page, which component, what you expected, what you see.
- Change copy, colors and small spacing yourself in the code editor. Those edits are free; prompts are not.
- If a prompt only half-finishes, reply: *"Continue Prompt N from where you stopped. Do not redo finished parts."*

---

### PROMPT 1 · Foundation & design system
```
Read 01_PROJECT_BRIEF.md and 02_DESIGN_SYSTEM.md fully before writing code. They are the source of truth.

Set up the project: Next.js App Router + TypeScript + Tailwind CSS, with the exact color tokens, fonts (Instrument Serif, Inter Tight, JetBrains Mono via next/font), spacing and motion rules from 02_DESIGN_SYSTEM.md.

Build only the global shell:
- Root layout with dark `ink` background, `bone` text, SVG grain overlay at 6% opacity.
- Header: "GUY TYSON" wordmark left; nav links right (Music, Shows, Bio, Booking); a placeholder slot for a language switcher. Transparent at top, ink/80 + backdrop blur after 40px scroll. Mobile: full-screen overlay menu with large Instrument Serif links.
- Footer: monochrome streaming-platform icon row (Spotify, Apple Music, YouTube Music, Deezer, TIDAL, Amazon Music, SoundCloud, Audiomack — inline SVGs, links from a single `src/config/links.ts` file with placeholder URLs), socials, booking email, © year.
- Reusable components in `src/components/ui/`: Button (primary/ghost), SectionHeading, MonoLabel, FadeUp (Framer Motion, respects prefers-reduced-motion).
- A temporary home page that shows the components.

Don't add i18n, a database or any other page yet. Use placeholder English text for now; it gets replaced in Prompt 2.
```

### PROMPT 2 · Four languages + geo detection
```
Read 04_I18N_LOCALE_RULES.md. Implement i18n with next-intl exactly as described:
- Locales fr (default), ht, en, es. All routes under app/[locale]/.
- Copy the provided messages/fr.json, ht.json, en.json, es.json as-is into /messages. Do not rewrite or re-translate them.
- middleware.ts: NEXT_LOCALE cookie → x-vercel-ip-country (+ x-vercel-ip-country-region for Canada/Quebec) → Accept-Language → fr. Use the exact country lists from the file. Matcher excludes /api, /_next, /admin, /media and static files.
- Language switcher in the header: "FR · KREYÒL · EN · ES", keeps the current path, sets the NEXT_LOCALE cookie for 1 year.
- Kreyòl suggestion banner for HT visitors not on /ht, dismissible, remembered by cookie.
- Replace every hard-coded string from Prompt 1 with message keys (nav.*, footer.*).
- Set <html lang> per locale, plus localized metadata from meta.siteTitle and meta.siteDescription.

Acceptance: /, /fr, /ht, /en and /es all render; switching language keeps the page; no hard-coded UI text remains.
```

### PROMPT 3 · Neon database + Drizzle
```
Read 06_DATABASE_SCHEMA.sql. Connect to Neon Postgres via DATABASE_URL using @neondatabase/serverless + drizzle-orm (neon-http driver).
- Create src/db/schema.ts that mirrors the SQL exactly (releases, shows, booking_requests, payments, subscribers) with TypeScript types exported.
- src/db/index.ts exporting `db`.
- drizzle.config.ts + package.json scripts: db:push, db:seed.
- scripts/seed.ts that inserts the seed releases from the SQL file (idempotent on slug) and 3 sample shows (Miami, Brooklyn, Montréal) dated in the future, marked is_published=false so they don't go live.
- src/lib/queries.ts with typed functions: getReleases(), getReleaseBySlug(slug), getFeaturedReleases(), getUpcomingShows(), getPastShows().

Don't build UI in this step. Add DATABASE_URL to .env.example only, never commit secrets.
```

### PROMPT 4 · Home hero: "My Baby Man" takeover
```
Build the home page hero as a full-viewport campaign takeover for the upcoming single "My Baby Man" (design: 02_DESIGN_SYSTEM.md; copy: hero.* keys).
- Full-bleed background: /public/media/hero-my-baby-man.jpg (add a tasteful placeholder) with slow Ken Burns zoom; optional muted looping /public/media/hero.mp4 if the file exists. Dark gradient at the bottom for legibility.
- Mono eyebrow "NEW SINGLE" with a pulsing ember dot. Giant italic Instrument Serif title "My Baby Man" (clamp 56px→160px). Subline "Guy Tyson".
- Countdown (days/hours/min/sec, mono digits, ember separators) to NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE. When the date has passed, automatically swap to "Out now" + streaming buttons from the my-baby-man release row.
- CTAs: primary "Pre-save" (NEXT_PUBLIC_PRESAVE_URL, hidden if empty) and ghost "Listen to MAP DEPLIMEN'W" → /[locale]/music/map-deplimen-w.
- Small scroll cue at the bottom.
Server component for data, client component only for the countdown. No layout shift (CLS 0).
```

### PROMPT 5 · Home sections
```
Below the hero on the home page, add these sections in order (copy from home.*, data from src/lib/queries.ts):
1. "Latest release": MAP DEPLIMEN'W, big square cover left, title + release date + platform buttons right.
2. Streaming bar: large monochrome platform logos linking to the artist profiles in src/config/links.ts; logos turn colored on hover.
3. Featured video: YouTube facade (thumbnail + play button; load the iframe only on click) using the featured release's youtube_id, falling back to 4tdHjr_JbQQ.
4. Journey teaser: huge outline numbers "5" and "2013" with home.journeyText, link to /about.
5. Booking CTA band: full-width gold band, home.bookingTitle, home.bookingText, button → /[locale]/booking.
6. Newsletter signup (UI only, wire it in Prompt 13).
Use FadeUp with stagger. Keep it mobile-first; check every section at 375px width.
```

### PROMPT 6 · Music pages
```
Build /[locale]/music and /[locale]/music/[slug] (copy: music.*).
/music: editorial header, then a responsive grid of release cards (square cover, title, year, "Upcoming"/"New" mono badges). The upcoming release is pinned first and spans 2 columns on desktop. Hover: scale 1.03 + platform icons reveal.
/music/[slug]: large cover, title, date (or music.dateTba), localized description from the jsonb `description` field (fallback fr), credits list, a button for every non-null platform URL, YouTube facade embed if youtube_id exists, prev/next release navigation.
Use generateStaticParams for all slugs × locales and revalidate = 3600. Add a placeholder cover generator (gold-on-ink typographic SVG with the song title) when cover_url is null.
```

### PROMPT 7 · About / journey
```
Build /[locale]/about using 03_CONTENT.md (copy the text exactly, don't rewrite it).
- Store the four full biographies as content/bio.fr.md, bio.ht.md, bio.en.md, bio.es.md and render the one for the current locale.
- Top: split layout, portrait (/public/media/portrait-01.jpg placeholder, duotone ink→gold) + name + about.roles in mono.
- Bio body in a comfortable 65ch column, first paragraph in large Instrument Serif.
- Timeline (about.timeline): use the timeline table from 03_CONTENT.md, stored as src/content/timeline.ts with all 4 languages. Horizontal scroll-snap on desktop, vertical on mobile, years as huge outline serif numerals. The last item "My Baby Man — coming soon" is highlighted in ember.
- Pull quote block: "Le compas love reste son langage." (localized from home.journeyText).
```

### PROMPT 8 · Shows page
```
Build /[locale]/shows (copy: shows.*).
- Upcoming shows list from getUpcomingShows(): each row = mono date block | city, country | venue | status pill | Tickets button. Rows stack on mobile.
- If no upcoming shows: show shows.none with a CTA to /booking.
- Collapsible "Past dates" section.
- "Where the diaspora lives" section: the city list from 03_CONTENT.md section E as an elegant typographic wall (cities in Instrument Serif, separated by gold dots), slowly scrolling marquee on desktop, static on reduced motion.
- Add Event JSON-LD (schema.org MusicEvent) for each upcoming show.
```

### PROMPT 9 · Booking form
```
Read 05_BOOKING_AND_PAYMENTS.md, "Step 1". Build /[locale]/booking (copy: booking.*):
- Intro text about negotiable fees (booking.intro). No prices anywhere.
- 3-step form with a progress bar: Event → Performance & budget → Contact, using react-hook-form + Zod. Fields, options and ranges exactly as listed in the file. Budget = number + currency select (USD default, EUR, CAD, HTG, DOP).
- Validate client-side per step and again server-side in a Server Action.
- Server Action: honeypot check; rate limit 5 per hour per hashed IP (sha256 of IP + ADMIN_SESSION_SECRET stored in ip_hash); insert into booking_requests with status 'new', the current locale and a 32-char random public_token.
- Send 2 emails with Resend (src/lib/email.ts + simple React Email templates): (a) team notification to BOOKING_NOTIFY_EMAIL with every field + link to /admin/bookings/[id]; (b) client confirmation in the client's chosen language.
- Success screen (booking.success.*) with a WhatsApp button to wa.me/NEXT_PUBLIC_WHATSAPP_NUMBER.
- Errors use booking.errors.*. Fields are fully keyboard- and screen-reader-accessible.
```

### PROMPT 10 · Admin dashboard
```
Build a minimal, password-protected /admin (English only, not localized, noindex).
- Login page: single password field compared to ADMIN_PASSWORD; on success set an httpOnly signed cookie (HMAC with ADMIN_SESSION_SECRET, 7 days). Protect all /admin routes and admin Server Actions.
- /admin: tabs for Bookings | Releases | Shows.
- Bookings list: filter by status, sort by created_at desc, columns date, event date, city, contact, budget, status.
- /admin/bookings/[id]: all request details; editable status, admin_notes; "Agreed fee" input + currency. Buttons will be wired in Prompts 11–12 (render them disabled for now): "Send deposit link", "Enable balance payment", "Mark balance paid (offline)".
- Releases: simple table + edit form (title, dates, is_upcoming, is_featured, all platform URLs, youtube_id, cover_url, description per locale).
- Shows: create/edit/delete, publish toggle.
Use plain, clean UI with the same tokens. No extra auth libraries.
```

### PROMPT 11 · Stripe 50% deposit
```
Read 05_BOOKING_AND_PAYMENTS.md, Steps 2–4. Implement the deposit with Stripe:
- Admin "Send deposit link": requires agreed_fee; computes deposit_cents = round(fee/2) and balance_cents = fee - deposit; sets status 'quoted' and quoted_at; emails the client (in their locale) a link to /{locale}/booking/pay/{public_token}.
- /[locale]/booking/pay/[token] (copy: pay.*): event summary, agreed fee, deposit due now, balance due later, terms placeholder. Button "Pay deposit" → Server Action creates a Stripe Checkout Session (mode payment, price_data from deposit_cents and currency from the DB — never from the client; customer_email; metadata {bookingId, kind:'deposit'}; localized success/cancel URLs; Stripe checkout locale set from the site locale, with 'ht' falling back to 'fr').
- /api/stripe/webhook (runtime nodejs, raw body, signature verified with STRIPE_WEBHOOK_SECRET): on checkout.session.completed, insert into payments idempotently (unique stripe_session_id), set status deposit_paid, email client + team a receipt.
- /[locale]/booking/success and /cancel pages.
- Unpaid quotes older than 7 days show as 'expired' (compute on read; no cron needed).
```

### PROMPT 12 · Balance payment + offline payments
```
Finish the payment flow:
- Admin "Enable balance payment": sets balance_enabled=true and emails the client the same pay link.
- The pay page, when status=deposit_paid and balance_enabled, shows "Pay balance" → Checkout Session with balance_cents and metadata kind:'balance'. Webhook sets status balance_paid.
- Admin "Mark balance paid (offline)": modal with method (cash, zelle, cashapp, moncash, wire, other) + reference → inserts payments row (method 'offline') and sets balance_paid.
- Admin "Mark completed" after the show.
- Booking detail page in admin shows a payment history table (kind, method, amount, date, Stripe link).
- Pay page shows pay.fullyPaid when everything is paid.
Test the whole flow with Stripe test mode, card 4242 4242 4242 4242, and tell me the exact steps you verified.
```

### PROMPT 13 · Newsletter + Press/EPK
```
1. Wire the newsletter form (home + footer): Server Action, Zod email validation, upsert into subscribers with locale, show newsletter.thanks. Honeypot. No double entries.
2. Build /[locale]/press (copy: press.*): short bio for the current locale from 03_CONTENT.md section C with a "Copy" button; grid of official photos from /public/media/press/ with download buttons; download buttons for /public/media/press/guy-tyson-epk.pdf and tech-rider.pdf (placeholders); booking/press contact block; logo files.
3. Add "Press" to the footer (not the main nav).
```

### PROMPT 14 · SEO, sharing & analytics
```
- Per-page localized generateMetadata (title template "%s — Guy Tyson"), canonical URLs, alternates.languages for fr/ht/en/es + x-default → /fr.
- Dynamic OG images with next/og: ink background, gold "GUY TYSON", page title in Instrument Serif; the home OG shows "My Baby Man — New single".
- app/sitemap.ts (all locales × all pages × release slugs) and robots.ts (disallow /admin, /api, /booking/pay).
- JSON-LD: Person/MusicGroup for Guy Tyson (name, alternateName "Ogustave Guy Whatson", birthDate 1987-04-12, birthPlace Saint-Michel-de-l'Attalaye, genre Compas, sameAs = profile links from src/config/links.ts), MusicRecording for each release.
- Add @vercel/analytics and @vercel/speed-insights.
- Favicon + apple-touch-icon: gold "GT" monogram on ink.
```

### PROMPT 15 · Polish, QA & launch readiness
```
Do a final quality pass without adding features:
- Run a full mobile pass at 375px and 768px on every page; fix overflow, tap targets < 44px, and text that doesn't wrap.
- Accessibility: visible gold focus rings, skip-to-content link, alt text from messages, form labels, color contrast AA, prefers-reduced-motion respected everywhere.
- Performance: next/image with sizes everywhere, priority only on the hero image, fonts with display swap, YouTube facades, no client components that could be server components. Target Lighthouse ≥ 90 on mobile.
- Custom localized 404 and error pages in the site style.
- Loading skeletons for music and shows.
- Make sure `npm run build` passes with zero TypeScript and ESLint errors.
- Write README.md with: env variables, `npm run db:push && npm run db:seed`, Stripe webhook setup (endpoint /api/stripe/webhook, event checkout.session.completed), Resend domain verification, and how to update releases from /admin.
List every change you made.
```
