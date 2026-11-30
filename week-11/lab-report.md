# Week 11 — Lab report

**Name:** Barakhan Akniyet
**Group:** Monday 16:00-19:00
**Date:** 2026-11-28

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Claude |
| Its exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Assistant I reviewed with (tool) | Claude |
| Its exact model (with its version, or `not displayed`) | Sonnet 5.5 |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | bd03070 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | v2.1.9 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 2 test files, 30 tests passed |
| `npm run build` | yes | fail | `tsc` error TS2305 in `src/booking.test.ts`: module "./booking" has no exported member "Interval" |
| `npm run lint` | no | missing | npm error: Missing script: "lint" |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-11/app

 ✓ src/booking.test.ts (25)
 ✓ src/filter.test.ts (5)

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  15:10:52
   Duration  205ms (transform 36ms, setup 0ms, collect 37ms, tests 3ms, environment 0ms, prepare 75ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `src/booking.ts`, `canBook` [and `checkRoom` if it is exported] |
| The UI component | `src/App.tsx`, `App` |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->
As a student, I want a short explanation of room availability so I understand the decision.
### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, [max length from README] | rejected if empty, not a string, or longer than [max]; [rule for allowed characters] |
| `start` | input | string "HH:MM" or integer minutes [per README] | rejected if malformed or out of the day's range |
| `end` | input | same type as `start` | rejected if malformed, out of range, or not after `start` |
| `isAvailable` | input | boolean | rejected if not a boolean (the rule engine's decision, not the model's) |
| `reasonCode` | input | string, one of [the list in README] | rejected if it is not one of the allowed codes |
| `explanation` | output | string, [max length] | generated text; must not contradict `isAvailable` or `reasonCode`, and must not invent details |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A clear message naming the field and the problem (for example "End time must be after start time"); no call is made to the model, and no explanation is shown. |
| The model times out | The availability result from the rule engine (Available or Unavailable) with a short built-in explanation from the reason code, and a note that the detailed explanation is not available now. |
| The model fails (error, no key) | The same rule-engine result and built-in explanation as above; the page does not crash, and no error detail or key information is shown. |
| The model's answer contradicts the decision, or invents a detail | The model's text is discarded, and the built-in explanation for the reason code is shown instead, so the student never sees a wrong or invented reason. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
request (roomLabel, start, end)
  -> validate input (reject bad input, no model call)
  -> rule engine: availabilityReason() in src/booking.ts   [DECIDES availability and the reasonCode]
       canBook() returns availabilityReason(request) === 'available', rules live in one place
  -> explainAvailability(input, mockAdapter, timeoutMs) in src/explain.ts
       -> mockAdapter: [only EXPLAINS; receives isAvailable and reasonCode, no network, no key]
  -> validate output (not empty, <= 280 chars, <= 2 sentences, agrees with isAvailable, no new times)
       -> valid: show the explanation, labelled "Generated explanation (mock), not a booking decision"
       -> invalid, timeout or error: show the fallback built from the reasonCode
  -> response (isAvailable, reasonCode, explanation)
```
The rule engine (`availabilityReason`, and `canBook` built on it) decides whether the room is available. The adapter never decides; it only turns the decision and reason code into a short explanation. `isAvailable` is never changed by `explainAvailability`.
---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | |
| The timeout (milliseconds) | |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
