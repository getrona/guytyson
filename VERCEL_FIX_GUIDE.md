# Fixing the 500 Error on Vercel

## The Problem

Your site is showing `500 (Internal Server Error)` because it's trying to connect to the database, but the `DATABASE_URL` environment variable isn't set in Vercel.

## The Solution

You need to add your environment variables to Vercel. Here's how:

---

## Step 1: Go to Vercel Project Settings

1. Go to [vercel.com](https://vercel.com) and login
2. Click on your project: **guytyson**
3. Click on **Settings** tab at the top
4. Click on **Environment Variables** in the left sidebar

---

## Step 2: Add Required Environment Variables

Add these variables one by one. Click **Add Another** after each one:

### Database (Required - site won't work without this)

| Key | Value | Environment |
|-----|-------|-------------|
| `DATABASE_URL` | Your Neon database connection string | Production, Preview, Development |

**Where to get it:**
1. Go to [neon.tech](https://neon.tech)
2. Login and select your project
3. Click **Dashboard**
4. Copy the connection string (it looks like: `postgresql://user:password@host/database?sslmode=require`)

### Stripe (Required for payments)

| Key | Value | Environment |
|-----|-------|-------------|
| `STRIPE_SECRET_KEY` | `sk_live_...` | Production |
| `STRIPE_SECRET_KEY` | `sk_test_...` | Preview, Development |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` (see below) | Production |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_live_...` | Production |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | Preview, Development |

**Where to get Stripe keys:**
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Click **Developers** → **API keys**
3. Copy the keys
4. **Important:** Use **test keys** for Preview/Development, **live keys** for Production

### Resend (Required for emails)

| Key | Value | Environment |
|-----|-------|-------------|
| `RESEND_API_KEY` | `re_...` | Production, Preview, Development |
| `RESEND_FROM_EMAIL` | `booking@yourdomain.com` | Production, Preview, Development |
| `BOOKING_NOTIFY_EMAIL` | `team@yourdomain.com` | Production, Preview, Development |

**Where to get Resend key:**
1. Go to [resend.com](https://resend.com)
2. Login and go to **API Keys**
3. Create a new key or copy existing one

### Admin (Required for dashboard)

| Key | Value | Environment |
|-----|-------|-------------|
| `ADMIN_PASSWORD` | Your secure password | Production, Preview, Development |
| `ADMIN_SESSION_SECRET` | Random 32+ character string | Production, Preview, Development |

**Generate a random secret:**
```bash
openssl rand -base64 32
```

Or use this website: https://generate-secret.vercel.app/32

### Public Variables (Required)

| Key | Value | Environment |
|-----|-------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `https://guytyson.vercel.app` | Production |
| `NEXT_PUBLIC_SITE_URL` | `https://guytyson-git-${VERCEL_GIT_COMMIT_REF}.vercel.app` | Preview |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Development |
| `NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE` | `2027-03-15` (or your date) | All |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `+15551234567` (your number) | All |
| `NEXT_PUBLIC_PRESAVE_URL` | `https://presave.example.com` | All (optional) |

---

## Step 3: Redeploy

After adding all environment variables:

1. Go to **Deployments** tab
2. Click the **three dots** (•••) on the latest deployment
3. Click **Redeploy**
4. Wait for deployment to finish (usually 1-2 minutes)

---

## Step 4: Verify It Works

1. Go to your site: `https://guytyson.vercel.app`
2. The homepage should load without errors
3. Check the browser console (F12) for errors
4. Try visiting:
   - `/en` (English)
   - `/fr` (French)
   - `/ht` (Kreyòl)
   - `/es` (Spanish)

All should work now!

---

## Important Notes

### Database Connection

Your Neon database URL should look like:
```
postgresql://username:password@host.neon.tech/database?sslmode=require
```

**Make sure:**
- It includes `?sslmode=require` at the end
- Username and password are correct
- The database exists

### Stripe Webhook (Do This Later)

After the site is working, set up the Stripe webhook:

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/webhooks)
2. Click **Add endpoint**
3. Enter: `https://guytyson.vercel.app/api/stripe/webhook`
4. Select event: `checkout.session.completed`
5. Copy the **Signing secret** (starts with `whsec_`)
6. Add it to Vercel as `STRIPE_WEBHOOK_SECRET`
7. Redeploy again

### Resend Domain Verification

For emails to work from your custom domain:

1. Go to [Resend Dashboard](https://resend.com/domains)
2. Add your domain
3. Add the DNS records they provide to your domain registrar:
   - 1 SPF record
   - 3 DKIM records
   - 1 DMARC record
4. Wait for verification (can take up to 48 hours)
5. Update `RESEND_FROM_EMAIL` to use your verified domain

---

## Troubleshooting

### Still getting 500 errors?

1. **Check Vercel Logs:**
   - Go to your project in Vercel
   - Click **Logs** tab
   - Look for error messages

2. **Common issues:**
   - `DATABASE_URL` is incorrect or missing
   - Database doesn't exist or is inaccessible
   - Environment variables not saved correctly

3. **Test database connection:**
   - In your local project: `npm run db:push`
   - If it fails, your `DATABASE_URL` is wrong

### Can't access `/admin`?

- Make sure `ADMIN_PASSWORD` is set in Vercel
- Try clearing browser cookies
- Try incognito/private window

### Payments not working?

- Make sure all Stripe keys are set
- Test keys should be used for Preview/Development
- Live keys only for Production
- Webhook secret must match the endpoint

---

## Quick Copy-Paste Template

Here's a checklist of what you need to add to Vercel:

**Essential (site won't work without these):**
```
DATABASE_URL=postgresql://...
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
NEXT_PUBLIC_SITE_URL=https://guytyson.vercel.app
NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE=2027-03-15
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567
```

**For payments:**
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

**For emails:**
```
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=booking@yourdomain.com
BOOKING_NOTIFY_EMAIL=team@yourdomain.com
```

---

## Need Help?

If you're still having issues:

1. Check the Vercel function logs for specific error messages
2. Make sure your database is running (check Neon dashboard)
3. Verify all environment variables are correct (no typos)
4. Try redeploying after adding/changing variables

**Once DATABASE_URL is set and you redeploy, the 500 error should be gone!**
