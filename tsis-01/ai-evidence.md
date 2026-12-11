# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Bolt.new |
| Date | 2026-12-11|
| Context given (files, requirements, constraints) | Full Iteration 2 specification: Vite + Tailwind CSS + plain ES modules, index.html + privacy.html, KK/RU/EN translations, 10 sections, no backend/CDNs/forms. |

### Prompt

```text
Build a dynamic, modern personal portfolio website for a university student. Follow these requirements strictly.

STACK AND ARCHITECTURE
- Vite + Tailwind CSS + plain JavaScript. No React, Vue or TypeScript, no UI component library.
- Multi-page Vite build with two pages: index.html (main portfolio with smooth section navigation and interactive tabs/modals) and privacy.html. npm run build must produce a fully static dist/ folder.
- No backend, no database, no API keys, no cookies, no third-party tracking scripts, no external CDNs, no Google Fonts. Use a system font stack only.
- Icons: Lucide icons rendered as crisp inline SVGs.

LANGUAGES & RELIABLE RENDERING (CRITICAL)
- Three complete languages: Kazakh (kk), Russian (ru), and English (en).
- Default Fallback Rule: Every HTML element with data-i18n="key" MUST contain the full English text directly inside the HTML tag by default so the page is NEVER blank even before JavaScript loads.
- Store translations in src/translations.js (as exported JS objects kk, ru, en).
- src/i18n.js checks localStorage.getItem("lang"), falls back to navigator.language (kk, ru, or en), or defaults to en.
- Header language switcher with three buttons (KK / RU / EN) on both pages.

SECTIONS AND EXACT CONTENT
index.html sections in this exact order with matching IDs: home, about, subjects, interests, books, music, achievements, projects, plans, contact.
- Name: Akniet Barakhan
- University: Kazakh-British Technical University (KBTU), Faculty: SITE, Major: Information Systems; High School: Lyceum No. 39
- Completed Subjects: 24 KBTU courses across 2024-2027 with interactive semester filter
- Interests & Hobbies: Reading Kazakh literature and books, aerostretching, working out, hiking in the mountains, driving a car
- Favorite Books: Ақ Боз Үй (Smagul Elubay), Қаныш және Ғылыми майдан (Otbasy Khrestomatiyasy), Гауһар тас (Dulat Isabekov), Атау кере (Oralkhan Bokey)
- Favorite Music (with YouTube links): BESTie - Love Options, Charlie Puth - We Don't Talk Anymore, Нұржан Керменбаев - Бақытты бол, Sadraddin, Andro - Радость
- Achievements: UNT 126 points, English B1 self-taught
- Projects: NASA-NeoWs-Near-Earth-Objects, Smart Study Web App, Analysis-of-popular-Roblox-games
- Future Plans: Career driven by own will, Master's degree at a business school abroad (China, Italy, USA)
- Contact: barahanakniet@gmail.com (mailto + Copy e-mail button with aria-live), GitHub (AknietBarakhan), LinkedIn (akniet-barakhan-687b40416). No form.
```

### Response

```text
I'll build this static portfolio site step by step: set up Vite + Tailwind, write the three-language translations, then the two pages, scripts, and docs.

The portfolio site is built and the production build passes cleanly.

**What you have now:**
- **Main page** with all 10 sections in order — home, about, completed subjects, interests, books, music, achievements, projects, plans, contact — using only your real facts. Every subject card shows its course code, title, and a one-line description; the semester filter tabs (All + 5 semesters) show/hide courses instantly.
- **Three languages** (Kazakh, Russian, English) with a KK/RU/EN switcher in the header of both pages. Switching is instant, keeps your scroll position, remembers your choice for next visit, and the English text is baked into the page itself so nothing is ever blank.
- **Interactive touches:** music cards open the tracks on YouTube, project cards show tech-stack badges and GitHub links, the "Copy e-mail" button shows a confirmation message, the sticky nav highlights the section you're reading, and content fades in softly as you scroll (disabled for people who prefer reduced motion).
- **Privacy page** explaining that nothing is collected — only your chosen language is saved.
- Fully responsive with a burger menu on mobile, keyboard-friendly focus rings, and skip-to-content link. No cookies, trackers, or external services anywhere.

**One note:** there's no real profile photo yet, so the home page currently shows a styled "AB" avatar placeholder. When you have a photo, it can be added at the reserved spot and it will pick up automatically.

README.md and AGENTS.md are included with development, build, and deployment instructions.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->
Bolt.new generated a clean modular vanilla JS structure with full English fallback text in HTML, inline Lucide SVGs, a working semester filter, and KK/RU/EN dictionaries. However, when running locally, Tailwind styles were unapplied because `src/main.js` missed the CSS import, and third-party `bolt.new` Open Graph meta tags were injected into `<head>`.
---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Google Gemini |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | `site/src/main.js`, `site/package.json` (`@tailwindcss/vite` ^4.3.5, `vite` ^5.4.2), `site/index.html`, and screenshot showing unstyled raw HTML on localhost. |

### Prompt

```text
import { initI18n } from './i18n.js'
import { initPage } from './ui.js'
import { setupSubjectFilter } from './subjects.js'
import { setupCopyEmail } from './contact.js'

