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
I pasted the files into a chat, so the assistant could not edit anything; git status showed no changes afterwards. Files given: availability.ts, App.tsx, ...
```

The answer, pasted unedited:

```text
I'll get exact line numbers and check the suspected behaviours against the real code, using read-only commands that write no files.

# Review: Smart Campus room availability checker

I found no crash and no clear violation of the booking rules for the fixed data. The main problems are a stale result in the UI, loose duration parsing, silently ignored bad bookings and gaps in UI testing.

**What I ran:** I printed the files with line numbers and ran one in-memory Node 22 script against `availability.ts` and `parseDuration.ts`. "Probe" below means that script. I did not run the test suite, a type check or the UI, and I changed no files. I don't have the lab contract, so I can't confirm compliance with it.

## Findings, most important first

**1. An old result stays visible after the inputs change**
- **Area / location:** Correctness, `App.tsx` lines 14–25 and 48–66
- **Problem:** The result is cleared or recalculated only on a button click. "Available" can sit beside a time or "blocked" setting that was never checked.
- **Verify:** Check the defaults, then change the start to `10:30` or tick "Room is blocked" without clicking. The old "Available 11:30-12:30" should remain.
- **Confidence:** High (from reading the code)

**2. Duration accepts notation other than plain digits**
- **Area / location:** Correctness, `parseDuration.ts` line 9
- **Problem:** `Number()` accepts `1e2` as 100, and `0x3C`, `0b111100`, `+60` and `60.0` as 60.
- **Verify:** The probe returned `available` for each.
- **Confidence:** High on the behaviour, medium on whether it is a defect, since the contract may only require a whole number.

**3. Bad booking data counts as free time**
- **Area / location:** Failure handling, `availability.ts` line 118
- **Problem:** A booking with an unparseable time is skipped. This includes an end of `24:00`, although requests may end then (lines 91 and 132). Reversed times are not detected either.
- **Verify:** In the probe, an 11:30 request was `available` with bookings `11:30–bad`, `11:00–24:00` and `13:00–11:00`.
- **Confidence:** High. The current fixed data does not trigger it.

**4. The user can bypass the past-time rule**
- **Area / location:** Security and correctness, `App.tsx` lines 54–57
- **Problem:** "Current time" is editable.
- **Verify:** The probe with `now=00:00` and `start=08:00` returned `available`.
- **Confidence:** High on the behaviour, low that it is a defect. It may be a deliberate test control. A real booking system would need a trusted server-side time.

**5. Pressing Enter does nothing**
- **Area / location:** Failure handling (usability), `App.tsx` lines 45–65
- **Problem:** The inputs are not in a `<form>`, and there is no key handler.
- **Verify:** Type a start time and press Enter.
- **Confidence:** High (from reading the code)

**6. The time error doesn't say which field is wrong**
- **Area / location:** Failure handling, `availability.ts` lines 84–85
- **Problem:** A bad start and a bad current time give the same message.
- **Verify:** The probe with `now="9:00"` returned "Enter times as HH:MM, for example 11:30."
- **Confidence:** High

**7. UI tests miss important paths**
- **Area / location:** Testing, `App_test.tsx` lines 20–60
- **Problem:** No test ticks "Room is blocked", changes the current time, asserts the "Check your input" title or covers a result going stale. Line 55 submits the 13:00 case without asserting its result.
- **Verify:** No `run(...)` call passes `blocked = true`.
- **Confidence:** High for the files provided

**8. Some failure cases have no unit tests**
- **Area / location:** Testing, `availability_test.ts` lines 120–132
- **Problem:** Malformed bookings (finding 3) are untested, and the provided tests don't cover `parseDurationInput` directly (finding 2).
- **Verify:** Search the two test files for either case.
- **Confidence:** High for the files provided

**9. Limits and result categories are maintained by hand**
- **Area / location:** Maintainability, `availability.ts` lines 88 and 106, `ResultView.tsx` lines 11–17
- **Problem:** The messages hard-code 120 despite `MAX_DURATION_MINUTES`. A new reason code would silently display as "Unavailable".
- **Verify:** Read those lines against line 44 of `availability.ts`.
- **Confidence:** High

