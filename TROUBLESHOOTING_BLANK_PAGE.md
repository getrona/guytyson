# Troubleshooting: Blank Page Issue

## Quick Diagnosis

If you're seeing a blank page on Vercel, it's most likely one of these issues:

### 1. Missing DATABASE_URL (Most Common)

**Symptoms:**
- Blank white page
- No errors shown to user
- 500 errors in Vercel logs

**Fix:**
1. Go to Vercel Dashboard → Your Project
2. Click **Settings** → **Environment Variables**
3. Add `DATABASE_URL` with your Neon connection string
4. Click **Redeploy**

**Get your DATABASE_URL:**
- Go to https://neon.tech
- Login → Select your project
- Dashboard → Copy connection string
- Should look like: `postgresql://user:password@host.neon.tech/database?sslmode=require`

---

### 2. Check Vercel Function Logs

**How to view errors:**
1. Go to Vercel Dashboard
2. Click your project
3. Click **Logs** tab (or **Deployments** → Click deployment → **Function Logs**)
4. Look for error messages in red

**Common errors you might see:**
- `DATABASE_URL is not defined`
- `Connection refused`
- `Module not found`
- `Unexpected token`

---

### 3. Test Locally First

Before debugging on Vercel, test locally:

```bash
# 1. Make sure .env.local has DATABASE_URL
cat .env.local | grep DATABASE_URL

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
# If it works locally but not on Vercel = missing env vars
```

---

## Step-by-Step Fix

### Step 1: Verify Environment Variables

**Required for site to work:**
```
DATABASE_URL=postgresql://...           ← MUST HAVE
NEXT_PUBLIC_SITE_URL=https://...
ADMIN_PASSWORD=...
ADMIN_SESSION_SECRET=...
```

**For payments to work:**
```
STRIPE_SECRET_KEY=sk_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**For emails to work:**
```
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=booking@...
BOOKING_NOTIFY_EMAIL=team@...
```

### Step 2: Add Missing Variables

In Vercel:
1. Settings → Environment Variables
2. Add `DATABASE_URL` first (most important)
3. Set it for: Production, Preview, Development (all three)
4. Click **Save**

### Step 3: Redeploy

After adding variables:
1. Go to **Deployments** tab
2. Click **...** (three dots) on latest deployment
3. Click **Redeploy**
4. Wait 2-3 minutes

### Step 4: Test

1. Visit your site: `https://guytyson.vercel.app`
2. Open browser console (F12)
3. Look for errors in Console tab
4. Try different pages:
   - `/en`
   - `/fr`
   - `/ht`
   - `/es`

---

## Still Blank? Advanced Debugging

### Check Build Logs

1. Vercel Dashboard → Deployments
2. Click the deployment
3. Check **Build Logs**
4. Look for errors during build

### Check Runtime Logs

1. Vercel Dashboard → Logs
2. Set filter to "Errors"
3. Reload your site
4. Watch for new errors

### Check Browser Console

1. Open site in Chrome
2. Press F12 (DevTools)
3. Go to **Console** tab
4. Look for red errors
5. Common issues:
   - `Failed to load resource: 500`
   - `Uncaught Error`
   - `Module not found`

### Check Network Tab

1. F12 → **Network** tab
2. Reload page
3. Look for red/failed requests
4. Check which API calls are failing

---

## Temporary Fallback: Show Something

If you need to get the site showing SOMETHING while debugging, I can create a simple fallback homepage that doesn't require the database.

Would you like me to:
1. Create a static fallback homepage?
2. Add better error messages?
3. Create a health check endpoint?

---

## Common Error Messages & Solutions

### "Connection refused" or "ECONNREFUSED"
**Problem:** Can't connect to database
**Solution:** 
- Check DATABASE_URL is correct
- Verify database is running in Neon dashboard
- Make sure URL includes `?sslmode=require`

### "MODULE_NOT_FOUND"
**Problem:** Missing npm package
**Solution:**
```bash
# Locally
npm install

# Then push
git push origin main
```

### "Unexpected token" or "SyntaxError"
**Problem:** Code syntax error or import issue
**Solution:**
- Check recent changes
- Run `npm run build` locally
- Fix any TypeScript errors

### "Cannot read property of undefined"
**Problem:** Trying to access data that doesn't exist
**Solution:**
- Database might be empty
- Run `npm run db:seed` locally
- Or queries are returning null

---

## Health Check Endpoint

I can create a `/api/health` endpoint to diagnose issues:

```typescript
// Would show:
{
  "status": "ok" | "error",
  "database": "connected" | "disconnected",
  "env_vars": {
    "DATABASE_URL": "set" | "missing",
    "STRIPE_SECRET_KEY": "set" | "missing",
    // etc.
  },
  "timestamp": "2024-01-15T..."
}
```

**Want me to add this?** It would help diagnose which piece is failing.

---

## Quick Fix: Add DATABASE_URL Now

**Copy this checklist and do it now:**

- [ ] Go to https://vercel.com
- [ ] Click your project "guytyson"
- [ ] Settings → Environment Variables
- [ ] Click "Add Another"
- [ ] Key: `DATABASE_URL`
- [ ] Value: (paste your Neon connection string)
- [ ] Check all three: Production, Preview, Development
- [ ] Click Save
- [ ] Deployments → Click ... → Redeploy
- [ ] Wait 2-3 minutes
- [ ] Visit site
- [ ] Should work now!

---

## If It's Still Blank After Adding DATABASE_URL

Then the issue is something else. Let me know and I can:

1. **Add detailed error logging** to see exactly what's failing
2. **Create a fallback UI** that shows even when DB is down
3. **Add a diagnostic page** at `/api/health` to check all systems
4. **Review Vercel logs** together to find the exact error

**What do you see in the browser console (F12)?** That's the key to finding the issue.
