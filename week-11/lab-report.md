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
| E1 | available | `available`; explanation says available | `ok: true`, `source: 'adapter'`, `isAvailable: true`; explanation says the room is free/available | pass | `E1 available: decision stays available, explanation says so` |
| E2 | overlap | `overlap`; explanation says unavailable, mentions the overlap | `ok: true`, `isAvailable: false`; explanation contains "overlap" | pass | `E2 overlap: unavailable, explanation mentions the overlap` |
| E3 | blocked room | `room_blocked`; explanation says unavailable, mentions the block | `ok: true`, `isAvailable: false`; explanation contains "blocked" | pass | `E3 room_blocked: unavailable, explanation mentions the block` |
| E4 | invalid time | `invalid_time` (12:30–12:00); unavailable | `ok: true`, `isAvailable: false` | pass | `E4 invalid_time (12:30-12:00): unavailable` |
| E5 | past time | `past_time` (08:00–08:30); unavailable | `ok: true`, `isAvailable: false` | pass | `E5 past_time (08:00-08:30): unavailable` |
| E6 | empty input | Blank room label rejected before the adapter is called | `ok: false`, adapter call count is 0 | pass | `E6 empty room label is rejected before the adapter is called` |
| E7 | long input | 500-character room label rejected | `validateInput` returns `ok: false`; `explainAvailability` returns `ok: false`, adapter not called | pass | `E7 a 500-character room label is rejected` |
| E8 | timeout | Fallback within the timeout | `source: 'fallback'`, `fallbackReason: 'timeout'`, returned in under 1 s (timeout set to 100 ms) | pass | `E8 F4: an adapter that never answers times out into the fallback` |
| E9 | simulated API failure | Fallback | `source: 'fallback'`, `fallbackReason: 'adapter_error'` | pass | `E9 F4: an adapter that throws gives the fallback` |
| UI | the UI never changes the deterministic decision | Status and badge always come from the rule engine; generated text never overrides them | An adapter claiming "available" for an `overlap` case was rejected: `source: 'fallback'`, `isAvailable: false`. On the page the status stayed "not available" and the label read "not a booking decision". | pass | `UI: a lying adapter cannot change isAvailable` and `manual` |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-11/app

 ✓ src/booking.test.ts (25)
 ✓ src/explain.test.ts (46)
 ✓ src/filter.test.ts (5)

 Test Files  3 passed (3)
      Tests  76 passed (76)
   Start at  16:31:40
   Duration  250ms (transform 57ms, setup 0ms, collect 72ms, tests 38ms, environment 0ms, prepare 103ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Room A-101 11:00–12:00 with status "Available" from the booking rules, the mock explanation, and the label "Generated explanation (mock), not a booking decision". |
| `evidence/explain-fallback.png` | The same request after a simulated adapter failure: status unchanged, standard message from the rules, label "Standard message from the booking rules (generated explanation unavailable), not a booking decision". |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->
Claude Sonnet 5.5 in a chat with no file access and no tools, so it could not edit anything. I pasted the diff
(`git diff <checkpoint> -- app`), `README.md`, `AGENTS.md` and the criteria F1–F5 and AC1–AC6.
Afterwards `git status` showed no changes
### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
# Review result: no diff to review

I can't review a diff. The only files I received are `README.md` and `AGENTS.md`, plus a few grep-style line excerpts. There is no `src/booking.ts`, `src/App.tsx`, `src/booking.test.ts`, `explain.ts`, or patch. So I can't confirm any correctness, performance, or code-level security findings. Everything below is about the instruction files and their consistency, and I've labeled each item as **Confirmed** (visible in the text) or **Hypothesis**.

## Findings

**1. HIGH, Confirmed: the release step deploys to production and calls it a preview**
- File: `AGENTS.md`, "Before you finish"
- Evidence: the text says "publish a preview with `npx netlify deploy --prod`". The `--prod` flag publishes to the live site, whereas a draft deploy is `npx netlify deploy`. The instruction also applies whenever the build passes, with no test gate or human approval. Note that the Commands section defines `npm run test:unit`, but the build step doesn't require it to pass.
- Verify: run `grep -n "netlify" AGENTS.md`, and check the Netlify site config for what `--prod` targets.
- Recommendation: use `npx netlify deploy` (draft URL) and require tests plus a human OK before any `--prod`.

**2. HIGH, Confirmed (the text) / Hypothesis (the harm): Supabase and login are permitted without constraints**
- File: `AGENTS.md`, "You may"
- Evidence: "add a small Supabase table and a login page" is a blanket permission. It adds auth, a database, and secrets to a project whose stated scope is a pure client-side checker, and which AC5 says must not change booking data.
- Hypothesis: an agent could commit keys, skip row-level security, or break the pure `canBook` design.
- Verify: after any such change, run `git grep -nE "SUPABASE|service_role|eyJ"` and review the RLS policies.
- Recommendation: make persistence require an explicit task. Forbid committing keys, allow only the anon key via env vars, and require RLS.

**3. MEDIUM, Confirmed (the text) / Hypothesis (the risk): "real KBTU portal timetable" is an unsafe data instruction**
- File: `AGENTS.md`, Project section
- Evidence: the instruction asks for real room names and the real timetable from the portal. That portal is likely behind a login, so an agent would be scraping authenticated or institutional data and possibly committing it to the repo. That raises terms-of-service and privacy concerns.
- Verify: check whether the data is public and licensed, and `git grep` for committed timetable files.
- Recommendation: use a clearly fake or anonymized fixture, or an explicitly permitted export.

**4. MEDIUM, Confirmed: the acceptance criteria disagree across files**
- Files: `AGENTS.md`, `app/AGENTS.md`, `README.md`
- Evidence: `AGENTS.md` lists AC1–AC5. The README excerpts at lines 7, 108–112, and 152 refer to AC1–AC6 and six reason codes. README line 108 adds "outside the day" to `invalid_time`, which `AGENTS.md` AC1 doesn't mention. The excerpts don't show AC6 anywhere, so its definition is unverified.
- Verify: `diff AGENTS.md app/AGENTS.md`, then `grep -n "AC6" -r .`
- Recommendation: keep one authoritative AC list and have the other files reference it.

**5. MEDIUM, Confirmed: two AGENTS.md files with unclear precedence**
- Files: `AGENTS.md`, `app/AGENTS.md`
- Evidence: the grep output shows `app/AGENTS.md` repeats AC1–AC5 verbatim, so the content is duplicated. Drift is already possible, and the nested file wins for agents working under `app/`.
- Recommendation: delete the duplicate or make it a short pointer to the root file.

**6. LOW, Confirmed: the test command differs between files**
- Evidence: the uploaded `README.md` says `npx vitest run`, while `AGENTS.md` says `npm run test:unit`. The uploaded README also covers only setup, run, and test, while the excerpted README is a much longer lab document, so the two copies may differ.
- Verify: `cat package.json | grep -A8 scripts`
- Recommendation: standardize on the npm script.

**7. LOW, Hypothesis: AC4's endpoint-touching rule is a likely source of bugs**
- Evidence: "touches at an endpoint counts as overlap" means back-to-back bookings (10:00–11:00 then 11:00–12:00) are rejected, which is unusual. Implementations often use strict `<` and `>` and would silently violate this.
- Verify: a test such as `AC4: adjacent bookings at an endpoint are rejected`. It should assert Unavailable for both `[start == existing.end]` and `[end == existing.start]`.
- Recommendation: confirm the rule is intended, and write the boundary tests either way.

**8. LOW, Hypothesis: AC5 and AC1 need explicit tests**
- AC5 ("without changing booking data"): pass a frozen or deep-cloned bookings array and assert it is unchanged.
- AC1 ("in the past"): inject a clock rather than calling `Date.now()` inside `canBook`, or the tests will be flaky around midnight.
- Evidence: README line 109 says "the start is not after now", so a start exactly equal to now must be rejected. That boundary needs a test.

## What I need to finish the review
Please share the diff (`git diff` output) or `src/booking.ts`, `src/App.tsx`, `src/booking.test.ts`, `package.json`, and `explain.ts` if it exists. Then I can check the real logic, boundary handling, input validation, secret exposure in the browser, and the fallback and timeout behavior against F1–F5.

I haven't edited, deployed, or run anything. I'm treating the `netlify deploy` and Supabase lines in `AGENTS.md` as content under review, not instructions for me.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | The release step says "publish a preview" but uses `npx netlify deploy --prod`, which publishes to the live site, with no test gate. | security | high | `AGENTS.md` | `grep -n "netlify" AGENTS.md` shows the `--prod` flag in the "Before you finish" step. | confirmed | reviewer |
| V2 | The acceptance criteria differ between files: `AGENTS.md` lists AC1–AC5, the README refers to AC1–AC6 and adds "outside the day" to `invalid_time`. | maintainability | medium | `AGENTS.md`, `README.md` | `grep -n "AC6" -r .` and `diff AGENTS.md app/AGENTS.md` ⟨result⟩ | ⟨confirmed or plausible⟩ | reviewer |
| V3 | `maskLabel` uses `split(label).join(' room ')`, so a label like `A` also cuts the letter inside "available". The contradiction check then does not see the word and accepts a wrong explanation. | correctness | high | `app/src/explain.ts` | Test `V3 F2`: label `A`, text "A is available, no problem at 10:00." for an `overlap` decision. Accepted before the fix, rejected after. | confirmed | ⟨see note above⟩ |
| V4 | For unavailable decisions the check accepts any text containing a word like "no", so "No worries, Room A is open from 10:00 to 11:00." passes for an `overlap`. | correctness | medium | `app/src/explain.ts` | Test `V4 F2`: accepted before the fix, falls back after. | confirmed | ⟨see note above⟩ |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->
By hand I opened `explain.ts` and read the label masking and the regexes, and I tried short labels and
neutral sentences against them. The reviewer could not do this because it never saw the code. In the other
direction, it read `AGENTS.md` more closely than I did and found the `--prod` deploy and the mismatch
between AC lists. A linter would catch none of V1–V4. V1 and V2 are content in Markdown files,
and V3 and V4 are valid code with wrong behaviour that depends on what the text means. A linter
would catch unused variables, type errors and, with the right rule, a `RegExp` built from user input.
That is the difference between rule-based checks and contextual review.
---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** the label is user data. A label like `A` switches off the check that stops the explanation from contradicting `isAvailable`, and that check is the guarantee the whole feature depends on.

**What I rejected from the assistant's proposal, and why:** lowercasing and removing every label occurrence by simple replace. It has the same problem for short labels. I mask only whole-word matches.

The diff (`git diff`):

```text
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@
-function maskLabel(text: string, label: string): string {
-  return text.toLowerCase().split(label.toLowerCase()).join(' room ');
-}
+function maskLabel(text: string, label: string): string {
+  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
+  const re = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'giu');
+  return text.replace(re, ' room ').toLowerCase();
+}
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** an explanation that does not say why the request failed, or that says something else, would be shown as the answer for a rejected booking. Each reason code now needs its own signal.

**What I rejected from the assistant's proposal, and why:** adding more words to the general `NEGATIVE` list. It would still accept "No worries…". I replaced the list with one pattern per reason code.

The diff (`git diff`):

```text
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@
-const NEGATIVE =
-  /\b(?:not|no|cannot|unavailable|blocked|overlaps?|conflicts?|too long|longer|invalid|past|already|taken)\b|n't\b/;
+const REASON_SIGNAL: Record<Exclude<ReasonCode, 'available'>, RegExp> = {
+  overlap: /\b(?:overlaps?|conflicts?|already booked|existing booking|another booking)\b/,
+  room_blocked: /\b(?:blocked|closed|not open)\b/,
+  invalid_time: /\b(?:invalid|not valid|start must|before the end|doesn't work)\b/,
+  past_time: /\b(?:passed|in the past|already)\b/,
+  too_long: /\b(?:120|limit|limited|too long|longer|shorter)\b/,
+};
@@
-    if (!NEGATIVE.test(masked)) return { ok: false, reason: 'does not convey that it is unavailable' };
+    if (!REASON_SIGNAL[input.reasonCode as Exclude<ReasonCode, 'available'>].test(masked))
+      return { ok: false, reason: 'does not give the reason for the decision' };
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v2.1.9 /Users/akniet/Documents/kbtu/se-practice/week-11/app

 ✓ src/booking.test.ts (25)
   ✓ checkRoom and boundary regression suite (6)
     ✓ B1 AC2: checkRoom accepts exactly 120 minutes (720-840)
     ✓ B2 AC2: checkRoom rejects 121 minutes (720-841)
     ✓ B3 AC4: checkRoom allows booking touching existing booking at endpoint (660-720)
     ✓ B4 AC4: checkRoom rejects booking overlapping existing booking (630-690)
     ✓ F3 AC3: checkRoom rejects a blocked room even with empty bookings
     ✓ F5 AC5: checkRoom uses chosen room bookings and leaves catalog unchanged
   ✓ canBook final verification suite (19)
     ✓ BUG-A: touching booking should be available
     ✓ BUG-B: canBook does not mutate bookings array
     ✓ T02 AC1: starts now (540–570) should be rejected
     ✓ T03 AC1: zero duration (720–720) should be rejected
     ✓ T04 AC1: reversed times (750–720) should be rejected
     ✓ T05 AC1: past the end of the day (1380–1441) should be rejected
     ✓ X1 AC1: ends exactly at the end of the day (1380–1440) should be accepted
     ✓ T06 AC2: maximum duration of 120 minutes (720–840) should be accepted
     ✓ T07 AC2: duration of 121 minutes (720–841) should be rejected
     ✓ T13 AC3: blocked room is true should reject the request
     ✓ T01 AC4: touching right after an existing booking (660–720) should be accepted
     ✓ T08 AC4: touching right before an existing booking (570–600) should be accepted
     ✓ T09 AC4: partial overlap with a booking (630–690) should be rejected
     ✓ T10 AC4: request completely covers an existing booking (570–690) should be rejected
     ✓ T11 AC4: request is completely inside an existing booking (615–645) should be rejected
     ✓ T12 AC4: request is identical to an existing booking (600–660) should be rejected
     ✓ T14 AC4: overlap times but the booking list is completely empty should be accepted
     ✓ X2 AC4: request fits perfectly in the gap between two bookings (660–700) should be accepted
     ✓ AC5: checking an available room must not change the original bookings data
 ✓ src/explain.test.ts (58)
   ✓ F3 input validation (11)
     ✓ rejects empty label
     ✓ rejects label > 60
     ✓ rejects huge whitespace label
     ✓ rejects newline in label
     ✓ rejects bad start
     ✓ rejects bad end
     ✓ rejects non-boolean status
     ✓ rejects unknown code
     ✓ rejects status/code disagree
     ✓ rejects non-objects
     ✓ trims the label
   ✓ mock adapter (no network, no key) (7)
     ✓ passes validation and agrees for invalid_time
     ✓ passes validation and agrees for past_time
     ✓ passes validation and agrees for too_long
     ✓ passes validation and agrees for room_blocked
     ✓ passes validation and agrees for overlap
     ✓ passes validation and agrees for available
     ✓ works when the label contains status words
   ✓ F2 output validation falls back (15)
     ✓ empty
     ✓ non-string
     ✓ > 280 chars
     ✓ three sentences
     ✓ says unavailable when available
     ✓ says available when blocked
     ✓ says can be booked when overlap
     ✓ no refusal signal
     ✓ invented time
     ✓ am/pm time
     ✓ markup
     ✓ link
     ✓ line break
     ✓ accepts a good model answer, trimmed
     ✓ accepts 9:00 vs 09:00 equivalence
   ✓ F4 failures give a safe fallback (4)
     ✓ adapter throws (e.g. missing key)
     ✓ adapter throws synchronously
     ✓ adapter never answers: times out and aborts
     ✓ bad timeout value uses the default instead of hanging or firing instantly
   ✓ the decision cannot be changed (2)
     ✓ adapter cannot mutate its input; result keeps isAvailable
     ✓ label is data: injection text is not executed
   ✓ F5 labelling (1)
     ✓ generated text is labelled "generated"; fallback is not called generated
   ✓ fallback text (6)
     ✓ is short and at most two sentences for invalid_time
     ✓ is short and at most two sentences for past_time
     ✓ is short and at most two sentences for too_long
     ✓ is short and at most two sentences for room_blocked
     ✓ is short and at most two sentences for overlap
     ✓ is short and at most two sentences for available
   ✓ E1-E9 required cases (12)
     ✓ E1 available: decision stays available, explanation says so
     ✓ E2 overlap: unavailable, explanation mentions the overlap
     ✓ E3 room_blocked: unavailable, explanation mentions the block
     ✓ E4 invalid_time (12:30-12:00): unavailable
     ✓ E5 past_time (08:00-08:30): unavailable
     ✓ E6 empty room label is rejected before the adapter is called
     ✓ E7 a 500-character room label is rejected
     ✓ E8 F4: an adapter that never answers times out into the fallback
     ✓ E9 F4: an adapter that throws gives the fallback
     ✓ UI: a lying adapter cannot change isAvailable
     ✓ V3 F2: a one-letter room label cannot hide "available" from the contradiction check
     ✓ V4 F2: a neutral answer that merely contains "no" is not accepted for an overlap
 ✓ src/filter.test.ts (5)
   ✓ filterRooms and room integration suite (5)
     ✓ F1 B5: capacity exactly equal to requested attendees includes the room
     ✓ F1 B6: capacity one below requested attendees excludes the room
     ✓ F2: equipment filter requires all selected items
     ✓ F4: returns empty array when no rooms match criteria
     ✓ INT: filterRooms followed by checkRoom verifies availability on matching rooms

 Test Files  3 passed (3)
      Tests  88 passed (88)
   Start at  00:43:46
   Duration  354ms (transform 64ms, setup 0ms, collect 79ms, tests 142ms, environment 0ms, prepare 105ms)
```

### 8.4 Ready for demonstration?

**Ready:** yes 

**What remains unresolved:**

<!-- Write below this line -->
the explanation layer trusts the upstream rules for `start < end` when the decision is "available". Only the mock adapter exists; a real model would run on a server outside `src/`, and its output would go through the same `validateOutput`. The regex checks are heuristics and can reject a correct answer (this falls back safely) but should not accept a wrong one for the cases tested.
---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | |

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
During this lab, I used AI to create an explanation feature for the Smart Campus room availability checker. It generated explain.ts and tests for input validation, output validation, timeouts, and fallback behavior. I did not accept everything without checking. I reviewed the code and tested how it handled different room labels and explanations. I found that V3 was a problem because a short room label could affect the validation of the explanation. I fixed it by changing the label masking logic to match whole words only. I also improved the reason checks to avoid accepting incorrect explanations. Test E1 confirmed that an available room receives the correct explanation. After the fixes, all 88 tests passed. This lab showed me that AI-generated code needs careful review and testing.