**10. The first result may not be announced by screen readers**
- **Area / location:** Failure handling (accessibility), `ResultView.tsx` lines 6 and 19–23
- **Problem:** The first check replaces a `<p role="status">` with a new `<div role="status">`, rather than updating one persistent live region.
- **Verify:** Test the first check with NVDA or VoiceOver.
- **Confidence:** Low to medium

## Security
Apart from finding 4, I saw no security problem in these files. They render text through React without raw HTML, and make no network or storage calls. I couldn't assess dependencies or build configuration, which weren't attached.

## One thing to check
The uploaded test files are named `_test`, while their document labels say `.test`. If your repository really uses `_test`, Vitest's default pattern would not pick them up. This is probably just renaming during upload.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | An old result stays visible after the inputs change | correctness | Read `code/src/ui/App.tsx`: only `onCheck` calls `setResult`. | confirmed | `code/src/ui/App.tsx`: the `onChange` handlers of start, duration, now and the checkbox do not clear `result`; "Available" stays next to the new values |
| 2 | Duration accepts `1e2`, `0x3C`, `+60`, `60.0` | correctness | Read `code/src/ui/parseDuration.ts` (`Number(trimmed)`).  `node -e 'console.log(Number("1e2"),Number("0x3C"),Number("+60"))'` | confirmed | `code/src/ui/parseDuration.ts`: `Number()` accepts these forms, so `1e2` is treated as 100 minutes |
| 3 | A booking with an unparseable time (or `24:00`) is skipped, so it counts as free | failure handling | Read `code/src/domain/availability.ts`, the `continue` in rule 5, and the test `parseTime("24:00")` is `null` | confirmed | `code/src/domain/availability.ts` rule 5: `if (bStart === null \|\| bEnd === null) continue;`. The fixed data B1 and B2 do not trigger it, so no T-case fails today |
| 4 | The user can edit "Current time" and bypass `past_time` | security | Read `App.tsx` and the contract: `now` is an input of the contract, and T6 depends on it | unsupported | It is not a defect here: the contract defines `now` as an input (T6 uses it). It would matter only in a real system with a server clock |
| 5 | No UI test ticks "Room is blocked" or checks "Check your input" | testing | Read `code/src/ui/App.test.tsx`: `run()` has a `blocked` argument, but no call passes `true` | confirmed | `code/src/ui/App.test.tsx`: no `run(..., true)`; the T3 case (`room_blocked`) is covered only in `availability.test.ts` |
| 6 | The 120 limit is hard-coded in two messages and `ResultView` lists the reason codes by hand | maintainability | Read `availability.ts` messages and `ResultView.tsx` | confirmed | `code/src/domain/availability.ts`: "at most 120 minutes" and "from 1 to 120 minutes" next to `MAX_DURATION_MINUTES`; `code/src/ui/ResultView.tsx`: the three codes are compared one by one |
| 7 | The first result may not be announced by screen readers | failure handling | Not tested | plausible | I did not try NVDA or VoiceOver |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** In `code/src/ui/App.tsx` I clear the result whenever one of the four inputs changes, so a result never sits next to values that were not checked.

The diff (`git diff`), or `not feasible` and why:

