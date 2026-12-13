# 02 — DESIGN SYSTEM

## Direction: "Kompa Noir"
An editorial, cinematic artist site in the spirit of top U.S. artist sites: one big idea per screen, full-bleed imagery, very little chrome, confident type. Think **luxury album-campaign microsite**, not a template. Do **not** copy any other artist's branding, logos or layouts. Take the *attitude* only: restraint, scale, mystery, a single focus (the new single).

Cultural thread: Caribbean warmth (gold, sunset ember) on a deep black. Subtle grain. Nothing cartoonish, no flag clichés.

## Color tokens (Tailwind `theme.extend.colors`)
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A0908` | Page background |
| `night` | `#141210` | Cards, sections |
| `smoke` | `#2A2622` | Borders, dividers |
| `bone` | `#F2EDE4` | Primary text |
| `ash` | `#9C948A` | Secondary text |
| `gold` | `#D4A24C` | Primary accent, CTAs, highlights |
| `ember` | `#E4572E` | Secondary accent: "NEW", live dots, countdown |

Contrast: `bone` on `ink` and `ink` on `gold` both pass WCAG AA. Never put `ash` text under 14px.

## Typography (Google Fonts via `next/font`)
- **Display:** `Instrument Serif` (italic used for emotional words like *My Baby Man*). Sizes clamp from 56px mobile to 160px desktop for hero titles.
- **UI / body:** `Inter Tight` 400/500/600.
- **Labels / meta:** `JetBrains Mono` 500, uppercase, letter-spacing 0.12em, 11–12px (dates, track numbers, "NOUVEAU SINGLE").

## Layout
- 12-column grid, max width 1440px, gutters 24px (mobile 16px).
- Section vertical rhythm: 96px desktop / 64px mobile.
- Header: transparent over hero, becomes `ink/80` + backdrop-blur on scroll. Left: wordmark "GUY TYSON". Right: Musique · Concerts · Bio · Booking + language switcher. Mobile: full-screen overlay menu with huge serif links.
- Footer: streaming icons row, socials, newsletter, booking email, © year.

## Components
- **Button primary:** `gold` bg, `ink` text, no radius (sharp), uppercase mono label, hover = invert to outline.
- **Button ghost:** 1px `bone` border, transparent.
- **Release card:** square cover, on hover scale 1.03 + reveal platform icons.
- **Streaming bar:** horizontal row of monochrome platform logos (Spotify, Apple Music, YouTube Music, Deezer, TIDAL, Amazon Music, SoundCloud, Audiomack). Hover = color.
- **Countdown:** mono digits, `ember` separators.
- **Timeline:** vertical on mobile, horizontal scroll-snap on desktop, year in huge outline serif.

## Motion (Framer Motion)
- Fade-up 16px, 0.6s, ease `[0.22,1,0.36,1]`, stagger 0.08s.
- Hero: slow Ken Burns on image or muted looping video (`prefers-reduced-motion` → static).
- No parallax on mobile. No scroll-jacking.

## Imagery
- Use `/public/media/` placeholders with clear names (`hero-my-baby-man.jpg`, `portrait-01.jpg`, …). Add a CSS grain overlay (SVG noise, 6% opacity).
- Duotone treatment on secondary photos: `ink` → `gold`.

## Accessibility
Focus rings 2px `gold`. All images have alt text from messages. Embeds lazy-load behind a "click to load" facade (performance + privacy).
