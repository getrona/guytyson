# Image Upload Guide for Guy Tyson Website

## Quick Reference

All images go in `/public/media/` directory and are accessed at `/media/...` (without `/public`)

---

## 1. Hero Image (New Single Visual - "My Baby Man")

**Location:**
```
/public/media/hero-my-baby-man.jpeg
```

Or video version (optional, for autoplay background):
```
/public/media/hero.mp4
```

**Recommended Specs:**
- **Format:** JPEG (or WebP for better compression)
- **Dimensions:** 1920×1080px minimum (landscape, 16:9 ratio)
- **File Size:** < 500KB (use compression tool like TinyJPG.com)
- **Style:** Cinematic, high contrast, works well with dark gradient overlay

**What it's used for:**
- Full-screen hero background on homepage
- Video poster/fallback image
- First thing visitors see
- Sets the visual tone for the entire site

---

## 2. Artist Portrait

**Location:**
```
/public/media/portrait-01.jpeg
```

**Recommended Specs:**
- **Format:** JPEG
- **Dimensions:** 1200×1500px (4:5 portrait ratio)
- **File Size:** < 300KB
- **Style:** Professional portrait, good for duotone treatment (ink → gold)

**What it's used for:**
- About page (left side of bio section)
- Receives a duotone gold overlay automatically

---

## 3. Release Covers (Album/Single Artwork)

**Location:**
```
/public/media/covers/my-baby-man.jpeg
/public/media/covers/map-deplimen-w.jpeg
/public/media/covers/nan-lari-a.jpeg
/public/media/covers/nwel-gou-fyel.jpeg
/public/media/covers/lanmou-fem-san-wont.jpeg
/public/media/covers/gade-pa-boule-je.jpeg
/public/media/covers/bra-ouve.jpeg
```

**Recommended Specs:**
- **Format:** JPG or PNG (PNG if you need transparency)
- **Dimensions:** 3000×3000px (square, 1:1 ratio)
- **File Size:** < 500KB each
- **Style:** Official album/single artwork

**How to add them:**

1. Upload files to `/public/media/covers/`

2. Go to `https://yourdomain.com/admin` and login

3. Click on **Releases** tab

4. Click the release you want to update

5. In the `cover_url` field, enter:
   ```
   /media/covers/my-baby-man.jpeg
   ```

6. Click **Save**

**What they're used for:**
- Music page (grid of releases)
- Individual release pages
- Latest release section on homepage
- OG images when shared on social media

---

## 4. Press Photos

**Location:**
```
/public/media/press/guy-tyson-photo-1.jpeg
/public/media/press/guy-tyson-photo-2.jpeg
/public/media/press/guy-tyson-photo-3.jpeg
/public/media/press/guy-tyson-photo-4.jpeg
```

**Recommended Specs:**
- **Format:** JPEG
- **Dimensions:** 2000×3000px (2:3 portrait ratio, or similar)
- **File Size:** < 400KB each
- **Style:** High-quality press photos, variety of shots

**What they're used for:**
- Press page (`/press`)
- Press kit downloads
- Media outlets can download high-res versions

---

## 5. Logo

**Location:**
```
/public/media/press/guy-tyson-logo.svg
```
Or PNG if you don't have SVG:
```
/public/media/press/guy-tyson-logo.png
```

**Recommended Specs:**
- **Format:** SVG (preferred) or PNG with transparency
- **Dimensions:** 
  - SVG: scalable (no specific size needed)
  - PNG: 2000×2000px minimum
- **File Size:** 
  - SVG: < 50KB
  - PNG: < 200KB
- **Style:** Clean, works on light and dark backgrounds

**What it's used for:**
- Press page (downloadable)
- Press kit
- Media outlets and promoters

---

## 6. Additional Press Assets (Optional)

You can also add:

**EPK PDF:**
```
/public/media/press/guy-tyson-epk.pdf
```

**Tech Rider PDF:**
```
/public/media/press/tech-rider.pdf
```

**Recommended Specs:**
- **Format:** PDF
- **File Size:** < 2MB each

---

## Image Optimization Tips

### Before uploading, optimize images:

1. **Use TinyJPG or TinyPNG**
   - Go to: https://tinyjpg.com
   - Upload your images
   - Download compressed versions
   - Usually saves 50-70% file size with no visible quality loss

