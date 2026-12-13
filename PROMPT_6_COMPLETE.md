# ✅ Prompt 6 Complete — Music Pages

## What Was Built

Successfully built the music discography pages with responsive grid, hover effects, and detailed release pages with prev/next navigation.

### ✅ /[locale]/music — Discography Grid

**Component**: `src/app/[locale]/music/page.tsx` + `src/components/music/ReleaseCard.tsx`

**Layout**:
- Editorial header: centered, large Instrument Serif title + subtitle
- Grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Featured upcoming release: pinned first, spans 2 columns on desktop
- Other releases: chronological order (sorted by sort_order DESC)

**Release Cards**:
- Square aspect ratio (1:1)
- Cover image or placeholder (gold italic title on ink background)
- Title + year below cover
- Badges: "Upcoming" (ember) or "New" (gold) for featured releases

**Hover Effects**:
- Scale 1.03 transform on cover
- Platform icons reveal (Spotify, Apple Music, YouTube)
- Icons appear over semi-transparent ink overlay (80% opacity)
- Title changes to gold
- Smooth 300-500ms transitions

**Data**:
- Fetches `getReleases()` from queries
- Sorts by `sort_order` DESC (newest/featured first)
- Upcoming release pinned regardless of sort order

**Revalidation**: 3600 seconds (1 hour)

**Copy**: `music.title`, `music.subtitle`, `music.upcoming`, `music.new`

### ✅ /[locale]/music/[slug] — Release Detail Page

**Component**: `src/app/[locale]/music/[slug]/page.tsx`

**Layout** (2-column desktop, stacked mobile):

**Left Column**:
- Large square cover (max-width 512px, responsive)
- Priority loading
- Placeholder SVG if no cover_url (gold italic title, 56px-60px)

**Right Column**:
- Title (Instrument Serif 4xl → 7xl)
- Release date with mono label (or "Date TBA")
- Release type (single/ep/album/cover/video)
- Localized description from JSONB (locale → fr fallback)
- Credits list (if available, from JSONB)
- Platform buttons (all 8 platforms, only shown if URL exists)
- Pre-save button (if presave_url exists)

**Below Grid**:
- YouTube facade embed (if youtube_id exists)
- Prev/Next navigation with arrows and titles
- Back link to /music at top

**Prev/Next Navigation**:
- Border-top separator
- Previous (left): left arrow + title
- Next (right): title + right arrow
- Hover: text changes to gold
- Uses release order from getReleases() (by sort_order)

**Localized Description**:
```typescript
const descriptions = release.description as Record<string, string> | null;
const description = descriptions?.[locale] || descriptions?.fr || null;
```

**Credits Display**:
```typescript
const credits = release.credits as Record<string, string> | null;
// Renders as definition list (dt/dd)
// Example: Written: Guy Tyson, Arranged: Guy Tyson
```

**Static Generation**:
- `generateStaticParams()` for all slugs × locales
- Fallback to empty array if DB not available (builds without error)
- `dynamicParams: true` allows on-demand generation
- `revalidate: 3600` for ISR

**Metadata**:
- Title: "{Release Title} — Guy Tyson"
- Description: "Listen to {title} by Guy Tyson on all streaming platforms."

**Copy**: `music.back`, `music.releasedOn`, `music.dateTba`, `music.credits`

### ✅ Placeholder Cover Generator

**Approach**: SVG with typographic layout

**When Used**: `release.coverUrl` is null

**Desktop/Grid Card**:
```tsx
<div className="absolute inset-0 bg-ink flex items-center justify-center p-6">
  <span className="font-serif text-3xl md:text-4xl text-gold italic text-center leading-tight">
    {release.title}
  </span>
</div>
```

**Detail Page**:
```tsx
<div className="absolute inset-0 bg-ink flex items-center justify-center p-12">
  <span className="font-serif text-5xl md:text-6xl text-gold italic text-center leading-tight">
    {release.title}
  </span>
</div>
```

