# AGENTS.md — Architecture & Conventions
## Scope

This repository contains a static, multi-page student portfolio website (`index.html` and `privacy.html`) for Akniet Barakhan (KBTU, SITE, Information Systems), supporting Kazakh (`kk`), Russian (`ru`), and English (`en`) without backend dependencies or tracking.

Rules for anyone (human or agent) modifying this project.

## Stack rules

- Vite + Tailwind CSS v4 + plain JavaScript ES modules. Do NOT introduce React,
  Vue, TypeScript, jQuery, or any UI framework.
- No backend, database, API keys, cookies, analytics, third-party tracking
  scripts, external CDNs, or web fonts (Google Fonts included). Icons are
  inline SVGs (Lucide geometry). Fonts are the system font stack.
- Multi-page build: `index.html` and `privacy.html` are registered as rollup
  inputs in `vite.config.js`. `npm run build` must produce a clean `dist/`.

## File layout

- `index.html` / `privacy.html` — page markup with inline English fallback text.
- `src/translations.js` — all UI text, exported as `en`, `ru`, `kk` plain
  objects. Never load translations with `fetch()`; they must ship inside the
  bundle so rendering never fails on static hosts or subpaths.
- `src/i18n.js` — language resolution (localStorage `lang` →
  `navigator.language` → `en`), DOM text/attribute swapping, `<html lang>`,
  `document.title`, meta description, `aria-pressed` on language buttons.
- `src/ui.js` — header behavior, scroll-spy, reveal-on-scroll.
- `src/subjects.js` — semester filter tabs for the subjects grid.
- `src/contact.js` — "copy e-mail" with fallback and `aria-live` status.
- `src/privacy.js` — entry point for `privacy.html`.
- `public/` — static assets only (`favicon.svg`, `images/profile.jpg`).

## i18n conventions

- Every translatable element uses `data-i18n="dotted.key"` and MUST contain the
  full English string inline (default fallback rule — page must never be blank).
- Attribute translations use `data-i18n-attr="attr:dot.key"` (e.g.
  `alt:home.photoAlt`).
- Translation keys are grouped per section: `nav.*`, `home.*`, `about.*`,
  `subjects.*`, `interests.*`, `books.*`, `music.*`, `achievements.*`,
  `projects.*`, `plans.*`, `contact.*`, `footer.*`, `privacy.*`, `meta.*`.
- Kazakh book titles stay in Kazakh inside `books.items` for all languages,
  with transliteration notes where provided.

## Content rules

- Only real, verified facts about Akniet Barakhan. Never invent courses,
  projects, achievements, or placeholder ("Lorem ipsum") text.
- Never include student ID, phone number, home address, or grades.
- External links use `target="_blank" rel="noopener noreferrer"`.

## Style / a11y conventions

- Light, clean aesthetic: teal/emerald accents on slate neutrals. Do not use
  purple/indigo.
- 8px spacing scale, rounded-2xl cards, soft shadows, subtle hover transitions.
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`; one
  `h1` per page; skip-to-content link; visible focus rings; contrast >= 4.5:1.
- Respect `prefers-reduced-motion` (handled in `src/tailwind.css`).
- Responsive at 360 / 768 / 1440 px; burger menu below 768px with
  `aria-label` and `aria-expanded`.
- Interactive state must be exposed to AT: `aria-pressed` on filter tabs and
  language buttons, `aria-live="polite"` for copy-e-mail feedback.

## Acceptance criteria

1. `npm run build` succeeds and `dist/` contains both pages plus assets.
2. All three languages render complete content; switching language updates the
   page instantly, without reload, preserving scroll and URL hash.
3. With JavaScript disabled or before it loads, the English content is fully
   visible.
4. The semester filter shows/hides the correct courses and updates
   `aria-pressed`.
5. No cookies, trackers, external network requests (fonts, CDNs, analytics), or
   console errors.
