# SIS #06 — Report

**Name:** Barakhan Akniyet
**Group:** Monday 16:00-19:00
**Date:** 2026-12-10

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Smart Campus Room Availability: checks whether the fictional room A-101 is free for a requested time |
| The feature (one line) | Check a start time and duration against fixed bookings and show Available / Unavailable with a reason code and a message |
| Starting version (`new`, or the commit hash of the unchanged starting version) | 6d5b99e |
| Code-based stack (language, framework) | TypeScript, React 18, Vite 5, Vitest 2.1.9  |
| Low-code platform and plan | Budibase, free |
| Assistant (tool) | Claude |
| Exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Environment (OS, browser, editor, runtime versions) | macOS (MacBook Air), Chrome, VS Code, Docker for Budibase, Node |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->
A student on a campus wants to know quickly whether a room is free at a time they choose. Today they would have to ask staff or look at a timetable and compare times by hand, which is slow and easy to get wrong. The feature takes a start time, a duration in minutes, the current time and whether the room is blocked, and compares them with the existing bookings. It answers Available or Unavailable, gives one reason code (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap` or `available`) and a short message that explains the decision. The rules run in a fixed order and the first one that matches wins. Touching another booking at its start or end is allowed. A check only reads the data and never changes the bookings. In scope: one fictional room, one day, minute precision, two fixed bookings (B1 10:00–11:00, B2 14:00–15:00), both a code-based and a low-code build, and the same eight test cases on both. Out of scope: login, a real database, saving a new booking, several rooms, dates, time zones, real student data and any deployment.
### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A start 11:30 with 60 minutes, now 09:00, room not blocked, shows Available and code `available`. | normal | Run the case in both builds and compare the code (test T1). |
| AC2 | A request that overlaps B1 or B2 shows Unavailable and `overlap`; one that only touches a booking's end or start is Available. | normal | Cases 10:30/60 (overlap) and 13:00/60 (touching), tests T2 and T7. |
| AC3 | A blocked room shows Unavailable and `room_blocked`, even when the time is free. | failure | Tick "Room is blocked" and run 11:30/60, test T3. |
| AC4 | A duration of 0, a non-number or an end after 24:00 gives `invalid_time` and an understandable message, not a crash. | invalid input | Cases 11:30/0, `abc`, 23:00/61 in both builds. |
| AC5 | A start not later than now gives `past_time`, and a duration over 120 minutes gives `too_long`. | invalid input | Cases 08:00/30 and 11:30/121, tests T6 and T5. |
| AC6 | After any number of checks the bookings are still exactly B1 and B2. | normal | Run T1–T7, then compare the bookings (test T8). |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `start`: text "HH:MM", 00:00–23:59. `durationMinutes`: whole number, 1–120. `now`: text "HH:MM". `roomBlocked`: true or false. `bookings`: fixed list B1 10:00–11:00 and B2 14:00–15:00. |
| Outputs | `isAvailable` (true or false), `reasonCode` (one of six codes), `message` (short text). |
| Rules | In this order, first match wins: 1 `invalid_time` (bad time, duration not a whole number or below 1, end after 24:00); 2 `past_time` (start not later than now); 3 `too_long` (duration over 120); 4 `room_blocked`; 5 `overlap` (start < booking end and end > booking start, touching allowed); 6 `available`. The bookings are never changed. |
| Error feedback | A fixed message per code, for example "Enter times as HH:MM.", "Enter a duration from 1 to 120 minutes.", "Choose a start time later than now.", "A booking can last at most 120 minutes.", "Overlaps the booking 10:00-11:00." No crash and no raw error text. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | start 11:30, 60 min, now 09:00, not blocked | Available · `available` |
| 2 | start 10:30, 60 min, now 09:00, not blocked | Unavailable · `overlap` |
| 3 | start 11:30, 60 min, now 09:00, blocked | Unavailable · `room_blocked` |
| 4 | start 11:30, 0 min, now 09:00 | `invalid_time` |
| 5 | start 11:30, 121 min, now 09:00 | `too_long` |
| 6 | start 08:00, 30 min, now 09:00 | `past_time` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `src/domain/availability.ts: parseTime and rule 1 of checkAvailability` (and `src/ui/parseDuration.ts: parseDurationInput`) | Rejects a start or now that is not HH:MM, a duration that is not a whole number of at least 1, and an end after 24:00, with the code `invalid_time`. `parseDurationInput` only turns typed text into a number. |
| Core logic | `src/domain/availability.ts: checkAvailability` (data in `src/domain/fixedData.ts`) | Pure function without React, DOM or clock. Applies the rules in order: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`. Never changes the bookings. |
| User-facing output | `src/ui/App.tsx` and `src/ui/ResultView.tsx` | The form (start, duration, current time, blocked checkbox), the list of B1 and B2, and the result block with the title, the message and the `reasonCode`. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
npm install
npm run dev        
npx vitest run  
npm run build      
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->
`evidence/code-desktop.png` shows: the page at full width with B1 and B2, the filled form and one result (for example Available for 11:30, 60 min). `evidence/code-narrow.png` shows: the same page at about 375 px width. Both were taken on my own machine from `npm run dev`.
### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Sent the deck's implementation prompt ("Act as a software engineering assistant. Implement the Smart Campus availability contract in my computer (VS Code, React + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.") with the contract. | To get the rules, the form and the tests as separate parts. |
| 2 | edit | Merged the assistant's project into my existing project instead of copying it over: only `src/domain/` and `src/ui/` were taken, and I fixed the `package.json` dependency versions (`@testing-library/jest-dom@^6.4.8`) after an ERESOLVE conflict with Vitest 2.1.9. | Copying the whole project would have overwritten my config and the older tests. |
| 3 | decision | Touching another booking at its start or end is allowed (not an overlap). | The code and the tests of the starting version agree on it, and the contract uses `start < booking.end && end > booking.start`. |
| 4 | decision | An unparseable start or now returns `invalid_time`. | The assistant assumed it; no other code fits, and I accepted it and recorded it as an assumption. |
| 5 | decision | The case tests were written from the contract before either version was built. | So that the suite checks the specification and not what was built. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Budibase, self-hosted in Docker on my computer (app `smart-campus-lowcode`) |
| Plan (`free` and its name) | free (self-hosted Community, no paid plan used) |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode-T1.png`, `lowcode-T2.png`, `lowcode-T3.png` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Three text fields "Start value(HH:MM)", "Duration(minutes)" and "Current time(HH:MM)" (typed value 09:00), and a checkbox "Room is blocked". |
| Rules | A button "Check availability" runs the action "Update state" with the key `result`. The formula applies the rules in order, the first match wins: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap` (touching allowed), `available`. |
| Outputs | Text block `New Text` shows Available, Unavailable or Check your input; text block `New Text 2` shows the message and `(reasonCode: ...)`. Both read the state `result`. |
| Sample data | B1 10:00–11:00 and B2 14:00–15:00 are written inside the formula. The table `bookings` (Budibase DB, columns `bid`, `start`, `end`) holds the same two rows but the formula does not read it. |
| Expressions | (с `$("const toMin = (t) => {
  const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(t || "").trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
const startRaw = $("[New Text Field].Value");
const durRaw   = $("[New Text Field 2].Value");
const nowRaw   = $("[New Text Field 3].Value");
const blocked  = $("[New Checkbox].Value");
const rows = [
  { start: "10:00", end: "11:00" },
  { start: "14:00", end: "15:00" },
];

const start = toMin(startRaw), now = toMin(nowRaw);
const dur = Number(String(durRaw).trim());
const res = (ok, code, msg) => ({ ok, code, msg });

if (start === null || now === null) return res(false, "invalid_time", "Enter times as HH:MM.");
if (String(durRaw).trim() === "" || !Number.isInteger(dur) || dur <= 0)
  return res(false, "invalid_time", "Enter a duration from 1 to 120 minutes.");
const end = start + dur;
if (end > 1440) return res(false, "invalid_time", "The booking must end by 24:00.");
if (start <= now) return res(false, "past_time", "Choose a start time later than now.");
if (dur > 120) return res(false, "too_long", "A booking can last at most 120 minutes.");
if (blocked) return res(false, "room_blocked", "Room A-101 is blocked.");
for (const b of rows) {
  const bs = toMin(b.start), be = toMin(b.end);
  if (start < be && end > bs)
    return res(false, "overlap", "Overlaps the booking " + b.start + "-" + b.end + ".");
}
return res(true, "available", "Room A-101 is available.");")`). |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| I could not get the formula to read the rows of the `bookings` table (the Data provider and drag-and-drop did not work for me). | I wrote B1 and B2 as an array inside the formula. |
| Typed text fields accept any text, so the formula must check the format itself. | The formula checks `HH:MM` with a regular expression and a whole-number duration, and returns `invalid_time` with a message. |
| Free self-hosted Budibase has no version control or code review. | I saved screenshots and pasted the scripts into the report. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->
B1 and B2 are written inside the formula, not read from the table `bookings`; the table exists but is not used by the logic. The decision, the reason code and the message are computed by Budibase on each click and no result was typed in by hand. 
---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | start 11:30, 60 min, now 09:00, not blocked | Available · `available` | | | | |
| T2 | normal | start 10:30, 60 min, now 09:00, not blocked | Unavailable · `overlap` ("Overlaps the booking 10:00-11:00.") | | | | |
| T3 | boundary | start 11:00, 30 min (touches the end of B1) | Available · `available` | | | | |
| T4 | boundary | start 11:30, 121 min (one past the 120 limit) | `too_long` ("A booking can last at most 120 minutes.") | | | | |
| T5 | invalid | start 11:30, 0 min | `invalid_time` ("Enter a duration from 1 to 120 minutes.") | | | | |
| T6 | invalid | start 11:30, duration `abc` | `invalid_time`, no crash | | | | |
| T7 | repeated | start 11:30, 60 min, press Check twice | The same result both times (Available · `available`); bookings still exactly B1 and B2 | | | | |
| T8 | error | start 11:30, duration empty | `invalid_time` with the message "Enter a duration from 1 to 120 minutes.", no raw error text | | | | |
| T9 (extra) | normal | start 11:30, 60 min, room blocked = yes | Unavailable · `room_blocked` | | | | |
| T10 (extra) | invalid | start 08:00, 30 min, now 09:00 | `past_time` | | | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
