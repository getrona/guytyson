# Complete Media Upload Guide - Quick Start

## 📁 File Structure

Your images and videos go in these exact locations:

```
/public/media/
├── hero-my-baby-man.jpeg          ← Hero image (homepage background)
├── hero.mp4                        ← Hero video (optional, 10-30sec snippet)
├── portrait-01.jpeg                ← Artist portrait (about page)
│
├── covers/                         ← Album/single artwork
│   ├── my-baby-man.jpeg
│   ├── map-deplimen-w.jpeg
│   ├── nan-lari-a.jpeg
│   ├── nwel-gou-fyel.jpeg
│   ├── lanmou-fem-san-wont.jpeg
│   ├── gade-pa-boule-je.jpeg
│   └── bra-ouve.jpeg
│
├── press/                          ← Press kit assets
│   ├── guy-tyson-photo-1.jpeg
│   ├── guy-tyson-photo-2.jpeg
│   ├── guy-tyson-photo-3.jpeg
│   ├── guy-tyson-photo-4.jpeg
│   ├── guy-tyson-logo.svg
│   ├── guy-tyson-epk.pdf
│   └── tech-rider.pdf
│
└── videos/                         ← Additional videos (optional)
    └── live-performance.mp4        ← Or use YouTube instead
```

---

## 🚀 Quick Start (3 Steps)

### Step 1: Upload Your Images

**You have JPEG images** - Perfect! Put them here:

```bash
# Essential images (required):
/public/media/hero-my-baby-man.jpeg        (1920×1080px, < 500KB)
/public/media/portrait-01.jpeg             (1200×1500px, < 300KB)

# Release covers (add to /admin after uploading):
/public/media/covers/my-baby-man.jpeg      (3000×3000px, < 500KB)
# ... and all other covers

# Press photos:
/public/media/press/guy-tyson-photo-1.jpeg (2000×3000px, < 400KB)
/public/media/press/guy-tyson-photo-2.jpeg
/public/media/press/guy-tyson-photo-3.jpeg
/public/media/press/guy-tyson-photo-4.jpeg
```

**Code is already updated to use `.jpeg` extension!**

### Step 2: Upload Your Videos

**You have 2 videos:**

**A) New Single Snippet → Hero Background**
```bash
# Compress to < 5MB using HandBrake
# Then upload to:
/public/media/hero.mp4

# Settings:
- Duration: 10-30 seconds
- Resolution: 1920×1080 or 1280×720
- Remove audio (muted autoplay)
- File size: < 5MB
```

**B) Live Performance → YouTube**
```bash
# Recommended: Upload to YouTube
1. Upload full performance to YouTube
2. Copy the video ID from URL
3. Go to /admin → Releases
4. Edit "My Baby Man"
5. Set youtube_id to: YOUR_VIDEO_ID
6. Save
```

### Step 3: Link Release Covers in Admin

After uploading covers:

1. Go to `https://your-domain.com/admin`
2. Login with `ADMIN_PASSWORD`
3. Click **Releases** tab
4. For each release:
   - Click to edit
   - Set `cover_url` to `/media/covers/release-name.jpeg`
   - Save

---

## 📋 Complete Checklist

Before going live:

### Images (.jpeg format):
- [ ] `hero-my-baby-man.jpeg` (homepage hero)
- [ ] `portrait-01.jpeg` (about page)
- [ ] All release covers in `/covers/` folder
- [ ] 4 press photos in `/press/` folder
- [ ] Logo (`guy-tyson-logo.svg` or `.png`)

### Videos:
- [ ] `hero.mp4` compressed to < 5MB (homepage background)
- [ ] Live performance uploaded to YouTube
- [ ] YouTube video ID added to release in `/admin`

### Admin Tasks:
- [ ] All release covers linked in `/admin` → Releases
- [ ] YouTube video ID set for featured release
- [ ] Shows added/published (if any)

### Vercel Setup:
- [ ] `DATABASE_URL` set in Vercel environment variables
- [ ] All other env vars set (see `VERCEL_FIX_GUIDE.md`)
- [ ] Site redeployed after adding env vars

---

## 🎯 File Size Targets

**Critical for performance:**

| File | Max Size | Why |
|------|----------|-----|
| Hero image | 500KB | First thing visitors see |
| Hero video | 5MB | Autoplays on homepage |
| Portrait | 300KB | Above fold on about page |
| Release covers | 500KB | Multiple shown in grid |
| Press photos | 400KB | 4 photos on one page |

**Use TinyJPG.com to compress images before uploading!**

---

## 📖 Detailed Guides

For complete information, see:

1. **`IMAGE_UPLOAD_GUIDE.md`**
   - Exact file paths and specs
   - Optimization tips
   - How to test images
   - Troubleshooting

2. **`VIDEO_UPLOAD_GUIDE.md`**
   - Video compression guide
   - YouTube setup
   - HandBrake instructions
   - Performance optimization