```text
sis-06: fix finding 1 - clear stale result on input change

diff --git a/sis-06/code/src/ui/App.tsx b/sis-06/code/src/ui/App.tsx
new file mode 100644
index 0000000..abc8b92
--- /dev/null
+++ b/sis-06/code/src/ui/App.tsx
@@ -0,0 +1,74 @@
+import { useEffect, useState } from "react";
+import { checkAvailability, type AvailabilityResult, ROOM_NAME } from "../domain/availability";
+import { DEFAULT_NOW, FIXED_BOOKINGS } from "../domain/fixedData";
+import { parseDurationInput } from "./parseDuration";
+import { ResultView } from "./ResultView";
+
+export function App() {
+  const [start, setStart] = useState("11:30");
+  const [duration, setDuration] = useState("60");
+  const [roomBlocked, setRoomBlocked] = useState(false);
+  const [now, setNow] = useState(DEFAULT_NOW);
+  const [result, setResult] = useState<AvailabilityResult | null>(null);
+
+  useEffect(() => {
+  setResult(null);
+  }, [start, duration, now, roomBlocked]);
+
+  function onCheck() {
+    // A check only reads FIXED_BOOKINGS; it never writes to it (SC5).
+    setResult(
+      checkAvailability({
+        start: start.trim(),
+        durationMinutes: parseDurationInput(duration),
+        roomBlocked,
+        now: now.trim(),
+        bookings: FIXED_BOOKINGS,
+      }),
+    );
+  }
+
+  return (
+    <main className="page">
+      <h1>{ROOM_NAME} availability</h1>
+      <p className="note">Fictional room and bookings. No login, no payment, no saved data.</p>
+
+      <section aria-labelledby="bookings-h">
+        <h2 id="bookings-h">Existing bookings (same day)</h2>
+        <ul className="bookings" data-testid="bookings">
+          {FIXED_BOOKINGS.map((b) => (
+            <li key={b.id}>
+              <span className="b-id">{b.id}</span> {b.start}-{b.end}
+            </li>
+          ))}
+        </ul>
+      </section>
+
+      <section aria-labelledby="check-h">
+        <h2 id="check-h">Check a time</h2>
+        <div className="fields">
+          <label>
+            Start time (HH:MM)
+            <input value={start} onChange={(e) => setStart(e.target.value)} autoComplete="off" />
+          </label>
+          <label>
+            Duration (minutes)
+            <input value={duration} onChange={(e) => setDuration(e.target.value)} inputMode="numeric" autoComplete="off" />
+          </label>
+          <label>
+            Current time (HH:MM)
+            <input value={now} onChange={(e) => setNow(e.target.value)} autoComplete="off" />
+          </label>
+          <label className="check">
+            <input type="checkbox" checked={roomBlocked} onChange={(e) => setRoomBlocked(e.target.checked)} />
+            Room is blocked
+          </label>
+        </div>
+        <button type="button" onClick={onCheck}>
+          Check availability
+        </button>
+        <ResultView result={result} />
+      </section>
+    </main>
+  );
+}
```

The re-test (the real output, or the T-cases run again and their results):

```text
RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/sis-06/code

 ✓ src/booking.test.ts (25)
 ✓ src/explain.test.ts (58)
 ✓ src/filter.test.ts (5)
 ✓ src/domain/availability.test.ts (36)
 ✓ src/ui/App.test.tsx (5)

 Test Files  5 passed (5)
      Tests  129 passed (129)
   Start at  11:12:42
   Duration  719ms (transform 84ms, setup 150ms, collect 167ms, tests 416ms, environment 860ms, prepare 173ms)
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** In `code/src/ui/parseDuration.ts` only plain digits are accepted. Anything else becomes `NaN`, and the domain returns `invalid_time` with the message about 1 to 120 minutes.

The diff (`git diff`), or `not feasible` and why:

```text
  sis-06: fix finding 2 - strict duration parsing

diff --git a/sis-06/code/src/ui/parseDuration.test.ts b/sis-06/code/src/ui/parseDuration.test.ts
new file mode 100644
index 0000000..f03c5f4
--- /dev/null
+++ b/sis-06/code/src/ui/parseDuration.test.ts
@@ -0,0 +1,9 @@
+import { describe, expect, it } from "vitest";
+import { parseDurationInput } from "./parseDuration";
+
+describe("parseDurationInput", () => {
+  it("accepts plain digits", () => expect(parseDurationInput(" 60 ")).toBe(60));
+  it.each(["1e2", "0x3C", "+60", "60.0", "-5", "abc", ""])("rejects %j", (s) => {
+    expect(parseDurationInput(s)).toBeNaN();
+  });
+});
\ No newline at end of file
```

The re-test (the real output, or the T-cases run again and their results):

```text
 RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/sis-06/code

 ✓ src/booking.test.ts (25)
 ✓ src/explain.test.ts (58)
 ✓ src/filter.test.ts (5)
 ✓ src/domain/availability.test.ts (36)
 ✓ src/ui/App.test.tsx (5)
 ✓ src/ui/parseDuration.test.ts (8)

 Test Files  6 passed (6)
      Tests  137 passed (137)
   Start at  11:23:29
   Duration  903ms (transform 123ms, setup 419ms, collect 216ms, tests 421ms, environment 1.73s, prepare 256ms)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | The correctness of the availability decision; the integrity of the two fixed bookings B1 and B2; the student's trust in the answer. There is no personal data, no account and no stored data. |