initI18n()
initPage()
setupSubjectFilter()
setupCopyEmail()
{
  "name": "vite-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.3.5",
    "tailwindcss": "^4.3.5",
    "vite": "^5.4.2"
  }
}
```

### Response

```text
Вот и вся причина! В src/main.js вообще нет импорта CSS-файла, поэтому Vite просто не загружает Tailwind.

Сделай 3 простых шага:
Шаг 1. Проверь или создай файл src/style.css с @import "tailwindcss";
Шаг 2. Добавь import './style.css' самой первой строчкой в src/main.js.
Шаг 3. Проверь vite.config.js с плагином @tailwindcss/vite и rollupOptions.input для index.html и privacy.html.
Также в index.html внутри <head> удали 3 строчки от Bolt.new (og:image, twitter:card, twitter:image), чтобы не нарушать требование об отсутствии сторонних ссылок.
```

### My evaluation

<!-- Write below this line -->
Exact root-cause diagnosis. Adding `import './style.css'` to `site/src/main.js` immediately compiled all Tailwind v4 utility classes, and removing the `bolt.new` Open Graph meta tags ensured zero external URLs in `<head>`.
---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Google Gemini |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Initial Bolt.new prompt |

### Prompt

```text
The initial generated preview renders blank because the external translation JSON files are not loading properly, and I also need to add missing personal content to the specification:
1. Completed KBTU subjects (24 courses across semesters from 2024–2025 to 2026–2027) with an interactive semester filter.
2. Favorite Kazakh literature books: "Ақ Боз Үй" (Smagul Elubay), "Қаныш және Ғылыми майдан" (Otbasy Khrestomatiyasy), "Гауһар тас" (Dulat Isabekov), and "Атау кере" (Oralkhan Bokey).
3. Favorite music tracks with direct YouTube links: BESTie — Love Options, Charlie Puth — We Don't Talk Anymore (feat. Selena Gomez), Нұржан Керменбаев — Бақытты бол, and Sadraddin, Andro — Радость.
4. LinkedIn profile link: https://linkedin.com

Please refine my initial prompt into a complete Iteration 2 specification that fixes the blank-screen rendering issue and includes all new sections, interactive filters, and strict static-build constraints.
```

### Response

```text
Я вижу по скриншоту, почему первый промпт не сработал: ты попросила строгий data-i18n="key" без повторения текста в HTML, и генератор не подгрузил JSON или не связал скрипты, оставив теги пустыми. В новом промпте мы исправим это архитектурно: сделаем так, чтобы английский текст сразу лежал внутри HTML по умолчанию (тогда страница никогда не будет пустой!), а переключение языков через JS подменяло его мгновенно и надежно.

[... refined specification prompt generated for Iteration 2 with 10 sections, semester filter, 24 KBTU subjects, books, YouTube links, LinkedIn, and JS translation modules ...]
```

### My evaluation

<!-- Write below this line -->
The assistant correctly diagnosed why the first prompt produced blank screens (async JSON fetch failure with empty HTML elements) and structured a complete Iteration 2 specification incorporating all 24 transcript subjects, Kazakh books, YouTube music links, and my LinkedIn profile. I reviewed all course codes and links before using the refined specification.
---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Google Gemini |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Live deployment URL (`https://vercel.app`), mobile Safari user testing feedback (hero section vertical jitter on initial load), and Google PageSpeed Insights screenshots (Mobile & Desktop: Performance 75, Accessibility 100, Best Practices 100, SEO 100). |

