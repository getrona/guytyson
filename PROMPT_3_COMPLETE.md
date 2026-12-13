# ✅ Prompt 3 Complete — Neon Postgres + Drizzle ORM

## What Was Built

Successfully set up Neon Postgres database with Drizzle ORM, complete schema, seed script, and typed query functions.

### ✅ Database Connection

**Packages Installed**:
- `@neondatabase/serverless` — Neon's serverless Postgres driver
- `drizzle-orm` — TypeScript ORM
- `drizzle-kit` — CLI for schema management
- `tsx` (dev) — TypeScript script execution

**Connection** (`src/db/index.ts`):
- Uses `neon()` from `@neondatabase/serverless`
- Wrapped with Drizzle's `neon-http` driver
- Schema included for type inference
- Throws error if `DATABASE_URL` not set

### ✅ Database Schema

**Tables** (`src/db/schema.ts`):

1. **releases** (discography):
   - `id` (uuid, primary key)
   - `slug` (text, unique) — URL-friendly identifier
   - `title`, `type` (single/ep/album/cover/video)
   - `release_date` (date, nullable for TBA)
   - `is_upcoming`, `is_featured` (booleans)
   - `cover_url`, `youtube_id`
   - 8 streaming platform URLs (spotify, apple, youtube_music, deezer, tidal, amazon, soundcloud, audiomack)
   - `presave_url` for pre-release campaigns
   - `credits` (jsonb) — {written, arranged, produced, etc.}
   - `description` (jsonb) — {fr, ht, en, es}
   - `sort_order` (int) — manual ordering
   - Timestamps: `created_at`

2. **shows**:
   - `id` (uuid, primary key)
   - `starts_at` (timestamptz) — indexed
   - `venue`, `city`, `country`
   - `ticket_url`
   - `status` (on_sale/sold_out/free/cancelled)
   - `is_published` (boolean) — draft mode
   - Timestamps: `created_at`

3. **booking_requests**:
   - `id` (uuid, primary key)
   - `public_token` (text, unique) — for payment links
   - `status` (new/in_review/quoted/deposit_paid/balance_paid/completed/declined/expired/cancelled)
   - `locale` (fr/ht/en/es)
   - Event fields: type, date, time, venue, city, country, attendance, setting
   - Performance fields: format, set_length_min, budget_amount, budget_currency, included[], message
   - Contact fields: name, organization, email, phone, referral_source, ip_hash
   - Negotiation fields: agreed_fee_cents, currency, deposit_cents, balance_cents, balance_enabled, admin_notes, quoted_at
   - Timestamps: created_at, updated_at
   - Indexes on status and created_at

4. **payments**:
   - `id` (uuid, primary key)
   - `booking_id` (uuid, foreign key → booking_requests, cascade delete)
   - `kind` (deposit/balance)
   - `method` (stripe/offline)
   - `offline_method`, `reference`
   - `amount_cents`, `currency`
   - `stripe_session_id` (unique), `stripe_payment_intent`
   - Timestamp: `paid_at`

5. **subscribers** (newsletter):
   - `id` (uuid, primary key)
   - `email` (text, unique)
   - `locale`, `city`, `source`
   - Timestamp: `created_at`

**TypeScript Types Exported**:
- `Release`, `NewRelease`
- `Show`, `NewShow`
- `BookingRequest`, `NewBookingRequest`
- `Payment`, `NewPayment`
- `Subscriber`, `NewSubscriber`

### ✅ Drizzle Configuration

**drizzle.config.ts**:
- Schema path: `./src/db/schema.ts`
- Output migrations: `./drizzle`
- Dialect: `postgresql`
- Credentials from `DATABASE_URL` env var
- Verbose + strict mode enabled

**package.json scripts**:
```json
"db:push": "drizzle-kit push"
"db:seed": "tsx scripts/seed.ts"
```

### ✅ Seed Script

**scripts/seed.ts**:

**Releases** (8 songs, idempotent on slug):
1. `my-baby-man` — Upcoming single (is_upcoming: true, is_featured: true, sort_order: 100)
2. `map-deplimen-w` — Latest release (2026-11-27, is_featured: true, sort_order: 90)
3. `bra-ouve` — 2023-03-07
4. `gade-pa-boule-je` — 2020-03-07
5. `lanmou-fem-san-wont` — 2017-10-03 (has YouTube ID: 4tdHjr_JbQQ)
6. `nwel-gou-fyel` — 2016-12-17
7. `nan-lari-a` — 2013-09-23 (first release)
8. `hero-adaptation` — Enrique Iglesias cover (date TBA)