2. **For JPGs:**
   - Export at 80-85% quality
   - Use RGB color mode (not CMYK)
   - Remove metadata

3. **For PNGs:**
   - Use 8-bit color when possible
   - Remove transparency if not needed

4. **Image dimensions:**
   - Don't upload images larger than needed
   - The site will resize them, but smaller = faster loading

### Why optimization matters:
- Faster page loading
- Better Lighthouse scores
- Less bandwidth usage
- Happier visitors (especially on mobile)

---

## How to Replace Placeholder Images

The site currently has SVG placeholders. To replace them:

### Method 1: Direct File Replacement
1. Navigate to `/public/media/` in your project
2. Delete the placeholder (e.g., `hero-my-baby-man.svg`)
3. Add your new image with the **same filename** but `.jpeg` extension:
   - `hero-my-baby-man.jpeg`
4. Redeploy the site (already updated in code)

### Method 2: Keep Different Filename
If you want to use a different filename:

1. Upload your image to `/public/media/`

2. Update the reference in the code:

**For Hero Image** - Edit `src/components/home/Hero.tsx`:
```tsx
<Image
  src="/media/your-new-hero-image.jpeg"  // Change this
  alt=""
  fill
  priority
  className="object-cover"
  sizes="100vw"
/>
```

**For Portrait** - Edit `src/app/[locale]/about/page.tsx`:
```tsx
<Image
  src="/media/your-portrait.jpeg"  // Change this
  alt={`${t("title")} — Guy Tyson`}
  fill
  className="object-cover duotone-gold"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

---

## File Naming Best Practices

✅ **Good:**
- `my-baby-man-cover.jpg`
- `guy-tyson-portrait-2024.jpg`
- `press-photo-stage-1.jpg`

❌ **Avoid:**
- Spaces: `My Baby Man Cover.jpg`
- Special characters: `Guy Tyson (New!).jpg`
- Uppercase: `MYBABYMAN.JPG`

**Use:**
- Lowercase letters
- Hyphens for spaces
- Descriptive names
- `.jpeg` extension (not `.jpg` - both work, but be consistent)

---

## Vercel Deployment Note

After uploading new images:

1. Commit your changes:
   ```bash
   git add public/media/
   git commit -m "Add artist photos and single artwork"
   git push origin main
   ```

2. Vercel will automatically rebuild and deploy

3. Images will be cached and optimized by Vercel's CDN

---

## Testing Your Images

After uploading, check:

1. **Desktop** (Chrome, Safari, Firefox):
   - Visit your site
   - Check all pages (home, music, about, press)
   - Images should load correctly
   - Right-click → Inspect → check for 404 errors in Console

2. **Mobile** (Phone or Chrome DevTools):
   - Open Chrome DevTools (F12)
   - Click device toolbar icon (Ctrl+Shift+M / Cmd+Shift+M)
   - Choose iPhone or Android device
   - Images should be responsive and not pixelated

3. **Lighthouse Audit**:
   - Open Chrome DevTools
   - Go to Lighthouse tab
   - Run audit on mobile
   - Check "Performance" score (should stay ≥ 90)

---

## Need Help?

If images aren't showing:

1. **Check the file path:**
   - Files in `/public/media/` are accessed at `/media/...`
   - **Not** `/public/media/...`

2. **Check the console:**
   - Open browser DevTools (F12)
   - Look for 404 errors
   - Verify the requested path matches your file

3. **Check file permissions:**
   - Make sure files are readable
   - On Mac/Linux: `chmod 644 public/media/*.jpg`

4. **Clear cache:**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Or open in incognito/private window

---

## Summary Checklist

Before going live, make sure you have:

- [ ] Hero image (`hero-my-baby-man.jpg`)
- [ ] Portrait image (`portrait-01.jpg`)
- [ ] All release covers uploaded and linked in `/admin`
- [ ] 4 press photos (`guy-tyson-photo-1.jpg` through `photo-4.jpg`)
- [ ] Logo (`guy-tyson-logo.svg` or `.png`)
- [ ] All images optimized (< 500KB for large images)
- [ ] All images tested on desktop and mobile
- [ ] Lighthouse score still ≥ 90

**Ready to go live!** 🎉