### Prompt

```text
During manual user testing on an iPhone in mobile Safari at vercel.app, the tester reported that when the site first opens, the initial hero screen jitters slightly up and down until they scroll past it, while all other sections, language switches (KK/RU), and links work smoothly. What causes this mobile viewport jitter and how can I fix it?
```

### Response

```text
То, что заметил твой тестировщик на iPhone Safari («первая начальная страница дергается вверх-вниз при открытии, а при прокрутке вниз перестаёт») — это классическая и реальная мобильная проблема с min-h-[calc(100svh-4rem)] и высотой viewport в iOS Safari при появлении/скрытии нижней адресной строки.
Как быстро починить это дёрганье за 1 минуту:
1. Открой site/index.html и найди секцию #home.
2. Замени min-h-[calc(100svh-4rem)] на стабильный отступ (py-24 sm:py-32), чтобы высота первого экрана не пересчитывалась при движении адресной строки Safari.
3. Пересобери (npm run build) и обнови деплой на Vercel
```

### My evaluation

<!-- Write below this line -->
The assistant connected the classmate's real mobile Safari observation directly to dynamic viewport height recalculation (100svh) on #home. Replacing it with fixed vertical padding (py-24 sm:py-32) and documenting both the manual user test and real PageSpeed Insights scores (100 Accessibility, 100 Best Practices, 100 SEO, 75 Performance) grounded §7.3 and §7.4 in verified evidence.
---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Google Gemini |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Full source code of site/src/ui.js and rendered DOM of site/index.html after code review identified a layout jump in setupHeader() |

### Prompt

```text
Please refactor setupHeader() in site/src/ui.js to eliminate the body.pt-16 layout shift loop caused by the zero-height scroll sentinel, and ensure the mobile burger button resets its aria-label when a mobile navigation link is clicked:
export function setupHeader() {
const burger = document.querySelector('[data-burger]')
const mobileNav = document.querySelector('[data-mobile-nav]')
if (burger && mobileNav) {
burger.addEventListener('click', () => {
const open = mobileNav.classList.toggle('hidden') === false
burger.setAttribute('aria-expanded', open ? 'true' : 'false')
burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
})
mobileNav.querySelectorAll('a').forEach((link) =>
link.addEventListener('click', () => {
mobileNav.classList.add('hidden')
burger.setAttribute('aria-expanded', 'false')
})
)
}
const header = document.querySelector('header')
const body = document.body
const observer = new IntersectionObserver(
([entry]) => {
const scrolled = !entry.isIntersecting
header.classList.toggle('bg-white/90', scrolled)
header.classList.toggle('backdrop-blur', scrolled)
header.classList.toggle('shadow-sm', scrolled)
header.classList.toggle('bg-white', !scrolled)
body.classList.toggle('pt-16', scrolled)
},
{ rootMargin: '-1px 0px 0px 0px', threshold: 0 }
)
const sentinel = document.createElement('div')
document.body.prepend(sentinel)
observer.observe(sentinel)
}
```

### Response

```text
В ui.js прямо сейчас осталась та самая строчка body.classList.toggle('pt-16', scrolled) — именно она заставляет сайт дёргаться на мобильном экране, и её нужно заменить, чтобы код совпадал с отчётом (§8.3 пункт 1).
Вот готовый исправленный site/src/ui.js:
[... refactored setupHeader() using an out-of-flow 1x1px absolute sentinel with aria-hidden="true", null guard on header, no body.pt-16 toggle, and resetting aria-label="Open menu" when mobile links are clicked ...]
```

### My evaluation

<!-- Write below this line -->
Refactored site/src/ui.js cleanly eliminated the body.pt-16 layout shift loop, added a null check for header, marked the sentinel aria-hidden="true", and ensured the mobile burger button resets aria-label="Open menu" when a navigation link closes the menu.
---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Claude Sonnet 5.5 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | site/index.html, site/privacy.html, site/src/i18n.js, site/src/ui.js, site/src/subjects.js, site/src/contact.js, reviewed against all FR/NFR requirements, security, accessibility, and maintainability criteria |

