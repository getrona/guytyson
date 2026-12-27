# Diagnose 500 Error - Use These Tools

## ✅ Code Just Deployed!

I've added diagnostic tools to help you see exactly what's wrong.

---

## 🔍 Step 1: Check if Site is Working At All

Visit this test page (doesn't use database):
```
https://guytyson.vercel.app/test
```

**If this loads:**
✅ Vercel deployment is working
✅ Next.js is running
✅ The issue is specifically with database queries

**If this doesn't load:**
❌ Something is wrong with the deployment itself
→ Check Vercel deployment logs

---

## 🔍 Step 2: Check Environment Variables

Visit the debug endpoint:
```
https://guytyson.vercel.app/api/debug
```

You'll see:
```json
{
  "env_vars": {
    "DATABASE_URL": "SET" or "MISSING",
    "DATABASE_URL_LENGTH": 85,
    "DATABASE_URL_STARTS_WITH": "postgresql://user..."
  }
}
```

**What to look for:**
- `DATABASE_URL`: Should say **"SET"**
- `DATABASE_URL_LENGTH`: Should be ~80-100 characters
- `DATABASE_URL_STARTS_WITH`: Should start with **"postgresql://"**

**If DATABASE_URL is "MISSING":**
→ Go to Vercel → Settings → Environment Variables
→ Add it and redeploy

---

## 🔍 Step 3: Check Database Connection

Visit the health endpoint:
```
https://guytyson.vercel.app/api/health
```

You'll see:
```json
{
  "status": "ok" or "error",
  "checks": {
    "database": "connected" or "error: ..."
  }
}
```

**Possible outcomes:**

### ✅ "database": "connected"
Perfect! Database works. The 500 error is something else.

### ❌ "database": "DATABASE_URL not set"
Go add it to Vercel environment variables.

### ❌ "database": "error: Connection refused"
Your DATABASE_URL is wrong or database is down.
→ Check Neon dashboard
→ Verify connection string is correct

### ❌ "database": "error: Authentication failed"
Wrong password in DATABASE_URL.
→ Get a new connection string from Neon

---

## 🔍 Step 4: Check Vercel Function Logs

1. Go to **Vercel Dashboard**
2. Click your project: **guytyson**
3. Click **Logs** tab
4. Set time range to **"Last 1 hour"**
5. Look for **red errors**

**Common errors and fixes:**

### "Cannot find module '@neondatabase/serverless'"
```bash
# Locally
npm install
git add package-lock.json
git commit -m "Update dependencies"
git push
```

### "Connection refused" or "ECONNREFUSED"
- DATABASE_URL is wrong
- Database is not accessible
- Missing `?sslmode=require` at end of URL

### "relation does not exist"
- Database is empty
- Tables not created
- Run `npm run db:push` locally

---

## 🔧 Quick Fixes

### Fix 1: DATABASE_URL is Missing

1. **Vercel Dashboard** → Your Project
2. **Settings** → **Environment Variables**
3. Click **Add Another**
4. Key: `DATABASE_URL`
5. Value: Your Neon connection string
6. Check **all three**: Production, Preview, Development
7. **Save**
8. **Deployments** → **Redeploy**

### Fix 2: Database is Empty

If `/api/health` shows "connected" but pages still fail:

```bash
# Run locally
npm run db:push    # Create tables
npm run db:seed    # Add sample data
```

This creates the database schema and adds:
- 7 releases (including "My Baby Man")
- 3 sample shows

### Fix 3: Wrong DATABASE_URL Format

Should look like:
```
postgresql://user:password@ep-xxx-xxx.aws.neon.tech/database?sslmode=require
```

Must have:
- ✅ `postgresql://` at start
- ✅ Username and password
- ✅ Hostname ending in `.neon.tech`
- ✅ Database name
- ✅ `?sslmode=require` at end

---

## 📊 Expected Results

After fixing DATABASE_URL:

### `/test` should show:
```
Test Page
✅ Next.js is working
✅ Tailwind CSS is working
✅ Fonts are loading
```

### `/api/debug` should show:
```json
{
  "env_vars": {
    "DATABASE_URL": "SET",
    "DATABASE_URL_LENGTH": 85
  }
}
```

### `/api/health` should show:
```json
{
  "status": "ok",
  "checks": {
    "database": "connected"
  }
}
```

### `/en` (homepage) should show:
The Guy Tyson homepage with hero, latest release, etc.

---

## 🚨 Still Getting 500 Error?

If all diagnostic tools work but `/en` still fails:

### Check Browser Console:
1. Open `/en`
2. Press **F12**
3. Go to **Console** tab
4. Look for **red errors**
5. Take a screenshot

### Check Network Tab:
1. F12 → **Network** tab
2. Reload page
3. Look for **failed requests** (red, status 500)
4. Click on them
5. Check **Response** tab
6. Share the error message

### Most Likely Causes:

1. **Database is empty** → Run `npm run db:seed`
2. **Missing required columns** → Run `npm run db:push`
3. **Data format issue** → Check Vercel logs for details

---

## 📝 Checklist

Do these in order:

- [ ] Visit `/test` - Should load
- [ ] Visit `/api/debug` - Check DATABASE_URL is SET
- [ ] Visit `/api/health` - Check database is "connected"
- [ ] If not connected, add DATABASE_URL to Vercel
- [ ] Redeploy
- [ ] Check `/api/health` again
- [ ] Try `/en` homepage
- [ ] If still fails, check browser console
- [ ] Share error messages

---

## 🎯 Summary

| URL | What It Does |
|-----|-------------|
| `/test` | Tests if Vercel + Next.js work (no DB) |
| `/api/debug` | Shows which env vars are set |
| `/api/health` | Tests database connection |
| `/en` | Actual homepage (uses database) |

**Start with `/test` and work your way down!**

---

## Need Help?

After checking these tools, share:
1. Output of `/api/debug`
2. Output of `/api/health`
3. Screenshot of browser console errors
4. Any red errors from Vercel logs

This will tell us exactly what's wrong! 🔍
