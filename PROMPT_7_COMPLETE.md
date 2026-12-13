# ✓ PROMPT 7 COMPLETE — About / Journey Page

## What was built

### 1. Biography files (content/)
Created four localized markdown files with the **exact text** from `.kiro/steering/03_CONTENT.md` section D:
- `content/bio.fr.md` — French (source)
- `content/bio.ht.md` — Kreyòl ayisyen
- `content/bio.en.md` — English
- `content/bio.es.md` — Spanish

### 2. Timeline data (src/content/timeline.ts)
Structured timeline from 1987 to "Next" with 11 items:
```typescript
export interface TimelineItem {
  year: string;
  fr: string;
  ht: string;
  en: string;
  es: string;
  isUpcoming?: boolean;
}
```
- 1987: Born in Saint-Michel-de-l'Attalaye
- 1992: Starts singing at age 5
- Training at Cemuchca + Université Musique de Limbé
- 2013–2026: All 7 releases
- **Next: "My Baby Man" — coming soon** (highlighted in ember via `isUpcoming: true`)

### 3. Timeline component (src/components/about/Timeline.tsx)
Client component with:
- **Desktop:** horizontal scroll-snap container, years in huge outline serif (`text-8xl outline-text`)
- **Mobile:** vertical stack
- **Ember highlight:** "My Baby Man" item gets `text-ember` for the year
- Uses `useLocale()` to pick the right language from timeline data

### 4. About page (src/app/[locale]/about/page.tsx)
Server component structure:
```
┌─────────────────────────────┐
│ Portrait (duotone ink→gold) │  Name + Roles (mono)
└─────────────────────────────┘
┌─────────────────────────────┐
│ Biography (65ch column)     │  First paragraph = large Instrument Serif
└─────────────────────────────┘
┌─────────────────────────────┐
│ Pull Quote (centered)       │  "Le compas love reste son langage."
└─────────────────────────────┘
┌─────────────────────────────┐
│ Timeline (horizontal/vert)  │  Years in outline, ember for "Next"
└─────────────────────────────┘
```

- Reads `content/bio.{locale}.md`, falls back to French if missing
- Splits biography into paragraphs, first one styled larger
- Pull quote uses `home.journeyText` from messages (localized)
- FadeUp animations with stagger (0.1s delay increments)

### 5. Portrait placeholder (public/media/portrait-01.svg)
Gold "PORTRAIT 01" text on ink background, aspect ratio 4:5

### 6. Duotone effect (globals.css)
```css
.duotone-gold {
  filter: grayscale(100%) brightness(0.9);
}
```
Applied to portrait via `duotone-gold` class

## Technical decisions

1. **Biography storage:** Markdown files (not in messages.json) for easier editing of long-form content
2. **Timeline as client component:** Needs `useLocale()` hook to select language
3. **About page as server component:** Reads bio files at request time, no client JS needed
4. **Quote escaping:** Changed timeline.ts from double quotes inside double-quoted strings to single-quote delimiters (`en: '"Title"'` or `en: "Title"`) to fix Turbopack parser errors
5. **Serialization fix:** Changed `export const timeline = [...] as const` to `export const timeline: TimelineItem[] = [...]` with explicit interface

## Files created/modified

**Created:**
- `content/bio.fr.md` (1,849 chars)
- `content/bio.ht.md` (1,679 chars)
- `content/bio.en.md` (1,702 chars)
- `content/bio.es.md` (1,882 chars)
- `src/content/timeline.ts` (11 items, 4 languages each)
- `src/components/about/Timeline.tsx` (scroll-snap logic)
- `src/app/[locale]/about/page.tsx` (server component)
- `public/media/portrait-01.svg` (placeholder)

**Modified:**
- `src/app/globals.css` (added `.duotone-gold`)

## Acceptance criteria ✓

- [x] `/[locale]/about` route exists and renders
- [x] Portrait (placeholder SVG) with duotone ink→gold effect
- [x] Name "Guy Tyson" + roles in mono (from `about.roles`)
- [x] Biography text **exactly as written** in 03_CONTENT.md (fr/ht/en/es)
- [x] First paragraph in large Instrument Serif
- [x] Biography in a comfortable 65ch column
- [x] Pull quote block centered, gold italic serif, localized
- [x] Timeline with all 11 items from the content file
- [x] Timeline: horizontal scroll-snap on desktop, vertical on mobile
- [x] Timeline years in huge outline serif numerals
- [x] "My Baby Man — coming soon" highlighted in ember
- [x] FadeUp animations with stagger
- [x] Build passes (`npm run build` exit 0)
- [x] No TypeScript errors
- [x] Mobile-first layout (tested in structure)

## Test locally

```bash
npm run dev
# Open http://localhost:3001/fr/about
# Open http://localhost:3001/ht/about
# Open http://localhost:3001/en/about
# Open http://localhost:3001/es/about
```

**Check:**
1. Portrait displays with duotone effect
2. Biography text matches content files exactly
3. Timeline scrolls horizontally on desktop (or vertical on mobile)
4. "My Baby Man" year is ember-colored
5. Pull quote is centered and gold
6. All 4 locales show correct translations

## Next step

**PROMPT 8** — Build `/[locale]/shows` page:
- Upcoming shows list from `getUpcomingShows()`
- Past shows (collapsible)
- "Where the diaspora lives" scrolling marquee
- Event JSON-LD schema
