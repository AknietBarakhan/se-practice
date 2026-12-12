# Akniet Barakhan — Personal Portfolio

A fast, static, trilingual (Kazakh / Russian / English) personal portfolio website
built with Vite, Tailwind CSS and plain JavaScript. No backend, no database, no
API keys, no cookies, no trackers, no external CDNs.

## Pages

- `index.html` — main portfolio (home, about, completed subjects with semester
  filter, interests, books, music, achievements, projects, plans, contact).
- `privacy.html` — short privacy statement.

## Tech

- Vite (multi-page build: `index.html` + `privacy.html`)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Plain JavaScript ES modules (`src/`)
- Lucide icons inlined as SVG (no icon package, no CDN)
- System font stack only

## Local development

```bash
npm install
npm run dev      # start the dev server
```

## Production build

```bash
npm run build    # outputs a clean static site to dist/
npm run preview  # preview the production build locally
```

## Deployment

The build output in `dist/` is fully static — deploy it anywhere that serves
files over HTTPS:

1. Run `npm run build`.
2. Upload the contents of `dist/` to your host (GitHub Pages, Netlify, Vercel,
   Cloudflare Pages, or any static web server).
3. For GitHub Pages, either publish `dist/` to the `gh-pages` branch or set the
   Pages source to GitHub Actions and run `npm run build` before deploying.

No environment variables or server configuration are required.

## Internationalization

All translations live in `src/translations.js` as exported objects
(`en`, `ru`, `kk`). Every `data-i18n` element contains full English fallback
text inline, so content is never blank before JavaScript runs. The chosen
language is saved in `localStorage` under the key `lang` (wrapped in
try/catch). Nothing else is stored.

## License

© 2026 Akniet Barakhan. All rights reserved. Content (texts, photo, links,
course and project descriptions) may not be copied or redistributed without
permission. The code is provided as-is for demonstration purposes.