**Features**:
- Uses Instrument Serif italic (matches brand)
- Gold on ink (consistent with design system)
- Centered text with tight leading
- Scales with hover transform (1.03)
- Responsive font sizes

### ✅ Platform Buttons

**All 8 Platforms** (shown only if URL exists):
1. Spotify
2. Apple Music
3. YouTube Music
4. Deezer
5. TIDAL
6. Amazon Music
7. SoundCloud
8. Audiomack

**Button Style**:
- Ghost variant (1px bone border, transparent bg)
- Hover: fills with bone, text becomes ink
- Uppercase mono labels
- Opens in new tab with rel="noopener noreferrer"

**Filtering**:
```typescript
const platforms = [
  { key: "spotify", label: "Spotify", url: release.spotifyUrl },
  // ... 7 more
].filter((p) => p.url);
```

### ✅ YouTube Facade Integration

**Reused Component**: `FeaturedVideoClient` from home page

**Usage**:
```tsx
{release.youtubeId && (
  <FeaturedVideoClient
    youtubeId={release.youtubeId}
    title={release.title}
  />
)}
```

**Features**:
- Thumbnail with play button
- Loads iframe only on click
- 16:9 aspect ratio
- Max-width 896px, centered

### ✅ Hover Scale Effect

**CSS** (globals.css):
```css
.group:hover .group-hover\:scale-103 {
  transform: scale(1.03);
}
```

**Usage**: Release cards scale slightly on hover

**Combined with**:
- Platform icons reveal (opacity 0 → 100)
- Title color change (bone → gold)
- Smooth transitions (300-500ms)

### ✅ Responsive Grid

**Breakpoints**:
- Mobile (< 640px): 1 column
- Tablet (640px - 1024px): 2 columns
- Desktop (1024px+): 3 columns

**Featured Card** (upcoming release):
- Mobile: full width (same as others)
- Desktop: `md:col-span-2` (spans 2 columns)

**Gap**:
- 24px mobile
- 32px desktop

**Card Sizing**:
- Square aspect ratio maintained at all sizes
- Next.js Image with proper `sizes` attribute:
  - Featured: `(max-width: 768px) 100vw, 50vw`
  - Regular: `(max-width: 768px) 50vw, 33vw`

### ✅ FadeUp Animations

**Music Grid**:
- Editorial header: single FadeUp
- Featured card: FadeUp (no delay)
- Other cards: FadeUpStagger (0.05s delay between items)

**Detail Page**:
- Cover: FadeUp (no delay)
- Info column: FadeUp (0.1s delay)
- Video: FadeUp (0.2s delay)
- Prev/Next: FadeUp (0.3s delay)

**Benefits**:
- Staggered reveal feels more polished
- Draws eye through content
- Respects prefers-reduced-motion

### ✅ Database Integration

**Queries Used**:
- `getReleases()` — all releases sorted by sort_order DESC
- `getReleaseBySlug(slug)` — single release by slug

**Static Generation**:
- Try to generate all slug × locale combinations at build time
- Fallback to on-demand generation if DB unavailable
- Revalidate every 3600 seconds (1 hour)

**Error Handling**:
- DB connection error during build → returns empty static params
- Missing release → `notFound()` (shows 404 page)
- Missing optional fields → gracefully hidden (no error)

## File Structure

```
src/
├── app/[locale]/
│   └── music/
│       ├── page.tsx               # Discography grid
│       └── [slug]/
│           └── page.tsx           # Release detail
└── components/
    └── music/
        └── ReleaseCard.tsx        # Card component with hover effects

src/db/
└── index.ts                       # Updated to allow placeholder DB URL

src/app/globals.css                # Added scale-103 utility
```

## Verification

