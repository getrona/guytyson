# Video Upload Guide for Guy Tyson Website

## Videos You Have

Based on your description, you have:
1. ✅ **Live performance video** (full or long)
2. ✅ **New single snippet** (audio video of "My Baby Man")

Perfect! Here's where to put them and how they'll be used.

---

## 1. Hero Background Video (New Single Snippet)

**Location:**
```
/public/media/hero.mp4
```

**What it does:**
- Autoplays in the background of the homepage hero section
- Loops continuously
- Muted (silent autoplay)
- Shows the visual for "My Baby Man"
- Falls back to static image on slow connections or if user prefers reduced motion

**Recommended Specs:**
- **Format:** MP4 (H.264 codec)
- **Duration:** 10-30 seconds (loops, so shorter is better)
- **Dimensions:** 1920×1080px (1080p landscape) or 1280×720px (720p)
- **File Size:** < 5MB (very important for page load speed)
- **Bitrate:** 2-4 Mbps
- **Audio:** Remove audio track (or mute) since it autoplays silently
- **Frame Rate:** 24-30 fps

**How to optimize (reduce file size):**

Using **HandBrake** (free):
1. Download from: https://handbrake.fr
2. Open your video
3. Settings:
   - Preset: "Web" → "Gmail Small 10 Minutes 480p30"
   - Dimensions: Set to 1920×1080 or 1280×720
   - Video: H.264, Constant Quality RF 24-28
   - Audio: Remove audio track (click X)
4. Click "Start Encode"

Using **FFmpeg** (command line):
```bash
ffmpeg -i input.mp4 -vf "scale=1920:1080" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart /public/media/hero.mp4
```

**What the flags mean:**
- `-vf "scale=1920:1080"` - Resize to 1080p
- `-c:v libx264` - Use H.264 codec
- `-crf 28` - Quality (lower = better quality, 23-28 is good)
- `-an` - Remove audio
- `-movflags +faststart` - Optimize for web streaming

---

## 2. Featured Performance Video (Full Live Performance)

**Location:**
```
/public/media/videos/live-performance.mp4
```

Or if it's a YouTube video, you don't need to upload it! Just add the YouTube ID.

### Option A: Upload to YouTube (Recommended ⭐)

**Why YouTube?**
- Handles all video hosting and streaming
- Adaptive quality (auto-adjusts for connection speed)
- Mobile-friendly
- No bandwidth costs
- Professional player controls

**Steps:**
1. Upload your video to YouTube
2. Set visibility to "Public" or "Unlisted"
3. Copy the video ID from the URL:
   ```
   https://www.youtube.com/watch?v=4tdHjr_JbQQ
                                   ↑ This is the ID
   ```
4. Go to `/admin` → **Releases** tab
5. Click "My Baby Man" (or the release you want to feature)
6. Set `youtube_id` to `4tdHjr_JbQQ` (your actual ID)
7. Save

**Where it shows:**
- Home page: Featured Video section
- Release page: Embedded player

### Option B: Self-Host Video (Not Recommended)

Only if you can't use YouTube:

**Location:**
```
/public/media/videos/live-performance.mp4
```

**Specs:**
- **Format:** MP4 (H.264)
- **Dimensions:** 1920×1080px or 1280×720px
- **File Size:** < 50MB (critical - large files = slow page)
- **Bitrate:** 4-6 Mbps
- **Audio:** AAC, 128-192 kbps, stereo

**Then update the code:**

Edit `src/components/home/FeaturedVideoSection.tsx`:
```tsx
// Replace YouTube embed with HTML5 video
<video 
  controls 
  className="w-full aspect-video"
  poster="/media/video-thumbnail.jpeg"
>
  <source src="/media/videos/live-performance.mp4" type="video/mp4" />
  Your browser does not support video.
</video>
```

---

## 3. Additional Performance Videos (Future)

If you have more videos to showcase:

### Create a Videos Page (Optional)

**Location:**
```
/public/media/videos/performance-1.mp4
/public/media/videos/performance-2.mp4
/public/media/videos/performance-3.mp4
```

**Use YouTube playlists instead:**
1. Create a YouTube playlist
2. Add all your performance videos
3. Embed the playlist on a new `/videos` page

---

## File Naming Convention

For consistency:

✅ **Good:**
- `hero.mp4` (homepage background)
- `my-baby-man-snippet.mp4`
- `live-performance-miami-2024.mp4`
- `acoustic-set-brooklyn.mp4`

❌ **Avoid:**
- Spaces: `My Baby Man.mp4`
- Special characters: `Performance (New!).mp4`
- Very long names

---

## Current Setup

The site is **already configured** to use:

1. **Hero video:** `/media/hero.mp4`
   - Autoplays on homepage
   - Muted, loops
   - Falls back to image on slow connections

