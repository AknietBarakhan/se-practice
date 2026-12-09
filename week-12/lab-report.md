# Week 12 — Lab report

**Name:** Barakhan Akniyet
**Group:** Monday 16:00-19:00
**Date:** 2026-12-4

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 16d86b9 |
| Code-based stack (language, framework, test runner) | TypeScript, React (Vite), Vitest v2.1.9 |
| Low-code builder | Budibase |
| Assistant (tool) | Claude |
| Its exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 16d86b9 |
| The availability function (file and name) | `app/src/booking.ts`: `availabilityReason` (decides) and `canBook` (returns `availabilityReason(...) === 'available'`); `checkRoom` calls them for one room. |
| The booking data the page holds now | Four fictional rooms in memory (`app/src/rooms.ts`), minutes after midnight: Room 101 — Study Pod (cap 4, whiteboard, booked 10:00–11:00); Room 202 — Seminar Room (cap 12, projector and whiteboard, booked 12:00–13:00); Room 305 — Lecture Lab (cap 30, projector, whiteboard and video-conference, no bookings); Room 404 — Maintenance Hall (cap 20, projector and video-conference, blocked, no bookings). |
| The behaviour I expect, in one sentence | A request is Available only if it is a valid range within the day, starts after the current time, lasts at most 120 minutes, the room is not blocked and it does not overlap a booking (touching at an endpoint is allowed); the explanation feature only describes that decision and never changes it. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
 RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-12/app

 ✓ src/booking.test.ts (25)
 ✓ src/explain.test.ts (58)
 ✓ src/filter.test.ts (5)

 Test Files  3 passed (3)
      Tests  88 passed (88)
   Start at  21:18:39
   Duration  327ms (transform 62ms, setup 0ms, collect 79ms, tests 144ms, environment 0ms, prepare 104ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
`evidence/baseline.png` shows the page at the baseline commit: the filters (Attendees, Required equipment), the Room select (Room 101 — Study Pod), Current time 09:00, Start 11:00, End 12:00, the "Check availability" button, the "Available" result, and the room details with the existing booking 10:00–11:00
---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to check whether a campus room that fits my group and equipment is free for a
time I choose, so that I can pick a room without a booking conflict.
### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Fields **Current time** and **Start**. Rule in `availabilityReason`: `start > now`, otherwise `past_time`. A start equal to now is also rejected. Page shows **Unavailable**; the explanation says the start time has already passed. | Same two time inputs. Rule: a condition `start > now` |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Fields **Start**, **End**, **Ends at 24:00**. Rules: `start < end` (else `invalid_time`) and `end - start <= 120` (else `too_long`). When end is not after start, the page shows the error "The end time must be after the start time." and **Unavailable**. | Same inputs. Rules: end minus start > 0 and <= 120 |
| SC3 | Overlapping bookings are unavailable. | Selected room's `bookings` are checked: `start < b.end && end > b.start`, otherwise `overlap`. Touching at an endpoint is allowed. Page shows **Unavailable** and lists the room's **Existing bookings**. | Same bookings stored in the builder's data table |
| SC4 | Blocked room is unavailable. | Room 404 has `blocked: true`. The select shows "— Blocked" and the details show "Status: Blocked". Rule: `room_blocked` before the overlap check. Page shows **Unavailable**. | A `blocked` field on the room record |
| SC5 | Display a clear decision without changing existing bookings. | Result line **Available** / **Unavailable** (green / red class). `canBook` and `checkRoom` only read the data and never modify `bookings`; the bookings list stays the same after every check (test AC5). | A clear Available / Unavailable text in the result area. The check only reads the data table and has no "save" or "update" action. |
| SC6 | Invalid input receives understandable feedback. | Errors: "Fill in the current time, the start and the end." (empty field) and "The end time must be after the start time." Attendees below 1 become 1; with no matching rooms the page shows "No rooms match the selected capacity and equipment requirements." | Same messages next to the fields |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time of day, "HH:MM" (0–1440 minutes after midnight); must be after `now` | **Start** time input (`<input type="time">`), converted to minutes | ← YOU: the builder's time input |
| `durationMinutes` | integer, 1 to 120 | Not typed. Computed as **End** minus **Start**; **Ends at 24:00** sets the end to 1440 | ← YOU: a duration input, or a calculated field |
| `roomBlocked` | boolean | `blocked` of the room chosen in the **Room** select (Room 404 is `true`); not typed by the user | ← YOU: a `blocked` field on the room record |
| `now` | time of day, "HH:MM" | **Current time** time input (fixed at 09:00 for T1–T8) | ← YOU: a time input or fixed value 09:00 |
| `bookings` | list of `{ start, end }` in minutes after midnight, read only | `bookings` of the chosen room from `rooms.ts`, shown under **Existing bookings**; never modified | ← YOU: the builder's data table with B1 and B2 |
| `isAvailable` | boolean, decided by the rules only | `availabilityReason(...) === 'available'`, shown as **Available** / **Unavailable** | ← YOU: the result of the builder's condition block, shown as Available / Unavailable |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | return value of `availabilityReason`; passed to the explanation | ← YOU: a text or variable set by the builder's rule branches |
| `message` | short text | The error line ("The end time must be after the start time."), the **Available** / **Unavailable** line, and the explanation text from **Explain availability** | ← YOU: the builder's result text and validation text |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | src/domain/availability.ts: parseTime and rule 1 of checkAvailability | Checks start (HH:MM), duration (integer 1–120) and now; returns a validation error and the reason code (`invalid_time`, `too_long`, `past_time`) without touching the bookings. |
| Availability calculation | `src/booking.ts`: `availabilityReason`, `canBook` | Decides `isAvailable` and the `reasonCode` from start, duration, now, `roomBlocked` and `bookings` (B1, B2). Pure, no UI, never changes bookings. |
| UI display | `src/App.tsx` | Start and duration inputs, B1 and B2 list, shows `isAvailable`, `reasonCode` and the message; no rule logic inside. |

### 4.2 How to run it

```text
cd week-12/app
npm install
npm run dev      # open the printed address, usually http://localhost:5173
npx vitest run   # tests
npm run build
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (VS Code, React + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I built the project and ran it in my own sandbox, because I can't reach your computer. In that sandbox `tsc --noEmit` passed and `vitest run` reported 41 tests passed in 2 files (36 domain, 5 UI). Those are real outputs, but they are from my environment, so run it on your machine too.

To use it, unzip `smart-campus.zip`, then run `npm install`, `npm test` and `npm run dev` in VS Code's terminal.

**Structure**
- `src/domain/availability.ts` holds `checkAvailability()`, which is pure TypeScript with no React, DOM, clock or randomness. It applies rules 1–6 in the contract's order and never mutates its input.
- `src/domain/fixedData.ts` holds B1 10:00–11:00 and B2 14:00–15:00, frozen, with `now` defaulting to 09:00.
- `src/ui/` holds the form, the booking list and the result display. It only calls the domain function. Turning typed text into a number is a presentation helper, and the domain decides validity.
- Field names and the six codes are spelled exactly as in the contract.

**Acceptance criteria**
SC1–SC6 are unchanged and each is covered by the tests. The shared criteria and the Week 10 AC1–AC6 are different lists, and I kept to SC1–SC6.

**Tests**
- T1–T7 are a table that matches your §3.5 Input and Expected columns.
- T8 runs T1–T7 and then checks the bookings are still exactly B1 and B2. It also runs on a mutable copy to show the function itself doesn't change data. A UI test repeats it after several checks.
- Extra tests cover rule order, start equal to now, durations of 1, 120 and 121, touching bookings on both sides, ending exactly at 24:00, and bad inputs such as NaN, 1.5, `25:00` and empty strings.

**Limitations and assumptions**
- The contract doesn't say what happens to an unparseable start or `now`. I map it to `invalid_time`.
- "Start is not after now" means start equal to now is `past_time`.
- It handles one room, one day and minute precision, with no dates or time zones.
- T8 is checked with frozen in-memory data, not a real store.
- The UI has no screenshot review and no accessibility audit; I only added visible focus and labelled inputs.
- The §6 worksheet and the checker's comparison aren't covered. Copy the Input and Expected columns from the T1–T8 table in §3.5 yourself.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/domain/availability.ts` (new) | Pure `checkAvailability`, `parseTime`, `formatTime`, constants, six reason codes. | accept | Rules and order match the contract; touching a booking is allowed; no mutation. Assumption accepted: an unparseable start or now gives `invalid_time`. |
| `src/domain/fixedData.ts` (new) | Frozen B1 10:00–11:00, B2 14:00–15:00, `DEFAULT_NOW` 09:00. | accept | Same fixed data as §3.1; the freeze helps SC5. |
| `src/domain/availability.test.ts` (new) | T1–T8, rule order, boundaries, invalid input. | accept | T1–T7 match my §3.5 Input and Expected; T8 checks the data is unchanged. No existing assertion touched. |
| `src/ui/App.tsx` (new) | Start, duration, current time, "Room is blocked" checkbox, B1 and B2 list, button. | modify | `inputMode="numeric"` on the two time fields can hide the colon on phones; I removed it from those fields. It replaces the Week 10/11 page (room filters, Explain availability), which is no longer used. |
| `src/ui/ResultView.tsx` (new) | Shows title, message and `reasonCode`. | accept | Shows the reason code and the message. For `invalid_time`, `past_time`, `too_long` the title is "Check your input" instead of "Unavailable". |
| `src/ui/parseDuration.ts` (new) | Converts typed text to a number. | accept | Presentation only; the domain decides validity. |
| `src/ui/styles.css` (new) | Single-column layout, `max-width: 34rem`, focus outline. | accept | ← СВЕРЬ with the narrow screenshot (§4.5). |
| `src/ui/App.test.tsx`, `src/setupTests.ts` (new) | Five UI tests, jest-dom setup. | accept | Tests only. Needs jsdom and Testing Library installed. |
| `src/main.tsx` | Imports `./ui/App` and `./ui/styles.css`. | modify | I changed only the two imports in my own file. |
| `package.json`, `vite.config.ts`, `tsconfig.json` | New scripts, jsdom test setup, strict options. | modify | I merged only the missing dependencies, the `test` block and the `types` entries into my existing files so the old suite still runs. |
| `package-lock.json`, `index.html`, `README_1.md` | Fresh project files. | reject | They would overwrite my project files; I regenerate the lock with `npm install`. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
`evidence/code-desktop.png` shows the page at full width with B1 and B2, the form and the result of one check. `evidence/code-narrow.png` shows the same at about 375 px, checked for no sideways scroll, readable labels and a tappable button. I changed: removed `inputMode="numeric"` from the start and current-time fields. 
---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Budibase, self-hosted in Docker on my computer (app `smart-campus-lowcode`) |
| Plan (must be a free one: say so) | Free: self-hosted, no paid plan used (the "Upgrade for support" item is not used) |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | 'bookings-table.png', 'budibase-T1.png', 'budibase-T2.png', 'budibase-T3.png' |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Text field "Start value(HH:MM)" (`New Text Field`) |
| Duration control | Text field "Duration(minutes)" (`New Text Field 2`) |
| Room-status control | Checkbox "Room is blocked" (`New Checkbox`) |
| Current-time control | Text field "Current time(HH:MM)" (`New Text Field 3`), the value 09:00 is typed in |
| Bookings data (where B1 and B2 live) | Budibase table `bookings` (Budibase DB), columns `bid`, `start`, `end`: B1 10:00–11:00, B2 14:00–15:00 |
| Availability workflow (the rules, in order) | 1 `invalid_time` (start or now is not HH:MM, duration is not a whole number ≥ 1, or end after 24:00); 2 `past_time` (start ≤ now); 3 `too_long` (duration > 120); 4 `room_blocked`; 5 `overlap` (start < booking end and end > booking start, touching is allowed); 6 `available`. The first match wins. Button "Check availability" runs it; `New Text` and `New Text 2` show the decision and the message with the code. |
| Expressions or scripts (paste each one) | Three scripts: button `Update state` (key `result`), `New Text`, `New Text 2`. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Reading B1 and B2 from the table inside the formula | Wrote B1 and B2 into the formula (Data provider did not work for me). |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
B1 and B2 are written inside the formula, not read from the table `bookings`. The decision, the reason code and the message are computed by Budibase on each click; no result was typed in by hand.
---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` | PASS | Available · `available` (Room A-101 is available.) | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap` | PASS | Overlaps the booking 10:00-11:00. (reasonCode: overlap) | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` | PASS | Room A-101 is blocked. (reasonCode: room_blocked) | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `invalid_time` | PASS | Enter a duration from 1 to 120 minutes. (reasonCode: invalid_time) | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | `too_long` | PASS | A booking can last at most 120 minutes. (reasonCode: too_long) | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | `past_time` | PASS | Choose a start time later than now. (reasonCode: past_time) | PASS |
| T7 | 13:00, 60 min | Available · `available` | Available · `available` | PASS | Room A-101 is available. (reasonCode: available)| PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | B1 and B2 unchanged | PASS | unchanged | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 5 minutes | 5 minutes |
| Implementation | 15 minutes | 15-20 minutes |
| Debugging | 15 minutes | 10 minutes|
| Testing | 2 minutes | 5 minutes |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 1 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | `git diff` of text files, then `npx vitest run` | Opening each component's binding in the builder and re-running the cases in Preview; no diff |
| How it is exported | The project folder itself (`app/`, source files) | Screenshots in `lowcode/` |
| How it is version-controlled | Git commits of `app/src` | Only the screenshots and the pasted scripts are in Git; the app lives in the Docker data folder |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| The code-based build passes 129 of 129 automated tests, including T1–T8 (36 domain tests). | measured |
| The builder was easier to start but harder to reuse and review than the code. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration and as the start time into my own running builds. | ok | ok | Code: React renders text, no `innerHTML`; the message strings are fixed and do not echo input. Both give `invalid_time`. |
| Permissions and public sharing | Checked who can open the app. | ok | ok | Code runs only on localhost. Budibase is self-hosted on my computer, the app was only used in Preview, not published |
| Secrets | Searched `app/src` and the builder screens for keys and tokens. | ok | ok | `grep -rniE "key|token|secret" src` |
| Connector access | Listed the data sources. | n/a | ok | Code: no data source, data is in a frozen file. Budibase: only the internal Budibase DB, and the formula does not read it |
| Dependency and platform updates (SCA) | Ran `npm audit` in `week-12/app`. | ok | n/a | Low-code: the platform is the Docker image `budibase/budibase:latest`; I am the one who updates it; n/a means I did not audit the image |
| Safe manual runtime checks (DAST) | The same hostile inputs, plus an empty field, in the browser. | ok | ok | 'Available · `available` (Room A-101 is available.)', 'Overlaps the booking 10:00-11:00. (reasonCode: overlap)', 'Room A-101 is blocked. (reasonCode: room_blocked)' |

**Only my own builds and my own account were tested:** yes 

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | §6 |
| Build and repair time | 30 minutes | 35 minutes | §7.1 |
| Customization | Any rule or layout can be changed in source and covered by a test | Limited to the builder's components and bindings | Rule order and messages were done in code; in Budibase the formula had to be pasted into a binding |
| Security controls | Escaped output, no secrets, `npm audit` available | Depends on the platform; the app is only private because it was not published | §8 |
| Versioning / portability | Git history, runs anywhere with Node | Data and app live in the Docker volume; only screenshots are in Git | §7.3 |
| Ongoing cost | Free; my time for updates | Free self-hosted plan; my time for running Docker and updates | §5.1 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
# Code-based vs low-code: evidence-based comparison

## Bottom line

On this evidence, neither build is demonstrably better.

- Both pass the eight cases, but those cases are thin, and T8 passes almost by construction.
- The code-based build has one unresolved defect that isn't described anywhere. With 8/8 passing, it must sit outside the tested space, so the suite isn't exercising what matters.
- The low-code build has less security evidence than the code-based one, not equal evidence. SCA is "n/a", secrets were only checked in builder screens, and the image is `budibase/budibase:latest`.
- The timing difference (about 37 min vs 35-40 min) is within noise for one person and one run.

## By dimension

| Dimension | What the evidence supports | What it does not support |
| --- | --- | --- |
| Correctness | Both give the expected code for the eight inputs. | Rule order, boundaries, a varying `now`, and the full output contract. The code-based column records only codes, not `isAvailable` or `message`. "0 defects" for low-code means none found, not none present. |
| Maintainability | Only a proxy: debugging took 15 vs 10 min. | Nothing about changing a rule, adding a booking, or reviewing a change. |
| Portability | Both use the same field names and codes. | Whether either build runs elsewhere. The low-code logic lives in the platform, and `:latest` is not reproducible. |
| Cost | Person-minutes only. | Licence, hosting, or resource use. Self-hosting shifts patching to you, as your own SCA note says. |
| Security | Fixed message strings and no `innerHTML` in the React build. `npm audit` was run. | See the risk register. Several "ok" cells have no recorded output. |

## Unsupported assumptions and the evidence that would verify each

| # | Assumption or risk | Evidence needed |
| --- | --- | --- |
| 1 | The unresolved code-based defect is minor. | Defect ID, reproducing input, expected vs observed, severity, and a failing test that captures it. |
| 2 | Rule order is correct in both builds. | A table of extra cases run on both builds: `08:00,121` should give `past_time`. `23:00,121` should give `invalid_time` (end after 24:00, rule 1 before 3). `08:00` with the room blocked should give `past_time`. `10:30` blocked should give `room_blocked`. |
| 3 | Boundaries are correct. | `09:00,30` should give `past_time`, and `09:01,30` should be handled consistently. Durations 1 and 120 should pass. `11:00,60` touches B1's end and should be `available`. `14:00,60` should be `overlap`. Also test `30.5`, an empty field, and `abc`. |
| 4 | `now` is truly an input, not the real clock. | Set `now=12:00` and run T1 (11:30). Both builds should return `past_time`. |
| 5 | T8 proves bookings are unchanged. | Before/after dump of the bookings in each build. For code, a deep-equality assertion plus a review showing no write path. For low-code, where B1 and B2 are stored (if they are hardcoded in a formula, T8 is trivially true). |
| 6 | Hostile input is handled safely in both builds. | The recorded output for each input (`abc`, `-5`, `<img src=x onerror=alert(1)>`, empty) per build, plus a console or DOM check that no alert fired. For Budibase, which component renders the message: plain text, or markdown/HTML. Your DAST evidence cell currently shows T1-T3 outputs, not these results. |
| 7 | Invalid *start* input returns `invalid_time`. | The contract only defines `invalid_time` for the duration or an end after 24:00. Either record this as a design decision, or show the observed output and don't claim it as contract behaviour. |
| 8 | "Localhost only" means not exposed. | `ss -tlnp` (or equivalent) showing 127.0.0.1 vs 0.0.0.0 for the dev server and the Budibase port, `docker ps` port mappings, and a failed request from another device on your LAN. For Budibase, also evidence that the admin account uses a strong, non-default credential. |
| 9 | There are no secrets. | The saved grep output, widened to the repo root, `.env*`, the built bundle, and git history (e.g. gitleaks). `key` also matches React `key=` props, so review the hits. For Budibase, `docker inspect` or the compose file, showing platform secrets are not at sample or default values. |
| 10 | Dependencies are safe. | For code: `npm audit` output with date, severity counts, and a committed lockfile. For low-code: image digest, platform version, and a scan report (Trivy, Grype or Docker Scout). Until then, record low-code SCA as unknown, not parity. |
| 11 | Low-code is faster to debug. | Build order, prior experience with each tool, and timestamps. If code was built first, low-code benefited from already knowing the rules, so repeat with swapped order or a second builder. |
| 12 | Either build is maintainable. | A change experiment on both: raise the max to 90 min and add B3 16:00-17:00. Record screens or files touched, minutes, diff size, and which of T1-T8 had to change. For low-code, compare two exports. |
| 13 | Either build is portable. | Clean clone, `npm ci`, build, and T1-T8 on another machine. For low-code, export the app, import into a fresh container pinned to the same version, and rerun T1-T8, noting any manual rebuild. |
| 14 | Cost is similar. | The licence or plan terms for the Budibase version you used (checked on a stated date), `docker stats` memory/CPU, image size, and a hosting estimate. Include minutes per change from #12, not just initial build. |
| 15 | Results transfer to a real system. | Both builds run the logic client-side with no persistence, login or concurrency. Double-booking races, server-side validation and authorization are untested. Either scope the conclusions to this lab, or add a test with two simultaneous requests against a shared store. |

## Suggested edits to your tables

- **§6:** record the raw output (`isAvailable`, `reasonCode`, `message`) for both builds, and add the extra cases from #2-4 as supplementary rows.
- **Security table:** change "ok" to "ok, scope: …" where the check was partial (permissions, secrets). Keep the low-code SCA "n/a", but state that it leaves low-code security less verified.
- **§7.2:** replace "Unresolved defects: 1" with a defect ID and description.

If you can supply the defect description and the outputs from #2-#6, I can help rework the verdicts.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| T8 in the low-code build passes trivially if B1 and B2 are hardcoded in a formula. | The button formula contains the array of B1 and B2 and never writes anything. The table `bookings` is not read. This is what §5.4 says. | confirmed |
| `now` is a real input and not the real clock in both builds (point 4: with `now=12:00`, T1 gives `past_time`). | Code: `availability.ts` uses no `Date`, and `now` comes from the Current time field. Test "start equal to now is past_time" exists. | plausible (change to confirmed after your run) |
| The unresolved code-based defect "must sit outside the tested space, so the suite isn't exercising what matters." | `npm run build` type errors, the AI is wrong about the cause: the defect is in `tsc` and `tsconfig.json`, not in a booking rule, and 129 tests pass. | unsupported |

### 9.4 My recommendation

**Recommended:** low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
I choose low-code. Because it was easy to install, interesting to setup and easier for checking. On code-based there was error which was hard to debug, and I still can not run 'npm run build' without errors, even if I tried to debug for hours
### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| A2 | `app/node_modules` exists on disk from `npm install`. It is not committed; I did not delete it before the check. |
| L7 | Section 7.1: the minutes per phase were not filled in. |
| L10 | Section 9.3 has 2 checked claims, 3 are needed. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
During this lab, I used AI to build the code-based version of the Smart Campus availability checker. It created the main availability logic, validation, UI components, and tests. AI also helped me organize the project into separate parts. However, the implementation was not perfect. I still had a build error that I could not fully fix, even though the automated tests passed. I also checked the low-code version in Budibase and noticed that bookings were written directly in the formula instead of being read from the database table. I personally tested both versions using T1–T8. For example, T1 confirmed that a future time with no conflict returns Available. This lab helped me understand the importance of checking AI-generated code and comparing real test results instead of trusting suggestions automatically.