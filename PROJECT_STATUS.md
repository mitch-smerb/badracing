# 🏎️ BAD RACING WEBSITE - PROJECT STATUS

**Last Updated**: October 10, 2025
**Current Status**: 95% Complete - Awaiting 3 Images

---

## ✅ COMPLETED WORK

### Website Features (100% Done)
- ✅ Five lights splash screen (splash.html) - COTA single-row configuration
- ✅ Fade to black transition to main site
- ✅ Vertical BAD branding with gradient effect
- ✅ Austin Hot Takes section with image placeholders
- ✅ Four blog posts with curated photography
- ✅ Dream/Roscoe tribute blog (calls user "Dad")
- ✅ Scroll down arrow animation on homepage
- ✅ All CSS styling and responsive design
- ✅ Photo enhancement filters applied

### Blog Posts
1. **Bandwagon Defense** (`blog-bandwagon.html`) - Hero photo integrated
2. **Fashion Commentary** (`blog-fashion.html`) - 3 photos of Bowen in Ferrari gear
3. **Dining Guide** (`blog-dining.html`) - Complete
4. **Roscoe Tribute** (`blog-roscoe.html`) - Dream narrates, hero is IMG_4454.PNG (Dream in car)

### Infrastructure
- ✅ Unsplash MCP server installed at `/tmp/unsplash-mcp-server`
- ✅ MCP configured with API key: `vdcjq0uBAMdQhBdWRfwFU2oYcD4KCFkd6eQDkUHttGA`
- ✅ MCP server added to Claude Code user config (scope: user)
- ✅ UV package manager installed at `~/.local/bin/uv`

---

## 🚧 CURRENT TASK: Source 3 Austin Hot Takes Images

### Image 1: Ferrari Flag 🐎
**Filename**: `ferrari-flag.jpg`
**Save to**: `/Users/mitchelljacobs/Desktop/Austin FI/photos/`
**Search terms**: "Ferrari prancing horse flag F1", "tifosi flag", "Ferrari flag waving"
**What to look for**: Red flag with yellow prancing horse, Ferrari fans, COTA atmosphere

### Image 2: Max Verstappen Red Bull Car 🏎️
**Filename**: `verstappen-redbull.jpg`
**Save to**: `/Users/mitchelljacobs/Desktop/Austin FI/photos/`
**Search terms**: "Max Verstappen Red Bull F1 car", "Red Bull RB20", "Red Bull racing blue livery"
**What to look for**: Blue Red Bull car, action shot, motion blur, Verstappen driving

### Image 3: Norris vs Piastri Face-Off 🥊
**Filename**: `norris-piastri-faceoff.jpg`
**Save to**: `/Users/mitchelljacobs/Desktop/Austin FI/photos/`
**Method**: **REQUIRES AI GENERATION** (no stock photos exist)
**Prompt for ChatGPT/DALL-E**:
```
Create a UFC-style face-off image featuring Lando Norris and Oscar Piastri
from McLaren F1 team. They should be facing each other intensely like UFC
fighters at a weigh-in. McLaren papaya orange lighting. Dramatic, competitive
mood. Photorealistic F1 drivers portrait style.
```

---

## 🔧 TECHNICAL NOTES

### Unsplash MCP Configuration
- **Server Path**: `/tmp/unsplash-mcp-server/`
- **Command**: `~/.local/bin/uv run --with fastmcp fastmcp run /tmp/unsplash-mcp-server/server.py`
- **Scope**: user (global across all Claude Code projects)
- **Status**: ✓ Connected (verified with `claude mcp list`)

### Available MCP Tools (After Restart)
Once Claude Code restarts, the following Unsplash MCP tools will be available:
- `unsplash_search_images` - Search for images by keyword
- `unsplash_get_image_details` - Get metadata for specific images
- `unsplash_download_image` - Download images directly

### Image Placeholder Code Location
File: `main.html`
Lines: ~240-340 (Austin Hot Takes section)
Current state: Colored placeholder divs with "SAVE IMAGE" instructions

---

## 📋 NEXT STEPS (After Claude Code Restart)

1. **Use Unsplash MCP to search for Ferrari flag image**
   - Search: "Ferrari F1 flag prancing horse"
   - Download best match as `ferrari-flag.jpg`

2. **Use Unsplash MCP to search for Verstappen Red Bull car**
   - Search: "Red Bull F1 car Max Verstappen"
   - Download best match as `verstappen-redbull.jpg`

3. **Guide user to generate Norris vs Piastri image**
   - User needs to use ChatGPT (free) or other AI generator
   - Provide exact prompt from above
   - User downloads and saves as `norris-piastri-faceoff.jpg`

4. **Replace placeholder divs in main.html with actual `<img>` tags**
   - Update HTML to point to the downloaded images
   - Remove placeholder styling
   - Add proper alt text

5. **Final testing**
   - Verify all images load correctly
   - Check responsive behavior
   - Test splash screen flow

---

## 📁 KEY FILE LOCATIONS

### Website Files
- Entry point: `/Users/mitchelljacobs/Desktop/Austin FI/index.html` (redirects to splash)
- Splash screen: `/Users/mitchelljacobs/Desktop/Austin FI/splash.html`
- Main site: `/Users/mitchelljacobs/Desktop/Austin FI/main.html`
- Styling: `/Users/mitchelljacobs/Desktop/Austin FI/styles.css`
- Photos directory: `/Users/mitchelljacobs/Desktop/Austin FI/photos/`

### Documentation
- Image sourcing guide: `/Users/mitchelljacobs/Desktop/Austin FI/HOW_TO_SOURCE_IMAGES.md`
- Photo curation plan: `/Users/mitchelljacobs/Desktop/Austin FI/PHOTO_CURATION_PLAN.md`
- This status file: `/Users/mitchelljacobs/Desktop/Austin FI/PROJECT_STATUS.md`

### Blog Posts
- `/Users/mitchelljacobs/Desktop/Austin FI/blog-bandwagon.html`
- `/Users/mitchelljacobs/Desktop/Austin FI/blog-fashion.html`
- `/Users/mitchelljacobs/Desktop/Austin FI/blog-dining.html`
- `/Users/mitchelljacobs/Desktop/Austin FI/blog-roscoe.html`

---

## 🎯 PROJECT GOALS (Original Vision)

- Create F1-styled travel website for father-son Austin GP 2025 trip
- Showcase BAD Racing (Bowen And Dad) branding
- Feature Austin Hot Takes storylines (McLaren civil war, Ferrari redemption, Verstappen dominance)
- Integrate professional photography from 2024 trip
- Authentic F1 design elements (Titillium Web font, starting lights, race aesthetic)
- Blog posts defending bandwagon fandom, celebrating fashion, reviewing dining, honoring Roscoe

---

## 💡 USER PREFERENCES & NOTES

- Bowen is Ferrari fan (tifosi loyalty)
- User (Dad) is McLaren bandwagon fan
- Dream the dog calls user "Dad" in blog
- COTA has single row of 5 lights (not double row)
- Splash screen should fade directly to main site (no redundant reveal)
- BAD branding should be vertical with gradient effect
- Photos need subtle enhancement (not over-processed)

---

## ✅ READY TO RESUME

When Claude Code restarts:
1. Navigate to: `cd "/Users/mitchelljacobs/Desktop/Austin FI"`
2. Say "ready" or "let's source the images"
3. Claude will use Unsplash MCP to search and download images
4. Final integration and testing

**Estimated Time to Completion**: 15-30 minutes (depending on image selection)

---

**🏁 We're almost there! Just 3 images away from launch!**