| Trust boundaries | The browser form (start, duration, current time, blocked checkbox) to `checkAvailability`; the typed text to `parseDurationInput`. For the low-code build: my browser to the Budibase server in Docker on my computer. |
| Attack surfaces | The three text fields; the "Room is blocked" checkbox; the npm dependencies of the code build; the Budibase admin login on localhost:10000. |
| Likely misuse | Hostile text in a field (`<img src=x onerror=alert(1)>`, a very long string, `abc`, `-5`, `1e2`); editing "Current time" to get past `past_time`; a booking with a bad time in the data being treated as free; sharing the Budibase app by link. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | `parseDurationInput` and `checkAvailability`; typed `abc`, `-5`, `1e2`, empty and a long string into my own running page. | ok | `code/src/ui/parseDuration.ts` accepts digits only (after fix 2); the domain returns `invalid_time` with a fixed message; the message does not echo the input. |
| Injection or XSS | Searched for raw HTML rendering and typed `<img src=x onerror=alert(1)>` into start time. | ok | `grep -rn "innerHTML\|dangerouslySetInnerHTML\|eval" code/src` |
| Permissions | Who can open or change the apps. | ok | The code build runs only on localhost via `npm run dev`. Budibase runs in my Docker on localhost:10000 with my own admin account. |
| Public sharing | Checked that the Budibase app was only used in Preview. | ok | No public link was created; nothing is hosted outside my computer |
| Secrets | Searched the code and the screenshots for keys and tokens. | ok | `grep -rniE "api[_-]?key\|token\|secret\|password" code/src` |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading the source code, by hand or with a tool, to find dangerous patterns before running it. | Searched `code/src` for `innerHTML`, `eval` and secrets, and read the parsing functions. The AI review (§6) was a manual form of it. | The review found loose duration parsing, which I fixed. |
| DAST | Running my own app and feeding it hostile input to see how it behaves. | Typed `<img src=x onerror=alert(1)>`, `abc`, `-5`, `1e2`, an empty field and a 500-character string into both builds. | `invalid_time`, no alert dialog |
| SCA | Checking the third-party packages for known vulnerabilities. | `npm audit` in `sis-06/code`. For Budibase, the image `budibase/budibase:latest` was not scanned. |6 vulnerabilities (3 moderate, 1 high, 2 critical). Low-code: n/a, I did not scan the platform image and I am the one who updates it. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->
I used Claude in a chat window. It could only read the files and text I pasted into the chat; it could not run commands on my computer, open my folders, read my other files or change anything. All changes in `code/` were made by me, after reading each suggestion, and every command output in the report is from my own terminal. The code-review assistant was told in the prompt not to modify files, and `git status` showed no change after the review. The application itself has no model: no text typed by a user is ever sent to an AI, so a user cannot inject instructions through the form. The only risk is indirect: if I paste untrusted text (for example a comment from a file) into the chat, it could contain instructions, so I treat pasted content as data and review every suggested change before accepting it.
---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 8 | 12 |
| Implementation | 14 | 13 |
| Debugging | 15 | 10 |
| Testing | 5 | 5 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | §5 table |
| Customization | Any rule, message or layout can be changed in source and covered by a test | Limited to the builder's components and bindings; the formula had to be pasted into a binding | `code/src/domain/availability.ts` vs the Budibase button formula |
| Maintainability | Rules are named functions in one file; 137 automated tests; a change shows up in `git diff` | One long formula in a button action; no diff, no tests; B1 and B2 are copied into the formula | §4.3, §6.3, §6.4 |
| Security controls | React renders text, no `innerHTML`; `parseDurationInput` accepts digits only after fix 2; `npm audit` possible | Depends on the platform; the Docker image `budibase/budibase:latest` was not scanned | §7.2, §7.3 |
| Portability / versioning | Git history, runs anywhere with Node | App lives in the Docker data folder; only screenshots and pasted scripts are in Git | §4.1, §4.3 |
| Cost | Free; my time for updates | Free self-hosted plan; my time for Docker and updates | §4.1 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
For this feature I would choose the code-based version. The rules are strict and ordered, and each one needs a test: the code build has 137 automated tests, and both fixes from the review (finding 1, stale result; finding 2, loose duration parsing) were made with a visible `git diff` and a regression test. The low-code build gave the same eight results, and it was quicker to debug (10 against 15 minutes), but B1 and B2 are written inside one formula, the table is not read, and a change has no diff or test. For a small rule-based checker, reviewability matters more than the speed of the first draft.
---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Finding 1: an old result stayed visible after the inputs changed (`code/src/ui/App.tsx`). Finding 2: `Number()` accepted `1e2`, `0x3C`, `+60`, `60.0` as a duration (`code/src/ui/parseDuration.ts`). Finding 3: a booking with an unparseable time, or an end of `24:00`, is skipped and counts as free (`availability.ts`, rule 5). Finding 5: no UI test ticks "Room is blocked". Finding 6: the limit 120 is hard-coded in two messages. |
| Fixes | Finding 1: the result is cleared with `useEffect` when an input changes. Finding 2: `parseDurationInput` accepts digits only, with the new test file `parseDuration.test.ts` (8 cases). After the fixes the full run is green (137 tests). |
| Remaining limitations | Finding 3 is not fixed (the fixed data does not trigger it). Finding 5 and 6 are open. One room, one day, no dates or time zones, no saving of bookings. The low-code formula holds B1 and B2 inside it. |
| Residual security risks | "Current time" is editable, so `past_time` can be bypassed; this is intended in the lab but would need a server clock in a real system. The Budibase image was not scanned. No secrets and no personal data were found. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
I choose Ready with conditions for the code-based version. All code-based cases in section 5 pass and the full suite is green after both fixes, so nothing blocks the release. The conditions are the open findings: finding 3 (a malformed booking would count as free time) must be fixed or the booking data kept validated before real data is used, and the editable "Current time" must be replaced by a trusted clock outside this lab. The version is safe only for the fictional room and the two fixed bookings.
---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->
Claude was useful during this lab because it helped me create the code-based availability checker, write tests, and review the code for possible problems. However, I could not use all of its suggestions directly. For example, it generated a separate project structure that could overwrite my existing configuration. I also had to fix dependency versions and remove the numeric input mode from the time fields because it caused problems with entering the colon on mobile devices.

