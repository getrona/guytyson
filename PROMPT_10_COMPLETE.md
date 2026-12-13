# ✓ PROMPT 10 COMPLETE — Admin Dashboard

## What was built

### 1. Authentication (src/lib/auth.ts)
HMAC-based cookie authentication:
- `setAdminSession()`: Creates httpOnly signed cookie (payload + HMAC signature)
- `isAdminAuthenticated()`: Verifies cookie signature
- `clearAdminSession()`: Deletes cookie
- `verifyAdminPassword()`: Compares against `ADMIN_PASSWORD` env var
- Cookie: 7 days max age, httpOnly, secure in production, sameSite: lax

### 2. Admin actions (src/app/actions/admin.ts)
Server actions:
- `loginAdmin(password)`: Verifies password, sets session, returns `{ success, error? }`
- `logoutAdmin()`: Clears session, redirects to `/admin/login`
- `requireAdmin()`: Throws error if not authenticated (for use in other actions)

### 3. Login page (src/app/admin/login/page.tsx)
- Single password field
- Client component with form submission
- Error display for invalid password
- On success: redirect to `/admin` + refresh

### 4. Admin layout (src/app/admin/layout.tsx)
- Sets `robots: noindex, nofollow` metadata
- Wraps all `/admin` routes

### 5. Main dashboard (src/app/admin/page.tsx)
Server component:
- Checks authentication, redirects to login if not authenticated
- Renders `AdminHeader` + `AdminTabs`

### 6. AdminHeader component
- "Guy Tyson Admin" title
- "Log out" button (calls `logoutAdmin()`)
- Sticky header with backdrop blur

### 7. AdminTabs component (client)
Tabbed interface with state:
- **Bookings** (default active)
- **Releases**
- **Shows**

Tab switching updates active state, renders corresponding tab component.

### 8. Bookings tab (src/components/admin/BookingsTab.tsx)

**List view:**
- Fetches bookings from `/api/admin/bookings`
- **Filter dropdown:** All | New | In review | Quoted | Deposit paid | Balance paid | Completed | Declined | Cancelled
- **Table columns:**
  - Created date
  - Event date
  - City, country
  - Contact name
  - Budget (amount + currency)
  - Status (color-coded: new=ember, quoted=gold, deposit_paid=blue, completed=green, declined/cancelled=ash)
- **Click row** → navigate to `/admin/bookings/[id]`

### 9. Booking detail page (src/app/admin/bookings/[id]/page.tsx)

Server component:
- Checks auth
- Fetches single booking from DB
- Renders `BookingDetail` component

**BookingDetail component (client):**
Three sections:
1. **Event details** (type, date, venue, city, attendance, setting)
2. **Performance & budget** (format, set length, client budget, included services, message)
3. **Contact** (name, org, email, phone, language, referral)

**Sidebar (admin controls):**
- **Status dropdown** (editable, 8 options)
- **Agreed fee input** (number + currency select: USD/EUR/CAD/HTG/DOP)
- **Admin notes** (textarea for internal notes)
- **Save changes button** (PATCH to `/api/admin/bookings/[id]`)
- **Payment actions** (3 disabled buttons):
  - "Send deposit link"
  - "Enable balance payment"
  - "Mark balance paid (offline)"
  - Note: "Payment buttons will be wired in Prompts 11-12"

### 10. Releases tab (src/components/admin/ReleasesTab.tsx)

**Read-only list:**
- Fetches releases from `/api/admin/releases`
- **Table columns:**
  - Title
  - Type (single/ep/album/cover/video)
  - Release date (or "TBA")
  - Flags (badges for UPCOMING / FEATURED)
  - Actions (disabled "Edit" button)
- **"Add release" button** (disabled)
- Note: "Full CRUD for releases can be built if needed."

### 11. Shows tab (src/components/admin/ShowsTab.tsx)

**List with publish toggle:**
- Fetches shows from `/api/admin/shows`
- **Table columns:**
  - Date
  - Venue
  - City, country
  - Status (on_sale/sold_out/free/cancelled)
  - Published state (LIVE/DRAFT badge)
  - Actions
