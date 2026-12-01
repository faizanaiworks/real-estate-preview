# Aurelia Developments — Real-Estate Website Template

A premium, fully animated website template for real-estate developers.
**Pure HTML/CSS/JavaScript — no build step, no paid services, free to host on GitHub Pages.**

## What's inside
- **Hero** with auto-playing background video (playlist supported), animated headline, live counters and an optional **3D skyline** (Three.js)
- **Compact, unlimited portfolio**: swipe/drag rail + filters + a full-screen gallery overlay with search, status filter and "Load more". Add 10, 50 or 200 projects — the page never gets longer
- Project lightbox with image/video slider, facts, features and enquiry buttons
- **Chatbot (Aria)** with FAQ answers, project cards and lead capture (name → phone → interest) — no API key required
- Services, animated process timeline, amenities, **floor-plan explorer** (drawn from data), showreel modal, location map, testimonials, team, FAQ, contact form with WhatsApp hand-off
- Custom cursor, magnetic buttons, scroll-reveal, parallax, scroll-progress bar, preloader, mobile menu, `prefers-reduced-motion` support, SEO meta tags

## Publish on GitHub Pages (free)
1. Create a new repository on GitHub and upload **all files in this folder** (keep the folder structure).
2. Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
3. After about a minute your site is live at `https://<username>.github.io/<repo>/`.
4. Custom domain: Settings → Pages → *Custom domain*.

## Rebrand it for a client (30 minutes)
| What | Where |
|---|---|
| Name, logo, colours, hero text/video, stats, services, FAQ, contact, social, chatbot answers | `data/site.config.js` |
| Portfolio projects (add unlimited) | `data/projects.js` — or generate blocks with `tools/add-project.html` |
| Images / videos | replace files in `assets/img/` and `assets/video/` (keep names or update the paths) |
| Logo image | set `brand.logoImage` to e.g. `assets/img/logo.svg` |
| Fonts | `<link>` in `index.html` + `--serif` / `--sans` in `assets/css/style.css` |

**All sample content (names, numbers, prices, contact details, images) is placeholder.** Replace it with the client's real, verified information. The sample project images are generated illustrations; the hero video is a sample clip.

### Capture leads (free options)
Leads from the contact form and chatbot are always stored in the visitor's browser (`localStorage`) and can be forwarded by setting `leadEndpoint` in `site.config.js` to a **Formspree**, **Google Apps Script**, **Make/Zapier** or any webhook URL (JSON POST). The WhatsApp button uses `contact.whatsapp`.

### Make the chatbot smarter
Edit `chatbot.intents` in `site.config.js` (keywords → reply → quick-reply chips; `lead:true` starts lead capture, `jump:"#section"` scrolls). To connect a real AI model later, call your own backend from `assets/js/chatbot.js` inside `reply()` — never put API keys in front-end code.

### 3D hero
`assets/js/hero3d.js` loads Three.js from the jsDelivr CDN. For fully offline/self-hosted use, download `three.module.min.js` (npm `three`, `build/` folder) into `vendor/three.module.min.js` — it is tried first. Set `hero.enable3D:false` to disable. If WebGL is unavailable the site keeps the video background.

### Video tips
Keep the hero video short (6–15 s), 1280×720, H.264, **muted**, under ~3 MB: `ffmpeg -i in.mp4 -an -vf scale=1280:-2 -crf 28 -preset slow -movflags +faststart hero.mp4`. Browsers only autoplay muted videos.

## Test locally
Open `index.html` directly, or run `python3 -m http.server` in this folder and visit `http://localhost:8000` (needed for the 3D module).

## Credits & licence
Fonts: Cormorant Garamond, Inter (Google Fonts, OFL). 3D: Three.js (MIT). Map: OpenStreetMap contributors. Template code © you — sell and customise freely.

---
## اردو میں مختصر ہدایات
1. اس فولڈر کی تمام فائلیں GitHub پر نئی ریپوزٹری میں اپلوڈ کریں۔
2. Settings ← Pages ← Branch: `main` ← Save۔ ایک منٹ میں ویب سائٹ لائیو ہو جائے گی۔
3. کلائنٹ کے مطابق تبدیلی کے لیے صرف `data/site.config.js` (نام، لوگو، رنگ، رابطہ، چیٹ بوٹ) اور `data/projects.js` (پورٹ فولیو) میں ڈیٹا بدلیں۔ نیا پروجیکٹ ایڈ کرنے کے لیے `tools/add-project.html` کھولیں، فارم بھریں اور بلاک کاپی کر کے `projects.js` میں پیسٹ کریں۔
4. تمام نام، قیمتیں، فون نمبر اور تصاویر نمونہ (sample) ہیں — بیچنے سے پہلے اصل اور درست معلومات ڈالیں۔
