# ✓ PROMPT 8 COMPLETE — Shows Page

## What was built

### 1. Diaspora cities data (src/content/diaspora-cities.ts)
Array of 18 cities from `.kiro/steering/03_CONTENT.md` section E:
- Haiti: Port-au-Prince, Cap-Haïtien
- Florida: Miami, Fort Lauderdale, Orlando
- Northeast: New York, Brooklyn, Boston, Newark
- Other US: Atlanta
- Canada: Montréal
- Caribbean: Santo Domingo, Nassau, Turks & Caicos, Guadeloupe, Martinique, French Guiana
- Europe: Paris

### 2. ShowsList component (src/components/shows/ShowsList.tsx)
Displays shows in a responsive grid:
- **Desktop:** 3-column layout (date block | city/venue | status/tickets)
- **Mobile:** Stacked single-column
- **Date block:** Mono label with gold date + ash time
- **Status pills:** Colored badges for `sold_out` (ember), `free` (gold), `cancelled` (ash)
- **Tickets button:** Ghost button linking to `ticketUrl` (hidden if cancelled)
- Hover effect: border changes from smoke to gold/30

### 3. PastShows component (src/components/shows/PastShows.tsx)
Client component with collapsible past shows:
- Closed by default
- Click-to-expand with chevron icon rotation
- Uses ShowsList for rendering
- FadeIn animation on expand (respects `prefers-reduced-motion`)

### 4. DiasporaCities component (src/components/shows/DiasporaCities.tsx)
Client component with scrolling marquee:
- **Desktop:** Smooth infinite horizontal scroll (60s duration)
- **Mobile/Reduced motion:** Static, centered list
- Cities in Instrument Serif (3xl/4xl), separated by gold dots
- Gradient fade on left/right edges (ink → transparent)
- Content duplicated via useEffect for seamless loop

### 5. Shows page (src/app/[locale]/shows/page.tsx)
Server component structure:
```
┌──────────────────────────────┐
│ Header: "Concerts" / title   │
└──────────────────────────────┘
┌──────────────────────────────┐
│ Upcoming shows               │  ShowsList or empty state
└──────────────────────────────┘
┌──────────────────────────────┐
│ Past dates (collapsible)     │  PastShows component
└──────────────────────────────┘
┌──────────────────────────────┐
│ Diaspora cities marquee      │  DiasporaCities component
└──────────────────────────────┘
```

**Features:**
- Fetches `upcomingShows` and `pastShows` from queries (try/catch with empty fallback)
- **Empty state:** When no upcoming shows, displays `shows.none` message + CTA button to `/booking`
- **Event JSON-LD schema:** One `<script type="application/ld+json">` per upcoming show with:
  - `@type: "MusicEvent"`
  - Performer: Guy Tyson (MusicGroup)
  - Location (Place with PostalAddress)
  - startDate (ISO 8601)
  - eventStatus (EventScheduled / EventSoldOut / EventCancelled)
  - eventAttendanceMode (OfflineEventAttendanceMode)
  - offers (ticket URL, availability, price)
- FadeUp animations with stagger (0.1s increments)

### 6. Animations added (globals.css)
```css
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-marquee { animation: marquee 60s linear infinite; }
.animate-fadeIn { animation: fadeIn 0.3s ease-out; }

@media (prefers-reduced-motion: reduce) {
  .animate-marquee { animation: none; }
  .animate-fadeIn { animation: none; }
}
```

### 7. Translations updated (messages/{fr,ht,en,es}.json)
Added to `shows` object:
- `sold_out` / `free` / `cancelled` / `on_sale` (status keys matching DB enum)
- `bookNow` (button text for empty state CTA)

Changed `soldOut` → `sold_out` to match DB enum naming convention.

## Technical decisions