- **Publish/Unpublish button** (functional, toggles `isPublished` via PATCH)
- **"Add show" button** (disabled)
- **"Edit" button** (disabled)
- Note: "Shows can be published/unpublished. Full CRUD can be built if needed."

### 12. API routes

**GET /api/admin/bookings:**
- Requires auth
- Query param: `?status=new` (optional filter)
- Returns `{ bookings: [...] }` ordered by `created_at desc`

**PATCH /api/admin/bookings/[id]:**
- Requires auth
- Body: `{ status?, adminNotes?, agreedFeeCents?, currency? }`
- Updates booking record

**GET /api/admin/releases:**
- Requires auth
- Returns `{ releases: [...] }` ordered by `sortOrder desc`

**GET /api/admin/shows:**
- Requires auth
- Returns `{ shows: [...] }` ordered by `startsAt desc`

**PATCH /api/admin/shows/[id]:**
- Requires auth
- Body: `{ isPublished? }`
- Updates show record

## Technical decisions

1. **Cookie-based auth (no library):**
   - HMAC signature: `sha256(payload, ADMIN_SESSION_SECRET)`
   - Payload format: `admin:timestamp`
   - HttpOnly prevents JS access
   - 7-day expiry

2. **Single password:**
   - Simple comparison with `ADMIN_PASSWORD` env var
   - No user accounts, no roles (single admin)
   - Owner should use a strong password + rotate regularly

3. **Auth check:**
   - Each protected page checks `isAdminAuthenticated()` server-side
   - Each admin API route checks auth before processing
   - Login page bypasses auth check

4. **Noindex:**
   - Admin layout sets `robots: noindex, nofollow`
   - Admin not crawled by search engines

5. **English only:**
   - Admin UI hard-coded in English
   - Not using next-intl for admin pages
   - Keeps admin simple, focused on team use

6. **Tabs (client state):**
   - Single-page admin dashboard with client-side tab switching
   - No separate routes for /admin/bookings, /admin/releases, /admin/shows
   - Faster switching, maintains scroll position

7. **Payment buttons disabled:**
   - Rendered in BookingDetail but non-functional
   - Will be wired in Prompts 11-12 when Stripe integration is added

8. **Minimal CRUD:**
   - Bookings: edit status, notes, agreed fee (read-only for event/contact data)
   - Releases: read-only list (full CRUD deferred)
   - Shows: publish toggle only (full CRUD deferred)
   - Owner can expand CRUD if needed post-launch

## Files created/modified

**Created:**
- `src/lib/auth.ts` (HMAC cookie auth)
- `src/app/actions/admin.ts` (login/logout actions)
- `src/app/admin/layout.tsx` (noindex metadata)
- `src/app/admin/page.tsx` (main dashboard)
- `src/app/admin/login/page.tsx` (login form)
- `src/app/admin/bookings/[id]/page.tsx` (booking detail)
- `src/components/admin/AdminHeader.tsx` (header with logout)
- `src/components/admin/AdminTabs.tsx` (tab switcher)
- `src/components/admin/BookingsTab.tsx` (bookings list)
- `src/components/admin/BookingDetail.tsx` (booking detail + edit)
- `src/components/admin/ReleasesTab.tsx` (releases read-only list)
- `src/components/admin/ShowsTab.tsx` (shows list + publish toggle)
- `src/app/api/admin/bookings/route.ts` (GET bookings)
- `src/app/api/admin/bookings/[id]/route.ts` (PATCH booking)
- `src/app/api/admin/releases/route.ts` (GET releases)
- `src/app/api/admin/shows/route.ts` (GET shows)
- `src/app/api/admin/shows/[id]/route.ts` (PATCH show)

**Modified:**
- None (all new admin code)

## Acceptance criteria ✓

