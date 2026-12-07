# vpvg.com

The website for **VPV Group (VPVG)**, an independent holding company that builds and runs focused software brands.

Live at **https://vpvg.com**. Hosted free on GitHub Pages.

## What's here

| File | What it is |
|---|---|
| `index.html` | The page: markup and styles for the site, the laptop desktop and the phone view |
| `app.js` | Everything interactive: apps, dock, windows, browser, terminal, widgets. Loaded right after the page first paints |
| `fonts/` | Geist and Geist Mono (Latin, variable weight), self-hosted |
| `laptop-frame.svg` | MacBook frame around the desktop (vector) |
| `wallpaper-forest.avif` / `.webp` (1920 wide), `wallpaper-forest-1280.*`, `wallpaper-forest-portrait.*`, `wallpaper-forest-portrait-680.*` | Default wallpaper (photo by Shutter Speed on Unsplash): full size, a 1280-wide copy for standard screens, and a portrait crop for phones (680 wide for screens up to 1.75x, 800 wide above that). `wallpaper-forest.jpg` is the original and the fallback; `wallpaper-forest-thumb.jpg` is the Control Center thumbnail |
| `qr-substack.png` | QR code on the desktop's To Do widget |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` | Browser, home screen and app icons |
| `og-image.png` | 1200×630 preview image for links shared on LinkedIn, Slack, iMessage and X |
| `site.webmanifest` | App name and icons for "Add to Home Screen" |
| `robots.txt` | Allows every search engine and AI crawler, and points to the sitemap |
| `sitemap.xml` | Pages for search engines |
| `llms.txt` | Short Markdown guide to VPVG for AI assistants ([llmstxt.org](https://llmstxt.org)) |
| `llms-full.txt` | Every document on the site in one Markdown file, for AI assistants |
| `404.html` | Sends unknown URLs back to the home page |
| `CNAME` | Custom domain (`vpvg.com`) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

There is no build step and nothing to install.

## Publish on GitHub Pages

1. Create a **public** repository (for example `vpv-group/vpvg.com`) and upload everything in this folder to the root of the `main` branch. GitHub Pages is free for public repositories; private repositories need a paid plan.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. Under **Custom domain**, enter `vpvg.com` and save. The `CNAME` file already contains it.
4. At your DNS provider, point the domain at GitHub Pages:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `vpv-group.github.io` (your GitHub username or org + `.github.io`) |

5. When the DNS check passes, tick **Enforce HTTPS**. The certificate is free and renews itself.
6. Optional but recommended: verify the domain under your GitHub account or org (**Settings → Pages → Verified domains**) so nobody else can claim it.

DNS changes can take up to a day to spread.

## After it's live

- **Hire form.** The form posts to Salesforce Web-to-Lead (your Slack CRM leads channel) and Salesforce sends visitors back to `https://vpvg.com/#form-success`, which opens a "received" message. In the Google reCAPTCHA admin for the site key used by the form, make sure `vpvg.com` is in the domain list. Send one test inquiry and check that it appears in Slack.
- **System status.** The footer, account menu, About window and the terminal's `status` command read `https://status.vpvg.com/api/v1/summary`. Check that the footer shows "All systems normal" in green.
- **Weather widget.** Shows the visitor's own city: GeoJS finds it from their IP address, then the US National Weather Service (US) or MET Norway (elsewhere) gives the conditions. It falls back to Nashville when the city can't be found. All three are free with no key; MET Norway asks for the credit in the About window.
- **Search.** Add the site to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), then submit `https://vpvg.com/sitemap.xml`.
- **Link previews.** Paste `https://vpvg.com` into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to check the preview card.

## Editing

The page lives in `index.html` and its scripts in `app.js`. Commit a change to `main` and GitHub Pages republishes in about a minute.

**When you change `app.js`, also change the `?v=` value where `index.html` loads it** (search for `app.js?v=`). Any new value works. Otherwise visitors can get the new page with yesterday's script from their browser cache.

- Page copy: the `site-hero`, `site-newsletter` and `site-footer` sections.
- Brand apps: the `brands` object and `bodyRenderers` (in `app.js`).
- Files app documents (media kit, careers, privacy, terms): the `fileTexts` object (in `app.js`).
- Terminal commands: `terminalCommands` and `runCommand` (in `app.js`).
- Vincent's headshots and bio downloads: the `media-kit/` folder. Edit `media-kit/vincent-phamvan-bio.md` or replace a `-2000.jpg` headshot, then run `python3 scripts/build-media-kit.py` to rebuild the smaller sizes, the WebP and PNG copies, the bio's .docx and .pdf, and the zip, and commit the results. Copy the new bio text into `fileTexts['/brand-kit/media-kit/vincent-phamvan-bio.md']` in `app.js` too. The Files app lists them through `MEDIA_KIT` (in `app.js`).

Site icons: `favicon.svg`, `favicon.ico` (16/32/48), `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` (180, square: iOS rounds it), `icon-192.png` and `icon-512.png` (rounded, transparent corners) and `icon-maskable-512.png` (square with padding, for Android). If you replace them, bump the `?v=` on the icon links in `index.html` and `404.html` so browsers drop the cached ones.

If you change the company description, update the `<meta name="description">`, the Open Graph tags, the JSON-LD block in `<head>`, and `llms.txt` / `llms-full.txt` to match.

## Contact

hi@vpvg.com

© VPV Group, LLC. All rights reserved.

## Latest Post widget

The desktop's **Latest Post** widget shows the newest post on Vincent's Substack, with no setup or
API key. Substack's feed has no CORS headers, so the page reads it through
[rss2json](https://rss2json.com) (free tier, no key; it caches feeds for about an hour). The widget
first shows `posts.json`, and keeps it if rss2json fails. While that is still the newest post it
uses the self-hosted cover `news-cover.webp`; a newer post's cover comes from Substack's image CDN
at thumbnail size. To refresh the fallback, run `node scripts/update-posts.mjs` (Node 18+) and
commit `posts.json` and `news-cover.webp`; Substack refuses GitHub Actions runners, so this can't be
scheduled there. Clicking the widget opens the post in the laptop's browser. Post pages can't load
in frames, so the browser shows Substack's embeddable card (`/embed/p/<slug>`) while the address
bar keeps the post's real URL.

## Scroll intro

On laptop-sized screens the page opens with the desktop wallpaper filling the window, two lines of
text over it and a "Scroll down" cue. Scrolling dims the picture, fades the lines, then zooms out
to the laptop while the menu bar, dock and widgets fade in like macOS starting up, finishing just
before the laptop lands (after Apple's Liquid Retina XDR page). It is the real laptop scaled up,
not a second image: `.xdr` in `index.html` is a tall wrapper, `.xdr-stage` sticks to the top, and
the inline script right after the markup sets the scale before first paint and updates everything
on scroll. The `<head>` script turns it on (`html.xdr-js`) only at 768px and wider, without reduced
motion, and not when returning from the Hire form; otherwise the page is as before. Once the laptop lands it stays pinned
while the page scrolls on: a pause, the welcome tour (Dock, Spotlight, the Substack widgets) one
step per stretch of scrolling, then time to try the laptop with the "This laptop really works"
tooltip at the pointer. Using the laptop or opening an app ends the tour for the visit. Before the
laptop lands, a click on it skips to the first tour step. The script reports each phase as
`window.vpvIntro` and a `vpv-intro` event, which the tour and tooltip in app.js follow. Code that
brings the laptop into view scrolls to `laptopTop()` (app.js), the end of the pinned part, rather
than to the top of the page.

The laptop frame is `laptop-frame.svg` (referenced with `?v=` in the CSS; bump it when the file
changes). The display area in `.macbook .screen` must match the frame: the 14-inch panel's
proportions, with a black border and the lid's bottom bar drawn under it.

## Laptop windows

- **Brand links:** the Brands menu (Future.dev, Meet Dream) and the footer's Brands column open that brand's app on the laptop (a sheet on phones). Apps for brands with a live site have a **Website** button that loads it in the laptop browser. Vyten has no app, so it still opens its page in the browser.
- **Substack window:** Substack links (the Latest Post widget, Resources → Substack, the browser's Substack bookmark) always open in a browser window of their own, separate from the main browser, so each keeps its own size. A post opens at Substack's post card size (550px wide), clipped so the card sits on the window's dark or light background without Substack's white border. The subscribe page opens at the signup embed's size. Other sites keep the main browser's full size.
- **Laptop colour:** space black in the dark theme (`laptop-frame.svg`), silver in the light theme (`laptop-frame-light.svg`).
- **Header over the pinned laptop:** transparent once the laptop has landed, so the backdrop and glow run up behind it; past the laptop it turns solid again with its bottom line.

- App windows and the browser size themselves from the laptop screen's layout size, so they always open inside the screen, even mid-intro when the laptop is zoomed in. If the screen shrinks they shrink and move back inside it.
- Full screen: the green button fills the whole laptop screen, over the menu bar and Dock, and shows a "press Esc" notice. Press Esc, or move the pointer to the top edge to slide the menu bar and toolbar down and click green again, to leave full screen.
- The browser follows real Chrome's dark theme: the + button sits after the last tab, the address bar shows a short address ("vpvg.com") until it is clicked, and bookmarks are in the ⋮ menu.
- Show Desktop: click an empty spot on the wallpaper and every open window slides to the nearer side edge, leaving a thin grey sliver, while the widgets come forward in full colour. Whenever windows are on screen the widgets are faded and monochrome, as in macOS. Click the wallpaper or a sliver again, or open anything, to bring the windows back.
