# Guy Tyson — Official Artist Website

> Haitian singer, songwriter, producer and guitarist. Devoted to compas love.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **next-intl** for i18n.

---

## Features

- 🌍 **Four languages**: French (default), Kreyòl, English, Spanish with geo-detection
- 🎵 **Discography**: Dynamic music catalog with streaming platform links
- 📅 **Shows**: Upcoming and past concerts with JSON-LD schema
- 📧 **Booking system**: Multi-step form with 50/50 Stripe payments
- 🎨 **Design system**: "Kompa Noir" — editorial, cinematic, mobile-first
- ⚡ **Performance**: Lighthouse ≥ 90, optimized images, font loading
- ♿ **Accessibility**: WCAG AA, focus rings, skip-to-content, semantic HTML
- 🔍 **SEO**: Localized metadata, OG images, sitemap, JSON-LD structured data

---

## Tech Stack

- **Framework**: Next.js 15.5+ (App Router, React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **i18n**: next-intl (FR/HT/EN/ES)
- **Database**: Neon Postgres via `@neondatabase/serverless` + Drizzle ORM
- **Payments**: Stripe Checkout + webhooks
- **Email**: Resend
- **Validation**: Zod
- **Forms**: react-hook-form
- **Motion**: Framer Motion
- **Analytics**: @vercel/analytics, @vercel/speed-insights
- **Deployment**: Vercel

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Neon Postgres database (free tier works)
- Stripe account (test mode for development)
- Resend account (free tier: 3,000 emails/month)

### 1. Clone & Install

```bash
git clone <repository-url>
cd guytyson-site
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

**Required variables:**

```env
# Database
DATABASE_URL=postgresql://user:password@host/database?sslmode=require

# Stripe (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...  # See "Stripe Webhook Setup" below
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Resend (get from https://resend.com/api-keys)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=booking@yourdomain.com  # Must be verified in Resend
BOOKING_NOTIFY_EMAIL=team@yourdomain.com  # Where booking requests are sent

# Admin (choose strong passwords)
ADMIN_PASSWORD=your-secure-password
ADMIN_SESSION_SECRET=generate-a-long-random-string-min-32-chars

# Public
NEXT_PUBLIC_SITE_URL=http://localhost:3000  # Change to production URL when deploying
NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE=2027-03-15
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567
# NEXT_PUBLIC_PRESAVE_URL=https://presave.example.com  # Optional
```

### 3. Database Setup

Push the schema to your database:

```bash
npm run db:push
```

Seed the database with initial data (releases, sample shows):

```bash
npm run db:seed
```

This creates:
- 7 release entries (including "My Baby Man" and "MAP DEPLIMEN'W")
- 3 sample upcoming shows (unpublished by default)

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The site will auto-detect your location and redirect to the appropriate locale:
- `/fr` (default for most visitors)
- `/ht` (Haiti)
- `/en` (US, UK, Canada, etc.)
- `/es` (Latin America, Spain)

---

## Stripe Webhook Setup

Stripe webhooks are required for payment processing. Follow these steps:

### Development (using Stripe CLI)

1. Install the [Stripe CLI](https://stripe.com/docs/stripe-cli)

2. Login to Stripe:
   ```bash
   stripe login
   ```

3. Forward webhook events to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```

4. Copy the webhook signing secret (starts with `whsec_`) and add it to `.env.local`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

### Production (Vercel)

1. Go to [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/webhooks)

2. Click **"Add endpoint"**

3. Enter your production URL:
   ```
   https://yourdomain.com/api/stripe/webhook
   ```

4. Select events to listen for:
   - `checkout.session.completed`

5. Copy the **Signing secret** and add it to your Vercel environment variables:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

6. Deploy your site and test a payment.

---

## Resend Email Setup

### Domain Verification

1. Go to [Resend Dashboard → Domains](https://resend.com/domains)

2. Click **"Add Domain"** and enter your domain (e.g., `guytyson.com`)

3. Add the provided DNS records to your domain registrar:
   - **SPF** (TXT record)
   - **DKIM** (TXT record, 3 records)
   - **DMARC** (TXT record)

4. Wait for verification (can take up to 48 hours, usually faster)

5. Once verified, update `.env.local`:
   ```env
   RESEND_FROM_EMAIL=booking@yourdomain.com
   ```

### Email Templates

The site sends these transactional emails:

- **Booking request received** (to client) — `src/emails/BookingConfirmation.tsx`
- **New booking notification** (to team) — `src/emails/BookingNotification.tsx`
- **Deposit payment link** — `src/emails/DepositLink.tsx`
- **Payment receipt** — `src/emails/PaymentReceipt.tsx`

All templates use React Email and are fully localized.

---

## Content Management

### Admin Dashboard

Access the admin dashboard at `/admin` (not localized).

**Login:** Use the password from `ADMIN_PASSWORD` in your `.env.local`.

#### Managing Releases

1. Go to `/admin` → **Releases** tab

2. **Add a new release:**
   - Fill in title, slug (URL-friendly), type, release date
   - Add streaming platform URLs
   - Upload cover image (optional — a placeholder is auto-generated)
   - Add YouTube video ID for embeds
   - Write description in all 4 languages (JSON format)
   - Set `is_upcoming` to `true` for unreleased music
   - Set `is_featured` to `true` to show on the home page

3. **Edit existing releases:** Click any row to edit

4. **Reorder:** Change `sort_order` (lower = appears first)

#### Managing Shows

1. Go to `/admin` → **Shows** tab

2. **Add a show:**
   - Fill in date, venue, city, country
   - Set status: `on_sale`, `sold_out`, `free`, `cancelled`
   - Add ticket URL if applicable
   - Toggle **Published** to make it visible on the site

3. Past shows (date < today) automatically move to the "Past dates" section

#### Managing Bookings

1. Go to `/admin` → **Bookings** tab

2. View all booking requests with filters (new, in_review, quoted, etc.)

3. **Process a booking:**
   - Click the booking to open details
   - Review all event information and client's budget
   - Set **Agreed fee** (in cents, e.g., `50000` = $500)
   - Click **"Send deposit link"** → Client receives email with payment link
   - After deposit is paid, enable balance payment
   - Mark balance as paid (online via Stripe or offline: cash, Zelle, MonCash, wire)
   - Mark booking **Completed** after the show

---

## Project Structure

```
guytyson-site/
├── src/
│   ├── app/
│   │   ├── [locale]/          # Localized routes
│   │   │   ├── page.tsx       # Home (hero, latest release, journey, booking CTA)
│   │   │   ├── music/         # Discography + release pages
│   │   │   ├── about/         # Bio + timeline
│   │   │   ├── shows/         # Upcoming & past shows
│   │   │   ├── booking/       # 3-step booking form
│   │   │   ├── press/         # EPK, photos, downloads
│   │   │   ├── error.tsx      # Error boundary
│   │   │   └── not-found.tsx  # 404 page
│   │   ├── admin/             # Password-protected dashboard
│   │   ├── api/               # API routes (Stripe webhook, admin endpoints)
│   │   ├── icon.tsx           # Favicon
│   │   ├── apple-icon.tsx     # Apple touch icon
│   │   ├── sitemap.ts         # Dynamic sitemap
│   │   ├── robots.ts          # robots.txt
│   │   ├── layout.tsx         # Root layout (fonts)
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable UI components
│   ├── lib/
│   │   ├── queries.ts         # Database queries
│   │   ├── json-ld.ts         # Structured data schemas
│   │   ├── email.ts           # Email utilities
│   │   └── validation/        # Zod schemas
│   ├── db/
│   │   ├── schema.ts          # Drizzle schema
│   │   └── index.ts           # DB client
│   ├── i18n/
│   │   └── routing.ts         # next-intl config
│   ├── config/
│   │   └── links.ts           # Streaming platforms, socials
│   └── content/               # Static content (bios, timeline)
├── messages/                  # i18n translations (fr/ht/en/es.json)
├── public/
│   └── media/                 # Images, videos, press assets
├── scripts/
│   └── seed.ts                # Database seeder
├── .kiro/steering/            # Project documentation
├── .env.example               # Environment variables template
├── drizzle.config.ts          # Drizzle ORM config
├── next.config.ts             # Next.js config
├── tailwind.config.ts         # Tailwind config
└── package.json
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Lint code with ESLint |
| `npm run db:push` | Push schema changes to database |
| `npm run db:seed` | Seed database with initial data |

---

## Deployment (Vercel)

### 1. Connect Repository

1. Go to [vercel.com](https://vercel.com) and import your Git repository

2. Vercel auto-detects Next.js and sets the correct build command

### 2. Environment Variables

Add all environment variables from `.env.example` in **Settings → Environment Variables**:

- Set `NEXT_PUBLIC_SITE_URL` to your production domain
- Use **production** Stripe keys (not test keys)
- Keep `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` secure

### 3. Set Up Stripe Webhook

Follow the **"Stripe Webhook Setup → Production"** section above.

### 4. Deploy

```bash
git push origin main
```

Vercel deploys automatically on every push to `main`.

---

## Customization

### Colors

Edit color tokens in `src/app/globals.css`:

```css
@theme {
  --color-ink: #0a0908;      /* Page background */
  --color-gold: #d4a24c;     /* Primary accent */
  --color-ember: #e4572e;    /* Secondary accent (NEW badge) */
  /* ... */
}
```

### Fonts

Fonts are loaded via `next/font` in `src/app/layout.tsx`:
- **Instrument Serif** (display, italic)
- **Inter Tight** (UI, body)
- **JetBrains Mono** (labels, meta)

Change them by updating the imports and variable names.

### Streaming Platforms & Social Links

Edit `src/config/links.ts`:

```ts
export const streamingPlatforms = {
  spotify: "https://open.spotify.com/artist/YOUR_ID",
  apple: "https://music.apple.com/artist/YOUR_ID",
  // ...
};

export const socialLinks = {
  instagram: "https://instagram.com/guytyson",
  // ...
};
```

These URLs are used in:
- Footer streaming bar
- Release pages
- Press page
- JSON-LD schema

---

## Localization

### Adding a New Language

1. Create a new message file in `messages/` (e.g., `pt.json` for Portuguese)

2. Copy `messages/en.json` as a template and translate all strings

3. Add the locale to `src/i18n/routing.ts`:
   ```ts
   export const routing = defineRouting({
     locales: ['fr', 'ht', 'en', 'es', 'pt'],  // Add 'pt'
     defaultLocale: 'fr',
   });
   ```

4. Update `src/middleware.ts` to add country detection rules for the new locale

5. Add the locale label to `src/components/layout/Header.tsx`:
   ```ts
   const localeLabels = {
     // ...
     pt: 'PT',
   };
   ```

6. Translate bio content in `content/bio.pt.md` and timeline in `src/content/timeline.ts`

### Editing Translations

All UI strings are in `messages/{locale}.json`. Edit these files and restart the dev server.

**Never hard-code text in components**. Always use:

```tsx
const t = useTranslations('namespace');
<p>{t('key')}</p>
```

---

## Performance Checklist

✅ Images use `next/image` with `sizes` attribute  
✅ Hero image has `priority` flag  
✅ Fonts load with `display: swap`  
✅ YouTube videos load on-demand (facade pattern)  
✅ No layout shift (CLS = 0)  
✅ Server Components by default (Client Components only when needed)  
✅ Static generation for most pages  
✅ Revalidation every hour for music/shows  

**Target:** Lighthouse score ≥ 90 on mobile (Performance, Accessibility, Best Practices, SEO)

---

## Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<article>`, etc.)
- Skip-to-content link (keyboard navigation)
- Visible focus rings (2px gold outline)
- Form labels properly associated with inputs
- ARIA labels on icon buttons
- Alt text for all images
- Color contrast ≥ WCAG AA
- `prefers-reduced-motion` respected (Ken Burns, marquee, fade-in)
- Minimum tap target size: 44×44px

**Note:** Full WCAG compliance requires manual testing with assistive technologies.

---

## Troubleshooting

### Build fails with "MODULE_NOT_FOUND"

Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database connection error

Check that `DATABASE_URL` is correct and includes `?sslmode=require` for Neon.

### Stripe webhook not working

- **Local:** Make sure `stripe listen` is running
- **Production:** Verify the endpoint URL and signing secret in Stripe Dashboard

### Emails not sending

- Check that your domain is verified in Resend
- Verify `RESEND_FROM_EMAIL` matches a verified domain
- Check API key is correct

### Images not loading

Images in `public/media/` are served at `/media/...` (no `/public` prefix).

---

## Support

For issues related to:
- **Next.js:** [nextjs.org/docs](https://nextjs.org/docs)
- **Neon:** [neon.tech/docs](https://neon.tech/docs)
- **Stripe:** [stripe.com/docs](https://stripe.com/docs)
- **Resend:** [resend.com/docs](https://resend.com/docs)
- **next-intl:** [next-intl-docs.vercel.app](https://next-intl-docs.vercel.app/)

---

## License

© 2024 Guy Tyson. All rights reserved.
# guytyson