3. **`VERCEL_FIX_GUIDE.md`**
   - Fix the 500 error
   - Environment variables
   - Deployment checklist

---

## 🛠 Tools You Need

### For Image Compression:
- **TinyJPG/TinyPNG:** https://tinyjpg.com (online, free)
- **ImageOptim:** https://imageoptim.com (Mac, free)
- **Squoosh:** https://squoosh.app (online, free)

### For Video Compression:
- **HandBrake:** https://handbrake.fr (all platforms, free)
- **Clideo:** https://clideo.com/compress-video (online)

### For Video Hosting:
- **YouTube:** https://youtube.com (recommended for performance videos)

---

## 🚨 Common Issues

### "Images not showing after upload"
✅ **Check file names match exactly:**
- Code expects: `hero-my-baby-man.jpeg`
- Not: `Hero-My-Baby-Man.jpg` or `hero.jpeg`

### "Video won't autoplay"
✅ **Must be:**
- Muted (no audio)
- MP4 format
- < 5MB file size

### "Site still showing 500 error"
✅ **Add `DATABASE_URL` to Vercel:**
- See `VERCEL_FIX_GUIDE.md`
- Redeploy after adding

### "Release covers not showing"
✅ **Link them in admin:**
- Go to `/admin` → Releases
- Edit each release
- Set `cover_url` to `/media/covers/name.jpeg`

---

## 📤 Deployment Steps

After uploading all media:

```bash
# 1. Add files to git
git add public/media/

# 2. Commit
git commit -m "Add images and videos"

# 3. Push to Vercel
git push origin main

# 4. Wait for deployment (2-3 minutes)
# Vercel automatically builds and deploys

# 5. Test your site
# Visit: https://your-domain.vercel.app
```

---

## ✅ Code Changes Already Made

**You don't need to edit any code!** I've already updated:

- ✅ `src/components/home/Hero.tsx` → Uses `.jpeg` for hero image
- ✅ `src/components/home/HeroVideo.tsx` → Uses `.jpeg` for poster
- ✅ `src/app/[locale]/about/page.tsx` → Uses `.jpeg` for portrait
- ✅ All database queries have error handling (no more 500 errors)

**Just upload files and deploy!**

---

## 🎬 Video Recommendations

Based on your 2 videos:

### Video 1: New Single Snippet
**Use for:** Homepage hero background
**Location:** `/public/media/hero.mp4`
**Duration:** 15-20 seconds (best for autoplay loop)
**File size:** 3-5MB after compression

### Video 2: Full Live Performance  
**Use for:** Featured video section
**Location:** Upload to YouTube
**Why:** Better streaming, mobile-friendly, no bandwidth costs

---

## 🎨 Image Quality Tips

### Before Uploading:

1. **Export from Photoshop/Lightroom:**
   - Quality: 80-85%
   - Color: sRGB
   - Metadata: Remove

2. **Compress with TinyJPG:**
   - Usually saves 50-70% file size
   - No visible quality loss

3. **Check dimensions:**
   - Don't upload 5000px images if only 2000px needed
   - Smaller = faster loading

### After Uploading:

1. **Test on mobile:**
   - Open site on phone
   - Check images load quickly
   - Look good at different screen sizes

2. **Run Lighthouse:**
   - Chrome DevTools → Lighthouse
   - Target: 90+ on Performance
   - Fix any image-related warnings

---

## 🎯 Priority Order

If you can't do everything at once:

**Priority 1 (Essential):**
1. Fix 500 error (add `DATABASE_URL` to Vercel)
2. Add hero image (`hero-my-baby-man.jpeg`)
3. Add "My Baby Man" cover (`/covers/my-baby-man.jpeg`)

**Priority 2 (Recommended):**
4. Add hero video (`hero.mp4`)
5. Upload performance to YouTube + add ID in admin
6. Add portrait (`portrait-01.jpeg`)

**Priority 3 (Complete):**
7. Add all other release covers
8. Add press photos
9. Add logo and PDFs

**Start with Priority 1, test, then do the rest!**

---

## 📞 Need Help?

1. **Can't compress video?**
   - Use Clideo.com (online, easy)
   - Or HandBrake (desktop, more control)

2. **Images too large?**
   - Use TinyJPG.com
   - Compress before uploading

3. **Still getting 500 error?**
   - Check Vercel logs
   - Verify DATABASE_URL is set
   - See VERCEL_FIX_GUIDE.md

4. **YouTube embed not working?**
   - Use just the ID: `4tdHjr_JbQQ`
   - Not the full URL
   - Check it's set in admin

---

## 🎉 Summary

**What you have:**
- ✅ Images in JPEG format
- ✅ 2 videos (snippet + performance)
- ✅ Code already updated for JPEG
- ✅ Guides for everything

**What to do:**
1. Upload images to `/public/media/` folders
2. Compress and upload hero video
3. Upload performance to YouTube
4. Link covers in `/admin`
5. Set env vars in Vercel
6. Deploy!

**You're ready to go live!** 🚀🎵