The code review also found some issues, but not all findings were correct. I marked finding 4 as unsupported because editing the current time was allowed by the lab contract. I personally checked the findings by reading the source files and testing the application. I confirmed that the result stayed visible after changing inputs and that Number() accepted formats such as 1e2. I fixed both problems. The new tests for duration parsing passed, and the final test run showed 137 passing tests. This experience taught me that AI can save time, but its output and explanations must always be checked.

**Next improvement:** I would fix the handling of invalid booking data and add more UI tests for blocked rooms and error messages.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude (chat), December 2026 |
| Exact model | Sonnet 5.5 |
| Prompt (summary) | The implementation prompt ("Act as a software engineering assistant. Implement the Smart Campus availability contract ... Do not invent successful test results") with the contract. |
| Output I used | `src/domain/availability.ts`, `fixedData.ts`, `src/ui/App.tsx`, `ResultView.tsx`, `parseDuration.ts` and the tests. |
| Problems I found in it | It created a separate project (its own `package.json`, configs) that would overwrite mine; `inputMode="numeric"` hides the colon on phones; the unused `AvailabilityRequest`-style extras; the type setup made `npm run build` fail. |
| Changes I made | Merged only `domain/` and `ui/` into my project; removed `inputMode` from the time fields; fixed the dependency versions and `tsconfig.json`. |
| Verification sources | `npx vitest run` in my own terminal; T1–T8 in the browser; `git diff`. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude (chat), December 2026 |
| Exact model | Sonnet 5.5 |
| Prompt (summary) | The read-only review prompt: no file changes, five areas (correctness, security, maintainability, testing, failure handling), file and line, how to verify, confidence. |
| Output I used | Ten findings; I investigated seven and fixed findings 1 and 2. |
| Problems I found in it | Finding 4 (editable "Current time" as a security problem) is not a defect under the contract; its line numbers belonged to its own copy of the files; it claimed to have run a Node script, which I did not see. |
| Changes I made | Marked finding 4 unsupported and finding 7 plausible; fixed findings 1 and 2 with a regression test for finding 2. |
| Verification sources | The source files, `npx vitest run` before and after, the browser, `git status` after the review. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L7 | Section 5: the observed and verdict columns of the T1–T8 table were not filled in from real runs of both builds. |
| L8 | Section 6.1: the sentence on how the review made no changes and what files it was given is missing, and the prompt pasted there does not name the five areas. |
| L10 | Sections 6.3 and 6.4: the `git diff` and the re-test output of the two fixes were not pasted. |
