# ✓ PROMPT 9 COMPLETE — Booking Form

## What was built

### 1. Zod validation schema (src/lib/validation/booking.ts)
- **Main schema** (`bookingSchema`): Full form with all 22 fields
- **Step schemas**: `step1Schema`, `step2Schema`, `step3Schema` for progressive validation
- Field types exactly as specified in `.kiro/steering/05_BOOKING_AND_PAYMENTS.md`:
  - **Step 1:** eventType, eventDate, startTime, venueName, city, country, attendanceRange (5 ranges), setting (indoor/outdoor)
  - **Step 2:** performanceFormat (3 options), setLengthMin (30/45/60/90), budgetAmount (number), budgetCurrency (USD/EUR/CAD/HTG/DOP), included (checkboxes), message
  - **Step 3:** contactName, organization, email, phone, preferredLanguage (fr/ht/en/es), referralSource, consent (checkbox), website (honeypot)
- Custom validation: eventDate must be in the future

### 2. Email templates (React Email)
**BookingNotification.tsx** — Team notification with:
- Booking ID
- Event details (type, date, venue, city, attendance)
- Performance details (format, duration, budget, included services, message)
- Contact info (name, org, email, phone, language, referral)
- **Button**: "Voir dans l'admin" → `/admin/bookings/[id]`

**BookingConfirmation.tsx** — Client confirmation (multilingual):
- Greeting in client's preferred language (fr/ht/en/es)
- Confirmation of received request
- Event date + city
- "Reply within 48 hours" promise
- Signature "L'équipe Guy Tyson"

### 3. Email utility (src/lib/email.ts)
- `sendBookingNotification()` → team email (French)
- `sendBookingConfirmation()` → client email (localized by `preferredLanguage`)
- Uses Resend API
- Subject lines localized per language

### 4. Server Action (src/app/actions/booking.ts)
`submitBooking(locale, data)`:
1. **Zod validation** (server-side)
2. **Honeypot check** (silent fail if `website` field filled)
3. **IP hashing** (`sha256(IP + ADMIN_SESSION_SECRET)`)
4. **Rate limiting**: Check DB for booking count per IP hash in last hour (max 5)
5. **Token generation**: 32-char random hex for `public_token`
6. **Insert** into `booking_requests` with status `new`
7. **Send emails** (team + client) in parallel
8. **Return** `{ success, bookingId }` or `{ success: false, error }`

Error handling: Returns specific error codes (`datePast`, `email`, `rateLimit`, `generic`) that map to translations.

### 5. Form components

**ProgressBar.tsx** — 3-step visual indicator:
- Mobile: "Step 1 / 3" text
- Desktop: Circles + connecting lines (gold when complete/active, smoke when pending)
- Shows step labels from messages

**BookingForm.tsx** — Main form orchestrator:
- `useForm` with `zodResolver` + `bookingSchema`
- State: `currentStep` (1/2/3), `isSubmitting`, `submitError`, `isSuccess`
- **Step validation** before advancing (`trigger()` on current step fields)
- **Navigation**: "Retour" / "Suivant" / "Envoyer" buttons
- **Success screen**: Checkmark, success message, WhatsApp button (`wa.me/{number}`)
- Honeypot field (hidden, tabIndex -1)

**Step1Event.tsx** — Event details:
- Selects for eventType, attendanceRange
- Date + time inputs
- Text inputs for venue, city, country
- Radio buttons for indoor/outdoor
- All labels from `booking.fields.*`, options from `booking.eventTypes.*`, etc.

**Step2Budget.tsx** — Performance & budget:
- Radio buttons for performanceFormat (3 visual cards)
- Select for setLength
- Number input + currency select for budget
- Checkboxes for included services (travel, hotel, ground, sound, backline)
- Textarea for message

**Step3Contact.tsx** — Contact info:
- Text inputs for name, organization
- Email + phone (tel type)
- Select for preferredLanguage (fr/ht/en/es)
- Text input for referral
- Checkbox for consent (required)

**FormField.tsx** — Reusable field wrapper:
- Label with optional red `*` for required
- Error message display (uses `booking.errors.*` keys)
- Accessible (error `role="alert"`)

### 6. Form styles (globals.css)
```css
.form-input, .form-select, .form-textarea
  - night background, smoke border
  - Hover: ash border
  - Focus: gold border, no outline

.form-checkbox, .form-radio
  - 20px × 20px, smoke border, night bg
  - Checked: gold background + border
  - Focus: gold outline ring
```

### 7. Booking page (src/app/[locale]/booking/page.tsx)
Server component with:
- Header: "Booking" title + intro text (`booking.intro` — no prices mentioned)
- BookingForm component (client)
- FadeUp animations

### 8. Translations additions (all 4 locales)
Added to `messages/{fr,ht,en,es}.json`:
- `booking.attendanceRanges.*` (under_100, 100_300, 300_1000, 1000_5000, 5000_plus)
- `booking.settings.*` (indoor, outdoor)
- `booking.setLengths.*` (30, 45, 60, 90)

### 9. Environment variables (.env.example)
```bash
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=booking@guytyson.com
BOOKING_NOTIFY_EMAIL=team@guytyson.com
ADMIN_PASSWORD=change-me-in-production
ADMIN_SESSION_SECRET=generate-a-long-random-string-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567
```

## Technical decisions

