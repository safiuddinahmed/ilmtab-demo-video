# IlmTab Professional Demo Videos

Industry-standard demo videos for IlmTab created with Remotion. Features dark mode design, glassmorphism effects, and modern animations.

## 🎬 Two Professional Videos

### 1. **Landscape** (1920x1080) - 48 seconds

- **Perfect for:** ProductHunt, YouTube, Website
- **Features:** All 7 IlmTab features
- **Style:** Cinematic, professional
- **Format:** Full HD landscape

### 2. **Portrait** (1080x1920) - 26 seconds

- **Perfect for:** TikTok, Instagram Reels, Stories
- **Features:** Top 5 features (fast-paced)
- **Style:** Quick cuts, social media optimized
- **Format:** Vertical video

## ✨ Professional Features

- ⚡ **Fast animations** (10-15 frame transitions)
- 🎨 **Dark mode design** from IlmTab website
- 💎 **Glassmorphism effects** (frosted glass)
- 🌟 **Particle fields** for depth
- 📊 **Animated statistics** counters
- 🎯 **Staggered text** animations
- 🌈 **Brand-accurate gradients** and colors
- 💫 **Spring physics** for natural movement

## 🚀 Quick Start

### Step 1: Preview Videos

```bash
npm start
```

This opens the Remotion Studio at `http://localhost:3000` where you can:

- **Select** either "IlmTab-Landscape" or "IlmTab-Portrait" from the dropdown
- **Preview** with live playback
- **Scrub** through the timeline
- **Test** animations in real-time

### Step 2: Render Landscape Video (ProductHunt/YouTube)

```bash
npm run render:landscape
```

Or manually:

```bash
npx remotion render src/index.ts IlmTab-Landscape out/ilmtab-landscape.mp4
```

**Output:** `out/ilmtab-landscape.mp4` (1920x1080, 48s)

### Step 3: Render Portrait Video (TikTok/Instagram)

```bash
npm run render:portrait
```

Or manually:

```bash
npx remotion render src/index.ts IlmTab-Portrait out/ilmtab-portrait.mp4
```

**Output:** `out/ilmtab-portrait.mp4` (1080x1920, 26s)

### Step 4: Render Both Videos

```bash
npm run render:all
```

This will render both landscape and portrait versions.

## 📁 Project Structure

```
ilmtab-demo-video/
├── src/
│   ├── index.ts                      # Entry point
│   ├── Root.tsx                      # Compositions (Landscape + Portrait)
│   ├── VideoLandscape.tsx            # Landscape composition (48s)
│   ├── VideoPortrait.tsx             # Portrait composition (26s)
│   ├── components/                   # Modern animation components
│   │   ├── ModernZoomPan.tsx        # Fast zoom with 3D effects
│   │   ├── GlassmorphicOverlay.tsx  # Frosted glass overlays
│   │   ├── StaggeredText.tsx        # Word-by-word animations
│   │   ├── ParticleField.tsx        # Floating particles
│   │   └── AnimatedCounter.tsx      # Number count-up animations
│   └── scenes/                       # Video scenes
│       ├── ModernTitleScene.tsx     # Title with particles
│       ├── ModernFeatureScene.tsx   # Feature showcase
│       ├── StatsScene.tsx           # Statistics display
│       └── ModernCTAScene.tsx       # Call to action
├── public/
│   └── images/                       # Screenshot images
└── out/                              # Rendered videos (created after render)
    ├── ilmtab-landscape.mp4
    └── ilmtab-portrait.mp4
```

## 🎨 Design System (from IlmTab Website)

### **Dark Mode Colors:**

```typescript
Background: linear-gradient(135deg,
  #0f0f23 0%,   // Deep navy
  #1a1a2e 25%,  // Dark blue
  #16213e 50%,  // Navy blue
  #0f3460 75%,  // Ocean blue
  #533483 100%  // Purple
)

Primary: #7c77c6    // Purple
Secondary: #ff77c6  // Pink
Text: #ffffff       // White
Glass: rgba(255, 255, 255, 0.08) with blur(24px)
```

### **Radial Overlays:**

- Purple glow at bottom-left: `rgba(120, 119, 198, 0.3)`
- Pink glow at top-right: `rgba(255, 119, 198, 0.15)`
- Blue glow at center: `rgba(120, 219, 255, 0.1)`

## ⚙️ Video Specifications

### Landscape (ProductHunt/YouTube)

| Aspect     | Details                                                   |
| ---------- | --------------------------------------------------------- |
| Resolution | 1920x1080 (Full HD)                                       |
| Duration   | 48 seconds (1440 frames)                                  |
| FPS        | 30                                                        |
| Scenes     | Title (3s) → 7 Features (5s each) → Stats (5s) → CTA (5s) |
| Best for   | ProductHunt, YouTube, Website embeds                      |

### Portrait (TikTok/Instagram)

