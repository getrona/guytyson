# ✅ DO THIS NOW - Fix Blank Page (5 Minutes)

## Your Code is Already Deployed! ✅

The latest changes are already on Vercel. The blank page issue is because **DATABASE_URL** is not set.

---

## Step-by-Step Fix

### 1️⃣ Check What's Wrong

Open this URL in your browser:
```
https://guytyson.vercel.app/api/health
```

You'll see:
```json
{
  "status": "error",
  "checks": {
    "database": "DATABASE_URL not set",
    "env_vars": {
      "DATABASE_URL": false  ← THIS IS THE PROBLEM
    }
  }
}
```

---

### 2️⃣ Get Your Neon Database URL

1. Go to: **https://neon.tech**
2. Click **Login**
3. Select your project
4. Click **Dashboard**
5. Find **"Connection string"** section
6. Click **Copy** (the full string)

Should look like:
```
postgresql://user:password@ep-xxx.aws.neon.tech/database?sslmode=require
```

---

### 3️⃣ Add to Vercel (MOST IMPORTANT)

1. Go to: **https://vercel.com**
2. Click your project: **guytyson**
3. Click **Settings** (top navigation)
4. Click **Environment Variables** (left sidebar)
5. Click **"Add Another"** button

**Fill in exactly:**

| Field | Value |
|-------|-------|
| **Key** | `DATABASE_URL` |
| **Value** | (paste your Neon connection string here) |
| **Environment** | ✅ Check **ALL THREE** boxes: Production, Preview, Development |

6. Click **Save**

---

### 4️⃣ Redeploy

1. Click **Deployments** tab (top)
2. Find the latest deployment
3. Click the **... (three dots)** on the right
4. Click **"Redeploy"**
5. ⏱️ Wait 2-3 minutes

---

### 5️⃣ Test Your Site

Visit: **https://guytyson.vercel.app**

✅ **Should now load properly!**

Also check health:
```
https://guytyson.vercel.app/api/health
```

Should show:
```json
{
  "status": "ok",
  "checks": {
    "database": "connected"  ← SUCCESS!
  }
}
```

---

## 🎯 That's It!

Just adding `DATABASE_URL` will fix the blank page.

---

## Still Blank After Adding DATABASE_URL?

### Open Browser Console:
1. Press **F12** (or Cmd+Option+I on Mac)
2. Go to **Console** tab
3. Take a screenshot of any red errors
4. Share it

### Check Vercel Logs:
1. Vercel Dashboard → Your Project
2. Click **Logs** tab
3. Look for red error messages
4. Share what you see

---

## What Happens Next?

After `DATABASE_URL` is set:

1. ✅ Site loads (homepage shows)
2. ✅ All pages work (music, about, shows, booking)
3. ⚠️ Database will be **empty** (no releases, no shows yet)

**To add content:**
1. Run locally: `npm run db:seed`
2. Or add releases manually via `/admin`

---

## Other Environment Variables

For **full functionality**, also add these to Vercel:

### Essential:
```
ADMIN_PASSWORD=your-secure-password
ADMIN_SESSION_SECRET=random-32-character-string
NEXT_PUBLIC_SITE_URL=https://guytyson.vercel.app
NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE=2027-03-15
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
```

### For Payments:
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### For Emails:
```
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=booking@yourdomain.com
BOOKING_NOTIFY_EMAIL=team@yourdomain.com
```

**But DATABASE_URL is the critical one to fix the blank page!**

---

## Summary

| Status | Task |
|--------|------|
| ✅ | Code deployed to Vercel |
| ✅ | Error handling added |
| ✅ | Health check endpoint created |
| ⚠️ | Need to add DATABASE_URL to Vercel |
| ⚠️ | Need to redeploy after adding |

**Do Step 3 above RIGHT NOW and your site will work!** 🚀