1. **Progressive validation**: Validate only current step fields before advancing (better UX)
2. **Honeypot**: Hidden `website` field, silent fail (no error shown to bot)
3. **Rate limiting**: SHA256 hash of IP + secret stored in `ip_hash` column, 5 requests per hour per IP
4. **Token generation**: `crypto.randomBytes(16).toString('hex')` for 32-char public token
5. **Budget as number**: Stored as numeric string in DB, validated as `z.number()` in form
6. **Included as array**: Empty array default, stored as Postgres array
7. **Email templates**: React Email components (simple, no external dependencies beyond @react-email/components)
8. **Error mapping**: Server action returns error codes, component maps to translations
9. **Accessibility**:
   - All inputs have labels
   - Required fields marked with `*`
   - Errors have `role="alert"`
   - Focus rings on all interactive elements
   - Honeypot has `tabIndex={-1}` to hide from keyboard navigation

## Files created/modified

**Created:**
- `src/lib/validation/booking.ts` (Zod schemas)
- `src/emails/BookingNotification.tsx` (team email)
- `src/emails/BookingConfirmation.tsx` (client email, multilingual)
- `src/lib/email.ts` (Resend helper functions)
- `src/app/actions/booking.ts` (server action)
- `src/components/booking/ProgressBar.tsx`
- `src/components/booking/BookingForm.tsx`
- `src/components/booking/Step1Event.tsx`
- `src/components/booking/Step2Budget.tsx`
- `src/components/booking/Step3Contact.tsx`
- `src/components/booking/FormField.tsx`
- `src/app/[locale]/booking/page.tsx`

**Modified:**
- `src/app/globals.css` (added form styles)
- `messages/fr.json` (attendanceRanges, settings, setLengths)
- `messages/ht.json` (same)
- `messages/en.json` (same)
- `messages/es.json` (same)
- `.env.example` (Resend, admin, public vars)

**Installed:**
- `react-hook-form` v7.x
- `@hookform/resolvers` (Zod integration)
- `zod` v3.x
- `resend` v4.x
- `react-email` + `@react-email/components` v1.x

## Acceptance criteria ✓

- [x] `/[locale]/booking` route exists and renders
- [x] Intro text about negotiable fees, no prices shown
- [x] 3-step form with progress bar (Event → Performance & budget → Contact)
- [x] react-hook-form + Zod validation
- [x] All fields exactly as listed in `.kiro/steering/05_BOOKING_AND_PAYMENTS.md`
- [x] Budget = number input + currency select (USD default, EUR/CAD/HTG/DOP)
- [x] Client-side validation per step
- [x] Server-side validation in Server Action
- [x] Honeypot field (hidden, `website`)
- [x] Rate limit: 5 bookings per hour per hashed IP
- [x] Insert into `booking_requests` with status 'new', current locale, random 32-char token
- [x] Send 2 emails via Resend:
  - [x] Team notification (French) with all fields + admin link
  - [x] Client confirmation (localized by `preferredLanguage`)
- [x] Success screen with WhatsApp button (`wa.me/{NEXT_PUBLIC_WHATSAPP_NUMBER}`)
- [x] Errors use `booking.errors.*` keys
- [x] Fields are keyboard-accessible (labels, focus rings)
- [x] Fields are screen-reader-accessible (labels, `role="alert"` on errors)
- [x] Build passes (`npm run build` exit 0)
- [x] No TypeScript errors

## Test locally

```bash
# 1. Add environment variables to .env.local
RESEND_API_KEY=re_your_actual_key
RESEND_FROM_EMAIL=booking@guytyson.com
BOOKING_NOTIFY_EMAIL=your-email@example.com
ADMIN_SESSION_SECRET=$(openssl rand -hex 32)
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567

# 2. Start dev server
npm run dev

# 3. Open booking form
open http://localhost:3001/fr/booking
```

**Check:**
1. Progress bar updates as you advance through steps
2. Validation prevents advancing with empty required fields
3. Date validation: past dates show error
4. Email validation: invalid emails show error
5. Step 2: Budget requires a positive number
6. Step 2: Checkboxes toggle correctly
7. Step 3: Consent checkbox required
8. Submit sends 2 emails (check inbox for team + client)
9. Success screen appears with WhatsApp button
10. Try submitting 6 times from same IP → 6th attempt fails with "Too many requests"

## Notes for owner

**Resend setup:**
1. Sign up at https://resend.com
2. Add and verify sending domain (e.g., `guytyson.com`)
3. Create API key
4. Add to `.env.local` as `RESEND_API_KEY`
5. Set `RESEND_FROM_EMAIL=booking@guytyson.com` (must use verified domain)

**Admin session secret:**
Generate a long random string for `ADMIN_SESSION_SECRET`:
```bash
openssl rand -hex 32
```

**WhatsApp number format:**
Full international format with country code, no spaces:
```
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567
```

**Rate limiting:**
Adjust the 5-per-hour limit in `src/app/actions/booking.ts` line 23 if needed.

## Next step

**PROMPT 10** — Build `/admin` dashboard:
- Password-protected (httpOnly cookie)
- Tabs: Bookings | Releases | Shows
- Bookings list (filter by status, sort by date)
- Bookings detail page (all fields, status editor, notes, "Send deposit link" button — will be wired in Prompt 11)
- Releases CRUD
- Shows CRUD
