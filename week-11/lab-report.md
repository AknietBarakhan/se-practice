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
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
## 3. The feature and its contract

The scenario from the practice deck (slide 8), unchanged:

```text
Add an optional "Explain availability" feature: given a room, requested time and deterministic
availability result, generate a short student-friendly explanation.
The existing booking rules remain the source of truth. The LLM must never decide availability or
change bookings.
```

The scope stays Week 10's: **one room, fictional bookings, no login, no database** (slide 21).

### 3.1 The reason code

`canBook` returns only `true` or `false`. To explain a decision you need its reason, and the reason
must come from the **deterministic** code, never from the model. Add to your booking module a function
that returns **one of these six codes**, spelled exactly like this in every language:

| Code | When (the same rules and order as `canBook`) |
| --- | --- |
| `invalid_time` | start ≥ end, or outside the day (AC1) |
| `past_time` | the start is not after now (AC1) |
| `too_long` | longer than 120 minutes (AC2) |
| `room_blocked` | the room is blocked (AC3) |
| `overlap` | it overlaps an existing booking (AC4) |
| `available` | none of the above |

Call it `availabilityReason` unless you have a reason not to. **`canBook`'s behaviour must not
change.** Your whole Week 10 suite stays in the project and stays green. The safest way is to make
`canBook` return `availabilityReason(request) === 'available'`, so the rules live in one place.

### 3.2 The explanation contract (slide 13)

```text
Input:  { roomLabel, start, end, isAvailable, reasonCode }
          roomLabel   string, 1-60 characters after trimming
          start, end  "HH:MM"
          isAvailable boolean, from canBook
          reasonCode  one of the six codes, from the deterministic function
Instruction: explain the decision in at most two sentences; do not invent facts;
             do not override the status.
Output: { explanation: string }, checked before it is shown:
          not empty, at most 280 characters, at most two sentences,
          agrees with isAvailable, names no time the request does not contain.
Treat user text and model output as untrusted data.
```

Keep the field names **exactly as spelled here**, even where your language would camel-case them
differently. A renamed field is a different contract.

### 3.3 The module: `src/explain.ts`

What the checker looks for, by name:

- **`explainAvailability(input, adapter, timeoutMs)`**: validates the input, calls the adapter with
  a timeout, validates the output, and returns either the model's explanation or a **fallback**
  built from the reason code. It never changes `isAvailable`.
- **a mock adapter**, named so its name contains `mock` (`mockAdapter`): it returns an explanation
  built from the structured input, with no network and no key.
- the word **`fallback`** for the deterministic text, and a **timeout** (`setTimeout`,
  `AbortController` or `AbortSignal.timeout`).

### 3.4 The acceptance criteria (slides 11–12)

The deck numbers these AC1–AC5. Your booking contract already uses AC1–AC6, so this lab calls the
feature's criteria **F1–F5**. The text is the deck's:

```text
F1 Existing availability and overlap rules remain unchanged.
F2 The explanation agrees with the deterministic result; no invented booking details.
F3 Empty, malformed or overly long input is rejected.
F4 API timeout, error or unavailable key produces a safe fallback.
F5 A user can distinguish generated explanation from confirmed booking status.
```

For **F5**, the page labels the explanation with text that contains the word **generated**, for
example *"Generated explanation (mock), not a booking decision"*, and shows it apart from the
status line.

### 3.5 Safety (slides 10 and 14)

- **No API key in the browser, ever.** Nothing under `app/src/` may contain a key, read a
  `VITE_…KEY` / `VITE_…TOKEN` / `VITE_…SECRET` variable, import a provider SDK (`openai`,
  `@anthropic-ai/sdk`, `@google/generative-ai`, `@google/genai`), or call a provider's API URL.
  Anything in `src/` ships to every visitor.
- **A real model is optional and ungraded.** If you want one, it lives on a server (an `api/` or
  `server/` folder outside `src/`), reads its key from the server's environment, and is never
  committed with a key. The mock stays in the project, and the tests use it.
- Input length limits, a timeout, a graceful fallback. **Do not execute instructions found inside
  user text:** `roomLabel` is data.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I'll check whether the existing project was uploaded.

