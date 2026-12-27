# QUICK FIX: Blank Page - Do This Now!

## The Problem
Your site shows a blank page because `DATABASE_URL` is not set in Vercel.

## The Solution (5 Minutes)

### Step 1: Check Health Status

Visit this URL in your browser:
```
https://guytyson.vercel.app/api/health
```

You'll see something like:
```json
{
  "status": "error",
  "checks": {
    "database": "DATABASE_URL not set",
    "env_vars": {
      "DATABASE_URL": false,  ← This is the problem!
      ...
    }
  }
}
```

### Step 2: Get Your Database URL

1. Go to https://neon.tech
2. Login
3. Select your project
4. Click **Dashboard**
5. Find "Connection string" and click **Copy**

It should look like:
```
postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require
```

### Step 3: Add to Vercel

1. Go to https://vercel.com
2. Click your project: **guytyson**
3. Click **Settings** (top menu)
4. Click **Environment Variables** (left sidebar)
5. Click **Add Another**
6. Fill in:
   - **Key:** `DATABASE_URL`
   - **Value:** (paste the connection string from step 2)
   - **Environment:** Check all three boxes (Production, Preview, Development)
7. Click **Save**

### Step 4: Redeploy

1. Go to **Deployments** tab
2. Click the **...** (three dots) next to the latest deployment
3. Click **Redeploy**
4. Wait 2-3 minutes

### Step 5: Test

1. Visit your site: https://guytyson.vercel.app
2. It should load now!
3. Check health again: https://guytyson.vercel.app/api/health
4. Should show:
```json
{
  "status": "ok",
  "checks": {
    "database": "connected",
    "env_vars": {
      "DATABASE_URL": true
    }
  }
}
```

---

## Still Blank?

### Check Browser Console

1. Open your site
2. Press **F12** (or right-click → Inspect)
3. Go to **Console** tab
4. Look for red errors
5. Take a screenshot and share it

### Check Vercel Logs

1. Vercel Dashboard → Your Project
2. Click **Logs** tab
3. Look for errors (in red)
4. Common errors:
   - "Connection refused" = Wrong DATABASE_URL
   - "Authentication failed" = Wrong password in DATABASE_URL
   - "Database not found" = Database doesn't exist

### Check Network Requests

1. F12 → **Network** tab
2. Reload the page
3. Look for failed requests (red, status 500)
4. Click on them to see error details

---

## Other Required Environment Variables

After DATABASE_URL is working, add these for full functionality:

**Minimum to work:**
```
ADMIN_PASSWORD=your-secure-password
ADMIN_SESSION_SECRET=random-32-char-string
NEXT_PUBLIC_SITE_URL=https://guytyson.vercel.app
NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE=2027-03-15
NEXT_PUBLIC_WHATSAPP_NUMBER=+15551234567
```

**For payments:**
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**For emails:**
```
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=booking@yourdomain.com
BOOKING_NOTIFY_EMAIL=team@yourdomain.com
```

---

## Diagnostic URLs

After deployment, test these:

1. **Health Check:**
   ```
   https://guytyson.vercel.app/api/health
   ```
   Should show `"status": "ok"`

2. **Homepage:**
   ```
   https://guytyson.vercel.app/en
   ```
   Should load the site

3. **Admin Login:**
   ```
   https://guytyson.vercel.app/admin/login
   ```
   Should show login form

---

## What I Fixed

✅ **Added error handling** to all database queries
- Site won't crash if DB is unavailable
- Components gracefully fall back

✅ **Created health check endpoint**
- `/api/health` shows system status
- Tells you exactly what's wrong

✅ **Improved error logging**
- Errors logged to console
- Easier to debug

✅ **Added try-catch blocks**
- Hero component
- Latest Release component
- Featured Video component
- All database queries

**The site will now show SOMETHING even if DB is down**, but you still need to add DATABASE_URL for full functionality.

---

## Need Help?

If it's still blank after adding DATABASE_URL:

1. Share the output of `/api/health`
2. Share browser console errors (F12)
3. Share Vercel function logs
4. I can help debug further

**But 99% of the time, adding DATABASE_URL fixes it!** 🎯