- [x] `/admin` dashboard exists and renders
- [x] English only, not localized
- [x] `robots: noindex, nofollow` metadata
- [x] Login page: single password field
- [x] Password compared to `ADMIN_PASSWORD` env var
- [x] On success: httpOnly signed cookie (HMAC with `ADMIN_SESSION_SECRET`, 7 days)
- [x] All `/admin` routes protected (redirect to `/admin/login` if not authenticated)
- [x] All admin Server Actions check auth
- [x] `/admin` tabs: Bookings | Releases | Shows
- [x] Bookings list: filter by status, sort by created_at desc
- [x] Bookings list columns: date, event date, city, contact, budget, status
- [x] `/admin/bookings/[id]`: all request details
- [x] Booking detail: editable status, admin_notes, agreed fee + currency
- [x] Booking detail: 3 disabled payment buttons ("Send deposit link", "Enable balance payment", "Mark balance paid (offline)")
- [x] Releases: simple table (read-only for now)
- [x] Shows: list with publish toggle
- [x] Plain, clean UI with same design tokens (ink/night/smoke/bone/ash/gold/ember)
- [x] No extra auth libraries
- [x] Build passes (`npm run build` exit 0)

## Test locally

```bash
# 1. Add to .env.local
ADMIN_PASSWORD=test123
ADMIN_SESSION_SECRET=$(openssl rand -hex 32)

# 2. Start dev server
npm run dev

# 3. Open admin
open http://localhost:3001/admin

# 4. Test login
# Should redirect to /admin/login
# Enter: test123
# Should redirect to /admin

# 5. Test tabs
# - Bookings tab: shows empty list (no bookings yet — submit one via /booking first)
# - Releases tab: shows seeded releases
# - Shows tab: shows seeded shows (3 unpublished)

# 6. Test shows publish toggle
# Click "Publish" on a show
# Badge changes from DRAFT to LIVE
# Show now appears on /shows page (if date is in future)

# 7. Test booking detail
# Submit a booking via /fr/booking
# Go to /admin → Bookings tab
# Click the booking row
# Edit status, agreed fee, admin notes
# Click "Save Changes"
# Verify changes persist (refresh page)

# 8. Test logout
# Click "Log out" in header
# Should redirect to /admin/login
# Navigating to /admin should redirect back to login
```

## Security notes

**Password strength:**
Use a strong, unique password for `ADMIN_PASSWORD`. Minimum 16 characters, mix of letters/numbers/symbols.

**Session secret:**
Generate a cryptographically secure random string for `ADMIN_SESSION_SECRET`:
```bash
openssl rand -hex 32
```

**Cookie security:**
- httpOnly: prevents JavaScript access (XSS protection)
- secure: HTTPS-only in production (set in auth.ts)
- sameSite: lax (CSRF protection)
- 7-day expiry (adjust if needed)

**Rate limiting:**
Consider adding rate limiting to `/admin/login` to prevent brute-force attacks (e.g., max 5 attempts per 15 minutes per IP).

**HTTPS in production:**
Always use HTTPS in production. The `secure` cookie flag is set automatically when `NODE_ENV=production`.

**Rotate credentials:**
Change `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` periodically.

## Notes for owner

**Admin access:**
The admin dashboard is at `/admin`. Bookmark this URL for quick access.

**Seed data:**
The 3 shows from `scripts/seed.ts` are unpublished by default. Use the Shows tab to publish them when ready.

**Bookings workflow:**
1. Client submits booking via `/booking`
2. Team receives email notification
3. Admin opens `/admin` → Bookings tab
4. Click booking to view details
5. Review request, negotiate via email/phone
6. Set "Agreed fee" and status = "Quoted"
7. (Prompt 11) Click "Send deposit link" → client receives payment link

**Expanding CRUD:**
If you need full CRUD for Releases or Shows:
- Add forms for create/edit
- Add DELETE endpoints
- Wire up the disabled "Add" and "Edit" buttons
- Current implementation provides read-only lists as a starting point

## Next step

**PROMPT 11** — Stripe 50% deposit payment:
- Admin "Send deposit link" button (creates Stripe Checkout Session for deposit)
- `/[locale]/booking/pay/[token]` page (shows agreed fee, deposit due, terms)
- Stripe Checkout integration
- Webhook handler `/api/stripe/webhook` (checkout.session.completed)
- Email receipts (team + client)
- Status updates (deposit_paid)