| Aspect     | Details                                                   |
| ---------- | --------------------------------------------------------- |
| Resolution | 1080x1920 (9:16)                                          |
| Duration   | 26 seconds (780 frames)                                   |
| FPS        | 30                                                        |
| Scenes     | Title (2s) → 5 Features (3s each) → Stats (4s) → CTA (5s) |
| Best for   | TikTok, Instagram Reels, Stories                          |

## 🎯 Customization

### Change Animation Speed

Edit scene durations in `src/VideoLandscape.tsx` or `src/VideoPortrait.tsx`:

```typescript
const TITLE_DURATION = 90; // 3 seconds (change to 120 for 4s)
const FEATURE_DURATION = 150; // 5 seconds (change to 120 for 4s)
const STATS_DURATION = 150; // 5 seconds
const CTA_DURATION = 150; // 5 seconds
```

### Modify Text Content

Edit feature text in `VideoLandscape.tsx`:

```typescript
{
  image: 'images/QuranMode.png',
  text: 'Daily Quran verses with 159 translations', // Change this
  gradient: {start: '#16213e', end: '#533483'},
}
```

### Adjust Colors

Edit gradient colors for each scene:

```typescript
gradient: {start: '#16213e', end: '#533483'}, // Dark blue to purple
```

### Change Component Behavior

Modify animation components in `src/components/`:

- **ModernZoomPan.tsx** - Zoom speed, scale, rotation
- **GlassmorphicOverlay.tsx** - Blur amount, opacity
- **StaggeredText.tsx** - Stagger delay between words
- **ParticleField.tsx** - Particle count, speed, colors
- **AnimatedCounter.tsx** - Count-up speed, pulse effect

## 📤 Rendering Tips

### High Quality Render

```bash
npx remotion render src/index.ts IlmTab-Landscape out/landscape.mp4 --codec=h264 --crf=18
```

### Quick Preview Render

```bash
npx remotion render src/index.ts IlmTab-Landscape out/preview.mp4 --crf=28
```

### Render Specific Frame Range (Testing)

```bash
npx remotion render src/index.ts IlmTab-Landscape out/test.mp4 --frames=0-90
```

### Render as GIF

```bash
npx remotion render src/index.ts IlmTab-Portrait out/preview.gif --codec=gif
```

## 🔧 Package.json Scripts

Add these to your `package.json`:

```json
{
  "scripts": {
    "start": "remotion preview",
    "render:landscape": "remotion render src/index.ts IlmTab-Landscape out/ilmtab-landscape.mp4",
    "render:portrait": "remotion render src/index.ts IlmTab-Portrait out/ilmtab-portrait.mp4",
    "render:all": "npm run render:landscape && npm run render:portrait"
  }
}
```

## 💡 Animation Techniques Used

### 1. **Spring Physics**

Natural, bouncy animations with damping and stiffness controls.

### 2. **Staggered Entrance**

Elements appear sequentially, not all at once (word-by-word, element-by-element).

### 3. **Glassmorphism**

Frosted glass effect with `backdrop-filter: blur(24px)` and subtle transparency.

### 4. **3D Transforms**

Subtle `rotateX` and perspective for depth.

### 5. **Particle Systems**

Floating particles in background for premium feel.

### 6. **Color Gradients**

Smooth transitions between brand colors.

### 7. **Overshoot Animation**

Elements go slightly past target, then settle (more dynamic).

## 🎬 Inspiration

These videos are inspired by industry-leading product demos from:

- **Apple** - Clean, cinematic product reveals
- **Linear** - Smooth, fast-paced feature showcases
- **Figma** - Modern, dynamic launch videos
- **Stripe** - Professional, minimalist animations

## 📊 Performance

- **First render:** ~2-5 minutes (depends on CPU)
- **Subsequent renders:** ~1-3 minutes (with cache)
- **Preview:** Real-time at 30fps

## 🚀 Upload Guide

### ProductHunt

1. Use **Landscape** video (1920x1080)
2. Upload as primary demo video
3. Max duration: 60s ✅ (48s fits perfectly)

### YouTube

1. Use **Landscape** video
2. Add to product description
3. Create shorts version from **Portrait**

### TikTok / Instagram Reels

1. Use **Portrait** video (1080x1920)
2. Perfect 26s duration (optimal for engagement)
3. Add trending sound if desired

### Instagram Stories

1. Use **Portrait** video
2. Can be split into multiple story frames
3. Add swipe-up link if available

## 🎯 What Makes This Professional

✅ **Industry-standard animations** (10-15 frame transitions)  
✅ **Brand-accurate design** (matches IlmTab website perfectly)  
✅ **Glassmorphism** (modern frosted glass effects)  
✅ **Particle effects** (adds depth and premium feel)  
✅ **Fast-paced** (holds attention, modern style)  
✅ **Two formats** (landscape + portrait for all platforms)  
✅ **Optimized timing** (proven engagement metrics)  
✅ **Spring physics** (natural, bouncy movement)

---

**Ready to render?** Your professional demo videos are just one command away! 🚀

```bash
npm run render:all
```
