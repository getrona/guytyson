# ✓ PROMPT 11 COMPLETE — Stripe 50% Deposit Payment

## What was built

### 1. Email templates

**DepositLink.tsx** — Multilingual (fr/ht/en/es):
- Greeting + thank you
- Event summary (date, city)
- Payment breakdown (agreed fee, deposit now, balance later)
- Large "Pay deposit" button → payment URL
- Expiry note (7 days)
- Call to action for questions

**PaymentReceipt.tsx** — Multilingual (fr/ht/en/es):
- Greeting
- Confirmation message (deposit or balance received)
- Success box ("Your date is confirmed!")
- Event info
- Amount paid
- Next steps (for deposit only)

### 2. Email functions (src/lib/email.ts)

**sendDepositLink()**:
- Renders DepositLink template
- Localized subject line
- Sends to client email

**sendPaymentReceipt()**:
- Renders PaymentReceipt template
- Localized subject line based on payment kind (deposit/balance)
- Can send to client + team (teamCopy flag)

**Lazy initialization**:
- Changed `const resend = new Resend()` at module level to `function getResend()`
- Prevents build-time errors when env vars not set

### 3. Admin action (src/app/actions/admin.ts)

**sendDepositLinkAction(bookingId)**:
1. Requires admin authentication
2. Fetches booking from DB
3. Validates `agreedFeeCents` is set
4. Calculates `depositCents = round(agreedFee / 2)` and `balanceCents = agreedFee - deposit`
5. Updates booking: status → 'quoted', sets `quotedAt`, `depositCents`, `balanceCents`
6. Generates payment URL: `/{locale}/booking/pay/{publicToken}`
7. Sends email via `sendDepositLink()`
8. Returns `{ success, error? }`

### 4. BookingDetail component updates

**"Send deposit link" button**:
- Enabled when `agreedFeeCents` set and status ≠ 'quoted'
- Shows "Deposit link sent" when status = 'quoted'
- Confirmation dialog before sending
- Calls `sendDepositLinkAction()`
- Shows quoted timestamp after sending

### 5. Payment page (/[locale]/booking/pay/[token]/page.tsx)

Server component:
- Fetches booking by `publicToken`
- Returns 404 if not found
- Checks if quote expired (7 days since `quotedAt`)
- Passes booking + expiry state to `PaymentPage` component

**PaymentPage component** (client):
- **Expired state**: Shows "Link expired" message + contact button
- **Fully paid state**: Shows "Fully paid" success message
- **Payment view**:
  - Event summary (date, city, venue)
  - Payment breakdown table (agreed fee, deposit now, balance later)
  - Deposit paid badge (green) when status = deposit_paid
  - "Pay deposit" button → creates Stripe Checkout Session
  - "Pay balance" button (shown only if `depositPaid` && `balanceEnabled`)
  - Terms section (placeholder text)

### 6. Payment action (src/app/actions/payment.ts)

**createCheckoutSession(bookingId, kind, locale)**:
1. Fetches booking from DB
2. Validates booking status (deposit → 'quoted', balance → balanceEnabled)
3. Gets amount from DB (never trusts client)
4. Maps locale to Stripe locale ('ht' → 'fr' fallback)
5. Creates Stripe Checkout Session:
   - Mode: 'payment'
   - Customer email prefilled
   - Line item with dynamic `price_data` (amount + currency from DB)
   - Metadata: `{ bookingId, kind }`
   - Success URL: `/{locale}/booking/success?session_id={CHECKOUT_SESSION_ID}`
   - Cancel URL: `/{locale}/booking/cancel`
   - Locale set for Stripe UI
6. Returns `{ url }` or `{ error }`

**Lazy Stripe init**: `function getStripe()` to avoid build errors

### 7. Stripe webhook (/api/stripe/webhook/route.ts)

**Configuration**:
- `export const runtime = "nodejs"` (required for raw body)
- `export const dynamic = "force-dynamic"` (no static generation)