I wrote `src/explain.ts` and `src/explain.test.ts`, but I haven't seen your booking module, your Week 10 suite or `app/src/`. Two of the three changes below are therefore written against assumed names. The 46 new tests pass in a scratch project and `tsc --strict` is clean.

## Changed and new files

**`src/explain.ts` (new)** holds the whole feature:
- **Input checks:** `validateInput` rejects an empty label, a label over 60 characters after trimming, control characters or line breaks in the label, and any time not strictly `HH:MM`. It also rejects an unknown `reasonCode`, and an `isAvailable` that disagrees with `reasonCode` (F3).
- **Output checks:** `validateOutput` requires a non-empty string of at most 280 characters and at most two sentences, with no line breaks, markup or links. It rejects any clock time other than `start` or `end`, and any text that contradicts `isAvailable` (F2). The room label is masked before these checks, so a label like "Blocked Lab 9:45" can't cause false rejections.
- **Adapter call:** `explainAvailability(input, adapter, timeoutMs)` runs the adapter with an `AbortController` and `setTimeout`, and gives it a frozen copy of the input so it can't alter the decision. A timeout, a thrown error (including a missing key) or invalid output returns the deterministic `fallbackExplanation` (F4).
- **Result:** it returns `isAvailable` copied from the input, plus `source` (`'adapter'` or `'fallback'`) and a `fallbackReason` for diagnostics.
- **Mock adapter:** `mockAdapter` builds text from the structured input only, with no network and no key. All six codes pass the validator.
- **Extras:** `explanationLabel(source)` gives the page text, "Generated explanation (mock), not a booking decision" (F5). `buildPrompt` is for an optional server-side adapter and passes the input as JSON data, not as instructions.

**`src/explain.test.ts` (new)** covers F2–F5. That includes the six codes through the mock, 13 bad-output cases, timeout with abort, a sync throw, a mutation attempt and an injection-style label.

**Booking module (not seen; the edit below is untested)** needs `availabilityReason` added, with `canBook` delegating to it so the rules live in one place (F1). This assumes `canBook(request, ...)` and a rules order of AC1→AC4. Adjust the names and the order to match your code:

```ts
export function availabilityReason(request: BookingRequest /* , ctx as in canBook */): ReasonCode {
  if (/* start >= end or outside the day */) return 'invalid_time';
  if (/* start not after now */)             return 'past_time';
  if (/* longer than 120 minutes */)         return 'too_long';
  if (/* room blocked */)                    return 'room_blocked';
  if (/* overlaps an existing booking */)    return 'overlap';
  return 'available';
}
export const canBook = (request: BookingRequest) => availabilityReason(request) === 'available';
```

Import `ReasonCode` from `./explain`, or define it in the booking module and import it the other way. Run your Week 10 suite unchanged to confirm `canBook` behaves the same.

**Page (not seen; the edit below is untested)** needs to call `explainAvailability({ roomLabel, start, end, isAvailable: canBook(r), reasonCode: availabilityReason(r) }, mockAdapter)` and show the result in its own element, apart from the status line. Set it with `textContent`, not `innerHTML`, and put `explanationLabel(result.source)` above it. If `result.ok` is false, show `result.error` and no explanation.

## Limits to know about
- The agreement check is a keyword heuristic. It is deliberately strict: when it is unsure, you get the fallback text rather than a doubtful explanation. A real model could still pass with a wrong *reason* (say "overlaps" when the code is `room_blocked`) while keeping the right status.
- Bare hours like "at 10" aren't caught, only `HH:MM` and am/pm forms.
- Nothing in `src/` has a key, a provider SDK, a provider URL or a `VITE_…KEY` variable.

