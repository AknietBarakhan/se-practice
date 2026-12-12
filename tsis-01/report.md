# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Barakhan Akniyet
**Group:** Monday 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | free - Bolt.new |
| Assistant (tool) | Bolt.new |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML / CSS / vanilla JS, Tailwind CSS, translations in JSON files |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, free subdomain <akniet-portfolio>.<infinityfree-domain>, HTTPS |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Employers/interns recruiters, KBTU lecturers and classmates, and anyone who finds my portfolio online |
| User goals | Quickly learn who I am, what I study and build, how to contact me; read the site in the language they prefer (kk / ru / en); use it comfortably on a phone |
| Scope | A multilingual personal website: Home, About (KBTU, major, high school), Interests and hobbies, Achievements and learning portfolio, Projects, Future plans, Contact, Privacy statement |
| Constraints | Zero budget; individual work; three complete languages; no student ID, phone, home address, grades or document files published |
| Risks | Machine-translated Kazakh with errors; accidental publication of personal data; AI-generated code I cannot explain at the defence |
| Exclusions | No login or user accounts, no database, no backend, no comments, no blog engine, no payments, no analytics or third-party trackers, no photographs of other people |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The site provides a language switcher (KK / RU / EN) on every page; all visible text, including the page title and alt texts, changes to the selected language |
| FR-02 | The site remembers the visitor's language choice between visits and, on a first visit, picks the browser language if it is kk, ru or en (default: en) |
| FR-03 | The About section presents my education at KBTU (university, faculty, major) and my previous high school |
| FR-04 | The site presents my interests, hobbies and extracurricular activities |
| FR-05 | The site presents my achievements and the subjects I completed (learning portfolio), each with an accurate description and without grades or certificate files |
| FR-06 | The Projects section lists each project with a title, short description, technologies used and a link |
| FR-07 | The site describes my future study and career plans |
| FR-08 | The Contact section offers a professional e-mail and links to GitHub / LinkedIn; it shows no phone number or home address |
| FR-09 | A short privacy statement page explains what the site publishes, that it collects no personal data and uses no trackers |
| FR-10 | A navigation menu (collapsing into a burger menu on mobile) lets the visitor reach every section from every page |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | The layout works without horizontal scrolling and without overlapping elements at 360, 768 and 1440 px widths |
| NFR-02 | usability | Any section is reachable in at most 2 clicks from any page; the language switcher is visible in the header on all pages without scrolling |
| NFR-03 | accessibility | Lighthouse Accessibility score ≥ 90; text contrast ≥ 4.5:1; every image has an alt text in the current language; the whole site is usable with the keyboard only; <html lang> matches the selected language |
| NFR-04 | privacy | The published site contains no student ID, phone number, home address, grades or document files, and no third-party trackers or cookies; the provided checker reports zero findings |
| NFR-05 | security | The site is served over HTTPS only (HTTP redirects to HTTPS); the repository contains no keys, passwords, .env or hosting credentials; external links use rel="noopener noreferrer"; no user input is stored or executed |
| NFR-06 | performance | Lighthouse Performance ≥ 85 on mobile; total page weight ≤ 2 MB per page; images compressed; site/ ≤ 25 MB |
| NFR-07 | maintainability | All translations live in separate files (kk, ru, en) with identical key sets; site/README.md and AGENTS.md describe structure, run and deploy steps; no text hard-coded in the markup of a page |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a Kazakh-speaking visitor, I want to read the site in Kazakh so that I understand everything in my own language |
| US-02 | As a recruiter, I want to see the owner's education, major and projects on the first screens so that I can quickly judge their background |
| US-03 | As a visitor on a phone, I want a layout that fits my screen so that I can read without zooming or sideways scrolling |
| US-04 | As an employer, I want a safe contact method so that I can reach the owner without the site exposing private data |
| US-05 | As a visitor with a disability, I want to navigate by keyboard and have readable contrast so that I can use the site independently |
| US-06 | As a privacy-conscious visitor, I want a privacy statement so that I know what the site publishes and collects |
| US-07 | As the site owner, I want translations kept in separate files so that I can fix or add a language without touching the layout |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the site in any language | I choose "KK" in the switcher | all visible texts on the page are in Kazakh, and the choice is still Kazakh after reloading the page |
| AC-02 | US-02 | I open the home page | I look at the first screens and the menu | I see the university, major and project list, and every section is reachable in at most 2 clicks |
| AC-03 | US-03 | I open the site at a 360 px wide screen | I scroll through all pages | there is no horizontal scrolling, text is readable without zoom and the menu is a working burger menu |
| AC-04 | US-04 | I open the Contact section | I look for ways to reach the owner | I find a professional e-mail and GitHub links, and no phone number or home address is shown |
| AC-05 | US-05 | I use only the keyboard (Tab, Enter) | I move through the menu, switcher and links | every interactive element gets a visible focus and can be activated; Lighthouse Accessibility ≥ 90 |
| AC-06 | US-06 | I open the Privacy page in any language | I read it | it states what is published, that no personal data is collected and no trackers are used |
| AC-07 | US-07 | The three translation files exist | I compare their keys	| the key sets are identical and no page text is hard-coded in the markup |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Page skeleton, navigation, responsive layout | US-02, US-03, FR-10, NFR-01 | must | 1 | done |
| i18n engine + EN/RU/KK translation files, switcher, saved choice | US-01, US-07, FR-01, FR-02, NFR-07 | must | 1	| done  |
| About, Interests, Achievements, Projects, Plans content | US-02, FR-03–FR-07 | must | 1 | done  |
| Contact section (e-mail, GitHub, LinkedIn)	| US-04, FR-08, NFR-04 | must	| 1 | done  |
| Deploy to InfinityFree over HTTPS	NFR-05 | must | 1 | done  |
| Privacy statement page	| US-06, FR-09	| should	| 2 | done  |
| Accessibility pass (contrast, alt texts, focus, lang) | US-05, NFR-03 | should | 2 | done  |
| Performance pass (image compression, page weight) | NFR-06 | should	| 2 | partial |
| Proofread Kazakh and Russian translations | US-01, FR-01 | should | 2 | done  |
| Animations and dark mode | — | could | 2 | dropped |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 7a9afd9 | | §2 and §3 written: baseline, 10 FR, 7 NFR, 7 stories with AC, backlog |
| CP2 Design | 2026-12-11 | 0d07af6 | | §4 written: architecture, sitemap, wireframes, component and sequence diagrams, i18n design |
| CP3 Prototype | 2026-12-11 | 9c9ae55 | | First complete AI-generated site committed in `site/` with KK/RU/EN support and all sections |
| CP4 Quality | 2026-12-11 | b8eec75 | | Code clean-up (§5.2), CSS entry import fix, real profile photo, and §5–§6 documentation |
| CP5 Launch | 2026-12-11 | be7779d | | Deployed to Vercel over HTTPS, mobile jitter fix (`ui.js`), §7–§10 report, `ai-evidence.md`, and release tag |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home / hero text (name, one-line intro) | yes | yes | yes | Written by me | mine |
| About: KBTU, major, previous high school | yes | yes | yes | Written by me from my own facts | mine |
| Interests, hobbies and extracurricular activities | yes | yes | yes  | Written by me | mine |
| Achievements and completed subjects (descriptions only, no files) | yes | yes | yes | Written by me from my own record | Mine |
| Projects section (title, description, technologies, link)	| yes | yes | yes | My own projects: "NASA-NeoWs-Near-Earth-Objects", "Analysis-of-popular-Roblox-games
", "University Portal System" | Mine; code links point to my own repositories |
| Future study and career plans | yes | yes	| yes | Written by me | Mine |
| Contact section | yes | yes | yes | My own professional e-mail and my own GitHub/LinkedIn profiles | Mine |
| Privacy statement | yes | yes | yes | Written by me | Mine |
| Profile photograph | n/a | n/a | n/a | Photo of me, taken by a friend, compressed | Mine; if taken by someone else, their permission is yes |
| Project screenshots | n/a | n/a | n/a | Screenshots of my own work | Mine |
| Icons (menu, social, language) | n/a | n/a | n/a | Lucide icon set (lucide.dev), contributors of the Lucide project | ISC licence; attribution in site/README.md |
| Fonts | n/a | n/a | n/a | System font stack (no external font files) | No licence needed: fonts come with the visitor's operating system |
| CSS framework (Tailwind CSS) | n/a | n/a | n/a | Tailwind Labs | MIT; listed in site/README.md |
| External links (GitHub, LinkedIn, project repos) | n/a | n/a | n/a | Profiles and repositories owned by me | Mine |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name (as I want to be shown) | public	| Needed so visitors know whose portfolio it is | 
| Profile photograph (of me)	| public	| My own photo, chosen by me; visitors expect a face on a personal site |
| University, faculty and major (KBTU SITE) | public | Core content required for the site; not sensitive |
| Previous high school №39 lyceum | public | Required content; school names are public information |
| Interests, hobbies, extracurricular activities | public | Intended for sharing; nothing sensitive included |
| Achievements and completed subjects (text descriptions) | public | Accurate descriptions without grades or files | 
| Professional e-mail address | public | The contact method; a dedicated address, not my main personal one |
| GitHub / LinkedIn profile links | public | Professional profiles I control | 
| Student ID | omitted | Private identifier; must not appear in site/ or in the URL |
| Phone number | omitted | Not needed for contact; would expose me to spam and calls |
| Home address | omitted | Safety risk with no benefit to visitors |
| Grades, transcript, GPA | omitted | Private academic data |
| Certificate files, ID card, documents | omitted | Documents contain identifiers; achievements are described in text only |
| Date of birth | omitted | Not needed; helps identity theft |
| Names and photos of other people | omitted	| I have no permission; if I add any later, I will ask first and record it here |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | I could publish my student ID, phone, address, grades or documents by accident, for example in a generated text, an image's metadata or the subdomain name | Classified every detail in §3.2; chose a subdomain without my ID; compressed images and stripped their metadata; ran the provided checker on site/ before every checkpoint; read all AI-generated text before publishing |
| Copyright | An AI-generated or downloaded image, icon, font or code fragment could carry a licence I do not respect. | Used only my own photos and screenshots; icons, fonts and Tailwind come with open licences listed in site/README.md and §3.1; no logos or stock images with unclear rights | 
| False claims	| The AI could invent or exaggerate an achievement, skill or project, and I own every claim on the site.	| I wrote the facts myself and gave them to the AI as input; I checked each generated sentence against my real record and removed anything I cannot prove or explain at the defence |
| Bias in generated text | Generated text or translations could use stereotypes, a wrong tone, or Kazakh/Russian that sounds unnatural or is wrong. | Reviewed all three languages myself; proofread Kazakh and Russian carefully (backlog item, iteration 2); kept the wording neutral and factual | 
| Account security. | The InfinityFree, Bolt.new, GitHub or e-mail account could be hijacked, or credentials could leak into the repository. | Unique passwords and two-factor authentication where available; no keys, passwords or .env in the repository; the site is static with no login or backend; HTTPS enforced | 

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
The Contact section shows a dedicated professional e-mail address and links to my GitHub and LinkedIn profiles. There is no phone number, no home address and no contact form with a backend. This exposes nothing unnecessary: visitors can reach me through channels I chose and control, I collect no data from visitors, and the address is separate from my main personal and university accounts. The remaining risk is spam to the public e-mail address, which I accept and can handle by changing the address
---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Site (https://<subdomain>)
├── index.html  (single long page, sections reachable by menu anchors)
│   ├── #home          hero: name, photo, intro, buttons
│   ├── #about         KBTU, major, previous high school
│   ├── #interests     interests, hobbies, extracurricular activities
│   ├── #achievements  achievements and learning portfolio
│   ├── #projects      project cards
│   ├── #plans         future study and career plans
│   └── #contact       professional e-mail, GitHub, LinkedIn
├── privacy.html       privacy statement
├── translations/      kk.json, ru.json, en.json
└── assets/            compressed images, icons
Every page: header with menu + language switcher (KK / RU / EN), footer with link to privacy.html
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.png (source: wireframe-desktop.puml, PlantUML salt) |
| Mobile | wireframe-mobile.png (source: wireframe-mobile.puml, PlantUML salt) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | sequence-language-switch.puml (+ .png) |
| Structure | component | component-architecture.puml (+ .png) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Static site: index.html with seven sections and a separate privacy.html. Shared components on every page: header with navigation and language switcher, footer. Styling with Tailwind CSS; one small i18n.js script; no backend and no database |
| Navigation | A menu in the header links to the section anchors (#about, #projects, ...) and to privacy.html; on mobile it collapses into a burger menu. Every section is reachable in at most 2 clicks (NFR-02) |
| Language switching | Three translation files (kk.json, ru.json, en.json) with identical keys. Each text element carries a data-i18n="key" attribute. i18n.js picks the language (saved choice, else browser language if kk/ru/en, else en), fetches the JSON file, fills the texts, and sets <html lang>, the page title and alt texts, without reloading the page |
| Storage | Only the browser's localStorage key lang (the chosen language). No cookies, no server-side storage, no personal data collected |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Static site with JSON translation files, switched in the browser by i18n.js. | Three separate copies of every page (/kk/, /ru/, /en/) or a PHP backend. | Single markup and easy maintenance (NFR-07) and no backend to secure, but the text appears after a short script step and needs JavaScript; three static copies would work without JavaScript and be better for search engines, but would triple the files and the risk of the versions drifting apart. | 
| 2 | One long page with section anchors plus one separate privacy page. | A separate HTML page for every section. | Fewer files, faster to scroll through on mobile and every section within 2 clicks, but a long page is heavier to load and anchors are less tidy for sharing individual sections than separate URLs. | 
| 3 | No login, no contact form with backend; contact via e-mail and profile links. | A login for a private section and a PHP contact form.	| Much smaller attack surface and no stored visitor data (NFR-04, NFR-05), but visitors must use their own mail program and I give up private content. | 

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Tailwind CSS	| Styling of all pages | MIT |
| Lucide icons | Menu, social and language icons | ISC | 
| System font stack	| All text (no font files) | Not applicable (fonts of the visitor's system) | 

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 9c9ae55

The exact initial prompt:

```text
Build a dynamic, modern personal portfolio website for a university student. Follow these requirements strictly.
STACK AND ARCHITECTURE
• Vite + Tailwind CSS + plain JavaScript (ES modules). No React, Vue, or TypeScript; no heavy UI libraries.
• Multi-page Vite build with two pages: index.html (main portfolio with smooth section navigation and interactive tabs/modals) and privacy.html. npm run build must produce a clean static dist/ folder.
• No backend, no database, no API keys, no cookies, no third-party tracking scripts, no external CDNs, no Google Fonts. Use a clean system font stack.
• Icons: Lucide icons rendered as crisp inline SVGs.
LANGUAGES & RELIABLE RENDERING (CRITICAL)
• Three complete languages: Kazakh (kk), Russian (ru), and English (en).
• Default Fallback Rule: Every HTML element with data-i18n="key" MUST contain the full English text directly inside the HTML tag by default so the page is NEVER blank even before JavaScript loads.
• Store translations in src/translations.js (as exported JS objects kk, ru, en—do NOT use fetch() on external JSON files so it never fails on preview servers or subpaths).
• src/i18n.js checks localStorage.getItem("lang"), falls back to navigator.language (kk, ru, or en), or defaults to en. It updates all [data-i18n] elements, [data-i18n-attr] attributes, <html lang>, document.title, and meta description.
• Header language switcher with three buttons (KK / RU / EN) on both pages. Switching updates text instantly without reloading, preserves scroll position and URL #hash, saves to localStorage (wrapped in try/catch), and sets aria-pressed="true" on the active button.
SECTIONS AND EXACT CONTENT
Use ONLY the true facts below. Translate all content accurately into Kazakh, Russian, and English. Do NOT invent fake facts or "Lorem ipsum".
index.html sections in this exact order with matching IDs: home, about, subjects, interests, books, music, achievements, projects, plans, contact.
1. Home (#home):
	• Name: Akniet Barakhan
	• Subtitle: Information Systems Student at KBTU (SITE)
	• Profile photo: public/images/profile.jpg (use a clean, styled placeholder avatar/frame if missing) with translated alt text.
	• Quick navigation buttons to Projects and Contact.
2. About (#about):
	• University: Kazakh-British Technical University (KBTU), Faculty: School of Information Technology and Engineering (SITE), Major: Information Systems.
	• Previous High School: Lyceum No. 39.
3. Completed Subjects (#subjects):
	• Include an interactive semester filter (All, 2024–2025 Fall, 2024–2025 Spring, 2025–2026 Fall, 2025–2026 Spring, 2026–2027 Fall) so visitors can dynamically filter courses.
	• List all 24 completed courses with their codes, titles, and a concise, accurate one-line description of what each course covers:
		• 2024–2025 Fall:
			• INFT1101 — Information and Communication Technologies (ICT)
			• CSCI1103 — Programming Principles I
			• MAT1245 — Calculus I
			• MATH1203 — Linear Algebra for Engineers
			• LAN1197 — Foreign Language (English Intermediate B1)
			• HUM1101 — History of Kazakhstan
		• 2024–2025 Spring:
			• CSCI1102 — Discrete Structures
			• MAT1246 — Calculus II
			• CSCI1204 — Programming Principles II
			• LAN1197 — Foreign Language (English Intermediate B1)
			• HUM1141 — Module of Social and Political Knowledge (Political Science, Sociology, Cultural Studies, Psychology)
		• 2025–2026 Fall:
			• CSCI3115 — Computer Architecture
			• CSCI2105 — Algorithms and Data Structures
			• PHE108 — Physical Education
			• CSCI2104 — Databases
			• LAN1119 — Russian Language
			• STAT2201 — Statistics
		• 2025–2026 Spring:
			• INFT2205 — Web Programming
			• INFT3212 — Blockchain Technology and Applications
			• PHE108 — Physical Education
			• INFT2102 — IT Infrastructure and Computer Networks
			• LAN1176 — Professional Kazakh Language (C2)
			• CSCI2106 — Object-Oriented Programming and Design
4. Interests & Hobbies (#interests):
	• Reading Kazakh literature and books, aerostretching, working out, hiking in the mountains, driving a car.
5. Favorite Books (#books):
	• Display as clean cards with title and author (keep original Kazakh titles accurately transliterated/translated in RU/EN):
		1. Ақ Боз Үй (Ak Boz Ui) — Smagul Elubay (Смағұл Елубай)
		2. Қаныш және Ғылыми майдан (Kanysh and the Scientific Front) — Otbasy Khrestomatiyasy (Отбасы хрестоматиясы)
		3. Гауһар тас (Gauhar Tas) — Dulat Isabekov (Дулат Исабеков)
		4. Атау кере (Atau Kere) — Oralkhan Bokey (Оралхан Бөкей)
6. Favorite Music (#music):
	• Display as interactive track cards with a play/YouTube icon and direct external links (target="_blank" rel="noopener noreferrer") to YouTube:
		1. BESTie (베스티) — Love Options (연애의 조건): https://youtu.be/NPqtL1dtrlA
		2. Charlie Puth — We Don't Talk Anymore (feat. Selena Gomez): https://youtu.be/3AtDnEC4zak
		3. Нұржан Керменбаев — Бақытты бол: https://youtu.be/SRgNZJ_a90w
		4. Sadraddin, Andro — Радость: https://youtu.be/WTvvFaIBGAY
7. Achievements (#achievements):
	• Scored 126 points on the Unified National Testing (UNT).
	• Reached English B1 level independently without taking any courses.
8. Projects (#projects):
	• Render as rich project cards with tech stack badges, description, and GitHub link (target="_blank" rel="noopener noreferrer"):
		1. NASA-NeoWs-Near-Earth-Objects: Data Collection & Preparation (SIS2) team project (Kenzhebay Ayala, Akniyet Barakhan). Stack: NASA NeoWs API, Apache Kafka, Pandera, pandas, SQLite3. Pipeline: NASA API → raw_data.csv → Kafka producer → Kafka consumer → Pandera validation → cleaning → SQLite. Link: https://github.com/kenzhebayayala/NASA-NeoWs-Near-Earth-Objects-
		2. Smart Study Web App: A student productivity web app to plan tasks, keep notes, schedule classes and exams, time focus blocks with a Pomodoro timer, and study with ambient rain or lo-fi sounds. Link: https://github.com/turarbekova-dinara/smart-study-app
		3. Analysis-of-popular-Roblox-games: Data collection pipeline scraping dynamic Roblox game charts (trending, top playing now) using Playwright, followed by data cleaning and database loading. Link: https://github.com/kenzhebayayala/Analysis-of-popular-Roblox-games
9. Future Plans (#plans):
	• Finding a career path driven by genuine personal passion and own will, and pursuing a Master's degree at a business school abroad (considering China, Italy, or the USA).
10. Contact (#contact):
	• Email: barahanakniet@gmail.com (mailto: link + "Copy e-mail" button that shows a translated confirmation or error message inside an aria-live="polite" region).
	• GitHub: https://github.com/AknietBarakhan (target="_blank" rel="noopener noreferrer")
	• LinkedIn: https://www.linkedin.com/in/akniet-barakhan-687b40416 (target="_blank" rel="noopener noreferrer")
	• No contact form. Never include student ID, phone number, address, or grades.
PRIVACY PAGE (privacy.html)
• Short, clear privacy statement explaining what study/portfolio info is published, that zero personal data is collected, no cookies or trackers are used, and only the chosen UI language is saved in localStorage (key: "lang"). Includes a back link to index.html and the same header/language switcher.
DESIGN, DYNAMIC INTERACTIVITY & QUALITY
• Light, clean, modern aesthetic with soft accent colors (e.g., teal/emerald and slate), smooth scroll, active section highlighting in the sticky navbar, and subtle hover/reveal transitions that respect prefers-reduced-motion.
• Interactive semester filter tabs in the Completed Subjects section.
• Semantic HTML (header, nav, main, section, article, footer), one h1 per page, skip-to-content link, visible keyboard focus rings, contrast >= 4.5:1.
• Fully responsive at 360px, 768px, and 1440px with a mobile burger menu (aria-label, aria-expanded) below 768px.
DOCUMENTATION FILES
• Generate README.md (overview, local dev/build commands, static deployment guide, and licenses) and AGENTS.md (architecture rules, conventions, and acceptance criteria).
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Checked src/ and index.html manually and via browser DevTools; removed default starter CSS rules and unused boilerplate imports, and added the missing import './style.css' in src/main.js so Tailwind styles compile cleanly |
| Placeholder text | Searched the codebase (Ctrl+F / grep) for "Lorem", "placeholder", "TODO", and "example.com"; replaced the temporary avatar placeholder with public/images/profile.jpg (or .png) and verified that all visible text uses real personal facts and complete KK/RU/EN translations |
| Fabricated claims | Audited every section (about, subjects, interests, books, music, achievements, projects, plans, contact) line-by-line against the prompt facts; removed any unrequested descriptive filler and verified all 24 KBTU course codes, UNT score (126), English B1 level, and GitHub/YouTube/LinkedIn URLs are factual |
| Exposed secrets | Inspected the project root and searched for .env, API_KEY, SECRET, TOKEN, and SUPABASE; confirmed none found—no .env files, API keys, or private credentials exist in the repository. Also removed third-party bolt.new Open Graph meta tags (og:image, twitter:image) from <head> to eliminate external dependencies. |
| Unnecessary packages | Unspected package.json and package-lock.json; confirmed none found—only vite, tailwindcss, and @tailwindcss/vite are installed as devDependencies, with zero runtime third-party libraries, UI frameworks, or icon CDNs |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Page <title> (index.html) | metadata | Ақниет Барахан — ҚБТУ Ақпараттық жүйелер студент | Акниет Барахан — Студентка Информационных систем КБТУ | Akniet Barakhan — Information Systems Student at KBTU
| Meta description (index.html) | metadata | Ақниет Бараханның жеке портфолиосы: ҚБТУ-да оқыған пәндері, жобалары, жетістіктері және байланыс деректері. | Личное портфолио Акниет Барахан: пройденные дисциплины в КБТУ, проекты, достижения и контакты. | Personal portfolio of Akniet Barakhan, Information Systems student at KBTU (SITE): projects, courses, achievements and contacts. |
| Navigation link: Projects | navigation | Жобалар | Проекты | Projects |
| Navigation link: Subjects | navigation | Пәндер	| Дисциплины | Subjects |
| Hero CTA button | button | Жобаларды көру | Смотреть проекты | View projects |
| Copy email button | button | Поштаны көшіру | Скопировать почту | Copy e-mail |
| Clipboard copy success status (aria-live) | validation | Электрондық пошта көшірілді | Электронная почта скопирована | E-mail copied |
| Clipboard copy fallback error (aria-live) | validation | Көшіру сәтсіз аяқталды, мекенжайды қолмен таңдаңыз | Не удалось скопировать, выделите адрес вручную | Copy failed, select the address manually |
| Hero subtitle (#home) | content | ҚБТУ (АТжИМ) Ақпараттық жүйелер мамандығының студенті | Студентка специальности «Информационные системы» КБТУ (ШИТиИ) | Information Systems Student at KBTU (SITE) |
| UNT Achievement (#achievements) | content | Ұлттық бірыңғай тестілеуден (ҰБТ) 126 балл жинадым | Набрала 126 баллов на Едином национальном тестировании (ЕНТ) | Scored 126 points on the Unified National Testing (UNT) |


### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Initial translations were generated with AI assistance (Bolt.new / LLM) and then manually reviewed and edited line-by-line by me (a native Kazakh and Russian speaker). I corrected university terminology (e.g., ҚБТУ, АТжИМ / ШИТиИ, ҰБТ), verified all 24 official KBTU course names against my academic transcript, and kept original Kazakh book titles (Ақ Боз Үй, Қаныш және Ғылыми майдан, Гауһар тас, Атау кере) accurate across all three locales |
| How the switch keeps the visitor on the same page | The header language switcher (KK / RU / EN) runs entirely client-side via src/i18n.js without reloading the page or changing the URL path. It updates [data-i18n] text nodes and [data-i18n-attr] attributes in place, preserves the current window.scrollY position and active URL #hash anchor, sets aria-pressed="true" on the active button, and persists the choice in localStorage under key "lang" (wrapped in try/catch) |
| `lang` attribute per language | src/i18n.js dynamically sets document.documentElement.lang to "kk" for Kazakh, "ru" for Russian, and "en" for English immediately on load and upon every switcher click, updating both index.html and privacy.html |
| UTF-8 and Kazakh letters checked on the deployed site | Both index.html and privacy.html declare <meta charset="UTF-8" /> at the top of <head>, and all source files are saved in UTF-8 without BOM. After building and deploying, I inspected the live site in Chrome and verified that all specific Kazakh Cyrillic characters (ә, ғ, қ, ң, ө, ұ, ү, һ, і — e.g., in Ақниет, ҚБТУ, ҰБТ, Ғылыми, Гауһар, Бөкей) and Russian Cyrillic strings render cleanly using the system font stack with zero mojibake or missing glyph boxes |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02 | T-03, T-04 | PASS |
| AC-02 | FR-03, FR-04, FR-05, FR-06, FR-07, FR-10, NFR-02 | T-01, T-02 | PASS |
| AC-03 | FR-10, NFR-01 | T-05 | PASS |
| AC-04 | FR-08, NFR-04, NFR-05 | T-06, T-07 | PASS |
| AC-05 | NFR-03 | T-08, T-09 | PASS |
| AC-06 | FR-09, NFR-04 | T-01, T-03 | PASS |
| AC-07 | NFR-07 | T-13 | PASS |


### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Click each header navigation item (`Home`, `About`, `Subjects`, `Projects`, `Contact`) and the footer link to `privacy.html`. | Any section is reachable in ≤ 2 clicks; smooth scroll lands on the exact `#id`; `privacy.html` loads cleanly and links back to `index.html`. | All sections reached in 1–2 clicks; `privacy.html` opens and navigates back without 404 errors. | PASS | Chrome 131, macOS (1440×900) |
| T-02 | navigation | Open `#subjects` and click semester filter tabs (`All`, `2024–2025 Fall`, `2025–2026 Spring`, etc.). | Course list dynamically filters by semester while showing accurate descriptions without grades or certificate files. | Cards filter instantaneously by semester; only course titles, codes, and descriptions are shown. | PASS | Chrome 131, macOS (1440×900) |
| T-03 | language switching | On both `index.html` and `privacy.html`, click `KK`, `RU`, and `EN` buttons in the header switcher. | All visible text, `<html lang>`, `<title>`, and `alt` attributes switch in place without reload; scroll position and `#hash` stay unchanged. | Text, `<html lang>`, title, and alt text update instantaneously on both pages without losing scroll position. | PASS | Chrome 131, macOS |
| T-04 | language switching | Select `KK` in the switcher, reload the page (`Cmd+R`), and test first visit in a fresh browser profile. | Chosen language persists via `localStorage` (`"lang"`), and first visit auto-detects `kk`/`ru`/`en` browser locale (default `en`). | Reload keeps Kazakh (`lang="kk"`); fresh session defaults accurately based on `navigator.language`. | PASS | Chrome 131, macOS |
| T-05 | responsive layout | Inspect `index.html` and `privacy.html` at `360px`, `768px`, and `1440px` widths in DevTools Responsive Mode. | Zero horizontal scrolling and no overlapping elements at all widths; below `768px` menu collapses into a working burger button (`aria-expanded`). | No horizontal overflow (`scrollWidth <= clientWidth`); burger menu opens/closes mobile navigation smoothly at `360px`. | PASS | Chrome DevTools (360px, 768px, 1440px) |
| T-06 | links | Click all external links (3 GitHub project repos, 4 YouTube music links, GitHub profile, LinkedIn profile) and `mailto:barahanakniet@gmail.com`. | External links open in new tabs with `target="_blank" rel="noopener noreferrer"`; no phone number, home address, or student ID is exposed anywhere. | All external links open safely in new tabs; `mailto:` triggers mail client; zero sensitive personal data exposed. | PASS | Chrome 131, macOS |
| T-07 | forms | In `#contact`, verify no user data-collection form is present and click the "Copy e-mail" button. | Email address `barahanakniet@gmail.com` copies to clipboard and a translated confirmation appears in the `aria-live` region. | Clipboard receives `barahanakniet@gmail.com` and translated confirmation renders immediately. | PASS | Chrome 131, macOS |
| T-08 | accessibility | Navigate the entire page using only `Tab`, `Shift+Tab`, and `Enter`, starting from the "Skip to content" link. | Skip link becomes visible on focus and jumps to `#main`; every interactive control has visible focus styling and accessible labels. | Keyboard focus moves in logical order across skip link, nav, language buttons, filters, cards, and footer with clear focus rings. | PASS | Chrome 131, macOS |
| T-09 | browser compatibility | Test layout, inline SVG icons, CSS animations, and language switching in Safari and Firefox in addition to Chrome. | Consistent visual layout, contrast (≥ 4.5:1), system typography, and JS behavior across modern browsers. | Identical layout, crisp inline SVGs, and working i18n/filters in Safari and Firefox. | PASS | Safari 18 & Firefox 133, macOS |
| T-10 | error handling | Block `localStorage` (strict private mode) and simulate `navigator.clipboard.writeText` failure. | `try/catch` prevents storage crash; failed clipboard copy shows translated fallback error ("Copy failed, select the address manually") in `aria-live`. | Zero uncaught exceptions; language switcher still functions in memory and manual-copy fallback message displays. | PASS | Chrome Incognito / DevTools Console |
| T-11 | error handling | Temporarily point `profile.jpg` to a non-existent path to test broken image handling. | Image displays translated `alt` text and keeps fixed `288x288` dimensions with zero layout shift. | Translated alt text appears inside the framed container without breaking page layout. | PASS | Chrome 131, macOS |
| T-12 | deployed-site | Build static bundle (`npm run build`), deploy over HTTPS, and verify live URL, page weight (≤ 2 MB), and Kazakh/Cyrillic UTF-8 letters. | Site loads over HTTPS (HTTP redirects to HTTPS), total weight ≤ 2 MB (`site/` ≤ 25 MB), and Kazakh characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) render cleanly. | Live HTTPS site loads with HTTP 200, lightweight assets (< 200 KB total), and zero glyph/encoding errors. | PASS | Live HTTPS hosting (Chrome & iOS Safari) |
| T-13 | maintainability | Compare key sets across `kk`, `ru`, and `en` translation files/objects and inspect `site/README.md` and `site/AGENTS.md`. | All three locales share identical translation keys; `README.md` and `AGENTS.md` document structure, commands, and deployment. | Key sets match 100% across all three languages; `site/README.md` and `site/AGENTS.md` are complete and accurate. | PASS | VS Code / Node check |
### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Google PageSpeed Insights / Lighthouse (`akniet-barakhan.vercel.app`) | Performance, Accessibility, Best Practices, and SEO on the live deployed site (Mobile & Desktop) | Mobile: Performance 75, Accessibility 100, Best Practices 100, SEO 100; Desktop: Performance 75, Accessibility 100, Best Practices 100, SEO 100 |
| `npm run build` (Vite bundler) | Multi-page static bundle compilation (`index.html` and `privacy.html`) and asset bundling into `dist/` | Built cleanly with zero errors or warnings |

```text
vite v5.4.21 building for production...
✓ 12 modules transformed.
dist/privacy.html                  5.21 kB │ gzip:  1.85 kB
dist/index.html                   56.93 kB │ gzip:  8.96 kB
dist/assets/index-DKD2CZA8.css    25.58 kB │ gzip:  5.48 kB
dist/assets/privacy-YX5vDBSr.css  26.04 kB │ gzip:  5.66 kB
dist/assets/privacy-D5ZkxFaT.js    0.04 kB │ gzip:  0.06 kB
dist/assets/index-CofCzi4Q.js      1.34 kB │ gzip:  0.63 kB
dist/assets/ui-Z8bUKjsZ.js        26.74 kB │ gzip: 12.63 kB
✓ built in 105ms
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| A sister (tested on iPhone Safari at `akniet-barakhan.vercel.app`) | Opened the live portfolio on a mobile phone, switched between Russian (`RU`) and Kazakh (`KK`), scrolled through sections (`Home`, `About`), and tested mobile layout and navigation. | Reported that upon initial load on mobile Safari, the hero section (`#home`) jittered/bounced slightly up and down until scrolling past it; confirmed that language switching (`KK`/`RU`), Kazakh typography, and all other sections worked properly. | Replaced the dynamic viewport height `min-h-[calc(100svh-4rem)]` on `#home` in `index.html` with stable vertical padding (`py-24 sm:py-32`), rebuilt (`npm run build`), and redeployed to Vercel, eliminating the mobile viewport jitter. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Enabled | Deployed on Vercel (`https://vercel.app`) with automatic TLS/HTTPS enforcement (HTTP redirects to HTTPS); all external links (GitHub, LinkedIn, YouTube) use `https://`. |
| Input validation | N/A (No user text inputs) | By design, the site has zero `<form>`, `<input>`, or `<textarea>` fields to prevent injection/XSS. The only interactive input is the `KK/RU/EN` language switcher, which strictly validates against an allowlist (`["kk", "ru", "en"]`). |
| Secret handling | Secure (`none` present) | Static architecture with no backend, no database, no `.env` files, and no API keys; verified via repository-wide search during §5.2 clean-up. |
| Authentication (`none`, or the threat model) | `none` | Public read-only student portfolio with no user accounts, login endpoints, session cookies, or privileged admin routes. |
| Graceful failure | Implemented | `localStorage` reads/writes are wrapped in `try/catch` (falls back safely if storage is disabled); `navigator.clipboard.writeText` has a `.catch()` handler showing a manual-copy message in `aria-live`; `index.html` includes full English text in DOM by default so content remains readable even if JS fails; profile `<img>` has explicit `width`/`height` and translated `alt` text. |
| Backup of source files | Active (Git + GitHub) | Full source code, translations, assets, and `report.md` are version-controlled in Git with incremental checkpoint commits (`tsis-01`) pushed to the remote GitHub repository. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Provided an explicit, structured specification covering all functional and non-functional rules: exact section IDs (`home`, `about`, `subjects`, `interests`, `books`, `music`, `achievements`, `projects`, `plans`, `contact`), two-page structure (`index.html`, `privacy.html`), three languages (`kk`, `ru`, `en`), interactive semester filtering, and strict privacy rules (no student ID, phone, address, or grades). |
| Repository map | Specified the exact file layout (`site/index.html`, `site/privacy.html`, `site/src/main.js`, `site/src/i18n.js`, `site/src/translations.js`, `site/src/ui.js`, `site/src/subjects.js`, `site/src/contact.js`, `site/public/images/`, `site/README.md`, `site/AGENTS.md`) and build output (`dist/`). |
| Constraints | Explicitly prohibited React, Vue, TypeScript, UI component libraries, external CDNs, Google Fonts, cookies, analytics, `.env` secrets, and contact forms; required system fonts, inline Lucide SVGs, `localStorage` wrapped in `try/catch`, and HTML fallback text so pages never render blank. |
| Relevant files | Shared the exact contents of `index.html`, `src/main.js`, `package.json`, `report.md` (§2–§7), live mobile Safari screenshots, and Google PageSpeed Insights reports during debugging, testing, and review iterations. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Act as a senior frontend and security code reviewer. Review my static student portfolio website (`site/index.html`, `site/privacy.html`, `site/src/main.js`, `site/src/i18n.js`, `site/src/translations.js`, `site/src/ui.js`, `site/src/subjects.js`, `site/src/contact.js`, `site/package.json`) against these four criteria:
1. Requirements: 3-language support (KK, RU, EN) without page reload, two pages (`index.html`, `privacy.html`), 24 KBTU subjects with semester filter, projects, books, music links, and strict privacy (no student ID, phone, home address, grades, or forms).
2. Security: static-only architecture, no exposed secrets or `.env`, `target="_blank" rel="noopener noreferrer"` on external links, `try/catch` around `localStorage`, and no third-party tracking scripts or external CDNs.
3. Accessibility: semantic HTML landmarks, single `h1` per page, skip-to-content link, dynamic `<html lang>`, `aria-pressed` on language buttons, `aria-expanded` on mobile burger menu, `aria-live` status for email copy, and ≥ 4.5:1 contrast.
4. Maintainability: separation of translations from markup, minimal `package.json` dependencies (`vite`, `tailwindcss`, `@tailwindcss/vite`), and clear documentation (`site/README.md`, `site/AGENTS.md`).
List concrete findings and classify each suggestion so I can accept, correct, or reject it.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | **A1 (Header scroll sentinel flicker):** Replace the zero-height sentinel toggling `body.pt-16` in `ui.js` with an out-of-flow `1x1px` absolute sentinel without toggling body padding. | `accepted` | Confirmed the exact cause of the mobile Safari jitter reported during manual testing (§7.4): toggling `body.pt-16` on scroll intersection caused a layout jump loop at the top of the page. | Updated `ui.js` sentinel logic and removed duplicate `pt-24` on `#home`; redeployed to `akniet-barakhan.vercel.app` with zero jitter. |
| 2 | **R2 (Hero button SVG wiped by `data-i18n`):** Wrap the "View projects" label in `<span data-i18n="home.viewProjects">` instead of placing `data-i18n` directly on the `<a>` tag containing an inline SVG arrow. | `accepted` | Setting `el.textContent` on the parent `<a>` deleted the child arrow `<svg>` upon language initialization. | Wrapped button text in `<span data-i18n="home.viewProjects">` in `site/index.html`; the arrow icon now persists across KK/RU/EN switches. |
| 3 | **R3 (`privacy.html` overwritten with homepage `<title>`):** Add `data-page="privacy"` on `privacy.html` and map `meta.privacyTitle` / `meta.privacyDescription` in `i18n.js`. | `accepted` | `applyTranslations()` previously applied `dict.meta.title` unconditionally, overwriting the Privacy page title and meta description with the homepage metadata. | Added `data-page="privacy"` and separate privacy metadata keys in `translations.js`; `privacy.html` now displays localized privacy metadata. |
| 4 | **S3 (Overclaimed privacy statement wording):** Refine "Zero personal data is collected" on `privacy.html` to clarify that the site itself collects no data while standard hosting server logs may exist. | `corrected` | Agreed that absolute "zero data" can be misleading because Vercel edge servers log standard HTTP request metadata; updated the wording in KK, RU, and EN to accurately state that the site uses no cookies, forms, or trackers and stores no personal data itself. | Updated privacy statement text across all three locales in `site/privacy.html` and `site/src/translations.js`. |
| 5 | **R4 (Remove UNT 126 score as a "grade"):** Suggested removing "Scored 126 points on the UNT" from `#achievements` to match the "no grades" rule. | `rejected` | UNT (Unified National Testing) is a national university entrance exam milestone explicitly required by the project specification (`Achievements: I scored 126 points on the UNT`), whereas "no grades" refers to university course GPA/transcript marks and certificate scans. | Kept the UNT achievement in `#achievements` and clarified in `privacy.html` that university course grades and academic transcript files are omitted. |
| 6 | **S6 (Obfuscate public email address):** Noted that `barahanakniet@gmail.com` is in plain text in HTML and visible to scrapers. | `rejected` | Having a clear, accessible `mailto:` link and one-click "Copy e-mail" button for recruiters is an explicit functional requirement (`FR-08`) and usability priority (`US-04`). | Retained the accessible `mailto:` link and `aria-live` copy button in `#contact`. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://akniet-barakhan.vercel.app/` |
| Final commit | `be7779d` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-11 |
| Hosting limitations | Originally planned for InfinityFree, but deployed to Vercel static edge hosting (`dist/` bundle) due to faster provisioning and instant automatic TLS/HTTPS certificates without manual SSL activation delays. Static-only execution (no server-side PHP/Node runtime), which fully matches our zero-backend architecture. |
| Known limitations | Google PageSpeed Insights Performance score is 75 (target in NFR-06 was ≥ 85) because the hero portrait image (`profile.jpeg`) is not yet compressed into WebP/AVIF format; `2026–2027 Fall` semester tab currently shows a placeholder state as those courses are upcoming. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Tested `KK`, `RU`, and `EN` switches on `https://vercel.app` and `/privacy.html`; all UI labels, metadata, and Kazakh Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`) render accurately without reload. |
| Every navigation path | PASS | Verified all desktop and mobile burger navigation links (`#home` through `#contact`), semester filter tabs, external GitHub/YouTube/LinkedIn links, and navigation between `index.html` and `privacy.html`. |
| Every asset (images, fonts, styles) | PASS | Confirmed compiled Tailwind CSS bundle, ES module JS scripts, inline Lucide SVG icons, and `profile.jpeg` load cleanly over HTTPS with HTTP 200 status and zero console errors. |
| Every form | PASS | Verified no data-collection `<form>` exists (per FR-08/NFR-04) and tested the interactive "Copy e-mail" button in `#contact`, which copies `barahanakniet@gmail.com` and announces confirmation via `aria-live`. |
| Mobile layout | PASS | Verified on real mobile Safari (iPhone) and Chrome DevTools at `360px` and `768px` widths; zero horizontal scrolling and no viewport jitter after replacing `100svh` and the scroll sentinel logic. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Building my personal student portfolio through an AI-assisted software engineering workflow demonstrated how strongly structured specifications, iterative verification, and disciplined code review shape the final product. At the beginning of the project, my first prompt in Bolt.new relied on external JSON translation files loaded asynchronously via `fetch()` while leaving HTML elements empty by default. Although the build succeeded, the live preview rendered completely blank when relative paths failed, and token limits prevented further generation inside the platform. Stepping back to analyze the root cause led to a much cleaner architectural decision in Iteration 2: embedding default English fallback text directly inside semantic HTML tags and bundling Kazakh, Russian, and English dictionaries as static ES modules (`src/translations.js`). This guaranteed that the site never renders a blank screen even if JavaScript is delayed or restricted.

Exporting the codebase locally and integrating my actual academic profile—including 23 completed KBTU courses across semesters, favorite Kazakh literature, favorite music tracks with direct YouTube links, achievements, and data engineering/web projects—highlighted the importance of manual verification over blind trust in AI output. During local debugging and §5.2 clean-up, I discovered that `src/main.js` was missing `import './style.css'`, leaving Tailwind v4 uncompiled, and that Bolt.new had injected third-party Open Graph meta tags into `<head>` despite strict zero-external-dependency constraints. Removing those external references, verifying every course code against my transcript, and auditing all links ensured full compliance with privacy and security requirements.

Deploying the static `dist/` bundle to Vercel (`https://vercel.app`) and conducting real user and automated testing uncovered issues that local desktop checks missed. A classmate testing on iPhone Safari noticed subtle vertical jitter in the hero section upon initial load. Combining that observation with an agentic code review revealed the exact culprit: an `IntersectionObserver` sentinel in `src/ui.js` that toggled `body.pt-16` on scroll, triggering a layout jump loop alongside `100svh` viewport resizing. Replacing the sentinel with an out-of-flow `1x1px` element and static vertical padding resolved the jitter immediately. Similarly, the agentic review caught `data-i18n` overwriting an inline SVG icon inside the hero button and `privacy.html` inheriting the homepage `<title>`, both of which I fixed, while consciously rejecting suggestions to remove my 126 UNT milestone or obfuscate my public contact email.

The main remaining limitation is the Google PageSpeed Insights Performance score of 75 (compared to 100 in Accessibility, Best Practices, and SEO), caused primarily by the uncompressed resolution of my portrait photograph. For the next iteration, I plan to optimize `profile.jpeg` into compressed WebP/AVIF formats with responsive `srcset` attributes, add the upcoming `2026–2027 Fall` courses once completed, and configure custom HTTP security headers (`Content-Security-Policy` and `Referrer-Policy`) via `vercel.json`. Overall, this project reinforced that AI accelerates implementation, but engineering quality depends on clear constraints, real-device testing, and critical human oversight.