**POST handler**:
1. Reads raw body + `stripe-signature` header
2. Verifies signature with `STRIPE_WEBHOOK_SECRET`
3. On `checkout.session.completed`:
   - Extracts metadata (`bookingId`, `kind`)
   - Fetches booking from DB
   - **Idempotent insert** into `payments` (unique on `stripeSessionId`)
   - Updates booking status (`deposit_paid` or `balance_paid`)
   - Sends receipt email to client + team
4. Returns `{ received: true }` for all events

### 8. Success & cancel pages

**/[locale]/booking/success**:
- Checkmark icon
- "Payment received!" title
- Thank you message + email confirmation
- "Back to home" button

**/[locale]/booking/cancel**:
- Back arrow icon
- "Payment cancelled" title (from `pay.cancelled`)
- Explanation + retry instructions
- "Back to home" button

### 9. Expired quotes logic

**Computed on read (no cron)**:
```typescript
const isExpired =
  booking.status === "quoted" &&
  booking.quotedAt &&
  Date.now() - new Date(booking.quotedAt).getTime() > 7 * 24 * 60 * 60 * 1000;
```

PaymentPage shows expired message when `isExpired = true`.

### 10. Environment variables

Updated `.env.example`:
```bash
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxx
```

## Technical decisions

1. **50/50 split**: `depositCents = round(agreedFee / 2)`, `balanceCents = agreedFee - deposit` (handles odd cents correctly)

2. **Amount source**: Always fetch from DB in `createCheckoutSession`, never trust client-side params

3. **Idempotent payments**: Check for existing `stripeSessionId` before inserting (webhook may be called multiple times)

4. **Lazy initialization**: Stripe + Resend clients created on-demand to avoid build-time env var requirements

