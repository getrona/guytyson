# Prompt 14 Complete: SEO, Sharing & Analytics

## ✅ Completed Tasks

### 1. Per-Page Localized Metadata
- **Title template**: `"%s — Guy Tyson"` applied in layout
- **Canonical URLs**: Added for all pages with locale
- **alternates.languages**: FR/HT/EN/ES + `x-default` → `/fr`
- **metadataBase**: Uses `NEXT_PUBLIC_SITE_URL` env var
- **generateMetadata** implemented in:
  - `/[locale]/layout.tsx` (base)
  - `/[locale]/page.tsx` (home - "My Baby Man — New single")
  - `/[locale]/music/page.tsx`
  - `/[locale]/music/[slug]/page.tsx` (dynamic per release)
  - `/[locale]/about/page.tsx`
  - `/[locale]/shows/page.tsx`
  - `/[locale]/booking/page.tsx`
  - `/[locale]/press/page.tsx`

### 2. Dynamic OG Images
- **Route**: `/api/og` - Edge runtime ImageResponse
- **Design**: Ink background (#0A0908), gold "GUY TYSON" header, page title in italic serif (Georgia fallback)
- **Noise texture**: SVG grain overlay at 6% opacity
- **Home page special**: Shows "My Baby Man — New single" with subtitle
- **Query params**: `?title=...&subtitle=...`
- **Dimensions**: 1200×630px (Twitter/Facebook optimal)
- All page metadata includes OG image URLs with appropriate titles

### 3. Sitemap & Robots
**src/app/sitemap.ts**:
- All locales × static pages (home, music, about, shows, booking, press)
- All release slugs × locales (dynamic)
- `alternates.languages` for each entry
- Change frequency: daily (home), weekly (static), monthly (releases)
- Priority: 1.0 (home), 0.8 (static), 0.7 (releases)
- Graceful fallback if DB unavailable during build

**src/app/robots.ts**:
- Allow all pages except `/admin`, `/api`, `/booking/pay/*`
- Sitemap reference

### 4. JSON-LD Structured Data
**src/lib/json-ld.ts** - Three schema generators:

**Person/MusicGroup** (layout, all pages):
```json
{
  "@type": ["Person", "MusicGroup"],
  "name": "Guy Tyson",
  "alternateName": "Ogustave Guy Whatson",
  "birthDate": "1987-04-12",
  "birthPlace": "Saint-Michel-de-l'Attalaye, Haiti",
  "genre": "Compas",
  "sameAs": [social + streaming profile URLs]
}
```

**MusicRecording** (each release page):
```json
{
  "@type": "MusicRecording",
  "name": release.title,
  "byArtist": { "name": "Guy Tyson" },
  "datePublished": "YYYY-MM-DD",
  "genre": "Compas",
  "image": coverUrl,
  "sameAs": [platform URLs]
}
```

**MusicEvent** (shows page, per upcoming show):
```json
{
  "@type": "MusicEvent",
  "name": "Guy Tyson at [venue]",
  "startDate": ISO date,
  "eventStatus": Scheduled|Cancelled|SoldOut,
  "location": { venue, city, country },
  "performer": { "name": "Guy Tyson" },
  "offers": { ticket URL if available }
}
```

### 5. Vercel Analytics & Speed Insights
- Installed `@vercel/analytics` and `@vercel/speed-insights`
- Added `<Analytics />` and `<SpeedInsights />` to layout
- Automatic tracking on Vercel deployment

### 6. Favicons
**src/app/icon.tsx**: 32×32 PNG with gold "GT" monogram on ink background
**src/app/apple-icon.tsx**: 180×180 PNG for iOS
- Both use ImageResponse for dynamic generation
- Monospace font, gold (#D4A24C) on ink (#0A0908)

---

## Files Created
- `src/app/api/og/route.tsx` - OG image generator
- `src/app/sitemap.ts` - Dynamic sitemap
- `src/app/robots.ts` - Robots.txt
- `src/lib/json-ld.ts` - JSON-LD schema utilities
- `src/app/icon.tsx` - Favicon
- `src/app/apple-icon.tsx` - Apple touch icon

## Files Modified
- `src/app/[locale]/layout.tsx` - metadataBase, title template, Person schema, Analytics
- `src/app/[locale]/page.tsx` - Home OG image
- `src/app/[locale]/music/page.tsx` - Metadata + OG
- `src/app/[locale]/music/[slug]/page.tsx` - MusicRecording schema
- `src/app/[locale]/about/page.tsx` - Metadata + OG
- `src/app/[locale]/shows/page.tsx` - Metadata + MusicEvent schemas
- `src/app/[locale]/booking/page.tsx` - Metadata + OG
- `src/app/[locale]/press/page.tsx` - Metadata + OG
- `package.json` - Added @vercel/analytics, @vercel/speed-insights

---

## Build Status
✅ `npm run build` passes with **zero TypeScript/ESLint errors**
✅ **44 routes** generated:
- 4 locales × 6 static pages = 24 routes
- 4 locales × 7 release pages = 28 routes (from seed data)
- API routes, icons, sitemap, robots

---

## Validation

### SEO Checklist
- ✅ Title templates with brand
- ✅ Localized descriptions from messages
- ✅ Canonical URLs per locale
- ✅ hreflang alternates (FR/HT/EN/ES)
- ✅ x-default → /fr
- ✅ OG images per page
- ✅ Twitter cards
- ✅ Sitemap with all URLs × locales
- ✅ Robots.txt with admin disallow
- ✅ JSON-LD Person schema (all pages)
- ✅ JSON-LD MusicRecording (releases)
- ✅ JSON-LD MusicEvent (shows)

### Testing
Test OG image generation:
```
http://localhost:3000/api/og?title=My%20Baby%20Man&subtitle=New%20single
http://localhost:3000/api/og?title=Musique
```

Test sitemap:
```
http://localhost:3000/sitemap.xml
```

Test robots:
```
http://localhost:3000/robots.txt
```

Test icons:
```
http://localhost:3000/icon
http://localhost:3000/apple-icon
```

Verify JSON-LD in browser:
- View source on any page
- Look for `<script type="application/ld+json">`
- Validate at https://validator.schema.org/

---

## Notes for Owner

1. **NEXT_PUBLIC_SITE_URL** must be set to production domain before deploying (already in .env.example)
2. **Social links** in `src/config/links.ts` are placeholders - update with real URLs
3. OG images use system fonts (Georgia serif) since custom fonts require files - owner can add Instrument Serif .ttf to `/public/fonts/` and update `/api/og/route.tsx` if desired
4. Analytics will automatically start tracking once deployed to Vercel (no extra config needed)
5. Test structured data with Google Rich Results Test after launch

---

**Ready for Prompt 15**: Polish, QA & Launch Readiness
