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
| Page skeleton, navigation, responsive layout | US-02, US-03, FR-10, NFR-01 | must | 1 | todo |
| i18n engine + EN/RU/KK translation files, switcher, saved choice | US-01, US-07, FR-01, FR-02, NFR-07 | must | 1	| todo |
| About, Interests, Achievements, Projects, Plans content | US-02, FR-03–FR-07 | must | 1 | todo |
| Contact section (e-mail, GitHub, LinkedIn)	| US-04, FR-08, NFR-04 | must	| 1 | todo |
| Deploy to InfinityFree over HTTPS	NFR-05 | must | 1 |todo |
| Privacy statement page	| US-06, FR-09	| should	| 2 | todo |
| Accessibility pass (contrast, alt texts, focus, lang) | US-05, NFR-03 | should | 2 | todo |
| Performance pass (image compression, page weight) | NFR-06 | should	| 2 | todo |
| Proofread Kazakh and Russian translations | US-01, FR-01 | should | 2 | todo |
| Animations and dark mode | — | could | 2 | todo |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 7a9afd9 | | §2 and §3 written: baseline, 10 FR, 7 NFR, 7 stories with AC, backlog |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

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