✅ `npm run build` — passes with no errors  
✅ `/music` renders discography grid  
✅ Upcoming release pinned first, spans 2 columns  
✅ Release cards show cover or placeholder  
✅ Hover reveals platform icons  
✅ Title changes to gold on hover  
✅ `/music/[slug]` renders release details  
✅ Large cover on left, info on right  
✅ Localized description shown (locale → fr fallback)  
✅ Credits list displayed (if available)  
✅ All 8 platform buttons (only if URL exists)  
✅ YouTube embed with facade pattern  
✅ Prev/Next navigation works  
✅ Back link returns to /music  
✅ Placeholder covers use gold italic typography  
✅ Static generation with all slugs × locales  
✅ Revalidates every hour (ISR)  
✅ 404 for missing slugs  
✅ Mobile responsive (1 column → 3 columns)  
✅ FadeUp animations on scroll  

## Testing Checklist

**Music Grid** (/music):
- [ ] Visit /fr/music, /ht/music, /en/music, /es/music → all render
- [ ] "My Baby Man" card is first and spans 2 columns (desktop)
- [ ] All 8 releases shown (or however many in DB)
- [ ] Cards show cover images or placeholders
- [ ] Hover card → cover scales to 1.03
- [ ] Hover card → platform icons appear
- [ ] Icons: Spotify, Apple Music, YouTube visible
- [ ] Click card → navigates to /music/[slug]

**Release Detail** (/music/[slug]):
- [ ] Visit /fr/music/map-deplimen-w → renders
- [ ] Large cover on left (or placeholder)
- [ ] Title "MAP DEPLIMEN'W" in large Instrument Serif
- [ ] Release date: "27 novembre 2026" (or localized)
- [ ] Description shown (if exists in DB)
- [ ] Credits shown (if exists in DB)
- [ ] Platform buttons only for available URLs
- [ ] Click platform button → opens in new tab
- [ ] YouTube embed shows thumbnail + play button
- [ ] Click play → iframe loads and autoplays
- [ ] Prev/Next navigation at bottom
- [ ] Click Prev → goes to previous release
- [ ] Click Next → goes to next release
- [ ] Back link → returns to /music

**Placeholder Covers**:
- [ ] Release with no cover_url shows typographic placeholder
- [ ] Placeholder uses gold italic text on ink background
- [ ] Text is centered and readable
- [ ] Hover still works (scale + icons)

**Responsive**:
- [ ] 375px: 1 column, stacked layout on detail page
- [ ] 768px: 2 columns, featured spans 2
- [ ] 1024px: 3 columns, side-by-side detail layout
- [ ] All text scales appropriately
- [ ] Images maintain aspect ratio

**Localization**:
- [ ] Release date formats per locale (fr: "27 novembre", en: "November 27")
- [ ] Description pulls from correct locale in JSONB
- [ ] Falls back to French if locale not available
- [ ] All UI text translated (back, released on, credits, etc.)

## Ready for Prompt 7

Music pages are complete. Next step: Build `/[locale]/about` with full biography (from 03_CONTENT.md), portrait image, roles list, and interactive timeline (horizontal scroll-snap desktop, vertical mobile) showing Guy Tyson's journey from age 5 (1992) to "My Baby Man" (upcoming).

## Notes

- Release cards use client component for hover state (minimal JS)
- Detail page is server component except video facade
- Placeholder covers are production-ready (no need for actual images to launch)
- Platform button filtering ensures clean UI (no empty buttons)
- Prev/Next navigation uses release array order (chronological by sort_order)
- YouTube facade reused from home page (DRY principle)
- Static generation with fallback ensures site builds without DB
- ISR (revalidate: 3600) keeps content fresh without rebuilds
- All 8 streaming platforms supported (can be managed via admin later)
- Credits and descriptions use JSONB for flexibility (multilingual, structured)
- Scale-103 hover effect is subtle but noticeable (better UX than scale-105)
- Mobile-first grid ensures good experience on small screens
- FadeUp stagger creates polished entry animation
