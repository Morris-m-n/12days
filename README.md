# The 12 Days of Us

A static site: open `index.html` through any static host (GitHub Pages, Netlify, Vercel). No build step.

## Make it yours (about 15 minutes)

1. **Words** — everything she reads is in `js/content.js`: letters, captions, quiz answers, gifts, the 100 reasons, your signature.
2. **Quiz** — the questions marked `✎` in `content.js` need the real answers. `answer` counts from 0.
3. **Photos** — drop JPG/WebP files (about 1200 px wide) into `assets/photos/`:
   - `anniversary.jpg`
   - `memory-1.jpg` … `memory-6.jpg`
   Missing photos show a soft heart placeholder, never a broken image.
4. **Playlist (optional)** — paste your Spotify playlist link into `playlistUrl` on day 4.

## Test any day before it arrives

- `yoursite.com/?preview=2026-12-25` (or `?preview=20`)
- or add `#preview-25` to the address; `#preview-off` turns it off.

A small yellow "Preview" badge shows while preview is on. She will never see it.

Unlocking uses her phone's local date. Progress (opened gifts, found reasons, ticked adventures, redeemed coupons) is saved in her browser.

## Deploy

- **Netlify**: drag this folder onto app.netlify.com/drop.
- **GitHub Pages**: push the folder to a repo, Settings → Pages → deploy from main.
- **Vercel**: `vercel` in this folder, or import the repo.