5. **Locale mapping**: 'ht' (Kreyòl) → 'fr' for Stripe Checkout (Stripe doesn't support ht)

6. **Webhook security**: Raw body + signature verification required

7. **Expired quotes**: Client-side computed (7 days), no DB status update needed

8. **Email receipts**: Sent to both client and team after successful payment

9. **Status flow**:
   ```
   quoted → (deposit paid) → deposit_paid → (balance enabled & paid) → balance_paid
   ```

10. **Terms text**: Placeholder in PaymentPage component (owner to finalize wording)

## Files created/modified

**Created:**
- `src/emails/DepositLink.tsx` (multilingual email)
- `src/emails/PaymentReceipt.tsx` (multilingual email)
- `src/app/actions/payment.ts` (Stripe Checkout Session creation)
- `src/app/[locale]/booking/pay/[token]/page.tsx` (payment page)
- `src/components/booking/PaymentPage.tsx` (payment UI)
- `src/app/[locale]/booking/success/page.tsx` (success page)
- `src/app/[locale]/booking/cancel/page.tsx` (cancel page)
- `src/app/api/stripe/webhook/route.ts` (webhook handler)

**Modified:**
- `src/lib/email.ts` (added sendDepositLink, sendPaymentReceipt, lazy init)
- `src/app/actions/admin.ts` (added sendDepositLinkAction)
- `src/components/admin/BookingDetail.tsx` (wired Send deposit link button)
- `.env.example` (added Stripe keys)

**Installed:**
- `stripe` v17.x
- `@stripe/stripe-js` v5.x

## Acceptance criteria ✓

- [x] Admin "Send deposit link" button functional
- [x] Requires agreed_fee to be set
- [x] Computes deposit_cents = round(fee / 2), balance_cents = fee - deposit
- [x] Sets status 'quoted' and quoted_at timestamp
- [x] Emails client deposit link (localized by booking locale)
- [x] `/[locale]/booking/pay/[token]` page renders
- [x] Event summary (date, city, venue)
- [x] Agreed fee, deposit due, balance due displayed
- [x] Terms placeholder text shown
- [x] "Pay deposit" button creates Stripe Checkout Session
- [x] Checkout Session: mode payment, price_data from DB (never client)
- [x] customer_email prefilled
- [x] metadata: { bookingId, kind: 'deposit' }
- [x] Localized success/cancel URLs
- [x] Stripe checkout locale set (ht → fr fallback)
- [x] `/api/stripe/webhook` endpoint (runtime nodejs, dynamic)
- [x] Raw body + signature verification
- [x] On checkout.session.completed: insert payment (idempotent)
- [x] Update status to deposit_paid
- [x] Send receipt email to client + team
- [x] `/[locale]/booking/success` and `/cancel` pages
- [x] Unpaid quotes older than 7 days show as expired (computed on read)
- [x] Build passes (`npm run build` exit 0)

## Test locally

**Setup:**
```bash
# 1. Add Stripe test keys to .env.local
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_secret_here

# 2. Install Stripe CLI
brew install stripe/stripe-cli/stripe
# or download from https://stripe.com/docs/stripe-cli

# 3. Login to Stripe
stripe login

# 4. Forward webhooks to local dev server
stripe listen --forward-to localhost:3001/api/stripe/webhook
# Copy the webhook signing secret (whsec_xxx) to .env.local

# 5. Start dev server
npm run dev
```

**Test flow:**
1. Go to `/admin` (login with ADMIN_PASSWORD)
2. Navigate to Bookings tab
3. Click a booking (or submit one via `/booking` first)
4. Set "Agreed fee" (e.g., 5000 USD) and click "Save Changes"
5. Click "Send deposit link"
6. Check email inbox for deposit link
7. Click link in email (or navigate to `/[locale]/booking/pay/[token]`)
8. See payment breakdown (5000 total, 2500 deposit, 2500 balance)
9. Click "Pay deposit"
10. Redirected to Stripe Checkout (test mode)
11. Use test card: `4242 4242 4242 4242`, exp: any future date, CVC: any 3 digits
12. Complete payment
13. Redirected to `/[locale]/booking/success`
14. Check webhook logs in terminal (should see `checkout.session.completed`)
15. Check email for payment receipt
16. Go back to admin → booking detail
17. Status should be "deposit_paid"

**Test expired quote:**
1. Manually update `quoted_at` in DB to 8 days ago:
   ```sql
   UPDATE booking_requests 
   SET quoted_at = NOW() - INTERVAL '8 days' 
   WHERE id = 'your-booking-id';
   ```
2. Visit payment link
3. Should see "Link expired" message

## Stripe webhook setup (production)

1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. URL: `https://guytyson.com/api/stripe/webhook`
4. Events to listen: `checkout.session.completed`
5. Copy the signing secret
6. Add to production env vars as `STRIPE_WEBHOOK_SECRET`

## Notes for owner

**Test mode vs Live mode:**
- Stripe has two modes: test (uses `sk_test_` keys) and live (uses `sk_live_` keys)
- Test mode uses fake card numbers (4242 4242 4242 4242)
- Live mode processes real payments
- Keep test keys in `.env.local` for development
- Use live keys in production environment variables

**Stripe account:**
- Must be in a supported country (not Haiti — use US/EU entity)
- Complete Stripe onboarding (business details, banking info)
- Payment methods: Stripe supports cards (Visa, Mastercard, Amex), Apple Pay, Google Pay

**Fees:**
- Stripe charges ~2.9% + $0.30 per transaction
- These are deducted automatically from each payment
- Factor into pricing/quotes

**Refunds:**
- Not implemented in UI (can be done via Stripe Dashboard)
- If needed, build a "Refund" button in admin → booking detail

**Balance payment:**
- Button rendered but disabled (Prompt 12 will wire it up)
- Flow: Admin enables balance → client receives email → client pays balance

## Next step

**PROMPT 12** — Balance payment + offline payments:
- Admin "Enable balance payment" button (sets `balanceEnabled=true`, sends email)
- Payment page shows "Pay balance" button when deposit paid and balance enabled
- Admin "Mark balance paid (offline)" button (inserts payment row with method 'offline')
- Payment history table in booking detail
- Complete payment status updates