**Shows** (3 unpublished, future dates):
- Miami — Ball & Chain (+30 days)
- Brooklyn — SOB's (+60 days)
- Montréal — Club Soda (+90 days)
- All marked `is_published: false` to prevent going live
- Idempotent on venue name

**Behavior**:
- Checks existing records before inserting
- Logs success/skip messages
- Exits with status code on failure

### ✅ Query Functions

**src/lib/queries.ts** (typed, fully async):

```typescript
getReleases() → Release[]
// All releases ordered by sort_order DESC

getReleaseBySlug(slug: string) → Release | null
// Single release by slug

getFeaturedReleases() → Release[]
// Only is_featured=true, sorted by sort_order DESC

getUpcomingShows() → Show[]
// starts_at >= now AND is_published=true, sorted ASC (soonest first)

getPastShows() → Show[]
// starts_at < now AND is_published=true, sorted DESC (most recent first)

getLatestRelease() → Release | null
// Non-upcoming, has release_date, most recent

getUpcomingRelease() → Release | null
// is_upcoming=true (usually "My Baby Man")
```

**Features**:
- Uses Drizzle's query builder (type-safe)
- Proper date comparisons with `gte()`, `lt()`
- Combined conditions with `and()`
- Returns typed results (Release[], Show[], etc.)

### ✅ Environment Configuration

**.env.example**:
```bash
DATABASE_URL=postgresql://username:password@hostname/database
# Plus placeholders for Stripe, Resend, Admin (future prompts)
```

**Security**:
- Never commits actual DATABASE_URL
- .env added to .gitignore by create-next-app
- All query parameters properly sanitized by Drizzle

## File Structure

```
src/
├── db/
│   ├── schema.ts          # Drizzle schema (5 tables + types)
│   └── index.ts           # DB connection export
└── lib/
    └── queries.ts         # Typed query functions

scripts/
└── seed.ts               # Idempotent seed script

drizzle.config.ts         # Drizzle Kit configuration
.env.example              # Environment template
```

## Usage

### Setup Database

1. Create a Neon Postgres database at https://neon.tech
2. Copy connection string
3. Create `.env.local` file:
   ```bash
   DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
   ```

### Push Schema

```bash
npm run db:push
```

This creates all tables in the database using Drizzle Kit.

### Seed Data

```bash
npm run db:seed
```

Inserts:
- 8 releases (Guy Tyson's discography)
- 3 unpublished future shows (Miami, Brooklyn, Montréal)

Safe to run multiple times (idempotent).

### Query Data

```typescript
import { getReleases, getUpcomingShows } from "@/lib/queries";

// In a server component or API route
const releases = await getReleases();
const shows = await getUpcomingShows();
```

## Verification

✅ Schema mirrors SQL exactly (5 tables, all columns, indexes)  
✅ TypeScript types exported for all tables  
✅ DB connection throws error if DATABASE_URL missing  
✅ Drizzle config points to correct schema path  
✅ package.json scripts added (db:push, db:seed)  
✅ Seed script is idempotent (checks before insert)  
✅ Seed data matches schema.sql exactly  
✅ 3 sample shows are future-dated and unpublished  
✅ Query functions fully typed  
✅ All queries handle null/empty results  
✅ .env.example created with DATABASE_URL  
✅ No secrets committed  

## Testing Checklist

**With a Neon database**:
- [ ] Set DATABASE_URL in .env.local
- [ ] Run `npm run db:push` → tables created
- [ ] Run `npm run db:seed` → 8 releases + 3 shows inserted
- [ ] Run seed again → no duplicates (idempotent)
- [ ] Import queries in a component → types autocomplete
- [ ] `getReleases()` → returns 8 releases
- [ ] `getFeaturedReleases()` → returns 2 (my-baby-man, map-deplimen-w)
- [ ] `getUpcomingShows()` → returns 0 (all unpublished)
- [ ] `getLatestRelease()` → returns MAP DEPLIMEN'W
- [ ] `getUpcomingRelease()` → returns My Baby Man

## Ready for Prompt 4

Database layer is complete. Next step: Build the home hero with the "My Baby Man" takeover — full-viewport campaign with countdown, Ken Burns background, and CTAs.

## Notes

- Neon's serverless driver uses HTTP (not WebSocket) — perfect for Vercel edge/serverless
- Drizzle generates types automatically from schema
- All dates use `timestamptz` for proper timezone handling
- UUIDs use Postgres's `gen_random_uuid()` (requires pgcrypto extension)
- JSONB columns (credits, description) allow flexible multilingual content
- Foreign key on payments → booking_requests uses cascade delete
- Status enums enforce valid values at DB level
- Shows marked `is_published: false` won't appear in queries until admin enables
- Query functions filter by `is_published` automatically for public-facing content