### Prompt

```text
Act as a senior frontend and security code reviewer. Review my static student portfolio website (site/index.html, site/privacy.html, site/src/main.js, site/src/i18n.js, site/src/translations.js, site/src/ui.js, site/src/subjects.js, site/src/contact.js, site/package.json) against these four criteria:
1. Requirements: 3-language support (KK, RU, EN) without page reload, two pages (index.html, privacy.html), KBTU subjects with semester filter, projects, books, music links, and strict privacy (no student ID, phone, home address, grades, or forms).
2. Security: static-only architecture, no exposed secrets or .env, target="_blank" rel="noopener noreferrer" on external links, try/catch around localStorage, and no third-party tracking scripts or external CDNs.
3. Accessibility: semantic HTML landmarks, single h1 per page, skip-to-content link, dynamic <html lang>, aria-pressed on language buttons, aria-expanded on mobile burger menu, aria-live status for email copy, and ≥ 4.5:1 contrast.
4. Maintainability: separation of translations from markup, minimal package.json dependencies (vite, tailwindcss, @tailwindcss/vite), and clear documentation (site/README.md, site/AGENTS.md).
List concrete findings and classify each suggestion so I can accept, correct, or reject it.
```

### Response

```text

Already passing

• All 9 external links have target="_blank" rel="noopener noreferrer".
• There are no CDNs, third-party scripts, forms, student ID, phone or address.
• Every localStorage read and write is wrapped in try/catch, and the clipboard failure path is caught.
• Both pages have one h1 and real landmarks, plus a skip link.
•  updates on switch, and language buttons use aria-pressed.
• The burger uses aria-expanded, and aria-live exists in the DOM before it's updated.
• Language switching needs no reload.
• Key contrast pairs pass: white on teal-700 is about 5.5:1, teal-700 on slate-50 about 5.2:1, slate-500 on white about 4.8:1.

1. Requirements

• R1 · Med · Confirmed · Decide: There are 23 subject cards, not 24 (6 + 5 + 6 + 6). LAN1197 and PHE108 each appear twice, so there are 21 unique codes.
• R2 · Med · Confirmed · Fix: The hero "View projects" link has data-i18n on an  that also contains an SVG. el.textContent = … deletes the arrow icon on load. Wrap the text in .
• R3 · Med · Confirmed · Fix: applyTranslations sets document.title and the meta description from dict.meta, so privacy.html gets the homepage title and description after load. Add  and pick meta.privacyTitle/meta.privacyDescription when it's set.
• R4 · Med · Confirmed · Decide: "UNT — 126 points" is an academic score, but the privacy page says no grades are published. Either remove it or reword the privacy claim.

2. Security and privacy

• S1 · Med · Confirmed · Fix: The inline onerror on the hero image blocks a strict CSP (script-src 'self'). Move it into main.js.
• S3 · Med · Confirmed · Fix: "Zero personal data is collected" overclaims. Your host keeps IP addresses in server logs, and outbound links go to YouTube, GitHub and LinkedIn. Suggested wording: "This site does not collect or store personal data itself; your hosting provider may keep standard server logs."
• S6 · Low · Confirmed · Decide: The email is in plain text in the HTML, so scrapers can read it. It's intentionally public, so rejecting this is reasonable.

3. Accessibility

• A1 · High · Likely · Fix: The header scroll logic in ui.js looks unstable. Toggling body.pt-16 moves the sentinel back into view and can flip it again (flicker and layout jump). Replace with a 1x1px out-of-flow absolute sentinel without body padding toggle.
• A2 · Med · Confirmed · Fix: The burger label is hardcoded English ("Open menu"/"Close menu"). Reset it when a nav link closes the menu.
```

### My evaluation

<!-- Write below this line -->
The agentic review uncovered real, actionable defects that automated tools missed—most notably A1 (the body.pt-16 scroll sentinel flicker), R2 (the hero SVG arrow being overwritten by textContent), R3 (privacy.html inheriting the homepage title), and S3 (overclaiming zero data collection without noting hosting server logs). I accepted A1, R2, and R3, corrected the privacy wording per S3, and consciously rejected R4 and S6 because the UNT 126 milestone and accessible recruiter email are core functional requirements.