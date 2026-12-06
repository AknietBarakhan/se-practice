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
| Low-code builder | |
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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