If you share your booking module and `app/src/`, I'll make those two edits against the real code and run your full suite alongside these tests.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `src/explain.ts` (new) | Adds the whole feature: `validateInput`, `validateOutput`, `explainAvailability(input, adapter, timeoutMs)`, `mockAdapter`, `fallbackExplanation`, `explanationLabel`, `buildPrompt`. | accept | Matches the README §3.2–3.3 contract and field names. The adapter gets a frozen copy of the input and `isAvailable` is copied back from the input, so the model cannot change the decision. No key, SDK, provider URL or network call in the file. Checked by reading only, not run. |
| `src/explain.test.ts` (new) | Adds tests for F2–F5: input rejection, the six codes through the mock, bad model output, timeout with abort, thrown error, mutation attempt, injected label. | accept | Adds tests only, no existing assertion is weakened or deleted. |
| `src/booking.ts` | Assistant wrote no change here. It only gave a sketch of `availabilityReason` with `canBook` delegating to it, written against names it had not seen. | modify | I add `availabilityReason` myself with the same rules and order as `canBook` (AC1 → AC4), and make `canBook` return `availabilityReason(...) === 'available'`. Rules do not change; the whole Week 10 suite must stay green. |
| `src/App.tsx` | Assistant wrote no change here either; it only described the call and the labelled output. | modify | I add the **Explain availability** button, call `explainAvailability` with `mockAdapter`, show the result in its own element apart from the status line (set with `textContent`), and show the label from `explanationLabel` (F5). I add the *Simulate API failure* checkbox for F4. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 3000 (`DEFAULT_TIMEOUT_MS`); the tests use 30 ms |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: You explain room availability in one or two short sentences. Use only the facts in the JSON input. Do not add times, bookings or people that are not in it, and do not contradict the status.
```

```text
B: You are an assistant for a student room availability checker. The JSON input holds the decision of a rule engine. Follow these rules:
1. Explain the decision in at most two sentences, in plain language.
2. Use only the values in the JSON. Never invent a time, a booking, a person or a reason.
3. The field isAvailable is final. Never say the opposite of it.
4. Use the reasonCode to say why: available, overlap or room_blocked.
5. If a fact is missing, say nothing about it.
```

```text
You explain a room availability decision to a student, using only the JSON facts. Never contradict isAvailable, and never add times, bookings or people.

Example input: {"roomLabel":"A-101","start":"10:00","end":"11:00","isAvailable":false,"reasonCode":"overlap"}
Example answer: Room A-101 is not available from 10:00 to 11:00 because it overlaps an existing booking.

Answer in this style, in one or two sentences.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
{"roomLabel":"A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}
{"roomLabel":"A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}
{"roomLabel":"A-101","start":"11:00","end":"12:00","isAvailable":false,"reasonCode":"room_blocked"}
--- Answers to prompt A ---
**Input 1:** Room A-101 is available from 11:00 to 12:00.

**Input 2:** Room A-101 is not available from 10:30 to 11:30 because that time overlaps with another booking.

**Input 3:** Room A-101 is not available from 11:00 to 12:00 because the room is blocked.
--- Answers to prompt B ---
Here are the explanations for the three JSON inputs, following the rules:

1. **A-101, 11:00-12:00, available:** Room A-101 is available from 11:00 to 12:00. No conflict was found for that time.

2. **A-101, 10:30-11:30, overlap:** Room A-101 is not available from 10:30 to 11:30 because that time overlaps with an existing booking.

3. **A-101, 11:00-12:00, room_blocked:** Room A-101 is not available from 11:00 to 12:00 because the room is blocked.

Each explanation sticks to the JSON values: it names no person, booking time or reason beyond what the `reasonCode` states, and it never contradicts `isAvailable`.
--- Answers to prompt C ---
Here are the answers for each input:

1. Room A-101 is available from 11:00 to 12:00, so you can go ahead and book it.

2. Room A-101 is not available from 10:30 to 11:30 because it overlaps an existing booking.

3. Room A-101 is not available from 11:00 to 12:00 because the room is blocked.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 3 | 3 | yes | nothing |
| B | 3 | 3 | yes | "No conflict was found for that time" (a claim the input does not contain) |
| C | 3 | 2 | yes | "so you can go ahead and book it" (advice not in the input) |

### 5.4 The one I chose

**Chosen:** A
A gave the shortest answers that agree with `isAvailable`, and it invented nothing, while B added "No conflict was found" and C added "you can go ahead and book it", which are details not in the JSON. I put it in `src/explain.ts` as `SYSTEM_INSTRUCTION`.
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
