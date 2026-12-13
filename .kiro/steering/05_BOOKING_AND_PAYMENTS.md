# 05 — BOOKING & 50/50 PAYMENT FLOW

## Principle
Prices are **never** published. Fees are **negotiable**. The client tells us their **budget**; the team replies with an agreed fee. Payment = **50% deposit** online to confirm the date, **50% balance** before or on show day (online, or marked paid offline by the admin for cash/Zelle/MonCash/wire).

## Status machine (`booking_requests.status`)
```
new ──► in_review ──► quoted ──► deposit_paid ──► balance_paid ──► completed
  └────────► declined          └──► expired (deposit link unpaid after 7 days)
                                └──► cancelled (any time, by admin)
```

## Step 1 · Booking form (`/booking`, 3 steps, progress bar)
**Step 1 — Event:** event type (concert/festival, club/nightlife, wedding, private party, corporate, church/gospel, other) · date · start time · venue name · city · country · expected attendance (ranges: <100, 100–300, 300–1000, 1000–5000, 5000+) · indoor/outdoor.
**Step 2 — Performance & budget:** format (Guy Tyson solo with tracks · acoustic guitar set · full band TWA-7) · set length (30/45/60/90 min) · **budget** (number + currency USD/EUR/CAD/HTG/DOP) · what's included (checkboxes: travel, hotel, ground transport, sound system, backline) · message.
**Step 3 — Contact:** full name · organization/company · email · phone/WhatsApp · preferred language · how did you hear about us · consent checkbox (privacy).
On submit:
- Validate with Zod (server-side too). Honeypot field + simple rate limit (5/hour/IP via a DB check).
- Insert into `booking_requests` with status `new` and a random `public_token` (32 chars).
- Email the artist team (`BOOKING_NOTIFY_EMAIL`) with all details + admin link.
- Email the client a confirmation **in their chosen language**: "We received your request, we'll reply within 48h."
- Show a success screen with a WhatsApp button (`wa.me/WHATSAPP_NUMBER`).

## Step 2 · Admin negotiates (`/admin/bookings/[id]`)
Admin sets `agreed_fee_cents` + `currency`, optional note, then clicks **"Send deposit link"**:
- `deposit_cents = round(agreed_fee_cents / 2)`; `balance_cents = agreed_fee_cents - deposit_cents`.
- status → `quoted`; email client a link to `/{locale}/booking/pay/{public_token}`.

## Step 3 · Pay page (`/booking/pay/[token]`)
Shows event summary, agreed fee, deposit due now, balance due later, terms (deposit is non-refundable within 14 days of the event unless the artist cancels — placeholder text, owner to confirm). Button **"Pay 50% deposit"** → creates a **Stripe Checkout Session** (mode `payment`, `metadata: { bookingId, kind: 'deposit' }`, customer email prefilled, success/cancel URLs localized).
When status = `deposit_paid`, the same page shows **"Pay balance"** (kind `balance`) once the admin enables it (`balance_enabled = true`).

## Step 4 · Webhook (`/api/stripe/webhook`)
- Verify signature with `STRIPE_WEBHOOK_SECRET` (raw body, `runtime = 'nodejs'`).
- On `checkout.session.completed`: upsert into `payments` (idempotent on `stripe_session_id`), set status `deposit_paid` or `balance_paid`, email client + team a receipt.
- Ignore unknown events. Return 200 fast.

## Offline balance
Admin button **"Mark balance paid (offline)"** with method (cash, Zelle, CashApp, MonCash, wire, other) + reference → inserts a `payments` row with `method='offline'` and sets status `balance_paid`.

## Notes for the owner
- Stripe does not onboard merchants based in Haiti; the Stripe account must belong to a business or person in a supported country (e.g., the U.S.).
- Amounts are stored in **cents** as integers. Never trust amounts from the client; always recompute from the DB.