2. **Featured video:** YouTube embed
   - Set `youtube_id` in `/admin` for any release
   - Automatically embeds on homepage and release pages
   - Uses facade (thumbnail first, loads on click = faster)

---

## Optimization Checklist

Before uploading videos:

### Hero Background Video (`hero.mp4`):
- [ ] Duration: 10-30 seconds
- [ ] File size: < 5MB
- [ ] Resolution: 1920×1080 or 1280×720
- [ ] Audio removed (silent)
- [ ] Format: MP4 (H.264)
- [ ] Compressed (CRF 24-28)

### Full Performance Video:
- [ ] Uploaded to YouTube (recommended)
- [ ] Or compressed to < 50MB if self-hosting
- [ ] Good thumbnail image created
- [ ] YouTube ID added to release in `/admin`

---

## Testing Your Videos

After uploading:

### 1. Test Hero Video
1. Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
2. Go to homepage
3. Video should autoplay in background
4. Check on mobile (should still work)
5. Check in incognito (fresh load)

### 2. Test Featured Video
1. Go to homepage
2. Scroll to "Featured Video" section
3. Thumbnail should show
4. Click play
5. YouTube player should load and play

### 3. Performance Check
1. Open Chrome DevTools (F12)
2. Go to Network tab
3. Reload page
4. Check video file size
5. Hero video should be < 5MB
6. Total page load should stay < 3 seconds on 3G

---

## Common Video Issues & Solutions

### "Video won't play on mobile"
- **Solution:** Make sure it's MP4 (H.264), not MOV or other format
- Add `playsinline` attribute (already in code)

### "Video takes forever to load"
- **Solution:** File is too large, needs compression
- Target: < 5MB for hero video
- Use HandBrake or FFmpeg to reduce file size

### "Video looks blurry"
- **Solution:** Balance between quality and file size
- Try CRF 24-26 (instead of 28)
- Or use 720p instead of 1080p to keep file size down

### "Video doesn't autoplay"
- **Solution:** Browsers block autoplay with sound
- Must be muted (audio track removed)
- Already configured in the code

### "YouTube embed not showing"
- **Solution:** Check the `youtube_id` in admin
- Must be just the ID: `4tdHjr_JbQQ`
- Not the full URL

---

## Recommended Setup

Here's what I recommend for best results:

### For Homepage Hero:
✅ **Use:** 15-20 second snippet of "My Baby Man"
- Shows the energy and vibe
- Compressed to 3-4MB
- 1280×720 resolution (720p is fine for background)
- Loops seamlessly

### For Featured Performance:
✅ **Use:** YouTube
- Upload full performance to your YouTube channel
- Add the ID to the "My Baby Man" release in `/admin`
- Let YouTube handle streaming and mobile optimization

### Benefits:
- Fast page load (small hero video)
- Professional presentation (YouTube player)
- No bandwidth costs for large video
- Works perfectly on all devices

---

## Quick Start: What to Do Now

1. **For Hero Video:**
   ```
   - Take your "My Baby Man" snippet
   - Compress to < 5MB using HandBrake
   - Save as: /public/media/hero.mp4
   - Upload to your project
   ```

2. **For Live Performance:**
   ```
   - Upload to YouTube
   - Copy the video ID
   - Go to /admin → Releases
   - Edit "My Baby Man"
   - Set youtube_id to the ID
   - Save
   ```

3. **Push to Git:**
   ```bash
   git add public/media/hero.mp4
   git commit -m "Add hero video and performance"
   git push origin main
   ```

4. **Vercel auto-deploys:**
   - Wait 2-3 minutes
   - Visit your site
   - Videos should work!

---

## Need Help Compressing Videos?

### Online Tools (Easy):
- **Clideo:** https://clideo.com/compress-video
- **Freeconvert:** https://www.freeconvert.com/video-compressor
- Upload, compress, download

### Desktop Tools (Better Quality):
- **HandBrake:** https://handbrake.fr (Windows, Mac, Linux)
- **Shotcut:** https://shotcut.org (Free video editor)

### Tips:
- Start with high quality source
- Target 3-5MB for hero video
- Test on mobile after uploading
- Balance quality vs. file size

---

## Summary

**You have 2 videos:**
1. **New single snippet** → `/public/media/hero.mp4` (background, autoplay)
2. **Live performance** → Upload to YouTube, add ID in `/admin`

**File sizes:**
- Hero video: < 5MB (critical for performance)
- YouTube video: No limit (YouTube handles it)

**Formats:**
- MP4 (H.264) for hero video
- Any format for YouTube (they convert it)

**Next steps:**
1. Compress and upload hero video
2. Upload performance to YouTube
3. Add YouTube ID in admin
4. Test on desktop and mobile

**Videos will make the site come alive!** 🎥🎵