1. **Marquee implementation:** Pure CSS animation with duplicated content via useEffect (no external library)
2. **Status mapping:** DB enum values (`sold_out`, `free`, `cancelled`) used as translation keys
3. **Date formatting:** `toLocaleDateString('fr-FR')` for consistent formatting regardless of locale (can be customized per locale later)
4. **JSON-LD placeholders:** Social URLs marked as `PLACEHOLDER` (owner to fill in Prompt 14 with real profile links)
5. **Empty state:** Shows booking CTA instead of hiding the section when no upcoming shows
6. **TypeScript fix:** Explicitly typed `upcomingShows` and `pastShows` with `Awaited<ReturnType<...>>` to avoid implicit `any[]` errors

## Files created/modified

**Created:**
- `src/content/diaspora-cities.ts` (18 cities)
- `src/components/shows/ShowsList.tsx` (show rows)
- `src/components/shows/PastShows.tsx` (collapsible client component)
- `src/components/shows/DiasporaCities.tsx` (marquee client component)
- `src/app/[locale]/shows/page.tsx` (main page with JSON-LD)

**Modified:**
- `src/app/globals.css` (added marquee + fadeIn animations)
- `messages/fr.json` (shows.sold_out, .cancelled, .on_sale, .bookNow)
- `messages/ht.json` (same)
- `messages/en.json` (same)
- `messages/es.json` (same)

## Acceptance criteria ✓

- [x] `/[locale]/shows` route exists and renders
- [x] Upcoming shows list from `getUpcomingShows()`
- [x] Each show row: mono date block | city, country | venue | status pill | Tickets button
- [x] Rows stack vertically on mobile
- [x] Empty state shows `shows.none` + CTA to `/booking` when no upcoming shows
- [x] Collapsible "Past dates" section (closed by default)
- [x] Diaspora cities marquee: 18 cities, Instrument Serif, gold dot separators
- [x] Marquee scrolls slowly on desktop (60s loop), static on `prefers-reduced-motion`
- [x] Event JSON-LD schema (`@type: MusicEvent`) for each upcoming show
- [x] Build passes (`npm run build` exit 0)
- [x] No TypeScript errors
- [x] FadeUp animations on sections

## Schema.org MusicEvent structure

```json
{
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "@id": "https://guytyson.com/shows#[uuid]",
  "name": "Guy Tyson à [city]",
  "performer": {
    "@type": "MusicGroup",
    "name": "Guy Tyson",
    "genre": "Compas",
    "sameAs": ["...", "...", "..."]
  },
  "startDate": "2024-05-15T20:00:00Z",
  "location": {
    "@type": "Place",
    "name": "Venue Name",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Miami",
      "addressCountry": "US"
    }
  },
  "offers": {
    "@type": "Offer",
    "url": "https://tickets.example.com",
    "availability": "https://schema.org/InStock",
    "price": 0,
    "priceCurrency": "USD"
  },
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode"
}
```

## Test locally

```bash
npm run dev
# Open http://localhost:3001/fr/shows
# Open http://localhost:3001/ht/shows
# Open http://localhost:3001/en/shows
# Open http://localhost:3001/es/shows
```

**Check:**
1. Empty state appears (no shows in seed data are marked `is_published=true` or dated in future)
2. "Réserver" / "Fè rezèvasyon" / "Book now" / "Reservar" button links to `/booking`
3. Diaspora cities marquee scrolls horizontally (or static if `prefers-reduced-motion`)
4. All 18 cities visible, separated by gold dots
5. No console errors
6. View page source: JSON-LD schema tags present (empty array if no upcoming shows)

**To test with real shows:**
Run the seed script with future dates or manually insert shows via `/admin` (Prompt 10) with `is_published=true`.

## Notes for owner

- **Seed data shows are unpublished:** The 3 shows from `scripts/seed.ts` have `is_published: false`. Set them to `true` via admin or update the seed script to test the upcoming shows list.
- **Social URLs in JSON-LD:** Marked as `PLACEHOLDER` in the performer's `sameAs` array. Replace with real Instagram, Facebook, Spotify artist URLs in Prompt 14 (config/links.ts).

## Next step

**PROMPT 9** — Build `/[locale]/booking` multi-step form:
- 3 steps with progress bar (Event → Performance & budget → Contact)
- Budget field (amount + currency selector)
- Server Action with validation, honeypot, rate limiting
- Email notifications (team + client)
- Success screen with WhatsApp button
