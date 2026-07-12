# Opticals — Premium Scroll-Animated Website Template for Optical Shops

A cinematic, scroll-animation-driven single-page website for optical / eyewear
shops. Built to be **rebranded for a new client in ~10 minutes** and hosted
**completely free** (Vercel, Netlify, or GitHub Pages).

**Stack:** Vite + vanilla JS · GSAP ScrollTrigger · Lenis smooth scroll · zero backend.

---

## Run it

```bash
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Customize for a new client (10-minute checklist)

Everything lives in **`site.config.js`** — no other file needs editing.

1. **Brand** — `shopName`, `tagline`, `logoMark`.
2. **Theme** — set `theme` to `"luxe"`, `"ivory"`, `"ocean"` or `"emerald"`.
   - Demo mode: keep `showThemeSwitcher: true` so the client can flip themes
     live from the floating picker. Set it to `false` before final delivery.
   - Want a fully custom palette? Duplicate a block in
     `src/styles/themes.css` and point `theme` at its name.
3. **Contact** — `whatsapp` (international format — every "Order" button and
   the floating bubble opens a pre-filled chat to this number), `phone`,
   `email`, `address`, `mapUrl`, `mapEmbedUrl` (Google Maps → Share → Embed a
   map → copy the `src` of the iframe), `hours`, `socials`.
4. **Hero** — headline lines, sub-text, CTA label.
5. **Products** — 8–10 items with `name`, `price` (₹), `tag`, `img`.
   Replace photos in `public/img/` (keep the same filenames, or update the
   `img` paths). Landscape ~1400px wide JPGs work best.
6. **Story / services / stats / testimonials / brands** — plain text edits.
7. **Footer credit** — `footer.credit` + `creditUrl` is *your* seller
   branding on every site you deliver.

> Demo photos are from Unsplash (free license). Replace them with the shop's
> own frame photography for the best result.

## Deploy free

### Vercel (recommended)
```bash
npm i -g vercel
vercel            # preview URL
vercel --prod     # production
```
Framework preset: **Vite** (auto-detected). Build `npm run build`, output `dist`.

### Netlify
Drag-and-drop the `dist/` folder at app.netlify.com, or connect the repo
(build `npm run build`, publish directory `dist`).

### GitHub Pages
```bash
npm run build
# push dist/ with any Pages action, or use the gh-pages package
```
If served from a sub-path (`user.github.io/repo`), set `base: "/repo/"` in a
`vite.config.js`.

## Structure

```
site.config.js        ← the ONLY file you edit per client
index.html            semantic markup, hydrated from config
src/main.js           config hydration + Lenis boot
src/animations.js     all GSAP ScrollTrigger scenes
src/theme.js          theme application + floating switcher
src/styles/           base.css · themes.css · sections.css
public/img/           photos (replace per client)
```

## Notes

- **Accessibility:** respects `prefers-reduced-motion` (all animation is
  skipped, content shown instantly).
- **Mobile:** pinned scenes degrade gracefully; the featured strip becomes a
  native swipe carousel.
- **No trademarks:** brand marquee names are fictional; replace with the
  real brands the shop carries.
