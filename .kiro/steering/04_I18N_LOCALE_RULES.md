# 04 — I18N & LOCALE DETECTION

## Locales
`fr` (default) · `ht` (Kreyòl ayisyen) · `en` · `es`. URLs are always prefixed: `/fr/...`, `/ht/...`, `/en/...`, `/es/...`.
Use **next-intl**. UI strings live in `messages/{fr,ht,en,es}.json` (provided in this kit; copy as-is). Long content (bio, timeline) lives in `03_CONTENT.md` → put it in `content/bio.{locale}.md` or in the messages files.

## Detection order (in `middleware.ts`)
1. **User choice wins**: if the `NEXT_LOCALE` cookie exists, use it.
2. **Country from Vercel**: read the `x-vercel-ip-country` request header (ISO-2). Map it:
   - `HT` → `fr` (and show the Kreyòl suggestion banner, see below)
   - French-speaking → `fr`: `FR, BE, CH, LU, MC, CA-QC*, GP, MQ, GF, RE, YT, PM, BL, MF, SN, CI, CM, CD, BJ, TG, ML, BF, NE, GA, CG, MG`
   - English-speaking → `en`: `US, GB, IE, CA*, AU, NZ, JM, BS, BB, TT, TC, KY, VG, VI, AG, DM, LC, VC, KN, GD, BZ, GY, BM, ZA, NG, GH`
   - Spanish-speaking → `es`: `ES, MX, DO, CU, PR, CO, VE, AR, CL, PE, EC, BO, PY, UY, GT, HN, SV, NI, CR, PA, GQ`
   - anything else → `fr`
   - *Canada: use the `x-vercel-ip-country-region` header; `QC` → `fr`, other provinces → `en`.
3. **Fallback**: `fr`.

Redirect `/` to `/{detectedLocale}` with a 307. Never redirect if the path already has a locale. Exclude `/api`, `/_next`, `/admin`, static files and `/media` from the middleware matcher.

Locally (no Vercel header), fall back to `Accept-Language`, then `fr`.

## Kreyòl suggestion banner
When the country is `HT` (or the browser language starts with `ht`) and the current locale is not `ht`, show a slim dismissible banner at the top:
> « Ou vle wè sit la an Kreyòl? » [Wi, an Kreyòl] [Non, mèsi]
Clicking sets the cookie and switches. Dismissal is remembered in the cookie `ht_banner=dismissed`.

## Language switcher
Always visible in the header: `FR · KREYÒL · EN · ES`. Switching keeps the current path (`/fr/music` → `/en/music`) and sets `NEXT_LOCALE` for 1 year.

## SEO
- `<html lang>`: `fr`, `ht`, `en`, `es`.
- `alternates.languages` + `hreflang` for all 4 locales + `x-default` → `/fr`.
- Localized `<title>` and description per page from messages (`meta.*` keys).

## Formatting
Use next-intl `useFormatter` for dates and currency. Currency is **USD** by default for bookings.
